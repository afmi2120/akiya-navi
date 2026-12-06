/* あきやナビ 画面(JavaScript版)。判定は engine.js。通信はしない。 */
(function () {
  "use strict";
  const engine = window.AkiyaEngine;
  const appData = window.AKIYA_DATA;
  // 選んだあとの一言(読み上げにも知らせる)と、結果の題の下の一言。丁寧語で、断定しない
  const messages = Object.freeze({
    selected: label => `選びました。よければ「${label}」を押してください。`,
    unknown: "まだ分からなくても大丈夫です。あとで窓口で確かめましょう。",
    serious: "教えていただき、ありがとうございます。相談メモに載せておきます。",
    result: "おつかれさまでした。この相談メモを印刷して、窓口に持っていけます。"
  });
  let resumeState = null;
  const coreQuestionIds = ["intent", "contracted", "registered", "owners"];
  const questions = appData.questions;
  const questionsById = Object.fromEntries(questions.map(question => [question.id, question]));
  const municipalityQuestion = engine.municipalityQuestion(appData.municipalities);   // 福井県内の17の市町村(2026-12-03)
  const consultQuestion = engine.consultQuestion();
  const answers = {};
  const getElementById = id => document.getElementById(id);

  function createElement(tagName, attributes, ...children) {
    const element = document.createElement(tagName);
    for (const [attribute, value] of Object.entries(attributes || {})) {
      if (attribute === "class") element.className = value;
      else if (attribute === "text") element.textContent = value;
      else element.setAttribute(attribute, value);
    }
    for (const child of children.flat(Infinity)) {
      if (child !== null && child !== undefined) element.append(child.nodeType ? child : document.createTextNode(child));
    }
    return element;
  }
  // 外部のリンクは、URLそのものではなく「公式ページを開く」の文にし、行き先のドメインを小さく添える
  function createOfficialLink(url, label) {
    if (!/^https?:\/\//.test(url)) return document.createTextNode(url);
    let host = "";
    try { host = new URL(url).hostname; } catch (error) { host = ""; }
    return createElement("a", { href: url, target: "_blank", rel: "noopener noreferrer" }, label || "公式ページを開く", host ? createElement("span", { class: "domain" }, `(${host})`) : null);
  }
  // 折りたたみの見出しに、開閉の印と「開く/閉じる」を添える(読み上げは details の状態で伝わるので、印は読ませない)
  function addSummaryToggle(summary) {
    if (summary.querySelector(".toggle")) return summary;
    summary.append(createElement("span", { class: "toggle", "aria-hidden": "true" }, createElement("span", { class: "when-closed" }, "＋ 開く"), createElement("span", { class: "when-open" }, "− 閉じる")));
    return summary;
  }
  const setArrowLabel = (button, text) => button.replaceChildren(text + " ", createElement("span", { "aria-hidden": "true" }, "→"));
  function getLocalDate() { const date = new Date(); return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-"); }

  // ---- 質問(1画面に1問) ----
  const coreQuestionFlow = [municipalityQuestion, ...coreQuestionIds.map(id => questionsById[id]), consultQuestion];   // 5問のあとに、複数選択の質問(選ばなくても進める)
  const additionalQuestionFlow = questions.filter(question => !coreQuestionIds.includes(question.id));
  let activeQuestionFlow = coreQuestionFlow, currentQuestionIndex = 0, returnToResult = false;

  // 履歴には、画面の状態(結果か質問か、どの質問か)を持たせる。戻る・進むで、同じ画面を復元する
  // sid: このページを開いた回ごとの印。やり直したあと、再読み込みのあとの、古い履歴は、結果を出さずにトップへ戻す
  let isRestoringHistory = false, sessionId = Math.random().toString(36).slice(2);
  function getFlowKey() {
    if (activeQuestionFlow === coreQuestionFlow) return "core";
    if (activeQuestionFlow === additionalQuestionFlow) return "more";
    return "q:" + activeQuestionFlow[0].id;
  }
  function getFlowByKey(key) {
    if (key === "core") return coreQuestionFlow;
    if (key === "more") return additionalQuestionFlow;
    return [[municipalityQuestion, consultQuestion, ...questions].find(question => "q:" + question.id === key)];
  }
  function getHistoryState() {
    if (!getElementById("start-view").hidden) return { view: "start", sid: sessionId };
    if (!getElementById("guide-view").hidden) return { view: "guide", sid: sessionId };
    if (!getElementById("result-view").hidden) return { view: "result", sid: sessionId };
    return { view: "ask", flow: getFlowKey(), pos: currentQuestionIndex, backToResult: returnToResult, sid: sessionId };
  }
  function pushHistory() { if (!isRestoringHistory) history.pushState(getHistoryState(), ""); }
  function restoreHistory(historyState) {
    if (!historyState || !historyState.view) return;
    isRestoringHistory = true;
    try {
      if (historyState.view === "start" || historyState.sid !== sessionId) showStart();
      else if (historyState.view === "guide") showGuide();
      else if (historyState.view === "result") showResult();
      else {
        activeQuestionFlow = getFlowByKey(historyState.flow);
        currentQuestionIndex = historyState.pos;
        returnToResult = !!historyState.backToResult;
        if (!activeQuestionFlow[currentQuestionIndex]) { showStart(); return; }
        if (shouldSkipQuestion(activeQuestionFlow[currentQuestionIndex])) currentQuestionIndex = findNextQuestionIndex(1);   // 答えが変わって、いまは聞かない質問。次へ進む
        if (currentQuestionIndex >= activeQuestionFlow.length) showResult(); else showQuestion();
      }
    } finally { isRestoringHistory = false; }
  }
  // 「もうすぐ誰も住まなくなる」と答えたら、空き家の期間は聞かない(矛盾を作らない)
  const shouldSkipQuestion = question => question && question.id === "vacant_years" && answers.status === "soon";
  function findNextQuestionIndex(direction) {
    let index = currentQuestionIndex + direction;
    while (index >= 0 && index < activeQuestionFlow.length && shouldSkipQuestion(activeQuestionFlow[index])) {
      index += direction;
    }
    return index;
  }
  function showView(name) {
    getElementById("start-view").hidden = name !== "start";
    getElementById("guide-view").hidden = name !== "guide";
    getElementById("ask-view").hidden = name !== "ask";
    getElementById("result-view").hidden = name !== "result";
    window.scrollTo(0, 0);
  }

  let fitStartSample = () => {};
  function showStart() {
    showView("start");
    requestAnimationFrame(() => fitStartSample());
    getElementById("resume").hidden = !resumeState;
    getElementById("start").textContent = resumeState ? "最初の質問から確認する" : "相談をはじめる";
    pushHistory();
    if (!isRestoringHistory) getElementById("app-title").focus({ preventScroll: true });
  }

  // 使い方・通信とプライバシー(画面の下のリンクから開く)。「戻る」は、開く前の画面へ戻す
  function showGuide() {
    showView("guide");
    pushHistory();
    if (!isRestoringHistory) getElementById("guide-title").focus({ preventScroll: true });
  }

  function needsCarefulFeedback(question, value) {
    return (question.id === 'heirs_contact' && value === 'yes') || (question.id === 'owners' && value === 'multi_open') ||
      (question.id === 'contracted' && value === 'yes');
  }
  function selectAnswer(question, value) {
    answers[question.id] = value;
    if (question.id === 'status' && value === 'soon') delete answers.vacant_years;
    document.querySelectorAll('#ask .opt').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.value === value)));
    if (question === municipalityQuestion) updateMapSelection(value);
    getElementById('skip').setAttribute('aria-pressed', String(value === engine.UNKNOWN));
    getElementById('next').disabled = false;
    // 意向の「その他」: 隣の入力欄へ(30字まで。保存はしない。紙の「家の状況」に載る)
    if (question.id === 'intent' && value === 'other' && document.activeElement !== getElementById('intent-other')) getElementById('intent-other').focus();
    const unsure = value === engine.UNKNOWN, careful = needsCarefulFeedback(question, value);
    getElementById('answer-feedback').textContent = unsure ? messages.unknown : careful ? messages.serious : (question === municipalityQuestion ? `${value}を` : '') + messages.selected(getNextButtonLabel());
  }
  const getNextButtonLabel = () => findNextQuestionIndex(1) >= activeQuestionFlow.length ? '相談メモを見る' : '次へ';
  function showQuestion() {
    const question = activeQuestionFlow[currentQuestionIndex];
    showView('ask');
    pushHistory();
    resumeState = getHistoryState();
    const visibleQuestions = activeQuestionFlow.filter(candidate => !shouldSkipQuestion(candidate));
    const questionNumber = visibleQuestions.indexOf(question) + 1;
    getElementById('bar').max = visibleQuestions.length; getElementById('bar').value = questionNumber;
    getElementById('progress-text').textContent = `${questionNumber} / ${visibleQuestions.length}`;
    getElementById('phase-label').textContent = activeQuestionFlow === coreQuestionFlow ? '質問' : activeQuestionFlow === additionalQuestionFlow ? '追加の質問' : '回答の修正';
    // 進み具合の棒: 質問の数だけ区切り、答えた所まで緑。今の位置に、チェックの丸
    getElementById('step-segs').replaceChildren(...visibleQuestions.map((_, index) => createElement('span', {class: index < questionNumber ? 'done' : ''})));
    getElementById('step-knob').style.left = `${questionNumber / visibleQuestions.length * 100}%`;
    // 2問目(意向)は「わからない」を出さない(「まだ決めていない」「その他」と重なるため。2026-11-29、北川さん)
    getElementById('skip').hidden = !!question.multi || question.id === 'intent' || question === municipalityQuestion;   // 1問目も「わからない」を出さない(2026-12-03、北川さん)
    getElementById('skip').setAttribute('aria-pressed', String(answers[question.id] === engine.UNKNOWN));
    getElementById('next').hidden = !!question.multi;
    getElementById('next').disabled = !Object.prototype.hasOwnProperty.call(answers, question.id);
    setArrowLabel(getElementById('next'), getNextButtonLabel());
    getElementById('finish').hidden = activeQuestionFlow !== additionalQuestionFlow;
    getElementById('answer-feedback').textContent = answers[question.id] === engine.UNKNOWN ? messages.unknown : '';
    // 再利用するボタンと地図を、質問の中身を置き換える前に退避する。
    getElementById('unknown-home').append(getElementById('skip'));
    getElementById('map-home').append(getMapSvg());   // 地図も、置き場へ戻す(質問の中身を作り直すと消えるため)
    getElementById('multi-next')?.remove();
    const questionContainer = getElementById('ask'); questionContainer.replaceChildren(...(question.multi ? buildMultiSelectQuestion(question) : [
      createElement('p', {class:'select-kind'}, question === municipalityQuestion ? '地図から、1つ選んでください' : '1つ選んでください'),
      createElement('h2', {class:'qtitle',id:'question-title'}, question.label),
      // 1問目(市町村)の補足は、使い方の画面にあるので、ここでは出さない
      question.help && question !== municipalityQuestion ? createElement('p', {class:'question-help',id:'question-help'}, question.help) : null,
      createElement('div', {class:'opts',role:'group','aria-labelledby':'question-title'}, question.options.filter(option => option.value !== engine.UNKNOWN).map(option => {
        const button = createElement('button', {type:'button',class:'opt','data-value':option.value,'aria-pressed':String(answers[question.id] === option.value)}, createElement('span',{class:'option-mark','aria-hidden':'true'}), createElement('span',{},option.label));
        button.addEventListener('click', () => selectAnswer(question, option.value));
        return button;
      }))
    ]).filter(Boolean));
    // 「わからない」も他の選択肢と同じグループに置く。
    if (!question.multi) questionContainer.querySelector('.opts').append(getElementById('skip'));
    if (question === municipalityQuestion) showMunicipalityMap(questionContainer);
    if (question.id === 'intent') {
      const otherInput = createElement("input", { type: "text", id: "intent-other", maxlength: "30", placeholder: "簡潔に", autocomplete: "off", "aria-describedby": "other-privacy-note" });
      otherInput.value = answers.intent_other || '';
      // 右の端に「何文字 / 30」(北川さん)。日本語の変換の確定でも数え直す
      const characterCount = createElement('span', {class:'other-count', 'aria-hidden':'true'});
      const syncOtherInput = () => { answers.intent_other = otherInput.value.slice(0, 30); characterCount.textContent = `${[...otherInput.value].length}/30`; };
      otherInput.oninput = syncOtherInput; otherInput.addEventListener('change', syncOtherInput);   // 変換の確定、貼り付け、スマホのキーボードでも数え直す
      // Google フォームのように、「その他:」の行の中に入力欄。入力欄に入ると、「その他」を選んだことにする
      otherInput.addEventListener('focus', () => { if (answers.intent !== 'other') selectAnswer(question, 'other'); });
      const otherButton = questionContainer.querySelector('.opt[data-value="other"]');
      otherButton.lastChild.textContent = 'その他:';
      const otherRow = createElement('div', {class:'opt-other'});
      otherButton.replaceWith(otherRow);
      otherRow.append(otherButton, createElement('label', {for:'intent-other', class:'sr-only'}, 'その他の内容(30字まで)'), otherInput, characterCount);
      otherRow.after(createElement("p", { id: "other-privacy-note", class: "hint" },
        "氏名・住所・電話番号などの個人情報は入力しないでください。"));
      syncOtherInput();
    }
    if (question.multi) document.querySelector('.question-controls').append(getElementById('multi-next'));
    else if (question.help && question !== municipalityQuestion) questionContainer.querySelector('.opts').setAttribute('aria-describedby', 'question-help');
    const title = questionContainer.querySelector('.qtitle'); title.setAttribute('tabindex','-1'); title.focus({preventScroll:true});
    getElementById('back').textContent = currentQuestionIndex === 0 ? (returnToResult ? '← 結果に戻る' : '← トップに戻る') : '← 前の質問へ';
  }
  // 1問目: 福井県の地図だけで選ぶ(一覧と「わからない」は置かない。2026-12-03、北川さん)。
  // 地図は、起動のときに1回だけ作り、#map-home に置く。市町村の形そのものがボタン(Tab で移り、Enter かスペースで選ぶ)。
  // SVG の要素は、名前空間と要素名を、どちらも書いたままの形で作る(計算した名前で要素を作らない)
  const svgFactories = {
    svg: () => document.createElementNS("http://www.w3.org/2000/svg", "svg"),
    path: () => document.createElementNS("http://www.w3.org/2000/svg", "path"),
    text: () => document.createElementNS("http://www.w3.org/2000/svg", "text"),
  };
  const createSvgElement = (tagName, attributes) => { const element = svgFactories[tagName](); for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value); return element; };
  const emptyMapPath = 'M 0 0';
  const getMapSvg = () => document.querySelector('.mun-svg');
  function updateMapSelection(value) {
    getMapSvg().querySelectorAll('[data-area]').forEach(element => {
      const isSelected = element.dataset.area === value;
      element.classList.toggle('on', isSelected);
      if (element.hasAttribute('aria-pressed')) element.setAttribute('aria-pressed', String(isSelected));
    });
  }
  function showMunicipalityMap(questionContainer) {
    updateMapSelection(answers.municipality);
    getElementById('unknown-home').append(getElementById('skip'));   // 「わからない」は1問目に出さない(次の質問のために、元の置き場へ戻す)
    const mapContainer = createElement('div', {class:'mun-map'});
    questionContainer.querySelector('.opts').replaceWith(mapContainer);
    mapContainer.append(getMapSvg());
  }
  // 焦点の枠は、市町村の形をなぞる線を、ほかの市町村より上に重ねて描く(隣の線に隠れないように)
  function initializeMap() {
    const mapData = appData.map;
    const svg = createSvgElement('svg', { viewBox: `0 0 ${mapData.width} ${mapData.height}`, role: 'group', 'aria-labelledby': 'question-title', class: 'mun-svg' });
    const focusPaths = [createSvgElement('path', { class: 'mun-focus mun-focus-outer', 'aria-hidden': 'true', d: emptyMapPath }), createSvgElement('path', { class: 'mun-focus mun-focus-inner', 'aria-hidden': 'true', d: emptyMapPath })];
    const setFocusOutline = pathData => focusPaths.forEach(outline => outline.setAttribute('d', pathData || emptyMapPath));
    for (const area of mapData.areas) {
      const path = createSvgElement('path', { d: area.d, class: 'mun-area', 'data-area': area.name, role: 'button', tabindex: '0', 'aria-label': area.name, 'aria-pressed': 'false' });
      const selectArea = () => selectAnswer(municipalityQuestion, area.name);
      path.addEventListener('click', selectArea);
      path.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectArea(); } });
      path.addEventListener('focus', () => setFocusOutline(path.matches(':focus-visible') ? area.d : ''));
      path.addEventListener('blur', () => setFocusOutline(''));
      // マウスを重ねた市町村は、ページの濃い緑(ボタンと同じ色)にし、名前を白にする(名前の文字にも色を付けるため、CSS の :hover でなく印で)
      const setHover = isHovered => svg.querySelectorAll(`[data-area="${area.name}"]`).forEach(element => element.classList.toggle('hover', isHovered));
      path.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') setHover(true); });
      path.addEventListener('pointerleave', () => setHover(false));
      svg.append(path);
    }
    svg.append(...focusPaths);
    for (const area of mapData.areas) {
      const areaLabel = createSvgElement('text', { x: area.label[0], y: area.label[1], class: 'mun-label', 'data-area': area.name, 'aria-hidden': 'true' });
      areaLabel.textContent = area.name;
      svg.append(areaLabel);
    }
    getElementById('map-home').append(svg);
  }
  // 複数選択の質問。チェック欄(標準の部品なので、キーボードと読み上げに対応)。選んだ順に、answers.asks へ入れる
  function buildMultiSelectQuestion(question) {
    if (!Array.isArray(answers.asks)) answers.asks = engine.selectedAsks(answers);
    // いくつでも選べる(2026-11-29、北川さん。選んだ数の表示と、上限で押せなくする仕組みは、やめた)
    const items = question.options.map(option => {
      const checkbox = createElement("input", { type: "checkbox", value: option.value });
      checkbox.checked = answers.asks.includes(option.value);
      checkbox.addEventListener("change", () => {
        answers.asks = answers.asks.filter(id => id !== option.value);
        if (checkbox.checked) answers.asks.push(option.value);
      });
      return createElement("li", {}, createElement("label", { class: "check" }, checkbox, createElement("span", {}, option.label)));
    });
    const submitButton = createElement("button", { type: "button", id: "multi-next", class: "primary" });
    setArrowLabel(submitButton, "相談メモを見る");
    submitButton.addEventListener("click", () => submitAnswerAndAdvance(question, null));
    return [createElement("p", { class: "select-kind" }, "いくつでも選べます"), createElement("h2", { class: "qtitle", id: "multi-title" }, question.label),
      createElement("fieldset", { class: "multi", "aria-labelledby": "multi-title" }, createElement("ul", { class: "checklist" }, items)),
      createElement("div", { class: "row" }, submitButton)];
  }
  function submitAnswerAndAdvance(question, value) {
    if (!question.multi) answers[question.id] = value;
    // 「次へ」の時点で、「その他」の欄の文を、もう一度読み取る(入力の合図を取りこぼしても、紙に載るように)
    if (question.id === "intent" && getElementById("intent-other")) answers.intent_other = getElementById("intent-other").value.slice(0, 30);
    if (question.id === "status" && value === "soon") delete answers.vacant_years;
    const nextIndex = findNextQuestionIndex(1);
    if (nextIndex < activeQuestionFlow.length) { currentQuestionIndex = nextIndex; showQuestion(); } else showResult();
  }

  function showResult() {
    returnToResult = true;
    showView("result");
    pushHistory();
    resumeState = {view:'result',sid: sessionId};
    getElementById('result-message').textContent = messages.result;
    getElementById("restart-confirm").hidden = true;
    getElementById("result-title").focus({ preventScroll: true });
    const summary = getElementById("summary");
    summary.replaceChildren();
    [municipalityQuestion, ...questions].forEach(question => {
      const inCore = coreQuestionFlow.includes(question);
      const value = answers[question.id];
      const hasKnownAnswer = value && value !== engine.UNKNOWN;
      if (!inCore && !hasKnownAnswer) return;
      const questionLabel = engine.summaryLabel(question.id) || getShortQuestionLabel(question);
      const valueLabel = hasKnownAnswer ? getOptionLabel(question, value) : value === engine.UNKNOWN ? "わからない" : "未回答";
      const chip = createElement("button", {
        type: "button", class: "chip" + (hasKnownAnswer ? "" : " unset"), text: questionLabel + ": " + valueLabel
      });
      chip.dataset.question = question.id;
      chip.addEventListener("click", () => { activeQuestionFlow = [question]; currentQuestionIndex = 0; showQuestion(); });
      summary.append(chip);
    });
    const selectedCount = engine.selectedAsks(answers).length;
    const consultChip = createElement("button", { type: "button", class: "chip", text: `窓口で聞きたいこと: ${selectedCount}件` });
    consultChip.dataset.question = "asks";
    consultChip.addEventListener("click", () => { activeQuestionFlow = [consultQuestion]; currentQuestionIndex = 0; showQuestion(); });
    summary.append(consultChip);
    renderResultContent();
  }
  function getOptionLabel(question, value) {
    const option = question.options.find(candidate => candidate.value === value);
    return option ? option.label : value;
  }
  function getShortQuestionLabel(question) { return question.label.replace(/は$|を$|ですか$/, ""); }

  // ---- 表示 ----

  // 最初の一歩: 固定の安全側の文。窓口のリンクは、公式情報を確認した市町村だけ。電話番号は出さない
  function renderFirstStep() {
    const firstStep = engine.firstStep([], [], answers), contactWindow = engine.windowFor(appData.windows, answers);
    getElementById("first-step").replaceChildren(createElement("p", { class: "label" }, "最初の一歩"), createElement("h3", { id: "first-step-title" }, firstStep.title), createElement("p", {}, firstStep.detail),
      contactWindow ? createElement("p", { class: "first-step-link" }, `窓口: ${contactWindow.desk}`, createElement("br"), createOfficialLink(contactWindow.url, `${contactWindow.municipality}の窓口の公式ページを開く`)) : "");
  }

  // ---- 紙(A4)。選んだ版だけを作る。印刷では、この中身だけが出る ----
  let paperKind = "simple";
  const paperHeadings = { status: "家の状況", hand: "空き家に関する詳細はこちらにご記入ください", asks: "窓口に聞きたいこと", bring: "用意しておくと良いもの(あるものに ✓)" };
  const createPaperSection = (key, ...children) => createElement("section", { class: "psec" }, createElement("h4", {}, paperHeadings[key]), children);
  const createChecklist = (list, className) => createElement("ul", { class: "checks " + (className || "") }, list.map(text => createElement("li", {}, createElement("span", { "aria-hidden": "true" }, "□ "), text)));

  // 紙の形は、engine の buildPaper が決める。窓口の欄、最初の一歩、制度、免責は、紙に出さない
  function buildPaperDom(paperData) {
    return [
      createElement("header", {}, createElement("h3", {}, paperData.title), createElement("p", { class: "pdate" }, `作成日 ${paperData.date}`)),
      createPaperSection("status", createElement("dl", { class: "pstatus" }, paperData.status.map(statusRow => [createElement("dt", {}, statusRow.label), createElement("dd", {}, statusRow.value)]))),
      // 手書き欄は、入力欄ではなく、罫線だけ
      createPaperSection("hand", paperData.handwriting.map(handwritingField => Array.from({ length: handwritingField.lines || 1 }, (_, lineIndex) => createElement("div", { class: "hw" + (lineIndex ? " hw2" : "") }, createElement("span", lineIndex ? { "aria-hidden": "true", class: "ghost" } : {}, handwritingField.label), createElement("span", { class: "rule" }))))),
      createPaperSection("asks", createChecklist(paperData.asks)),
      createPaperSection("bring", createChecklist(paperData.bring, "bring")),
      paperData.footer ? createElement("footer", { class: "pfooter" }, paperData.footer) : null].filter(Boolean);
  }
  function renderPaper() {
    const paperData = engine.buildPaper(answers, questions, municipalityQuestion, appData.measures, appData.steps, getLocalDate(), paperKind);
    getElementById("paper").className = "paper " + paperKind;
    getElementById("paper").replaceChildren(...buildPaperDom(paperData));
    const chosen = engine.selectedAsks(answers).map(id => consultQuestion.options.find(option => option.value === id).label);
    const omitted = chosen.filter(text => !paperData.asks.includes(text));
    getElementById('paper-limit').textContent = omitted.length ? `この版に入りきらない選択が${omitted.length}件あります：${omitted.join(' ／ ').replace(/。$/, '')}。詳細版も確認し、入らない分は余白へ追記してください。` : (chosen.length ? '選んだ「聞きたいこと」は、このメモにすべて反映されています。' : '');
  }

  // トップの見本(PCで、答える前に「何ができるか」を見せる)。架空の答えで作り、印刷や回答には使わない
  const sampleAnswerLabels = ["福井市", "売りたい", "済んでいない", "複数いて、まだ話し合えていない", "まだ契約していない"];
  const sampleConsultLabels = ["まず何から始めればよいですか。", "相続人が何人かいます。話し合いは、どう進めればよいですか。"];
  function renderSample() {
    const sampleAnswers = {};
    for (const question of [municipalityQuestion, ...questions]) { const option = (question.options || []).find(option => sampleAnswerLabels.includes(option.label)); if (option && !(question.id in sampleAnswers)) sampleAnswers[question.id] = option.value; }
    sampleAnswers.asks = consultQuestion.options.filter(option => sampleConsultLabels.includes(option.label)).map(option => option.value);
    document.querySelectorAll(".sample-paper").forEach(element => element.replaceChildren(...buildPaperDom(engine.buildPaper(sampleAnswers, questions, municipalityQuestion, appData.measures, appData.steps, getLocalDate(), "simple"))));
  }

  // タブ: 矢印キー、Home、End で動かすと、選ぶ。選んだタブだけが Tab キーで止まる
  function updatePaperTab(kind) {
    paperKind = kind;
    for (const tabKind of ["simple", "detail"]) {
      const tab = getElementById("tab-" + tabKind);
      tab.setAttribute("aria-selected", String(tabKind === kind));
      tab.tabIndex = tabKind === kind ? 0 : -1;
    }
    getElementById("paper").setAttribute("aria-labelledby", "tab-" + kind);
  }
  function selectTab(kind) {
    updatePaperTab(kind);
    renderPaper();
  }
  function handleTabKey(event) {
    const kinds = ["simple", "detail"], index = kinds.indexOf(paperKind);
    const targetKind = { ArrowRight: kinds[(index + 1) % 2], ArrowLeft: kinds[(index + 1) % 2], Home: "simple", End: "detail" }[event.key];
    if (!targetKind) return;
    event.preventDefault(); selectTab(targetKind); getElementById("tab-" + targetKind).focus();
  }

  function renderResultContent() {
    renderFirstStep();
    renderPaper();
  }

  function resetAnswers() {
    for (const answerKey of Object.keys(answers)) delete answers[answerKey];
    resumeState = null;
    sessionId = Math.random().toString(36).slice(2);

    // 結果を隠す前に、回答から作った文・リンク・修正用ボタンをすべて取り除く。
    for (const id of ["summary", "first-step", "paper", "paper-limit", "result-message"]) {
      getElementById(id).replaceChildren();
    }
    updatePaperTab("simple");
    getElementById("paper").className = "paper simple";
    getElementById("restart-confirm").hidden = true;
    getElementById("review").open = false;

    getMapSvg().querySelectorAll(".hover").forEach(area => area.classList.remove("hover"));
    getMapSvg().querySelectorAll(".mun-focus").forEach(outline => outline.setAttribute("d", emptyMapPath));
    // 質問を描き直すと入力欄と選択状態も初期化され、再開先は新しい第1問になる。
    activeQuestionFlow = coreQuestionFlow;
    currentQuestionIndex = 0;
    returnToResult = false;
    showQuestion();
  }

  function init() {
    document.querySelectorAll("summary").forEach(addSummaryToggle);
    initializeMap();
    renderSample();
    // トップの見本(PC): 画面の高さに収まるまでだけ、見本を縮める(大きい画面では、使い方の画面の見本と同じ大きさ)
    const fitSample = () => {
      const figure = document.querySelector(".start-sample"), paper = figure && figure.querySelector(".sample-paper");
      if (!paper) return;
      figure.style.width = figure.style.flexBasis = ""; paper.style.zoom = "";
      if (getElementById("start-view").hidden || !figure.offsetParent) return;
      const mainStyle = getComputedStyle(document.querySelector("main"));
      const availableHeight = innerHeight - document.querySelector(".site-header").offsetHeight - document.querySelector(".site-footer").offsetHeight
        - parseFloat(mainStyle.paddingTop) - parseFloat(mainStyle.paddingBottom) - figure.querySelector("figcaption").offsetHeight - 16;
      const paperHeight = paper.getBoundingClientRect().height, scale = Math.min(1, availableHeight / paperHeight);
      if (scale < 1) { figure.style.width = figure.style.flexBasis = figure.getBoundingClientRect().width * scale + "px"; paper.style.zoom = String(parseFloat(getComputedStyle(paper).zoom) * scale); }
    };
    addEventListener("resize", fitSample);
    fitStartSample = fitSample;
    // 文字の大きさ(小、中、大)。html の文字の大きさを % で変える(ブラウザの設定も効いたまま)。保存はしない
    document.querySelectorAll(".size-switch button").forEach(sizeButton => sizeButton.addEventListener("click", () => {
      document.documentElement.dataset.size = sizeButton.dataset.size;
      document.querySelectorAll(".size-switch button").forEach(button => button.setAttribute("aria-pressed", String(button === sizeButton)));
      fitSample();
    }));
    getElementById("print").addEventListener("click", () => window.print());
    getElementById("print-again").addEventListener("click", () => window.print());
    getElementById("tab-simple").addEventListener("click", () => selectTab("simple"));
    getElementById("tab-detail").addEventListener("click", () => selectTab("detail"));
    getElementById("tabs").addEventListener("keydown", handleTabKey);
    const updateNetworkMessage = () => { getElementById("net").textContent = navigator.onLine ? "" : "今は電波がありません。この画面は、そのまま使えます。"; };
    addEventListener("online", updateNetworkMessage); addEventListener("offline", updateNetworkMessage); updateNetworkMessage();
    getElementById('skip').addEventListener('click', () => selectAnswer(activeQuestionFlow[currentQuestionIndex], engine.UNKNOWN));
    getElementById('next').addEventListener('click', () => {
      const question = activeQuestionFlow[currentQuestionIndex];
      if (Object.prototype.hasOwnProperty.call(answers, question.id)) submitAnswerAndAdvance(question, answers[question.id]);
    });
    getElementById('finish').addEventListener('click', showResult);
    getElementById('resume').addEventListener('click', () => { if (resumeState) { const historyState = resumeState; restoreHistory(historyState); pushHistory(); } });
    // やり直し: 押したあと、画面の中で確認を出す(すぐには消さない)
    getElementById('restart-open').addEventListener('click', () => { getElementById('restart-confirm').hidden = false; getElementById('restart-text').focus(); });
    getElementById('restart-cancel').addEventListener('click', () => { getElementById('restart-confirm').hidden = true; getElementById('restart-open').focus(); });
    getElementById("back").addEventListener("click", () => {
      const previousIndex = findNextQuestionIndex(-1);
      if (previousIndex >= 0) { currentQuestionIndex = previousIndex; showQuestion(); }
      else if (returnToResult) { activeQuestionFlow = coreQuestionFlow; showResult(); }
      else showStart();
    });
    getElementById("more").addEventListener("click", () => { activeQuestionFlow = additionalQuestionFlow; currentQuestionIndex = 0; showQuestion(); });
    // 左上のロゴ: トップに戻る(答えは消さない。トップに「続きから再開する」が出る)
    getElementById("home-link").addEventListener("click", event => { event.preventDefault(); if (getElementById("start-view").hidden) showStart(); });
    getElementById("guide-link").addEventListener("click", event => { event.preventDefault(); if (getElementById("guide-view").hidden) showGuide(); });
    getElementById("guide-back").addEventListener("click", () => history.back());
    getElementById("start").addEventListener("click", () => { returnToResult = false; activeQuestionFlow = coreQuestionFlow; currentQuestionIndex = 0; showQuestion(); });
    getElementById("restart").addEventListener("click", resetAnswers);
    // ブラウザ・スマホの「戻る」「進む」: 履歴の状態から、同じ画面を復元する
    addEventListener("popstate", event => restoreHistory(event.state));
    // 開きっぱなしで日付が変わったとき、紙の作成日を直す
    let day = getLocalDate();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && getLocalDate() !== day && !getElementById("result-view").hidden) { day = getLocalDate(); renderResultContent(); }
    });
    isRestoringHistory = true; showStart(); isRestoringHistory = false;
    history.replaceState(getHistoryState(), "");
  }
  init();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
