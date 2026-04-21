// ─────────────────────────────────────────────
// FitPlan Pro — app.jsx
// React 18 · JSX via Babel standalone
// Sem var: apenas const e let
// ─────────────────────────────────────────────

const { useState, useEffect } = React;

// ── Dados de refeições por objetivo ──────────
const REFEICOES = {
  emagrecer: [
    { h: 'café da manhã',  d: 'aveia 40g + banana + 2 ovos mexidos + café sem açúcar', k: 350 },
    { h: 'lanche manhã',   d: 'iogurte grego natural 170g + 1 maçã', k: 180 },
    { h: 'almoço',         d: 'frango grelhado 150g + arroz integral + feijão + salada à vontade', k: 520 },
    { h: 'lanche tarde',   d: 'mix de castanhas 30g + chá verde sem açúcar', k: 150 },
    { h: 'jantar',         d: 'tilápia assada 150g + abobrinha refogada + purê de couve-flor', k: 380 },
    { h: 'ceia',           d: 'chá de camomila + 1 kiwi', k: 60 },
  ],
  ganhar: [
    { h: 'café da manhã',  d: '3 ovos + 2 fatias pão integral + banana + whey protein 30g', k: 650 },
    { h: 'lanche manhã',   d: 'vitamina: 300ml leite integral + aveia + banana + pasta de amendoim 30g', k: 420 },
    { h: 'almoço',         d: 'carne vermelha magra 200g + arroz + feijão + legumes refogados', k: 780 },
    { h: 'pré-treino',     d: 'batata-doce cozida 150g + peito de frango 130g', k: 380 },
    { h: 'pós-treino',     d: 'whey protein 30g + banana + 200ml leite', k: 320 },
    { h: 'jantar',         d: 'salmão grelhado 200g + macarrão integral + salada', k: 600 },
  ],
  definir: [
    { h: 'café da manhã',  d: '2 ovos mexidos + pão integral + ¼ abacate + café', k: 420 },
    { h: 'lanche manhã',   d: 'iogurte grego + granola sem açúcar 30g', k: 210 },
    { h: 'almoço',         d: 'frango ou peixe 150g + arroz integral + salada variada + legume', k: 550 },
    { h: 'pré-treino',     d: '1 banana + 10 amêndoas', k: 180 },
    { h: 'jantar',         d: 'omelete 3 ovos + salada variada com azeite', k: 360 },
    { h: 'ceia',           d: 'iogurte proteico ou queijo cottage 100g', k: 140 },
  ],
  manter: [
    { h: 'café da manhã',  d: 'tapioca com queijo + 1 fruta + café com leite', k: 380 },
    { h: 'lanche manhã',   d: 'iogurte + 1 fruta da estação', k: 180 },
    { h: 'almoço',         d: 'proteína variada + arroz + feijão + salada + legume cozido', k: 600 },
    { h: 'lanche tarde',   d: 'pão integral + pasta de amendoim ou requeijão', k: 220 },
    { h: 'jantar',         d: 'sopa nutritiva ou prato leve com proteína + vegetal', k: 420 },
    { h: 'ceia',           d: 'chá + iogurte light ou 1 fruta pequena', k: 110 },
  ],
};

// ── Dados de treino por objetivo ─────────────
const TREINOS = {
  emagrecer: [
    {
      label: 'Treino A', dias: 'seg · qua · sex', foco: 'cardio + inferiores',
      exercicios: [
        '20min esteira com inclinação 3%',
        'Agachamento livre 4×12',
        'Leg press 3×15',
        'Avanço alternado 3×12 cada perna',
        'Cadeira extensora 3×15',
        'Panturrilha em pé 3×20',
        'Abdominal supra 3×25',
      ],
    },
    {
      label: 'Treino B', dias: 'ter · qui', foco: 'superiores + core',
      exercicios: [
        'Supino reto 4×12',
        'Remada curvada 4×12',
        'Desenvolvimento halteres 3×12',
        'Rosca direta 3×15',
        'Tríceps corda 3×15',
        'Prancha frontal 3×40s',
        'Abdominal infra 3×20',
      ],
    },
    {
      label: 'HIIT', dias: 'sábado', foco: 'circuito metabólico',
      exercicios: [
        'Burpee 30s + descanso 15s',
        'Polichinelo 30s + descanso 15s',
        'Agachamento jump 30s + descanso 15s',
        'Mountain climber 30s + descanso 15s',
        '6 rodadas completas',
        'Alongamento 10min ao final',
      ],
    },
  ],
  ganhar: [
    {
      label: 'Treino A', dias: 'segunda', foco: 'peito + tríceps',
      exercicios: ['Supino reto barra 5×6-8', 'Supino inclinado halteres 4×10', 'Crucifixo 3×12', 'Mergulho lastrado 3×8', 'Tríceps francês 4×10', 'Tríceps corda 3×12'],
    },
    {
      label: 'Treino B', dias: 'terça', foco: 'costas + bíceps',
      exercicios: ['Barra fixa lastrada 4×6-8', 'Remada curvada barra 5×8', 'Puxada frontal 4×10', 'Remada unilateral 3×12', 'Rosca direta barra 4×10', 'Rosca martelo 3×12'],
    },
    {
      label: 'Treino C', dias: 'quarta', foco: 'pernas',
      exercicios: ['Agachamento livre 5×6-8', 'Leg press 45° 4×10', 'Stiff barra 4×10', 'Avanço com halteres 3×12', 'Leg curl 3×12', 'Gêmeos sentado 4×15'],
    },
    {
      label: 'Treino D', dias: 'quinta', foco: 'ombros + trapézio',
      exercicios: ['Desenvolvimento barra 5×8', 'Elevação lateral 4×12', 'Elevação frontal 3×12', 'Crucifixo invertido 3×12', 'Encolhimento barra 4×15'],
    },
    {
      label: 'Treino E', dias: 'sexta', foco: 'braços + abdômen',
      exercicios: ['Rosca concentrada 4×12', 'Martelo simultâneo 3×12', 'Tríceps coice 3×12', 'Abdominal supra 4×20', 'Abdominal infra 3×20', 'Prancha lateral 3×30s cada'],
    },
  ],
  definir: [
    {
      label: 'Treino A', dias: 'seg · qui', foco: 'força — corpo todo',
      exercicios: ['Agachamento 4×10', 'Supino reto 4×10', 'Remada curvada 4×10', 'Desenvolvimento 3×12', 'Stiff halteres 3×12', 'Prancha 3×40s', 'Abdominais 3×20'],
    },
    {
      label: 'Treino B', dias: 'ter · sex', foco: 'metabólico — corpo todo',
      exercicios: ['Leg press 3×15', 'Puxada frontal 3×15', 'Supino inclinado 3×15', 'Avanço 3×15 cada', 'Extensão tríceps 3×15', 'Rosca direta 3×15', 'Agachamento sumô 3×15'],
    },
    {
      label: 'Cardio', dias: 'qua · sab', foco: 'cardio moderado',
      exercicios: ['30-40min corrida em ritmo moderado', '20min HIIT bicicleta ergométrica', 'Alongamento completo 10min', 'Mobilidade articular 5min'],
    },
  ],
  manter: [
    {
      label: 'Treino A', dias: 'seg · qua · sex', foco: 'força funcional',
      exercicios: ['Agachamento livre 3×12', 'Flexão de braço 3×12', 'Remada com elástico 3×15', 'Desenvolvimento halteres 3×12', 'Prancha frontal 3×35s', 'Abdominal 3×15', 'Alongamento 10min'],
    },
    {
      label: 'Cardio', dias: 'ter · qui', foco: 'cardio e bem-estar',
      exercicios: ['30-40min caminhada rápida', '30min natação ou ciclismo 40min', 'Ritmo confortável — conseguir conversar', 'Alongamento ao final 5-10min'],
    },
    {
      label: 'Livre', dias: 'sábado', foco: 'atividade prazerosa',
      exercicios: ['Dança, esporte coletivo, trilha ou yoga', 'Qualquer atividade de que goste por 45min+', 'Domingo: descanso e recuperação completa'],
    },
  ],
};

const SEMANAS = [
  { n: 'Semana 1', t: 'adaptação — inicie gradualmente, beba 2,5L de água/dia' },
  { n: 'Semana 2', t: 'ajuste — observe saciedade e energia, adapte porções se necessário' },
  { n: 'Semana 3', t: 'consistência — varie as fontes de proteína, mantenha o ritmo' },
  { n: 'Semana 4', t: 'consolidação — avalie peso e medidas, planeje o próximo ciclo' },
];

const MES_DESCS = [
  'Adaptação metabólica — seu corpo ajusta ao novo protocolo alimentar e de treino',
  'Primeiros resultados visíveis — energia, disposição e composição começam a mudar',
  'Consistência consolidada — melhora perceptível na composição corporal',
  'Intensificação — aumento de carga ou volume de treino para novo estímulo',
  'Refinamento — ajuste fino de dieta e treino para maximizar o resultado',
  'Resultado consolidado — hora de reavaliar e planejar o próximo ciclo',
];

const OBJ_LABEL = {
  emagrecer: 'emagrecimento',
  ganhar:    'ganho de massa',
  definir:   'definição',
  manter:    'manutenção',
};

// ── Helpers de cálculo ────────────────────────
const calcTMB = (peso, altura, idade, sexo) =>
  sexo === 'M'
    ? 88.36 + 13.4 * peso + 4.8 * altura - 5.7 * idade
    : 447.6 +  9.2 * peso + 3.1 * altura - 4.3 * idade;

const calcMeta = (tdee, obj) => {
  if (obj === 'emagrecer') return Math.round(tdee - 500);
  if (obj === 'ganhar')    return Math.round(tdee + 300);
  return Math.round(tdee);
};

const calcIMC = (peso, altura) => (peso / ((altura / 100) ** 2)).toFixed(1);

const kgPorMes = (obj, tdee, meta) => {
  if (obj === 'emagrecer') return (tdee - meta) * 30 / 7700;
  if (obj === 'ganhar')    return 0.8;
  return 0;
};

const pesoEstimado = (pesoInicial, obj, tdee, meta, mes) => {
  const delta = kgPorMes(obj, tdee, meta) * mes;
  if (obj === 'emagrecer') return Math.max(pesoInicial - delta, pesoInicial * 0.82).toFixed(1);
  if (obj === 'ganhar')    return (pesoInicial + delta).toFixed(1);
  return pesoInicial.toFixed(1);
};

// ── Ícone relâmpago ───────────────────────────
const IconBolt = () => (
  <svg viewBox="0 0 24 24">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

// ── Logo ──────────────────────────────────────
const Logo = () => (
  <div className="logo">
    <div className="logo-icon">
      <IconBolt />
    </div>
    <div>
      <div className="logo-name">FitPlan Pro</div>
      <div className="logo-tag">seu plano de dieta e treino personalizado</div>
    </div>
  </div>
);

// ── Formulário ────────────────────────────────
const Formulario = ({ onSubmit }) => {
  const [form, setForm] = useState({
    nome: '', idade: '', sexo: 'F', peso: '', altura: '',
    obj: 'emagrecer', ativ: '1.55', rest: '',
  });
  const [erro, setErro] = useState('');

  const set = (campo) => (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));

  const handleSubmit = () => {
    if (!form.nome || !form.idade || !form.peso || !form.altura) {
      setErro('Preencha todos os campos antes de continuar.');
      return;
    }
    setErro('');
    onSubmit(form);
  };

  return (
    <div className="card reveal">
      <div className="sec-title">seus dados</div>

      <div className="field">
        <label>nome completo</label>
        <input type="text" placeholder="ex: Maria Silva" value={form.nome} onChange={set('nome')} />
      </div>

      <div className="grid2">
        <div className="field">
          <label>idade</label>
          <input type="number" placeholder="ex: 28" min="15" max="80" value={form.idade} onChange={set('idade')} />
        </div>
        <div className="field">
          <label>sexo</label>
          <select value={form.sexo} onChange={set('sexo')}>
            <option value="F">feminino</option>
            <option value="M">masculino</option>
          </select>
        </div>
        <div className="field">
          <label>peso (kg)</label>
          <input type="number" placeholder="ex: 70" value={form.peso} onChange={set('peso')} />
        </div>
        <div className="field">
          <label>altura (cm)</label>
          <input type="number" placeholder="ex: 165" value={form.altura} onChange={set('altura')} />
        </div>
        <div className="field">
          <label>objetivo</label>
          <select value={form.obj} onChange={set('obj')}>
            <option value="emagrecer">emagrecer</option>
            <option value="ganhar">ganhar massa muscular</option>
            <option value="definir">definir / tonificar</option>
            <option value="manter">manter o peso</option>
          </select>
        </div>
        <div className="field">
          <label>nível de atividade</label>
          <select value={form.ativ} onChange={set('ativ')}>
            <option value="1.2">sedentário</option>
            <option value="1.375">levemente ativo</option>
            <option value="1.55">moderadamente ativo</option>
            <option value="1.725">muito ativo</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label>restrição alimentar</label>
        <select value={form.rest} onChange={set('rest')}>
          <option value="">nenhuma</option>
          <option value="vegetariano">vegetariano</option>
          <option value="vegano">vegano</option>
          <option value="semgluten">sem glúten</option>
          <option value="semlactose">sem lactose</option>
        </select>
      </div>

      {erro && <div className="error-msg">{erro}</div>}

      <button className="btn-main" onClick={handleSubmit}>
        gerar meu plano personalizado
      </button>
    </div>
  );
};

// ── Card de perfil + stats ────────────────────
const PerfilCard = ({ nome, idade, peso, altura, obj, tdee, meta, imc }) => {
  const inicial = nome.trim()[0]?.toUpperCase() ?? '?';
  const deficit = Math.max(0, tdee - meta);

  return (
    <div className="card reveal delay-1">
      <div className="profile-row">
        <div className="avatar">{inicial}</div>
        <div style={{ flex: 1 }}>
          <div className="profile-name">{nome}</div>
          <div className="profile-info">{idade} anos · {peso} kg · {altura} cm · IMC {imc}</div>
        </div>
        <span className="badge badge-green">{OBJ_LABEL[obj]}</span>
      </div>
      <div className="stats-row">
        <div className="stat-box">
          <div className="stat-val">{tdee}</div>
          <div className="stat-lbl">kcal gasto/dia</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{meta}</div>
          <div className="stat-lbl">kcal meta/dia</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{deficit > 0 ? `-${deficit}` : imc}</div>
          <div className="stat-lbl">{deficit > 0 ? 'déficit kcal' : 'IMC atual'}</div>
        </div>
      </div>
    </div>
  );
};

// ── Card de dieta ─────────────────────────────
const DietaCard = ({ obj, meta, tdee }) => {
  const rf = REFEICOES[obj];
  const total = rf.reduce((acc, r) => acc + r.k, 0);
  const deficit = Math.max(0, tdee - meta);

  return (
    <div className="card reveal delay-2">
      <div className="sec-title">dieta de 30 dias</div>
      <div className="intro-text">
        Plano com ~{meta} kcal/dia em {rf.length} refeições · total estimado: {total} kcal
        {deficit > 0 && ` · déficit diário: ${deficit} kcal`}
      </div>

      {SEMANAS.map((s) => (
        <div key={s.n}>
          <div className="semana-sep">
            <span className="badge badge-blue">{s.n}</span>
            <span className="semana-note">{s.t}</span>
            <div className="semana-sep-line" />
          </div>
          {rf.map((r) => (
            <div className="meal" key={r.h}>
              <div>
                <div className="meal-name">{r.h}</div>
                <div className="meal-desc">{r.d}</div>
              </div>
              <div className="meal-kcal">{r.k} kcal</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

// ── Card de treino ────────────────────────────
const TreinoCard = ({ obj }) => {
  const lista = TREINOS[obj];
  const [ativo, setAtivo] = useState(0);
  const t = lista[ativo];

  return (
    <div className="card reveal delay-3">
      <div className="sec-title">plano de treino semanal</div>
      <div className="tabs">
        {lista.map((item, i) => (
          <button
            key={item.label}
            className={`tab-btn${ativo === i ? ' active' : ''}`}
            onClick={() => setAtivo(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="treino-header">
        <span className="badge badge-green">{t.dias}</span>
        <span className="badge badge-amber">{t.foco}</span>
      </div>
      {t.exercicios.map((ex) => (
        <div className="ex-item" key={ex}>
          <div className="ex-dot" />
          {ex}
        </div>
      ))}
    </div>
  );
};

// ── Card de 6 meses ───────────────────────────
const MesesCard = ({ obj, peso, tdee, meta }) => {
  const pcts = [15, 30, 45, 60, 78, 100];

  return (
    <div className="card reveal delay-4">
      <div className="sec-title">evolução — plano de 6 meses</div>
      {MES_DESCS.map((desc, i) => {
        const n = i + 1;
        const est = pesoEstimado(parseFloat(peso), obj, tdee, meta, n);
        return (
          <div className="mes" key={n}>
            <div className="mes-top">
              <span className="mes-label">mês {n}</span>
              <span className="mes-peso">~{est} kg</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pcts[i]}%` }} />
            </div>
            <div className="mes-desc">{desc}</div>
          </div>
        );
      })}
    </div>
  );
};

// ── Tela de resultado ─────────────────────────
const Resultado = ({ dados, onReset }) => {
  const { nome, idade, sexo, peso, altura, obj, ativ } = dados;
  const tmb  = calcTMB(parseFloat(peso), parseFloat(altura), parseInt(idade), sexo);
  const tdee = Math.round(tmb * parseFloat(ativ));
  const meta = calcMeta(tdee, obj);
  const imc  = calcIMC(parseFloat(peso), parseFloat(altura));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <PerfilCard
        nome={nome} idade={idade} peso={peso} altura={altura}
        obj={obj} tdee={tdee} meta={meta} imc={imc}
      />
      <div className="shimmer-line" />
      <DietaCard obj={obj} meta={meta} tdee={tdee} />
      <div className="shimmer-line" />
      <TreinoCard obj={obj} />
      <div className="shimmer-line" />
      <MesesCard obj={obj} peso={peso} tdee={tdee} meta={meta} />
      <div className="footer-note">
        este plano é orientativo — consulte sempre um nutricionista<br />e educador físico certificado antes de iniciar
      </div>
      <div style={{ textAlign: 'center', paddingBottom: '1rem' }}>
        <button className="btn-ghost" onClick={onReset}>gerar novo plano</button>
      </div>
    </>
  );
};

// ── App principal ─────────────────────────────
const App = () => {
  const [dados, setDados] = useState(null);

  const handleSubmit = (form) => setDados(form);
  const handleReset  = () => setDados(null);

  return (
    <>
      <div className="glow-orb" />
      <div className="wrap">
        <Logo />
        {dados === null
          ? <Formulario onSubmit={handleSubmit} />
          : <Resultado dados={dados} onReset={handleReset} />
        }
      </div>
    </>
  );
};

// ── Mount ─────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
