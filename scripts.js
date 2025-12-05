/* NextCode Pro Logic - Consolidado com User Stories */

// --- Estado Global Simulado (Mock Database) ---
const UID = 'demo_user';
const COURSES_KEY = 'nc_courses';
const PROG_PREFIX = 'nc_progress_';
const RANK_KEY = 'nc_ranking';
const FAQ_KEY = 'nc_faq';
const USERS_KEY = 'nc_users';
const WEEK_KEY = 'nc_weekly_' + UID;

// --- Utility storage ---
function storeGet(k, fallback = null){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch(e){ return fallback; } }
function storeSet(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }

// --- UI Helpers ---
function toast(msg){
  const el = document.createElement('div');
  el.className = 'card';
  el.style.position = 'fixed'; el.style.right = '20px'; el.style.bottom = '20px'; 
  el.style.zIndex = 300; el.style.background = '#1a0b2e'; el.style.border = '1px solid #C03CFF';
  el.innerHTML = `<i class="fa-solid fa-info-circle"></i> ${msg}`;
  document.body.appendChild(el);
  setTimeout(()=>{ el.style.transition='opacity 0.5s'; el.style.opacity='0'; setTimeout(()=>el.remove(),500); }, 3000);
}

function showModal(title, html, onConfirm){
  const root = document.getElementById('modal-root');
  root.innerHTML = `
  <div class="modal-backdrop" onclick="closeModal()">
    <div class="modal" onclick="event.stopPropagation()">
      <h3 style="margin-top:0">${title}</h3>
      <div>${html}</div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px">
        <button class="btn btn-primary small" onclick="closeModal()">Cancelar</button>
        ${onConfirm ? '<button class="btn btn-primary" id="modalConfirm">Confirmar</button>' : ''}
      </div>
    </div>
  </div>`;
  if(onConfirm){ document.getElementById('modalConfirm').addEventListener('click',()=>{ onConfirm(); closeModal(); }) }
}
function closeModal(){ document.getElementById('modal-root').innerHTML = ''; }

// --- Data Seeding (US 1, 6, 9) ---
function seedData(){
  if(!storeGet(COURSES_KEY)){
    const courses = [
      // ----------------------------------------------------
      // CURSOS EXISTENTES (Atualizados com 'icon' property)
      // ----------------------------------------------------
      { 
        id:'c-js-01', title:'JavaScript Mastery', description:'Domine a linguagem da web, do zero ao DOM.', status:'published', category:'Frontend', icon:'js', level: 'Avançado', duration: '12h',
        lessons:[
          {id:'js-1', title:'O que é JavaScript?', type:'text', content:'<p>JavaScript é uma linguagem de programação interpretada...</p>'},
          {id:'js-2', title:'Variáveis e Constantes', type:'code', content:'const pi = 3.14;\nlet nome = "Dev";'},
          {id:'js-3', title:'Quiz Lógica', type:'exercise', exercise:{question:'Qual o resultado de "5" + 2 no JavaScript?', choices:[{id:'a',text:'7'},{id:'b',text:'"52"'},{id:'c',text:'Erro'}], answer:'b', explanation:'O operador + em JS prioriza a concatenação quando encontra uma string. Logo, "5" + 2 resulta em "52".'}}
        ]
      },
      { id:'c-py-01', title:'Python Data Science', description:'Análise de dados e automação com Python.', status:'published', category:'Dados', icon:'python', level: 'Intermediário', duration: '18h',
        lessons:[ {id:'py-1', title:'Instalação', type:'text', content:'<p>Instalando Anaconda e Jupyter...</p>'} ]
      },
      { id:'c-react-01', title:'React.js Hooks', description:'Fundamentos e uso de Hooks modernos.', status:'published', category:'Frontend', icon:'react', level: 'Iniciante', duration: '6h',
        lessons:[ {id:'r-1', title:'Introdução ao JSX', type:'text', content:'<p>JSX é uma sintaxe de extensão para JavaScript.</p>'} ]
      },
      { id:'c-node-01', title:'Node.js Backend', description:'Desenvolvimento de APIs REST com Node.', status:'published', category:'Backend', icon:'node-js', level: 'Avançado', duration: '20h', lessons:[ {id:'n-1', title:'Event Loop', type:'text', content:'<p>Entendendo o modelo assíncrono do Node.js.</p>'} ] },
      { id:'c-ts-01', title:'TypeScript Pro', description:'Tipagem estática para projetos escaláveis.', status:'published', category:'Frontend', icon:'typescript', level: 'Intermediário', duration: '8h', lessons:[ {id:'t-1', title:'Interfaces', type:'text', content:'<p>Como declarar interfaces no TypeScript.</p>'} ] },
      
      // ----------------------------------------------------
      // NOVOS CURSOS SOLICITADOS (com ícones de logo)
      // ----------------------------------------------------
      { id:'c-php-01', title:'PHP com Laravel', description:'Desenvolvimento Backend robusto e rápido com o framework Laravel.', status:'published', category:'Backend', icon:'php', level: 'Intermediário', duration: '15h', lessons:[ {id:'ph-1', title:'Rotas e Controllers', type:'text', content:'<p>Mapeamento de rotas e lógica de controllers.</p>'} ] },
      { id:'c-java-01', title:'Java Enterprise Edition', description:'Aplicações robustas e escaláveis, ideal para grandes sistemas.', status:'published', category:'Backend', icon:'java', level: 'Avançado', duration: '30h', lessons:[ {id:'jv-1', title:'Orientação a Objetos', type:'text', content:'<p>Introdução aos pilares da POO em Java.</p>'} ] },
      { id:'c-swift-01', title:'Swift para iOS', description:'Crie Apps nativas para iPhone/iPad utilizando Swift e Xcode.', status:'published', category:'Mobile', icon:'swift', level: 'Iniciante', duration: '10h', lessons:[ {id:'sw-1', title:'Introdução ao Swift', type:'text', content:'<p>Fundamentos da sintaxe da linguagem Swift.</p>'} ] },
      { id:'c-ruby-01', title:'Ruby on Rails', description:'Web development ágil e elegante com o poderoso framework Rails.', status:'published', category:'Backend', icon:'ruby', level: 'Intermediário', duration: '18h', lessons:[ {id:'rb-1', title:'O que é o Rails', type:'text', content:'<p>Conceitos de MVC e o Rails Way.</p>'} ] },
      { id:'c-cs-01', title:'C# .NET Core', description:'APIs REST e Microsserviços de alto desempenho com o ecossistema .NET.', status:'published', category:'Backend', icon:'terminal', level: 'Avançado', duration: '25h', lessons:[ {id:'cs-1', title:'Configuração do .NET', type:'text', content:'<p>Criando seu primeiro projeto .NET.</p>'} ] },
      { id:'c-go-01', title:'Go (Golang) Systems', description:'Concorrência, performance e sistemas distribuídos. Perfeito para infraestrutura.', status:'published', category:'Backend', icon:'code', level: 'Avançado', duration: '15h', lessons:[ {id:'go-1', title:'Goroutines', type:'text', content:'<p>Introdução à concorrência em Go.</p>'} ] },
    ];
    storeSet(COURSES_KEY, courses);
  }
  // Init other stores if empty
  if(!storeGet(RANK_KEY)) storeSet(RANK_KEY, [{userId:UID, name:'Você', points:400}, {userId:'bot1',name:'Alice',points:1200}, {userId:'bot2',name:'Bob',points:800}]);
  if(!storeGet(PROG_PREFIX + UID)) storeSet(PROG_PREFIX + UID, {'c-js-01': { lessonsCompleted: ['js-1'] }}); // Mock initial progress (US 3)
  if(!storeGet(USERS_KEY)) storeSet(USERS_KEY, {[UID]: {name: 'Aluno Demo', avatar: '', bio: 'Estudante de desenvolvimento web.'}});
  if(!storeGet(FAQ_KEY)) storeSet(FAQ_KEY, [
    {q: "Como faço para trocar de curso?", a: "Você pode se inscrever em quantos cursos quiser, não é necessário 'trocar'."},
    {q: "Meu progresso não está salvando.", a: "Verifique sua conexão com a internet. Se o problema persistir, entre em contato via formulário."}
  ]);
}

// --- SPA Navigation (US 1, 7, 9, 12, 13, 14, 15) ---
function navigate(event, id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if(target) target.classList.add('active');

  if(event && event.currentTarget) {
    document.querySelectorAll('.nav-menu li').forEach(li => li.classList.remove('active'));
    const li = event.currentTarget.closest('li');
    if(li) li.classList.add('active');
  }

  // Trigger Renders
  if(id === 'painel') renderDashboard();
  if(id === 'cursos') renderCourses('');
  if(id === 'mentor') renderIAMentor(); // Includes US 10 Report
  if(id === 'desempenho') renderPerformance(); // US 7, 11
  if(id === 'ranking') renderRanking(); // US 9
  if(id === 'certificados') loadCertificates(); // US 12
  if(id === 'suporte') renderSupport(); // US 13
  if(id === 'config') loadSettings(); // US 14

  // ========= NOVO: aba DESAFIOS =========
  if(id === 'desafios') renderDesafios();
}

// --- Dashboard Render (US 3, 11) ---
function renderDashboard() {
  const user = storeGet(USERS_KEY)[UID] || {};
  const rank = storeGet(RANK_KEY).find(x => x.userId === UID) || { points: 0 };
  
  // Mock Data for Dashboard Stats
  const activeCourses = getActiveCourses();
  const totalCourses = storeGet(COURSES_KEY).length;
  const totalLessons = storeGet(COURSES_KEY).reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = getCompletedLessonsCount();
  const globalRate = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  
  // Render Stats
  document.getElementById('dashXP').innerText = rank.points;
  document.getElementById('dashLevel').innerText = 'Lvl ' + (Math.floor(rank.points / 500) + 1);
  document.getElementById('dashStreak').innerText = '12'; // Mocked
  document.getElementById('dashActive').innerText = activeCourses.length;
  document.getElementById('dashRate').innerText = globalRate + '%';
  
  // Progress Circle (Mocked Level Progress)
  const lvlPct = (rank.points % 500) / 5;
  document.getElementById('dashLevelChart').style.setProperty('--pct', `${lvlPct * 3.6}deg`);
  
  // US 3: Cursos em Andamento
  const list = document.getElementById('inProgressList');
  list.innerHTML = '';
  if(activeCourses.length > 0) {
    activeCourses.forEach(c => {
      const pct = getPercentFor(UID, c.id);
      list.innerHTML += `
        <div class="card" style="padding:15px; width:300px; display:flex; justify-content:space-between; align-items:center">
          <div><strong>${c.title}</strong><br><small class="subtle">${pct}% concluído</small></div>
          <button class="btn btn-primary small" onclick="openCourse('${c.id}')"><i class="fa-solid fa-play"></i></button>
        </div>`;
    });
  } else {
    list.innerHTML = '<p class="subtle">Não há cursos em andamento. Comece um curso na aba "Cursos"!</p>';
  }

  // US 11: Gráfico de Atividade (Mocked)
  const activity = [30, 60, 45, 80, 20, 90, 50]; // Minutos
  const chartEl = document.getElementById('activityChart');
  chartEl.innerHTML = '';
  const maxVal = Math.max(...activity);
  const days = ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
  
  activity.forEach((val, idx) => {
    const h = (val / maxVal) * 100;
    const bar = document.createElement('div');
    bar.style.flex = '1';
    bar.style.background = 'var(--accent)';
    bar.style.opacity = idx === 5 ? '1' : '0.5';
    bar.style.borderRadius = '4px 4px 0 0';
    bar.style.height = `${h}%`;
    bar.style.position = 'relative';
    bar.title = `${val} min`;
    
    const lbl = document.createElement('div');
    lbl.innerText = days[idx];
    lbl.style.position = 'absolute';
    lbl.style.bottom = '-20px';
    lbl.style.width = '100%';
    lbl.style.textAlign = 'center';
    lbl.style.fontSize = '0.7rem';
    lbl.style.color = 'var(--text-muted)';
    
    bar.appendChild(lbl);
    chartEl.appendChild(bar);
  });
}

// --- Course & Lesson Logic (US 1, 2, 4, 6, 8) ---
function getProgressFor(u, cId){
  const all = storeGet(PROG_PREFIX+u, {});
  if(!all[cId]) all[cId] = { lessonsCompleted:[] };
  return all[cId];
}
function saveProgressFor(u, cId, data){
  const all = storeGet(PROG_PREFIX+u, {});
  all[cId] = data;
  storeSet(PROG_PREFIX+u, all);
}
function getPercentFor(u, cId){
  const c = storeGet(COURSES_KEY).find(x=>x.id===cId);
  const p = getProgressFor(u,cId);
  if(!c || !c.lessons || !c.lessons.length) return 0;
  return Math.round((p.lessonsCompleted.length / c.lessons.length)*100);
}
function getActiveCourses() {
    return storeGet(COURSES_KEY).filter(c => {
        const pct = getPercentFor(UID, c.id);
        return pct > 0 && pct < 100;
    });
}
function getCompletedLessonsCount() {
    let count = 0;
    const courses = storeGet(COURSES_KEY);
    courses.forEach(c => {
        count += getProgressFor(UID, c.id).lessonsCompleted.length;
    });
    return count;
}
function awardPoints(n){ const r=storeGet(RANK_KEY); const me=r.find(x=>x.userId===UID); if(me) me.points+=n; storeSet(RANK_KEY,r); }
// --- DESAFIOS (Nova Aba) ---
function renderDesafios() {
  const desafios = [
    {
      id: 'd-01',
      title: 'Gerador de Cumprimentos',
      description: 'Escreva um algoritmo que gere uma saudação personalizada.',
      xp: 50,
      icon: 'fa-message'
    },
    {
      id: 'd-02',
      title: 'Ensinando com Tartarugas',
      description: 'Use gráficos estilo Turtle para criar desenhos geométricos.',
      xp: 80,
      icon: 'fa-paintbrush'
    },
    {
      id: 'd-03',
      title: 'Conversor de Expressões',
      description: 'Converta infix → posfix (RPN) usando pilhas.',
      xp: 120,
      icon: 'fa-shuffle'
    },
    {
      id: 'd-04',
      title: 'Porta da Fortuna',
      description: 'Resolva o problema da troca de portas (Monty Hall).',
      xp: 100,
      icon: 'fa-door-open'
    }
  ];

  const grid = document.getElementById('desafiosGrid');
  if(!grid) return;
  grid.innerHTML = '';

  desafios.forEach(d => {
    const el = document.createElement('div');
    el.className = 'card course-card-lg';

    el.innerHTML = `
      <div class="course-thumb" style="color:var(--highlight); border-color:var(--highlight)">
        <i class="fa-solid ${d.icon}" style="font-size:3rem"></i>
      </div>

      <div style="padding:16px; display:flex; flex-direction:column; height:100%">
        <h3 style="margin:0 0 8px 0">${d.title}</h3>
        <p class="subtle" style="font-size:0.85rem; margin-bottom:12px">${d.description}</p>

        <div style="margin-top:auto">
          <strong style="color:var(--success)">Reward: +${d.xp} XP</strong>
          <button class="btn btn-primary" style="width:100%; margin-top:12px"
            onclick="completarDesafio('${d.id}', ${d.xp})">
            Tentar Desafio
          </button>
        </div>
      </div>
    `;

    grid.appendChild(el);
  });
}

function completarDesafio(id, xp) {
  awardPoints(xp);
  toast(`Desafio concluído! Você ganhou +${xp} XP.`);
}

// US 1 & 5: Render Courses and Filtering
function renderCourses(query=''){
  const courses = storeGet(COURSES_KEY,[]);
  const grid = document.getElementById('coursesGrid');
  grid.innerHTML = '';
  const q = query.toLowerCase();
  
  // Filter by title, description, or category (US 5)
  const filtered = courses.filter(c => 
    c.title.toLowerCase().includes(q) || 
    c.description.toLowerCase().includes(q) ||
    c.category.toLowerCase().includes(q)
  );
  
  document.getElementById('coursesCount').innerText = `${filtered.length} curso(s) encontrados. Filtrando por título, descrição ou categoria.`;
  
  if(filtered.length === 0) {
      grid.innerHTML = '<p class="subtle" style="grid-column: 1 / -1;">Nenhum conteúdo encontrado para o termo de busca.</p>';
      return;
  }
  
  filtered.forEach(c => {
      const pct = getPercentFor(UID, c.id);
      const el = document.createElement('div');
      el.className = 'card course-card-lg';
      el.onclick = () => openCourse(c.id);
      el.style.cursor = 'pointer';
      
      // LOGIC FOR ICONS (Brand vs Solid)
      let iconClass;
      let iconColor = c.category === 'Frontend' ? '#61dafb' : (c.category === 'Backend' ? '#68a063' : '#3776ab');
      
      if(['terminal', 'code'].includes(c.icon)){
          iconClass = `fa-solid fa-${c.icon}`; 
          iconColor = c.icon === 'terminal' ? '#999' : '#00add8';
      } else {
          iconClass = `fa-brands fa-${c.icon}`; 
          if (c.icon === 'php') iconColor = '#8892be';
          if (c.icon === 'java') iconColor = '#e07218';
          if (c.icon === 'swift') iconColor = '#ff6666';
          if (c.icon === 'ruby') iconColor = '#cc342d';
          if (c.icon === 'python') iconColor = '#3776ab';
      }

      el.innerHTML = `
        <div class="course-thumb" style="color:${iconColor}; border-color:${iconColor}">
           <i class="${iconClass}" style="font-size: 3.5rem"></i>
        </div>
        <div style="padding:16px; flex:1; display:flex; flex-direction:column">
          <div class="course-tags">
             <span class="tag pro">${c.level}</span>
             <span class="tag">${c.duration}</span>
          </div>
          <h3 style="margin:0 0 8px 0">${c.title}</h3>
          <p class="subtle" style="margin:0 0 16px 0; font-size:0.85rem">${c.description}</p>
          
          <div style="margin-top:auto">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.8rem">
              <span class="subtle">Progresso (US 1)</span>
              <strong>${pct}%</strong>
            </div>
            <div class="skill-track"><div class="skill-fill" style="width:${pct}%"></div></div>
            <button class="btn btn-primary" style="width:100%; margin-top:16px" onclick="event.stopPropagation(); openCourse('${c.id}')">
              ${pct > 0 ? 'Continuar' : 'Começar Agora'}
            </button>
          </div>
        </div>
      `;
      grid.appendChild(el);
  });
}
document.getElementById('searchCourse').addEventListener('input', (e) => renderCourses(e.target.value));

// US 1: Acessar detalhes do curso
function openCourse(courseId){
  const c = storeGet(COURSES_KEY).find(x => x.id === courseId);
  if(!c) return;
  
  document.getElementById('courseTitle').innerText = c.title;
  document.getElementById('courseDesc').innerText = c.description;
  
  const list = document.getElementById('lessonsList');
  list.innerHTML = '';
  const prog = getProgressFor(UID, courseId);
  
  c.lessons.forEach(l => {
    const isDone = prog.lessonsCompleted.includes(l.id);
    const item = document.createElement('div');
    item.className = 'lesson-item card' + (isDone ? ' completed' : '');
    item.style.padding = '14px'; 
    item.style.marginBottom = '8px'; 
    item.style.display='flex'; 
    item.style.justifyContent='space-between'; 
    item.style.alignItems='center';

    item.innerHTML = `
      <div>
        ${isDone ? '<i class="fa-solid fa-check-circle" style="color:var(--highlight)"></i>' : '<i class="fa-regular fa-circle"></i>'}
        <strong style="margin-left:8px">${l.title}</strong>
        <span class="subtle" style="font-size:0.8rem; margin-left:8px">(${l.type})</span>
      </div>
      <button class="btn btn-primary small" onclick="event.stopPropagation(); openLesson('${courseId}','${l.id}')">Acessar</button>
    `;
    list.appendChild(item);
  });
  
  const percent = getPercentFor(UID, c.id);
  document.getElementById('courseMeta').innerHTML = `
    <p class="subtle">Total de aulas: <strong>${c.lessons.length}</strong></p>
    <p class="subtle">Concluído: <strong>${percent}%</strong></p>
    <div class="skill-track"><div class="skill-fill" style="width:${percent}%"></div></div>
  `;
  
  navigate(null, 'courseDetails');
}

// US 2: Abrir Aula
let CURRENT = { courseId:null, lessonId:null, exercise: null };
function openLesson(cId, lId){
  const c = storeGet(COURSES_KEY).find(x=>x.id===cId);
  const l = c.lessons.find(x=>x.id===lId);
  CURRENT = { courseId:cId, lessonId:lId, exercise: l.exercise };
  
  document.getElementById('lessonTitle').innerText = l.title;
  document.getElementById('lessonSub').innerText = c.title;
  
  const content = document.getElementById('lessonContent');
  const exArea = document.getElementById('exerciseArea');
  exArea.innerHTML = '';

  if(l.type === 'code') {
    content.innerHTML = `<h4>Conteúdo da Aula (Código)</h4><pre style="background:#000;padding:15px;border-radius:8px;color:#0f0;font-family:monospace;overflow-x:auto">${l.content}</pre>`;
  } 
  else if(l.type === 'exercise') {
    content.innerHTML = `<h4>${l.title} (Exercício)</h4><p>Responda ao desafio abaixo (US 6):</p>`;
    renderExercise(l.exercise);
  } 
  else {
    content.innerHTML = `<h4>Conteúdo da Aula (Texto)</h4>${l.content}`;
  }
  
  document.getElementById('btnComplete').disabled = l.type === 'exercise';
  document.getElementById('btnSkip').style.display = 'none';

  navigate(null, 'lessonView');
}

// US 6: Renderizar Exercício
function renderExercise(ex){
  const div = document.createElement('div');
  div.id = 'quizContent';
  div.innerHTML = `<h4 style="margin-bottom:15px">${ex.question}</h4>`;
  ex.choices.forEach(ch => {
    div.innerHTML += `
      <label style="display:block; padding:10px; border:1px solid rgba(255,255,255,0.1); border-radius:8px; margin-bottom:8px; cursor:pointer">
        <input type="radio" name="quiz" value="${ch.id}"> ${ch.text}
      </label>
    `;
  });
  div.innerHTML += `<button class="btn btn-primary" style="margin-top:15px" onclick="checkExercise()">Verificar Resposta</button>`;
  document.getElementById('exerciseArea').appendChild(div);
}

// US 6 & 8: Verificar Exercício e Exibir Justificativa
function checkExercise(){
  if(!CURRENT.exercise) return;
  const ex = CURRENT.exercise;
  const sel = document.querySelector('input[name="quiz"]:checked');
  const quizContent = document.getElementById('quizContent');
  
  if(!sel) return toast('Selecione uma opção antes de verificar.');

  let feedbackHTML = `<h4 style="margin-top:0">Resultado:</h4>`;
  
  if(sel.value === ex.answer){
    feedbackHTML += `<p style="color:var(--success); font-weight:bold"><i class="fa-solid fa-check"></i> Correto!</p>`;
    markLessonCompleted(false);
  } else {
    feedbackHTML += `<p style="color:#ff5e00; font-weight:bold"><i class="fa-solid fa-xmark"></i> Incorreto.</p>`;
  }

  feedbackHTML += `
    <div style="background:rgba(255,255,255,0.05); padding:15px; border-radius:8px; margin-top:10px">
        <strong>Explicação:</strong> ${ex.explanation}
    </div>`;

  quizContent.innerHTML = feedbackHTML;
  document.getElementById('btnComplete').disabled = false;
  document.getElementById('btnSkip').style.display = 'inline-block';
}

// US 4: Marcar Aula Concluída
function markLessonCompleted(shouldNavigate = true){
  if(!CURRENT.courseId) return;
  const prog = getProgressFor(UID, CURRENT.courseId);

  if(!prog.lessonsCompleted.includes(CURRENT.lessonId)){
    prog.lessonsCompleted.push(CURRENT.lessonId);
    saveProgressFor(UID, CURRENT.courseId, prog);
    toast('Aula concluída! +10 pontos e progresso atualizado.');
    awardPoints(10);

    const c = storeGet(COURSES_KEY).find(x=>x.id===CURRENT.courseId);
    if(prog.lessonsCompleted.length === c.lessons.length) {
        toast(`Parabéns! Curso ${c.title} finalizado!`);
    }
  }
  if (shouldNavigate) navigate(null, 'courseDetails');
}

// US 8: Pular Feedback
function skipFeedback(){ navigate(null, 'courseDetails'); }
// --- IA Mentor (US 10) ---
function renderIAMentor(){
    const reportEl = document.getElementById('iaReport');
    const completed = getCompletedLessonsCount();
    const globalRate = completed > 0 ? (Math.min(9.5, 5.0 + completed * 0.1)).toFixed(1) : 5.0;

    reportEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center">
            <h3>Análise de Desempenho (US 10)</h3>
            <strong style="font-size:2rem; color:var(--highlight)">${globalRate}/10</strong>
        </div>
        <p class="subtle">Baseado no seu progresso recente (${completed} aulas concluídas).</p>
        <ul style="list-style:none; padding:0; margin-top:15px">
            <li><i class="fa-solid fa-star" style="color:var(--success)"></i> <strong>Pontos Fortes:</strong> Alta taxa de acerto em JavaScript.</li>
            <li><i class="fa-solid fa-triangle-exclamation" style="color:#ff5e00"></i> <strong>A Melhorar:</strong> Focar em exercícios de Python para subir o ranking.</li>
        </ul>
    `;
}

// --- Chat Logic ---
function handleChatEnter(e) { if(e.key === 'Enter') sendChat(); }
function sendChat() {
  const input = document.getElementById('chatInput');
  const txt = input.value.trim();
  if(!txt) return;

  addMsg(txt, 'user');
  input.value = '';

  setTimeout(() => {
    const responses = [
      "Interessante! Para resolver isso, tente usar uma função assíncrona.",
      "Você pode usar o método .map() para iterar sobre esse array.",
      "Flexbox seria ideal para alinhar esses elementos.",
      "O React usa o Virtual DOM para otimizar renderização."
    ];
    const rnd = Math.floor(Math.random() * responses.length);
    addMsg(responses[rnd], 'ai');
  }, 1200);
}
function addMsg(text, type) {
  const area = document.getElementById('chatHistory');
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.innerText = text;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

// --- Performance (US 7, 11) ---
function renderPerformance() {
  const totalLessons = storeGet(COURSES_KEY).reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = getCompletedLessonsCount();
  const globalRate = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const skills = [
    { name: 'JavaScript', pct: 85 },
    { name: 'Python', pct: 45 },
    { name: 'CSS/Layout', pct: 70 },
    { name: 'Java', pct: 20 }
  ];
  
  const area = document.getElementById('skillBarsArea');
  area.innerHTML = '';
  
  skills.forEach(s => {
    area.innerHTML += `
      <div class="skill-bar-container">
        <div class="skill-info"><strong>${s.name}</strong><span>${s.pct}%</span></div>
        <div class="skill-track"><div class="skill-fill" style="width:${s.pct}%"></div></div>
      </div>
    `;
  });

  document.getElementById('perfHours').innerText = '48h';
  document.getElementById('perfLessons').innerText = completedLessons;
  document.getElementById('perfAccuracy').innerText = '88%';
  document.getElementById('perfGlobal').innerText = globalRate + '%';
}

// --- Ranking (US 9) ---
function renderRanking(){
  const rank = storeGet(RANK_KEY).sort((a,b)=>b.points-a.points);
  const div = document.getElementById('rankingList'); 
  div.innerHTML = '';
  
  if(rank.length === 0) {
      div.innerHTML = '<p class="subtle">Nenhum dado disponível no ranking (US 9).</p>';
      return;
  }
  
  rank.forEach((r,i) => {
    div.innerHTML += `
      <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.05)">
        <div>#${i+1} <strong>${r.name}</strong></div>
        <div>${r.points} pts</div>
      </div>
    `;
  });
}

// --- Certificados (US 12) ---
function loadCertificates(){
  const courses = storeGet(COURSES_KEY);
  const list = document.getElementById('certsList');
  list.innerHTML = '';
  let hasCerts = false;
  
  courses.forEach(c => {
    const isComplete = getPercentFor(UID, c.id) === 100;
    if(isComplete) hasCerts = true;

    const btn = isComplete 
        ? `<button class="btn btn-primary small" onclick="toast('Baixando PDF de ${c.title}...')"><i class="fa-solid fa-download"></i> Baixar Certificado</button>`
        : `<span class="subtle">Em progresso (${getPercentFor(UID, c.id)}%)</span>`;

    list.innerHTML += `
      <div class="card" style="width:300px; padding:15px; display:flex; flex-direction:column; justify-content:space-between">
        <h4 style="margin:0">${c.title}</h4>
        <small class="subtle">${c.category}</small>
        <div style="margin-top:15px; text-align:right">${btn}</div>
      </div>
    `;
  });
  
  if(!hasCerts) {
      list.innerHTML = '<p class="subtle">Conclua um curso para gerar certificados.</p>';
  }
}

// --- Suporte (US 13) ---
function renderSupport(){
    renderFAQ(document.getElementById('faqSearch').value);
}
function renderFAQ(query){
    const faqs = storeGet(FAQ_KEY, []);
    const results = document.getElementById('faqResults');
    results.innerHTML = '';
    const q = query.toLowerCase();
    
    const filtered = faqs.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
    
    if(filtered.length === 0 && q) {
        results.innerHTML = `<p class="subtle">Nenhuma FAQ encontrada para "${query}".</p>`;
        return;
    }

    filtered.forEach(f => {
        results.innerHTML += `
            <details style="margin-bottom:10px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:5px">
                <summary style="font-weight:bold; cursor:pointer">${f.q}</summary>
                <p class="subtle" style="padding-left:10px">${f.a}</p>
            </details>
        `;
    });
}
function sendSupport(){ 
    const subject = document.getElementById('sup-subject').value;
    const message = document.getElementById('sup-message').value;

    if(!subject || !message) {
        toast('Erro: Preencha todos os campos.');
        return;
    }
    toast('Mensagem enviada com sucesso!');
    document.getElementById('supportForm').reset(); 
}

// --- Configurações (US 14) ---
function loadSettings(){
  const u = storeGet(USERS_KEY, {})[UID] || {};
  document.getElementById('cfgName').value = u.name || '';
  document.getElementById('cfgAvatar').value = u.avatar || '';
  document.getElementById('cfgBio').value = u.bio || '';
  document.getElementById('cfgSocial1').value = u.social1 || '';
  document.getElementById('cfgSocial2').value = u.social2 || '';
}
function saveSettings(){
  const u = storeGet(USERS_KEY, {});
  u[UID] = {
    name: document.getElementById('cfgName').value,
    avatar: document.getElementById('cfgAvatar').value,
    bio: document.getElementById('cfgBio').value,
    social1: document.getElementById('cfgSocial1').value,
    social2: document.getElementById('cfgSocial2').value,
  };
  storeSet(USERS_KEY, u);
  toast('Configurações salvas!');
}

// --- LOGOUT (US 15) ---

function confirmLogout() {
  const confirmar = confirm("Você realmente deseja sair da sua conta?");

  if (confirmar) {
    alert("Logout realizado com sucesso!");
    window.location.reload();  // ou redirecionamento, se quiser
  } else {
    alert("Retornando à página principal.");
  }
}


// ============================
// ABA DESAFIOS — JS INTERATIVO AVANÇADO
// ============================

document.addEventListener('DOMContentLoaded', () => {

  const desafioCards = document.querySelectorAll('.desafio-card');
  const xpTotalElem = document.getElementById('xp-total');
  const progressoFill = document.getElementById('progresso-fill');

  // Recupera XP do localStorage ou inicia em 0
  let xpTotal = parseInt(localStorage.getItem('nc_xp_total')) || 0;
  atualizarProgresso(true);

  // ----------------------
  // ATUALIZA BARRA DE PROGRESSO COM ANIMAÇÃO
  // ----------------------
  function atualizarProgresso(instant = false) {
    xpTotalElem.textContent = `${xpTotal} XP`;
    if (instant) {
      progressoFill.style.transition = 'none';
      progressoFill.style.width = `${Math.min(xpTotal, 100)}%`;
      setTimeout(() => progressoFill.style.transition = 'width 0.5s ease');
    } else {
      progressoFill.style.width = `${Math.min(xpTotal, 100)}%`;
    }
    localStorage.setItem('nc_xp_total', xpTotal);
  }

  // ----------------------
  // CRIAR MODAL INTERNO
  // ----------------------
  function criarModal(titulo, mensagem, onConfirm) {
    const overlay = document.createElement('div');
    overlay.classList.add('modal-overlay');

    const modal = document.createElement('div');
    modal.classList.add('modal');
    modal.innerHTML = `
      <h3>${titulo}</h3>
      <p>${mensagem}</p>
      <div class="modal-buttons">
        <button class="confirm-btn">Confirmar</button>
        <button class="cancel-btn">Cancelar</button>
      </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Confirmar
    modal.querySelector('.confirm-btn').addEventListener('click', () => {
      onConfirm();
      overlay.remove();
    });

    // Cancelar ou clique fora
    modal.querySelector('.cancel-btn').addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  }

  // ----------------------
  // EXPANDIR / RECOLHER CARD
  // ----------------------
  desafioCards.forEach(card => {
    const toggleBtn = card.querySelector('.toggle-btn');
    const fullDesc = card.querySelector('.challenge-full');

    toggleBtn.addEventListener('click', () => {
      const expanded = card.getAttribute('data-expanded') === 'true';
      card.setAttribute('data-expanded', !expanded);

      toggleBtn.innerHTML = expanded
        ? `<i class="fa-solid fa-chevron-down"></i> Ver mais`
        : `<i class="fa-solid fa-chevron-up"></i> Ver menos`;

      if (!expanded) {
        fullDesc.style.maxHeight = fullDesc.scrollHeight + 'px';
        fullDesc.style.opacity = 1;
      } else {
        fullDesc.style.maxHeight = '0';
        fullDesc.style.opacity = 0;
      }
    });
  });

  // ----------------------
  // UPLOAD DE ARQUIVO COM ANIMAÇÃO
  // ----------------------
  desafioCards.forEach(card => {
    const uploadBtn = card.querySelector('.upload-btn');
    const fileInput = card.querySelector('.file-input');
    const statusIcon = card.querySelector('.status-icons .icon');

    uploadBtn.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        statusIcon.textContent = '✅';
        statusIcon.classList.remove('not-sent');
        statusIcon.classList.add('sent');
        statusIcon.animate([
          { transform: 'scale(1)', opacity: 0 },
          { transform: 'scale(1.3)', opacity: 1 },
          { transform: 'scale(1)', opacity: 1 }
        ], { duration: 300 });
      }
    });

    const deleteBtn = card.querySelector('.delete-file-btn');
    deleteBtn.addEventListener('click', () => {
      fileInput.value = '';
      statusIcon.textContent = '📄';
      statusIcon.classList.remove('sent');
      statusIcon.classList.add('not-sent');
    });
  });

  // ----------------------
  // CONCLUIR DESAFIO COM MODAL E ANIMAÇÃO DE PROGRESSO
  // ----------------------
  desafioCards.forEach(card => {
    const finishBtn = card.querySelector('.finish-btn');
    const cardXP = parseInt(card.dataset.xp);
    const fileInput = card.querySelector('.file-input');

    finishBtn.addEventListener('click', () => {

      // Validação de arquivo
      if (!fileInput.files.length) {
        criarModal('Atenção', 'É necessário anexar um arquivo para concluir o desafio.', () => {});
        return;
      }

      // Modal de confirmação
      criarModal(
        'Confirmar Desafio',
        'Deseja realmente concluir este desafio?',
        () => {
          if (!card.classList.contains('completed')) {
            // Adiciona XP com animação suave
            const xpStart = xpTotal;
            const xpEnd = xpTotal + cardXP;
            const duration = 500;
            const step = 20;
            let elapsed = 0;

            function animarXP() {
              elapsed += step;
              const currentXP = Math.round(xpStart + (cardXP * (elapsed / duration)));
              xpTotal = Math.min(currentXP, xpEnd);
              atualizarProgresso(true);
              if (elapsed < duration) requestAnimationFrame(animarXP);
              else xpTotal = xpEnd;
            }
            animarXP();

            card.classList.add('completed');
            finishBtn.textContent = 'Desafio Concluído ✅';
            finishBtn.disabled = true;
            finishBtn.style.opacity = 0.8;
          }
        }
      );

    });
  });

});



// ============================
// ABA SOCIAL — JS NEXTCODE
// ============================

document.addEventListener('DOMContentLoaded', () => {

  const friendCards = document.querySelectorAll('.friend-card');

  // Criar container global de chats se não existir
  let chatContainer = document.querySelector('.friend-chat-container');
  if(!chatContainer){
    chatContainer = document.createElement('div');
    chatContainer.classList.add('friend-chat-container');
    document.body.appendChild(chatContainer);
  }

  // Modal genérico
  function criarModal(titulo, mensagem, onConfirm) {
    const overlay = document.createElement('div');
    overlay.classList.add('modal-overlay');
    const modal = document.createElement('div');
    modal.classList.add('modal');
    modal.innerHTML = `
      <h3>${titulo}</h3>
      <p>${mensagem}</p>
      <div class="modal-buttons">
        <button class="confirm-btn">Confirmar</button>
        <button class="cancel-btn">Cancelar</button>
      </div>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    modal.querySelector('.confirm-btn').addEventListener('click', () => {
      onConfirm();
      overlay.remove();
    });
    modal.querySelector('.cancel-btn').addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', e => { if(e.target===overlay) overlay.remove(); });
  }

  // Mini chat amigos
  function openFriendChat(friendName) {
    const chatId = `chatbox-${friendName.replace(/\s/g,'')}`;

    if(document.getElementById(chatId)) return;

    const chatbox = document.createElement('div');
    chatbox.classList.add('friend-chatbox');
    chatbox.id = chatId;
    chatbox.innerHTML = `
      <div class="chat-header">
        <span>${friendName}</span>
        <button class="close-chat">&times;</button>
      </div>
      <div class="chat-messages" id="chatMessages-${friendName.replace(/\s/g,'')}"></div>
      <div class="chat-input-area">
        <input type="text" placeholder="Digite uma mensagem..." id="chatInput-${friendName.replace(/\s/g,'')}">
        <button class="send-btn">Enviar</button>
      </div>
    `;

    chatContainer.appendChild(chatbox);

    const messages = document.getElementById(`chatMessages-${friendName.replace(/\s/g,'')}`);
    const input = document.getElementById(`chatInput-${friendName.replace(/\s/g,'')}`);
    const sendBtn = chatbox.querySelector('.send-btn');
    const closeBtn = chatbox.querySelector('.close-chat');

    function sendMessage() {
      const msg = input.value.trim();
      if(msg==='') return;
      const msgDiv = document.createElement('div');
      msgDiv.classList.add('chat-msg');
      msgDiv.textContent = msg;
      messages.appendChild(msgDiv);
      input.value='';
      messages.scrollTop = messages.scrollHeight;
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', e => { if(e.key==='Enter') sendMessage(); });
    closeBtn.addEventListener('click', () => chatbox.remove());
  }

  // Configura botões amigos
  friendCards.forEach(card => {
    const addBtn = card.querySelector('.add-btn');
    const blockBtn = card.querySelector('.block-btn');
    const unblockBtn = card.querySelector('.unblock-btn');
    const deleteBtn = card.querySelector('.delete-btn');
    const chatBtn = card.querySelector('.chat-btn');

    if(addBtn){
      addBtn.addEventListener('click', () => {
        addBtn.textContent = 'Solicitação enviada ✅';
        addBtn.disabled = true;
        addBtn.style.opacity = 0.8;
      });
    }

    if(blockBtn){
      blockBtn.addEventListener('click', () => {
        criarModal('Bloquear amigo','Deseja realmente bloquear este amigo?', ()=>{
          card.dataset.blocked='true';
          card.style.opacity=0.4;
          blockBtn.style.display='none';
          if(unblockBtn) unblockBtn.style.display='inline-flex';
        });
      });
    }

    if(unblockBtn){
      unblockBtn.addEventListener('click', ()=>{
        card.dataset.blocked='false';
        card.style.opacity=1;
        unblockBtn.style.display='none';
        if(blockBtn) blockBtn.style.display='inline-flex';
      });
    }

    if(deleteBtn){
      deleteBtn.addEventListener('click', ()=>{
        criarModal('Excluir amigo','Deseja realmente excluir este amigo?',()=>card.remove());
      });
    }

    if(chatBtn){
      chatBtn.addEventListener('click', ()=>{
        const friendName = card.querySelector('h4').textContent;
        openFriendChat(friendName);
      });
    }
  });

  // Criar Grupo
  const createGroupBtn = document.getElementById('createGroupBtn');
  const groupsList = document.getElementById('groupsList');
  const groupChatContainer = document.getElementById('groupChatContainer');
  const groupChatHistory = document.getElementById('groupChatHistory');
  const groupChatTitle = document.getElementById('groupChatTitle');

  createGroupBtn.addEventListener('click', () => {
    const groupName = prompt("Digite o nome da sala de estudos:");
    if(groupName){
      const groupCard = document.createElement('div');
      groupCard.classList.add('group-card');
      groupCard.innerHTML = `
        <h4>${groupName}</h4>
        <p class="subtle">1 membro</p>
        <button class="btn btn-secondary open-chat">Acessar Grupo</button>
      `;
      groupsList.appendChild(groupCard);

      groupCard.querySelector('.open-chat').addEventListener('click', ()=>{
        alert(`Redirecionando para o grupo: ${groupName} (implementação futura)`);
      });
    }
  });

  // Ajusta botões existentes
  document.querySelectorAll('.group-card .open-chat').forEach(btn=>{
    btn.textContent = 'Acessar Grupo';
    btn.addEventListener('click', ()=>{
      const groupName = btn.closest('.group-card').querySelector('h4').textContent;
      alert(`Redirecionando para o grupo: ${groupName} (implementação futura)`);
    });
  });

});
