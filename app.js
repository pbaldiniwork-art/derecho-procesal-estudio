/* ==========================================================================
   APP.JS - Prueba consolidada con 3-4 unidades al azar y diagnóstico final
   ========================================================================== */

const STATE = {
  session: null,         // sesión activa de prueba
  currentTab: 'flashcards'
};

/* === Cantidad de ítems por actividad === */
const TEST_SIZE = {
  flashcards: 16,
  quiz: 8,
  vf: 10,
  pretensiones: 6,
  timeline: 7
};

const ACTIVITY_META = {
  flashcards:  { title: '🃏 Tarjetas de repaso', hint: 'Sin puntuación. Tocá cada tarjeta para descubrir la definición.' },
  quiz:        { title: '🎯 Quiz · Opción múltiple', hint: 'Elegí una respuesta por pregunta. 3 puntos por acierto.' },
  vf:          { title: '⚖️ Verdadero o Falso', hint: 'Determiná si cada afirmación es correcta. 2 puntos por acierto.' },
  completar:   { title: '✏️ Completar los espacios en blanco', hint: 'Arrastrá o cliqueá las palabras del banco. 2 puntos por acierto.' },
  unir:        { title: '🔗 Asociá los pares', hint: 'Clic en un concepto y luego en su definición. Cada par correcto se pinta con un color. 2 puntos por par.' },
  pretensiones:{ title: '📊 Identificación de Pretensiones', hint: 'Identificá el tipo de relación entre las pretensiones. 3 puntos por acierto.' },
  linea:       { title: '🗺️ Ordenar cronológicamente', hint: 'Acomodá las tarjetas de más antigua a más reciente. 2 puntos por acierto.' },
  crucigrama:  { title: '🧩 Crucigrama de términos procesales', hint: 'Resolvé el crucigrama. 20 puntos al completarlo correctamente.' },
  diagnostico: { title: '📋 Diagnóstico de la prueba', hint: 'Tu rendimiento general.' }
};

/* Lista de actividades con puntuación (excluye flashcards y diagnóstico) */
const SCORED_ACTIVITIES = ['quiz', 'vf', 'completar', 'unir', 'pretensiones', 'linea', 'crucigrama'];

/* === Utilidades === */
function shuffle(arr){
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sample(arr, n){
  if (!arr || !arr.length) return [];
  if (n >= arr.length) return shuffle(arr);
  return shuffle(arr).slice(0, n);
}
function pickOne(arr){
  if (!arr || !arr.length) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}

/* === Init === */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('newTestBtn').addEventListener('click', startNewTest);
  document.getElementById('startTestBtn').addEventListener('click', startNewTest);
  bindTabs();
  showWelcome();
});

function showWelcome(){
  document.getElementById('welcomeScreen').style.display = 'flex';
  document.getElementById('testView').style.display = 'none';
  document.getElementById('sessionInfo').style.display = 'none';
}

function showTestView(){
  document.getElementById('welcomeScreen').style.display = 'none';
  document.getElementById('testView').style.display = 'block';
  document.getElementById('sessionInfo').style.display = 'flex';
}

/* === Generar nueva prueba === */
function startNewTest(){
  const allUnits = Object.keys(UNIDADES).map(Number);
  const numUnits = 3 + Math.floor(Math.random() * 2);  // 3 ó 4
  const units = sample(allUnits, numUnits).sort((a,b) => a-b);

  // Combinar contenido de las unidades elegidas
  const allFlashcards = units.flatMap(u => UNIDADES[u].flashcards || []);
  const allQuiz       = units.flatMap(u => UNIDADES[u].quiz || []);
  const allVF         = units.flatMap(u => UNIDADES[u].vf || []);
  const allCompletar  = units.flatMap(u => UNIDADES[u].completar || []);
  const allUnir       = units.flatMap(u => UNIDADES[u].unir || []);

  const quizSelected = sample(allQuiz, Math.min(TEST_SIZE.quiz, allQuiz.length))
    .map(q => {
      const indexed = q.opciones.map((opt, i) => ({ opt, isCorrect: i === q.correcta }));
      const shuffled = shuffle(indexed);
      return {
        pregunta: q.pregunta,
        opciones: shuffled.map(x => x.opt),
        correcta: shuffled.findIndex(x => x.isCorrect),
        explicacion: q.explicacion
      };
    });

  STATE.session = {
    units,
    startTime: Date.now(),
    combined: {
      flashcards:   sample(allFlashcards, TEST_SIZE.flashcards),
      quiz:         quizSelected,
      vf:           sample(allVF, Math.min(TEST_SIZE.vf, allVF.length)),
      completar:    sample(allCompletar, Math.min(3, allCompletar.length)),  // 2-3 textos
      unir:         pickOne(allUnir),
      pretensiones: sample(PRETENSIONES_GAME, TEST_SIZE.pretensiones),
      timeline:     sample(TIMELINE.map((it,i)=>({...it, originalOrder:i})), TEST_SIZE.timeline),
      crucigrama:   pickOne(CROSSWORDS)
    },
    results: {},                  // { actividad: { correct, total, points } }
    completedActivities: new Set()
  };

  // Mostrar nombre de las unidades
  const unitNames = units.map(u => `U${u}`).join(' · ');
  document.getElementById('sessionUnits').textContent = unitNames;
  document.title = `Prueba ${unitNames} · Derecho Procesal`;

  showTestView();

  // Resetear a la primera tab
  STATE.currentTab = 'flashcards';
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelector('.tab[data-tab="flashcards"]').classList.add('active');
  document.querySelectorAll('.content').forEach(c => c.classList.remove('active'));
  document.getElementById('content-flashcards').classList.add('active');

  // Limpiar todos los contenedores
  document.querySelectorAll('.content').forEach(c => c.innerHTML = '');

  renderActivity('flashcards');
  toast(`Nueva prueba: ${unitNames}`, 'success');
}

/* === Tabs === */
function bindTabs(){
  document.querySelectorAll('.tab').forEach(t => {
    t.onclick = () => {
      if (!STATE.session) { toast('Generá una prueba primero', 'error'); return; }
      document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      document.querySelectorAll('.content').forEach(c => c.classList.remove('active'));
      const tab = t.dataset.tab;
      document.getElementById(`content-${tab}`).classList.add('active');
      STATE.currentTab = tab;
      renderActivity(tab);
    };
  });
}

function renderActivity(tab){
  const container = document.getElementById(`content-${tab}`);
  const meta = ACTIVITY_META[tab];
  document.getElementById('activityTitle').textContent = meta.title;
  document.getElementById('activityHint').textContent = meta.hint;

  // Si ya se completó, mostrar la versión ya respondida (no volver a renderizar)
  if (STATE.session.completedActivities.has(tab)){
    // Ya tiene contenido renderizado: no tocar
    if (container.dataset.rendered === '1') return;
  }
  container.innerHTML = '';

  switch(tab){
    case 'flashcards':  renderFlashcards(container); break;
    case 'quiz':        renderQuiz(container); break;
    case 'vf':          renderVF(container); break;
    case 'completar':   renderCompletar(container); break;
    case 'unir':        renderUnir(container); break;
    case 'pretensiones':renderPretensiones(container); break;
    case 'linea':       renderLinea(container); break;
    case 'crucigrama':  renderCrucigrama(container); break;
    case 'diagnostico': renderDiagnostico(container); break;
  }
  container.dataset.rendered = '1';
}

/* === Toast === */
function toast(msg, type='success'){
  let el = document.querySelector('.toast');
  if (!el){ el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.className = `toast ${type} show`;
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2400);
}

/* === Helper: registrar resultado de actividad === */
function recordResult(activity, correct, total, points){
  STATE.session.results[activity] = { correct, total, points };
  STATE.session.completedActivities.add(activity);
  checkAllCompleted();
}

function checkAllCompleted(){
  const done = SCORED_ACTIVITIES.every(a => STATE.session.completedActivities.has(a));
  if (done){
    document.querySelector('.tab-final').classList.add('available');
    toast('¡Completaste todas las actividades! Mirá el diagnóstico.', 'success');
  }
}

/* ==========================================================================
   FLASHCARDS (sin puntuación)
   ========================================================================== */
function renderFlashcards(container){
  const cards = STATE.session.combined.flashcards;

  const intro = document.createElement('div');
  intro.className = 'card';
  intro.innerHTML = `<h3>🃏 Repaso libre</h3>
    <p>${cards.length} tarjetas combinadas de las unidades de esta prueba. <strong>No suman puntaje</strong>: usalas para repasar antes o después de las actividades evaluadas.</p>`;
  container.appendChild(intro);

  const grid = document.createElement('div');
  grid.className = 'flashcards-grid';
  cards.forEach((c, idx) => {
    const card = document.createElement('div');
    card.className = 'flashcard';
    card.innerHTML = `
      <div class="flashcard-inner">
        <div class="flashcard-face flashcard-front">
          <span class="flashcard-tag">${idx+1}/${cards.length}</span>
          ${c.front}
        </div>
        <div class="flashcard-face flashcard-back">${c.back}</div>
      </div>`;
    card.onclick = () => card.classList.toggle('flipped');
    grid.appendChild(card);
  });
  container.appendChild(grid);
}

/* ==========================================================================
   QUIZ (3 pts por acierto)
   ========================================================================== */
function renderQuiz(container){
  const preguntas = STATE.session.combined.quiz;
  if (!preguntas.length){
    container.innerHTML = `<div class="empty-state">Sin preguntas para estas unidades.</div>`;
    recordResult('quiz', 0, 0, 0); return;
  }

  const state = { answered: {}, correctCount: 0 };

  preguntas.forEach((q, idx) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.innerHTML = `
      <div class="q-text"><span class="q-num">${idx+1}.</span>${q.pregunta}</div>
      <div class="options"></div>
      <div class="feedback"></div>
    `;
    const opts = div.querySelector('.options');
    q.opciones.forEach((opt, i) => {
      const o = document.createElement('button');
      o.className = 'option';
      o.innerHTML = `<span class="bullet">${String.fromCharCode(65+i)}</span><span>${opt}</span>`;
      o.onclick = () => {
        if (state.answered[idx] !== undefined) return;
        state.answered[idx] = i;
        const correct = i === q.correcta;
        o.classList.add(correct?'correct':'incorrect');
        if (!correct) opts.children[q.correcta].classList.add('correct');
        else state.correctCount++;
        const fb = div.querySelector('.feedback');
        fb.textContent = q.explicacion;
        fb.classList.add('show', correct?'correct':'incorrect');
        [...opts.children].forEach(c => c.style.pointerEvents='none');
        if (Object.keys(state.answered).length === preguntas.length) finishQuiz();
      };
      opts.appendChild(o);
    });
    container.appendChild(div);
  });

  const resCard = document.createElement('div');
  resCard.className = 'card';
  resCard.id = 'quizResult';
  resCard.style.display = 'none';
  container.appendChild(resCard);

  function finishQuiz(){
    const total = preguntas.length;
    const pts = state.correctCount * 3;
    const pct = Math.round((state.correctCount/total)*100);
    resCard.style.display = 'block';
    resCard.innerHTML = `<h3>📊 Quiz finalizado: ${state.correctCount}/${total} (${pct}%) · +${pts} pts</h3>
      <p>${pct>=70?'¡Excelente! Dominás los conceptos.':pct>=50?'Vas bien, pero revisá lo fallado.':'Te conviene repasar antes de seguir.'}</p>`;
    recordResult('quiz', state.correctCount, total, pts);
  }
}

/* ==========================================================================
   V/F (2 pts por acierto)
   ========================================================================== */
function renderVF(container){
  const items = STATE.session.combined.vf;
  if (!items.length){
    container.innerHTML = `<div class="empty-state">Sin V/F para estas unidades.</div>`;
    recordResult('vf', 0, 0, 0); return;
  }

  const state = { answered: {}, correct: 0 };

  items.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'vf-item';
    div.innerHTML = `
      <div class="vf-text"><strong>${idx+1}.</strong> ${item.afirmacion}</div>
      <div class="vf-buttons">
        <button class="vf-btn" data-val="true">V</button>
        <button class="vf-btn" data-val="false">F</button>
      </div>
    `;
    const feedback = document.createElement('div');
    feedback.className = 'feedback';
    feedback.style.gridColumn = '1/-1';
    feedback.style.marginTop = '10px';

    div.querySelectorAll('.vf-btn').forEach(btn => {
      btn.onclick = () => {
        if (state.answered[idx] !== undefined) return;
        const val = btn.dataset.val === 'true';
        state.answered[idx] = val;
        const correct = val === item.respuesta;
        btn.classList.add(correct?'correct':'incorrect');
        if (!correct){
          const correctBtn = div.querySelector(`[data-val="${item.respuesta}"]`);
          correctBtn.classList.add('correct');
        } else state.correct++;
        feedback.textContent = item.explicacion;
        feedback.classList.add('show', correct?'correct':'incorrect');
        div.appendChild(feedback);
        if (Object.keys(state.answered).length === items.length){
          const pts = state.correct * 2;
          const result = document.createElement('div');
          result.className = 'card';
          result.innerHTML = `<h3>📊 V/F finalizado: ${state.correct}/${items.length} · +${pts} pts</h3>`;
          container.appendChild(result);
          recordResult('vf', state.correct, items.length, pts);
        }
      };
    });
    container.appendChild(div);
  });
}

/* ==========================================================================
   COMPLETAR (2 pts por acierto) - múltiples textos
   ========================================================================== */
function renderCompletar(container){
  const sets = STATE.session.combined.completar;
  if (!sets || !sets.length){
    container.innerHTML = `<div class="empty-state">Sin actividad de completar para estas unidades.</div>`;
    recordResult('completar', 0, 0, 0); return;
  }

  const intro = document.createElement('div');
  intro.className = 'card';
  intro.innerHTML = `<h3>✏️ Completá los espacios en blanco</h3>
    <p>${sets.length} texto${sets.length===1?'':'s'} con espacios para completar. Arrastrá o cliqueá las palabras del banco correspondiente.</p>`;
  container.appendChild(intro);

  // Tracking global
  const setStates = sets.map(set => ({
    set,
    textEl: null,
    bancoEl: null,
    btn: null,
    verificado: false,
    correct: 0
  }));

  function tryFinalize(){
    if (setStates.every(s => s.verificado)){
      const totalCorrect = setStates.reduce((a, s) => a + s.correct, 0);
      const totalQuestions = setStates.reduce((a, s) => a + s.set.respuestas.length, 0);
      const pts = totalCorrect * 2;
      const result = document.createElement('div');
      result.className = 'card';
      result.innerHTML = `<h3>📊 Completar finalizado: ${totalCorrect}/${totalQuestions} · +${pts} pts</h3>`;
      container.appendChild(result);
      recordResult('completar', totalCorrect, totalQuestions, pts);
    }
  }

  sets.forEach((set, sIdx) => {
    const { texto, respuestas, bancoExtra } = set;
    const banco = shuffle([...respuestas, ...(bancoExtra||[])]);

    // Wrapper de cada bloque
    const block = document.createElement('div');
    block.className = 'completar-block';

    const title = document.createElement('div');
    title.className = 'completar-title';
    title.textContent = `Texto ${sIdx+1} de ${sets.length}`;
    block.appendChild(title);

    const bancoEl = document.createElement('div');
    bancoEl.className = 'word-bank';
    banco.forEach(w => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = w;
      span.dataset.word = w;
      span.draggable = true;
      span.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', w); span.classList.add('dragging'); });
      span.addEventListener('dragend', () => span.classList.remove('dragging'));
      span.addEventListener('click', () => placeWordClick(w));
      bancoEl.appendChild(span);
    });
    block.appendChild(bancoEl);

    const textEl = document.createElement('div');
    textEl.className = 'fill-text';
    const parts = texto.split(/__(\d+)__/);
    parts.forEach(part => {
      if (/^\d+$/.test(part)){
        const blank = document.createElement('span');
        blank.className = 'blank';
        blank.dataset.idx = parseInt(part)-1;
        blank.textContent = '___';
        blank.addEventListener('dragover', e => e.preventDefault());
        blank.addEventListener('drop', e => {
          e.preventDefault();
          const w = e.dataTransfer.getData('text/plain');
          placeWord(blank, w);
        });
        blank.addEventListener('click', () => {
          if (blank.classList.contains('filled') && !blank.classList.contains('locked')){
            const w = blank.dataset.word;
            blank.textContent = '___';
            blank.classList.remove('filled','correct','incorrect');
            delete blank.dataset.word;
            const orig = [...bancoEl.children].find(c => c.dataset.word === w && c.classList.contains('used'));
            if (orig) orig.classList.remove('used');
          }
        });
        textEl.appendChild(blank);
      } else textEl.appendChild(document.createTextNode(part));
    });
    block.appendChild(textEl);

    const actions = document.createElement('div');
    actions.className = 'actions';
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.textContent = `Verificar texto ${sIdx+1}`;
    actions.appendChild(btn);
    block.appendChild(actions);
    container.appendChild(block);

    setStates[sIdx].textEl = textEl;
    setStates[sIdx].bancoEl = bancoEl;
    setStates[sIdx].btn = btn;

    function placeWord(blank, w){
      if (blank.classList.contains('locked')) return;
      if (blank.classList.contains('filled')){
        const oldW = blank.dataset.word;
        const oldEl = [...bancoEl.children].find(c => c.dataset.word === oldW && c.classList.contains('used'));
        if (oldEl) oldEl.classList.remove('used');
      }
      blank.textContent = w;
      blank.dataset.word = w;
      blank.classList.add('filled');
      blank.classList.remove('correct','incorrect');
      const wEl = [...bancoEl.children].find(c => c.dataset.word === w && !c.classList.contains('used'));
      if (wEl) wEl.classList.add('used');
    }
    function placeWordClick(w){
      const next = [...textEl.querySelectorAll('.blank')].find(b => !b.classList.contains('filled'));
      if (next) placeWord(next, w);
    }

    btn.onclick = () => {
      if (setStates[sIdx].verificado) return;
      let correct = 0;
      textEl.querySelectorAll('.blank').forEach(b => {
        const idx = parseInt(b.dataset.idx);
        const expected = respuestas[idx];
        const given = b.dataset.word || '';
        if (given.toLowerCase() === expected.toLowerCase()){ b.classList.add('correct'); b.classList.remove('incorrect'); correct++; }
        else { b.classList.add('incorrect'); b.classList.remove('correct'); }
        b.classList.add('locked');
      });
      btn.disabled = true;
      bancoEl.querySelectorAll('.word').forEach(w => w.style.pointerEvents = 'none');
      setStates[sIdx].verificado = true;
      setStates[sIdx].correct = correct;
      const partial = document.createElement('div');
      partial.className = 'completar-partial';
      partial.textContent = `${correct}/${respuestas.length} correctas en este texto`;
      block.appendChild(partial);
      tryFinalize();
    };
  });
}

/* ==========================================================================
   UNIR (2 pts por par correcto) - sistema de pareo por color
   ========================================================================== */
function renderUnir(container){
  const set = STATE.session.combined.unir;
  if (!set){
    container.innerHTML = `<div class="empty-state">Sin actividad de unir para estas unidades.</div>`;
    recordResult('unir', 0, 0, 0); return;
  }

  const intro = document.createElement('div');
  intro.className = 'card';
  intro.innerHTML = `<h3>🔗 Asociá los pares</h3>
    <p>Clic en un <strong>concepto</strong> (izquierda) y luego en su <strong>definición</strong> (derecha). Al acertar, ambos se pintan del mismo color con un número.</p>
    <div class="match-progress">
      <span id="matchProgressText">0 / ${set.length} pares</span>
      <div class="match-progress-bar"><div id="matchProgressFill" class="match-progress-fill"></div></div>
    </div>`;
  container.appendChild(intro);

  const wrap = document.createElement('div');
  wrap.className = 'match-grid';
  container.appendChild(wrap);

  // Mezclamos cada columna independientemente
  const conceptos = shuffle(set.map((m,i)=>({txt:m.concepto, pair:i})));
  const definiciones = shuffle(set.map((m,i)=>({txt:m.definicion, pair:i})));

  const colLeft = document.createElement('div');
  colLeft.className = 'match-col';
  const colRight = document.createElement('div');
  colRight.className = 'match-col';

  const colHeaderL = document.createElement('div');
  colHeaderL.className = 'match-col-header';
  colHeaderL.textContent = 'Conceptos';
  colLeft.appendChild(colHeaderL);

  const colHeaderR = document.createElement('div');
  colHeaderR.className = 'match-col-header';
  colHeaderR.textContent = 'Definiciones';
  colRight.appendChild(colHeaderR);

  conceptos.forEach(c => {
    const d = document.createElement('button');
    d.className = 'match-card';
    d.dataset.side = 'L'; d.dataset.pair = c.pair;
    d.innerHTML = `
      <span class="match-card-badge">?</span>
      <span class="match-card-text">${c.txt}</span>
    `;
    d.onclick = () => clickItem(d);
    colLeft.appendChild(d);
  });
  definiciones.forEach(c => {
    const d = document.createElement('button');
    d.className = 'match-card';
    d.dataset.side = 'R'; d.dataset.pair = c.pair;
    d.innerHTML = `
      <span class="match-card-badge">?</span>
      <span class="match-card-text">${c.txt}</span>
    `;
    d.onclick = () => clickItem(d);
    colRight.appendChild(d);
  });

  wrap.appendChild(colLeft);
  wrap.appendChild(colRight);

  let selected = null;
  let pairsMatched = 0;
  let wrongCount = 0;
  let pairCounter = 0;  // número de pareja correcta
  let finalized = false;

  function updateProgress(){
    document.getElementById('matchProgressText').textContent = `${pairsMatched} / ${set.length} pares`;
    document.getElementById('matchProgressFill').style.width = (pairsMatched / set.length * 100) + '%';
  }

  function clickItem(el){
    if (finalized) return;
    if (el.classList.contains('matched')) return;
    if (el.classList.contains('locked')) return;
    if (el.classList.contains('wrong')) return;
    if (!selected){ selected = el; el.classList.add('selected'); return; }
    if (selected === el){ selected.classList.remove('selected'); selected = null; return; }
    if (selected.dataset.side === el.dataset.side){ selected.classList.remove('selected'); selected = el; el.classList.add('selected'); return; }
    const ok = selected.dataset.pair === el.dataset.pair;
    if (ok){
      pairCounter++;
      const colorIdx = (pairCounter - 1) % 8;
      selected.classList.remove('selected');
      selected.classList.add('matched', `match-color-${colorIdx}`);
      el.classList.add('matched', `match-color-${colorIdx}`);
      selected.querySelector('.match-card-badge').textContent = pairCounter;
      el.querySelector('.match-card-badge').textContent = pairCounter;
      pairsMatched++;
      updateProgress();
      selected = null;
      checkComplete();
    } else {
      wrongCount++;
      const a = selected, b = el;
      a.classList.remove('selected');
      a.classList.add('wrong');
      b.classList.add('wrong');
      // identificamos la definición (lado R) involucrada para BLOQUEARLA
      const definicion = a.dataset.side === 'R' ? a : b;
      const concepto   = a.dataset.side === 'L' ? a : b;
      selected = null;
      setTimeout(() => {
        a.classList.remove('wrong');
        b.classList.remove('wrong');
        // la definición elegida mal queda bloqueada para siempre
        definicion.classList.add('locked');
        definicion.querySelector('.match-card-badge').textContent = '✕';
        checkComplete();
      }, 600);
    }
  }

  function checkComplete(){
    if (finalized) return;
    const conceptosLibres = [...wrap.querySelectorAll('.match-card[data-side="L"]')]
      .filter(c => !c.classList.contains('matched') && !c.classList.contains('orphan'));
    // ¿queda al menos un concepto libre cuya pareja real no esté bloqueada?
    let puedeContinuar = false;
    conceptosLibres.forEach(c => {
      const def = wrap.querySelector(`.match-card[data-side="R"][data-pair="${c.dataset.pair}"]`);
      if (def && !def.classList.contains('locked') && !def.classList.contains('matched')) puedeContinuar = true;
    });
    if (!puedeContinuar || pairsMatched === set.length) finishActivity();
  }

  function finishActivity(){
    if (finalized) return;
    finalized = true;
    // marcar como huérfanas las cards no emparejables
    wrap.querySelectorAll('.match-card').forEach(c => {
      if (!c.classList.contains('matched') && !c.classList.contains('locked')) {
        c.classList.add('orphan');
      }
    });

    const pts = pairsMatched * 2;
    const max = set.length * 2;
    const result = document.createElement('div');
    result.className = 'card';
    const msg = pairsMatched === set.length
      ? `✅ Excelente: completaste todos los pares.`
      : `⚠️ La prueba terminó porque ya no quedan definiciones disponibles para completar más pares.`;
    result.innerHTML = `<h3>📊 Unir finalizado: ${pairsMatched}/${set.length} pares · +${pts}/${max} pts</h3>
      <p style="color:var(--text-dim);font-size:13.5px;margin-top:6px">${wrongCount} intento${wrongCount===1?'':'s'} fallido${wrongCount===1?'':'s'} · ${msg}</p>`;
    container.appendChild(result);
    recordResult('unir', pairsMatched, set.length, pts);
  }

  updateProgress();
}

/* ==========================================================================
   PRETENSIONES (3 pts por acierto)
   ========================================================================== */
function renderPretensiones(container){
  const casos = STATE.session.combined.pretensiones;

  const intro = document.createElement('div');
  intro.className = 'card';
  intro.innerHTML = `<h3>📊 Identificación de Pretensiones</h3>
    <p>${casos.length} casos. Identificá el tipo de relación entre las pretensiones.</p>
    <table class="pret-tabla">
      <tr><th>Tipo</th><th>S</th><th>O</th><th>C (hecho)</th><th>C (imputación)</th></tr>
      <tr><td>Identidad</td><td>=</td><td>=</td><td>=</td><td>=</td></tr>
      <tr><td>Conexidad subjetiva</td><td>=</td><td>≠</td><td>≠</td><td>≠</td></tr>
      <tr><td>Conexidad objetiva</td><td>≠</td><td>=</td><td>≠</td><td>≠</td></tr>
      <tr><td>Conexidad causal</td><td>≠</td><td>≠</td><td>=</td><td>=</td></tr>
      <tr><td>Mixta objetivo-causal</td><td>≠</td><td>=</td><td>=</td><td>=</td></tr>
      <tr><td>Mixta subjetivo-causal</td><td>= invertido</td><td>≠</td><td>=</td><td>=</td></tr>
      <tr><td>Afinidad</td><td>= (uno)</td><td>≠</td><td>=</td><td>≠</td></tr>
    </table>`;
  container.appendChild(intro);

  let score = 0, total = casos.length, answered = 0;

  casos.forEach((p, idx) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.innerHTML = `
      <div class="q-text"><span class="q-num">${idx+1}.</span> ${p.caso}</div>
      <div class="pret-opts"></div>
      <div class="feedback"></div>
    `;
    const opts = div.querySelector('.pret-opts');
    shuffle(OPCIONES_PRETENSION).forEach(o => {
      const b = document.createElement('button');
      b.className = 'option';
      b.textContent = o;
      b.onclick = () => {
        if (div.dataset.answered) return;
        div.dataset.answered = '1';
        const correct = o === p.correcta;
        b.classList.add(correct?'correct':'incorrect');
        if (!correct) [...opts.children].find(c => c.textContent === p.correcta)?.classList.add('correct');
        else score++;
        const fb = div.querySelector('.feedback');
        fb.textContent = p.explicacion;
        fb.classList.add('show', correct?'correct':'incorrect');
        [...opts.children].forEach(c => c.style.pointerEvents = 'none');
        answered++;
        if (answered === total){
          const pts = score * 3;
          const result = document.createElement('div');
          result.className = 'card';
          result.innerHTML = `<h3>📊 Pretensiones finalizado: ${score}/${total} · +${pts} pts</h3>`;
          container.appendChild(result);
          recordResult('pretensiones', score, total, pts);
        }
      };
      opts.appendChild(b);
    });
    container.appendChild(div);
  });
}

/* ==========================================================================
   LÍNEA DE TIEMPO (2 pts por acierto)
   ========================================================================== */
function renderLinea(container){
  const seleccionados = STATE.session.combined.timeline;
  const ordenCorrecto = [...seleccionados].sort((a,b) => a.originalOrder - b.originalOrder);
  let ordenActual = shuffle(seleccionados);
  let verificado = false;

  const intro = document.createElement('div');
  intro.className = 'card';
  intro.innerHTML = `<h3>🗺️ Ordená cronológicamente</h3>
    <p>Acomodá las <strong>${seleccionados.length}</strong> tarjetas en orden cronológico (más antigua → más reciente).</p>
    <p style="color:var(--text-mute);font-size:13px">📱 Usá los botones ↑↓ para reordenar. En PC podés arrastrar.</p>`;
  container.appendChild(intro);

  const lista = document.createElement('div');
  lista.className = 'timeline-game';
  container.appendChild(lista);

  function renderLista(){
    lista.innerHTML = '';
    ordenActual.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'tl-card';
      card.dataset.idx = idx;
      card.draggable = !verificado;
      if (verificado){
        if (ordenCorrecto[idx].originalOrder === item.originalOrder) card.classList.add('correct');
        else card.classList.add('incorrect');
      }
      const fechaHTML = verificado ? `<div class="tl-card-date">${item.fecha}</div>` : '';
      card.innerHTML = `
        <div class="tl-card-num">${idx+1}</div>
        <div class="tl-card-body">
          ${fechaHTML}
          <div class="tl-card-title">${item.titulo}</div>
          <div class="tl-card-desc">${item.desc}</div>
        </div>
        <div class="tl-card-actions">
          <button class="tl-arrow" data-action="up" ${idx===0||verificado?'disabled':''}>↑</button>
          <button class="tl-arrow" data-action="down" ${idx===ordenActual.length-1||verificado?'disabled':''}>↓</button>
        </div>
      `;
      card.querySelector('[data-action="up"]').onclick = (e) => { e.stopPropagation(); moveItem(idx, -1); };
      card.querySelector('[data-action="down"]').onclick = (e) => { e.stopPropagation(); moveItem(idx, 1); };
      card.addEventListener('dragstart', e => {
        if (verificado){ e.preventDefault(); return; }
        e.dataTransfer.setData('text/plain', idx);
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => card.classList.remove('dragging'));
      card.addEventListener('dragover', e => { e.preventDefault(); card.classList.add('drag-over'); });
      card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
      card.addEventListener('drop', e => {
        e.preventDefault();
        card.classList.remove('drag-over');
        const fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
        if (fromIdx === idx) return;
        const moved = ordenActual.splice(fromIdx, 1)[0];
        ordenActual.splice(idx, 0, moved);
        renderLista();
      });
      lista.appendChild(card);
    });
  }
  function moveItem(idx, dir){
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= ordenActual.length) return;
    [ordenActual[idx], ordenActual[newIdx]] = [ordenActual[newIdx], ordenActual[idx]];
    renderLista();
  }
  renderLista();

  const actions = document.createElement('div');
  actions.className = 'actions';
  actions.innerHTML = `<button class="btn" id="btnTlCheck">Verificar orden</button>`;
  container.appendChild(actions);

  document.getElementById('btnTlCheck').onclick = () => {
    if (verificado) return;
    verificado = true;
    let correctCount = 0;
    ordenActual.forEach((item, idx) => {
      if (ordenCorrecto[idx].originalOrder === item.originalOrder) correctCount++;
    });
    renderLista();
    const pts = correctCount * 2;
    const result = document.createElement('div');
    result.className = 'card';
    result.innerHTML = `<h3>📊 Cronología finalizada: ${correctCount}/${seleccionados.length} · +${pts} pts</h3>`;
    container.appendChild(result);
    document.getElementById('btnTlCheck').disabled = true;
    recordResult('linea', correctCount, seleccionados.length, pts);
  };
}

/* ==========================================================================
   CRUCIGRAMA (20 pts si está completo y correcto, parcial si no)
   ========================================================================== */
function renderCrucigrama(container){
  const cross = STATE.session.combined.crucigrama;

  const intro = document.createElement('div');
  intro.className = 'card';
  intro.innerHTML = `<h3>🧩 Crucigrama de términos procesales</h3>
    <p>Completá cada palabra usando las pistas. Sin tildes ni Ñ. Verificá al final. <span style="color:var(--text-mute)">Tip: en celdas con dos palabras, cliquear cambia la dirección activa.</span></p>`;
  container.appendChild(intro);

  const wrap = document.createElement('div');
  wrap.className = 'cross-wrap';

  const { rows, cols } = cross.size;
  const grid = Array.from({length:rows}, () => Array.from({length:cols}, () => null));

  // Mapa celda → palabras a las que pertenece
  // cellWords["r,c"] = { h: {wordIdx, pos}, v: {...} }
  const cellWords = {};
  cross.words.forEach((wd, wIdx) => {
    wd.cells = [];
    for (let i=0; i<wd.word.length; i++){
      const r = wd.dir==='h' ? wd.row : wd.row+i;
      const c = wd.dir==='h' ? wd.col+i : wd.col;
      if (r >= rows || c >= cols) continue;
      if (!grid[r][c]) grid[r][c] = { letter: wd.word[i], num: i===0 ? wd.num : null };
      else if (i===0) grid[r][c].num = wd.num;
      wd.cells.push({r, c});
      const key = `${r},${c}`;
      if (!cellWords[key]) cellWords[key] = {};
      cellWords[key][wd.dir] = { wordIdx: wIdx, pos: i };
    }
  });

  const gridEl = document.createElement('div');
  gridEl.className = 'cross-grid';
  gridEl.style.gridTemplateColumns = `repeat(${cols}, 34px)`;

  let activeDir = 'h';  // dirección activa de escritura
  let activeWord = null; // palabra activa (para resaltado)

  function findInputAt(r, c){
    return gridEl.querySelector(`input[data-r="${r}"][data-c="${c}"]`);
  }

  function highlightWord(){
    // limpia resaltado y resalta celdas de la palabra activa
    gridEl.querySelectorAll('input').forEach(i => i.classList.remove('cross-highlight','cross-active'));
    if (!activeWord) return;
    const wd = cross.words[activeWord];
    wd.cells.forEach(({r, c}) => {
      const ip = findInputAt(r, c);
      if (ip) ip.classList.add('cross-highlight');
    });
  }

  function setActiveFromCell(r, c, preferToggle=false){
    const cw = cellWords[`${r},${c}`];
    if (!cw) return;
    if (cw[activeDir]){
      // Si tiene la dirección actual y el usuario hace click nuevamente, alternar si tiene la otra
      if (preferToggle && cw.h && cw.v){
        activeDir = activeDir === 'h' ? 'v' : 'h';
      }
    } else {
      // No tiene la dirección actual: cambiar a la única disponible
      activeDir = cw.h ? 'h' : 'v';
    }
    activeWord = cw[activeDir].wordIdx;
    highlightWord();
  }

  for (let r=0; r<rows; r++){
    for (let c=0; c<cols; c++){
      const cell = document.createElement('div');
      cell.className = 'cross-cell';
      if (grid[r][c]){
        const input = document.createElement('input');
        input.maxLength = 1;
        input.dataset.letter = grid[r][c].letter;
        input.dataset.r = r;
        input.dataset.c = c;

        input.addEventListener('focus', () => setActiveFromCell(r, c, false));
        // Click: si la celda tiene foco y ambas direcciones, alternar
        input.addEventListener('mousedown', () => {
          if (document.activeElement === input){
            setActiveFromCell(r, c, true);
          }
        });

        input.addEventListener('input', () => {
          input.value = input.value.toUpperCase().replace(/[^A-Z]/g,'');
          if (input.value){
            // avanzar en la dirección activa
            const dr = activeDir === 'v' ? 1 : 0;
            const dc = activeDir === 'h' ? 1 : 0;
            const next = findInputAt(r+dr, c+dc);
            if (next) next.focus();
          }
        });

        input.addEventListener('keydown', e => {
          // Backspace en celda vacía: retroceder
          if (e.key === 'Backspace' && !input.value){
            const dr = activeDir === 'v' ? -1 : 0;
            const dc = activeDir === 'h' ? -1 : 0;
            const prev = findInputAt(r+dr, c+dc);
            if (prev){ e.preventDefault(); prev.focus(); prev.value = ''; }
          }
          // Flechas: mover en cualquier dirección
          if (e.key === 'ArrowRight'){ e.preventDefault(); const n = findInputAt(r, c+1); if (n){ activeDir = 'h'; n.focus(); } }
          if (e.key === 'ArrowLeft') { e.preventDefault(); const n = findInputAt(r, c-1); if (n){ activeDir = 'h'; n.focus(); } }
          if (e.key === 'ArrowDown') { e.preventDefault(); const n = findInputAt(r+1, c); if (n){ activeDir = 'v'; n.focus(); } }
          if (e.key === 'ArrowUp')   { e.preventDefault(); const n = findInputAt(r-1, c); if (n){ activeDir = 'v'; n.focus(); } }
          // Tab: saltar a la próxima palabra
          if (e.key === 'Tab'){
            // Comportamiento por defecto del Tab: salta al siguiente input. OK.
          }
        });

        if (grid[r][c].num){
          const n = document.createElement('span');
          n.className = 'num';
          n.textContent = grid[r][c].num;
          cell.appendChild(n);
        }
        cell.appendChild(input);
      } else cell.style.background = 'transparent';
      gridEl.appendChild(cell);
    }
  }
  wrap.appendChild(gridEl);

  const clues = document.createElement('div');
  clues.className = 'cross-clues';
  const horiz = cross.words.filter(w => w.dir==='h').sort((a,b)=>a.num-b.num);
  const vert = cross.words.filter(w => w.dir==='v').sort((a,b)=>a.num-b.num);
  clues.innerHTML = `
    <div><h4>Horizontales →</h4><ol>${horiz.map(w => `<li value="${w.num}"><strong>${w.num}.</strong> ${w.clue}</li>`).join('')}</ol></div>
    <div><h4>Verticales ↓</h4><ol>${vert.map(w => `<li value="${w.num}"><strong>${w.num}.</strong> ${w.clue}</li>`).join('')}</ol></div>
  `;
  wrap.appendChild(clues);

  const actions = document.createElement('div');
  actions.className = 'actions';
  actions.innerHTML = `<button class="btn" id="btnCheckCross">Verificar</button>`;
  wrap.appendChild(actions);
  container.appendChild(wrap);

  document.getElementById('btnCheckCross').onclick = () => {
    let total = 0, ok = 0;
    gridEl.querySelectorAll('input').forEach(input => {
      total++;
      const ex = input.dataset.letter;
      const val = (input.value||'').toUpperCase();
      if (val === ex){ input.classList.add('correct'); input.classList.remove('incorrect'); ok++; }
      else { input.classList.add('incorrect'); input.classList.remove('correct'); }
      input.disabled = true;
    });
    document.getElementById('btnCheckCross').disabled = true;
    const pct = ok/total;
    const pts = Math.round(pct * 20);  // hasta 20 pts proporcionales
    const result = document.createElement('div');
    result.className = 'card';
    result.innerHTML = `<h3>📊 Crucigrama finalizado: ${ok}/${total} letras (${Math.round(pct*100)}%) · +${pts} pts</h3>`;
    container.appendChild(result);
    recordResult('crucigrama', ok, total, pts);
  };
}

/* ==========================================================================
   DIAGNÓSTICO FINAL
   ========================================================================== */
function renderDiagnostico(container){
  const session = STATE.session;
  const completed = SCORED_ACTIVITIES.filter(a => session.completedActivities.has(a));
  const pending = SCORED_ACTIVITIES.filter(a => !session.completedActivities.has(a));

  if (pending.length){
    container.innerHTML = `
      <div class="card">
        <h3>📋 Diagnóstico aún no disponible</h3>
        <p>Te faltan <strong>${pending.length}</strong> actividad${pending.length===1?'':'es'} por completar para ver el diagnóstico final.</p>
        <p style="margin-top:10px;color:var(--text-dim)">Pendientes:</p>
        <ul style="margin-top:6px;padding-left:22px;color:var(--text-dim)">
          ${pending.map(a => `<li>${ACTIVITY_META[a].title}</li>`).join('')}
        </ul>
      </div>
    `;
    return;
  }

  const MAX = getMaxPoints();
  let totalCorrect = 0, totalQuestions = 0, totalPoints = 0, maxPoints = 0;
  const detalle = SCORED_ACTIVITIES.map(a => {
    const r = session.results[a];
    const max = MAX[a] || 0;
    totalCorrect += r.correct;
    totalQuestions += r.total;
    totalPoints += r.points;
    maxPoints += max;
    return { a, ...r, max };
  });

  const pct = maxPoints > 0 ? Math.round((totalPoints/maxPoints)*100) : 0;
  const elapsed = Math.round((Date.now() - session.startTime) / 1000);
  const minutes = Math.floor(elapsed/60), seconds = elapsed%60;
  const tiempo = `${minutes}:${seconds.toString().padStart(2,'0')}`;

  // Calificación
  let calif, califClass;
  if (pct >= 90)       { calif = '¡Excelente! Dominás muy bien estos temas.'; califClass = 'excellent'; }
  else if (pct >= 75)  { calif = 'Muy bien. Tenés un dominio sólido.';          califClass = 'good'; }
  else if (pct >= 60)  { calif = 'Aprobado. Conviene reforzar algunos temas.';  califClass = 'pass'; }
  else if (pct >= 40)  { calif = 'En proceso. Te conviene repasar más.';        califClass = 'low'; }
  else                  { calif = 'Necesitás repasar a fondo. Volvé a empezar.';califClass = 'fail'; }

  const unitNames = session.units.map(u => UNIDADES[u].titulo).join(' · ');

  container.innerHTML = `
    <div class="diag-hero diag-${califClass}">
      <div class="diag-score">${totalPoints} <span>/${maxPoints} pts</span></div>
      <div class="diag-pct">${pct}%</div>
      <div class="diag-message">${calif}</div>
    </div>

    <div class="diag-meta">
      <div class="diag-meta-item">
        <span class="diag-meta-label">Unidades evaluadas</span>
        <span class="diag-meta-value">${unitNames}</span>
      </div>
      <div class="diag-meta-item">
        <span class="diag-meta-label">Aciertos totales</span>
        <span class="diag-meta-value">${totalCorrect}/${totalQuestions}</span>
      </div>
      <div class="diag-meta-item">
        <span class="diag-meta-label">Tiempo</span>
        <span class="diag-meta-value">${tiempo}</span>
      </div>
    </div>

    <div class="card">
      <h3>📊 Detalle por actividad</h3>
      <table class="diag-table">
        <thead><tr><th>Actividad</th><th>Aciertos</th><th>Puntos</th><th>%</th></tr></thead>
        <tbody>
          ${detalle.map(d => {
            const dp = d.total > 0 ? Math.round((d.correct/d.total)*100) : 0;
            const cls = dp >= 75 ? 'good' : dp >= 50 ? 'mid' : 'low';
            return `<tr class="diag-row-${cls}">
              <td>${ACTIVITY_META[d.a].title}</td>
              <td>${d.correct}/${d.total}</td>
              <td>${d.points}/${d.max}</td>
              <td>${dp}%</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>

    <div class="actions">
      <button class="btn btn-large" id="btnNewTestDiag">🎲 Generar nueva prueba</button>
    </div>
  `;

  document.getElementById('btnNewTestDiag').onclick = startNewTest;
}

/* Máximos teóricos por actividad — calculados dinámicamente según la prueba activa */
function getMaxPoints(){
  const s = STATE.session;
  return {
    quiz:         (s.combined.quiz?.length || 0) * 3,
    vf:           (s.combined.vf?.length || 0) * 2,
    completar:    (s.combined.completar?.respuestas.length || 0) * 2,
    unir:         (s.combined.unir?.length || 0) * 2,
    pretensiones: (s.combined.pretensiones?.length || 0) * 3,
    linea:        (s.combined.timeline?.length || 0) * 2,
    crucigrama:   20
  };
}
