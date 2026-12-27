const projects = [
  {
    name: 'SmartMine', repo: 'SmartMine-Edge-AI-CPS', image: 'mine', field: 'Predictive maintenance',
    summary: 'How does a maintenance alert change a mine’s dispatch plan?',
    detail: 'I connected equipment monitoring to a fleet simulator so I could explore what happens when a vehicle needs maintenance. The project uses offline data and includes a test suite that runs without private datasets or model files.',
    tools: ['Python','Django','FastAPI','SimPy']
  },
  {
    name: 'AI Executive Simulator', repo: 'AI-Executive-Simulator', image: 'board', field: 'Multi-agent systems', agent: true,
    summary: 'Six AI reviewers debate the strengths and risks of a product idea.',
    detail: 'Pitch a product and compare the priorities of a CFO, CTO, customer and three other reviewers. LangGraph collects their independent assessments before a final agent recommends approval, revision or rejection. PostgreSQL keeps previous sessions available for comparison.',
    tools: ['LangGraph','Gemini','PostgreSQL','React']
  },
  {
    name: 'AquaGuardian', repo: 'SIH2026-AquaGuardian', image: 'sea', field: 'Geospatial simulation', agent: true,
    summary: 'An interactive maritime simulation with maps and multilingual responses.',
    detail: 'Choose a point on the map and compare scenarios for different vessels. The simulator evaluates wave height, wind and distance to a boundary before generating an explanation. This prototype uses simulated conditions and is for demonstration only.',
    tools: ['LangGraph','FastAPI','React','Leaflet']
  },
  {
    name: 'Personal Inflation Predictor', repo: 'Personal-Inflation-Pressure-Predictor-PIPP-', image: 'budget', field: 'Explainable ML',
    summary: 'Explore how spending patterns shape a household’s inflation estimate.',
    detail: 'Two households can earn the same income and have very different budgets. I used synthetic data to train a model on spending as a share of income. The dashboard compares savings scenarios and shows which features influenced the result.',
    tools: ['XGBoost','SHAP','FastAPI','Chart.js'],
    demo: 'https://personal-inflation-pressure-predictor.onrender.com/ui/'
  },
  {
    name: 'Healthcare Risk Stratification', repo: 'Multi-Class-Healthcare-Risk-Stratification-System', image: 'health', field: 'Classification',
    summary: 'A comparison of five classifiers across four risk categories.',
    detail: 'In this educational notebook, I compare how often each model identifies cases in each risk category. LIME explains individual predictions, and SHAP summarizes how the decision tree uses the eight input features. The models have not been validated for clinical use.',
    tools: ['scikit-learn','TensorFlow','LIME','SHAP']
  },
  {
    name: 'Multi-Platform AI Assistant', repo: 'Multi-Platform-Ai-Assistant', image: 'chat', field: 'Conversational AI', agent: true,
    summary: 'A Gemini assistant for Discord and Telegram with document retrieval.',
    detail: 'The same Python backend handles text, images, audio and PDFs on both platforms. Each account has its own MySQL message history. For text prompts, the assistant searches a Chroma collection for relevant document excerpts before responding.',
    tools: ['Python','Gemini','MySQL','ChromaDB']
  }
];

const grid = document.querySelector('.grid');
const modal = document.querySelector('dialog');
const filters = document.querySelectorAll('.filters button');
const arrow = '<svg aria-hidden="true"><use href="#out"/></svg>';

projects.forEach(p => {
  const card = document.createElement('button');
  card.className = 'card';
  card.setAttribute('aria-haspopup', 'dialog');
  card.innerHTML = `<span class="art"><img src="assets/${p.image}.webp" alt=""></span>
    <span class="category">${p.field}</span><span class="title">${p.name}${arrow}</span>
    <span class="desc">${p.summary}</span>`;
  card.onclick = () => {
    document.querySelector('#detail').innerHTML = `
      <img src="assets/${p.image}.webp" alt="">
      <div class="copy"><span class="category">${p.field}</span>
      <h2 id="title">${p.name}</h2><p>${p.detail}</p>
      <div class="tags">${p.tools.map(t => '<span class="tag">'+t+'</span>').join('')}</div>
      <div class="links"><a class="cta" href="https://github.com/tx-zendr/${p.repo}">View code ${arrow}</a>
      ${p.demo ? '<a href="'+p.demo+'">Live demo ↗</a>' : ''}</div></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  };
  grid.append(card);
});
modal.onclick = e => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  }
};
filters.forEach((button, index) => button.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  projects.forEach((p,i) => grid.children[i].hidden = index !== 0 && Boolean(p.agent) !== (index === 2));
  document.querySelector('sup').textContent = String(grid.querySelectorAll(':not([hidden]).card').length).padStart(2,'0');
});
