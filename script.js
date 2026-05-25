// Menu mobile
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav__links');
menuBtn?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Counters
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const dur = 1600; const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.floor(p * target) + (target === 100 ? '%' : '%');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// QUIZ
const questions = [
  {
    q: 'Qual prática agrícola ajuda a conservar o solo?',
    options: ['Queimadas anuais', 'Plantio direto e rotação de culturas', 'Monocultura sem pausa', 'Desmatamento total'],
    correct: 1,
    fb: 'Isso! Plantio direto mantém o solo coberto e mais fértil.'
  },
  {
    q: 'O que são matas ciliares?',
    options: ['Florestas plantadas para madeira', 'Vegetação nas margens dos rios', 'Pastagens de gado', 'Campos de soja'],
    correct: 1,
    fb: 'Correto! Elas protegem rios e nascentes da erosão.'
  },
  {
    q: 'Como a tecnologia ajuda o agro sustentável?',
    options: ['Aumentando o uso de agrotóxicos', 'Com drones e sensores que reduzem desperdícios', 'Substituindo florestas por máquinas', 'Eliminando o agricultor'],
    correct: 1,
    fb: 'Exato! Agricultura de precisão usa só o necessário.'
  },
  {
    q: 'Qual atitude do dia a dia ajuda o planeta?',
    options: ['Desperdiçar comida', 'Consumir produtos locais e da estação', 'Jogar lixo no rio', 'Deixar torneira aberta'],
    correct: 1,
    fb: 'Perfeito! Consumo consciente fortalece o produtor local.'
  },
  {
    q: 'O equilíbrio entre produção e meio ambiente é:',
    options: ['Impossível', 'Apenas teórico', 'Necessário e possível', 'Coisa do passado'],
    correct: 2,
    fb: 'É isso! Agro forte só existe com natureza viva.'
  }
];

let current = 0, score = 0;
const qText = document.getElementById('q-text');
const qOptions = document.getElementById('q-options');
const qFeedback = document.getElementById('q-feedback');
const qNext = document.getElementById('q-next');
const qResult = document.getElementById('q-result');
const scoreText = document.getElementById('score-text');
const bar = document.getElementById('bar');

function startQuiz() {
  current = 0; score = 0;
  qResult.hidden = true;
  document.getElementById('quiz-box').querySelector('.quiz__progress').style.display = '';
  renderQ();
}

function renderQ() {
  qText.style.display = '';
  qOptions.style.display = '';
  qFeedback.textContent = '';
  qNext.hidden = true;
  const q = questions[current];
  qText.textContent = `${current + 1}. ${q.q}`;
  qOptions.innerHTML = '';
  bar.style.width = `${(current / questions.length) * 100}%`;
  q.options.forEach((opt, i) => {
    const b = document.createElement('button');
    b.textContent = opt;
    b.onclick = () => answer(i, b);
    qOptions.appendChild(b);
  });
}

function answer(i, btn) {
  const q = questions[current];
  [...qOptions.children].forEach(b => b.disabled = true);
  if (i === q.correct) {
    btn.classList.add('correct');
    score++;
    qFeedback.textContent = q.fb;
  } else {
    btn.classList.add('wrong');
    qOptions.children[q.correct].classList.add('correct');
    qFeedback.textContent = 'A resposta certa está destacada em verde.';
  }
  qNext.hidden = false;
  qNext.textContent = current === questions.length - 1 ? 'Ver resultado 🌱' : 'Próxima →';
}

qNext.onclick = () => {
  current++;
  if (current >= questions.length) {
    bar.style.width = '100%';
    qText.style.display = 'none';
    qOptions.style.display = 'none';
    qFeedback.textContent = '';
    qNext.hidden = true;
    qResult.hidden = false;
    let msg;
    if (score === questions.length) msg = `🏆 Incrível! Você acertou todas (${score}/${questions.length}). Você é um verdadeiro agente do agro sustentável!`;
    else if (score >= 3) msg = `🌿 Muito bem! Você acertou ${score} de ${questions.length}. Continue aprendendo sobre o campo!`;
    else msg = `🌱 Você acertou ${score} de ${questions.length}. Vamos plantar mais conhecimento juntos!`;
    scoreText.textContent = msg;
  } else renderQ();
};

startQuiz();

// FORM
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('form-ok').hidden = false;
  e.target.reset();
  setTimeout(() => document.getElementById('form-ok').hidden = true, 4000);
});
