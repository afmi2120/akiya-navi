/* あきやナビ 判定のコア(JavaScript版)。通信はしない。ブラウザでも Node でも動く。
 * 開発用に、同じ判定を Python でも書いてあり(提出物には入れていない)、同じ入力で結果が同じことを、開発側のテストで比べている。 */
(function (root) {
  "use strict";
  const UNKNOWN = "unknown", OTHER = "other", OUTSIDE = "outside", WINDOW = "window";
  const PREF = "県全体", ALL = "全地域";
  const LIKELY = "likely", CHECK = "check", NO = "no";
  const CATEGORY_ORDER = ["相談窓口", "補助金", "空き家バンク", "手続き", "その他"];
  const STALE_DAYS = 45;

  function checkCondition(c, answers) {
    if (c.q === WINDOW) return "unknown";   // 質問ではない「窓口で確認する条件」。何を答えても、いつも確認が必要
    let a = answers[c.q];
    if (c.q === "intent" && a === "other") a = "undecided";   // 「その他」は、判定では「まだ決めていない」と同じに扱う(手書きで中身を書くため)
    if (a === undefined || a === null || a === "" || a === UNKNOWN) return "unknown";
    if (Array.isArray(c.to_check_in) && c.to_check_in.includes(a)) return "unknown";
    if (c.in.length && !c.in.includes(a)) return "no";
    if (c.not_in.length && c.not_in.includes(a)) return "no";
    return "yes";
  }

  function matchConditions(conds, answers) {
    const met = [], toCheck = [], failed = [];
    for (const c of conds) {
      let r = checkCondition(c, answers);
      if (r === "no" && c.soft) r = "unknown";
      (r === "yes" ? met : r === "unknown" ? toCheck : failed).push(c.label);
    }
    const status = failed.length ? NO : toCheck.length ? CHECK : LIKELY;
    return { status, met, to_check: toCheck, failed };
  }

  function cityScopes(items) {
    return new Set(items.map(i => i.scope).filter(s => s !== PREF && s !== ALL));
  }

  function inScope(scope, municipality, many) {
    if (scope === ALL) return true;
    if (municipality === OUTSIDE) return false;
    if (scope === PREF) return true;
    if (!municipality || municipality === UNKNOWN) return !many;
    return municipality === scope;
  }

  function isExpired(m, today) {
    return !!(today && m.valid_until && m.valid_until < today);
  }

  function dayNumber(iso) {
    const [y, mo, d] = iso.split("-").map(Number);
    return Date.UTC(y, mo - 1, d) / 86400000;
  }

  function isStale(m, today, days) {
    if (!(today && m.verified && m.confirmed_date)) return false;
    return dayNumber(today) - dayNumber(m.confirmed_date) > (days === undefined ? STALE_DAYS : days);
  }

  function cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }

  function evaluateMeasures(measures, answers, today) {
    const mun = answers.municipality;
    const many = cityScopes(measures).size >= 2;
    const unknownMun = !mun || mun === UNKNOWN;
    const out = [];
    for (const m of measures) {
      if (!inScope(m.scope, mun, many)) continue;
      if (isExpired(m, today)) {
        out.push({ measure: m, match: { status: NO, met: [], to_check: [], failed: [`受付・開催の期限(${m.valid_until})が過ぎています`] } });
        continue;
      }
      let r = matchConditions(m.conditions, answers);
      if (m.scope !== PREF && unknownMun && r.status === LIKELY) {
        r = { status: CHECK, met: r.met, to_check: [`家が「${m.scope}」にあること`], failed: r.failed };
      } else if (m.scope !== PREF && unknownMun && r.status === CHECK) {
        r = { status: CHECK, met: r.met, to_check: [`家が「${m.scope}」にあること`].concat(r.to_check), failed: r.failed };
      }
      out.push({ measure: m, match: r });
    }
    const order = { likely: 0, check: 1, no: 2 };
    const cat = (c) => { const i = CATEGORY_ORDER.indexOf(c); return i < 0 ? CATEGORY_ORDER.length : i; };
    out.sort((x, y) =>
      cmp(order[x.match.status], order[y.match.status]) ||
      cmp(cat(x.measure.category), cat(y.measure.category)) ||
      cmp(x.measure.scope === PREF ? 1 : 0, y.measure.scope === PREF ? 1 : 0) ||
      cmp(x.measure.measure_id, y.measure.measure_id));
    return out;
  }

  function evaluateSteps(steps, answers) {
    const mun = answers.municipality;
    const many = cityScopes(steps).size >= 2;
    const out = steps.filter(s => inScope(s.scope, mun, many))
      .map(s => ({ step: s, match: matchConditions(s.conditions, answers) }))
      .filter(r => r.match.status !== NO);
    out.sort((a, b) => cmp(a.step.priority, b.step.priority) || cmp(a.step.step_id, b.step.step_id));
    return out;
  }

  function collectDocuments(results) {
    const out = new Map();
    for (const r of results) {
      if (r.match.status !== LIKELY && r.match.status !== CHECK) continue;
      for (const d of r.measure.documents || []) {
        if (!out.has(d)) out.set(d, []);
        if (!out.get(d).includes(r.measure.name)) out.get(d).push(r.measure.name);
      }
    }
    return Array.from(out.entries());
  }

  function unmatchedMunicipality(measures, answers) {
    const mun = answers.municipality;
    if (!mun || mun === UNKNOWN) return false;
    if (mun === OTHER || mun === OUTSIDE) return true;
    return !measures.some(m => m.scope === mun);
  }

  function municipalitiesOf(measures) {
    const seen = [];
    for (const m of measures) if (m.scope !== PREF && !seen.includes(m.scope)) seen.push(m.scope);
    return seen;
  }

  // 1問目。福井県内の17の市町村(data.js の municipalities)。画面では、福井県の地図で選ぶ(2026-12-03)。「わからない」は無い
  function municipalityQuestion(municipalities) {
    return {
      id: "municipality", label: "家があるのは、どの市町村ですか",
      options: municipalities.map(m => ({ value: m, label: m })),
      help: "",
    };
  }

  // 人が確認表で確かめた、市町村の窓口(data.js の windows)。無ければ null(画面にリンクを出さない)。
  // URL の形(https、公式のホスト)は、取り込みの道具と、配布の前の検査で確かめる
  function windowFor(windows, answers) {
    const mun = answers.municipality;
    return isBlank(mun) ? null : (windows || []).find(w => w.municipality === mun) || null;
  }

  function optionLabel(q, v) {
    const o = q.options.find(o => o.value === v);
    return o ? o.label : v;
  }

  function evaluateTopics(topics, questions, answers) {
    return topics.map(t => {
      const v = answers[t.q];
      const q = questions.find(q => q.id === t.q);
      return { topic: t, state: (v === undefined || v === null || v === "" || v === UNKNOWN) ? null : optionLabel(q, v) };
    });
  }

  // ---- A4の紙。紙には、利用者の答えと、安全側の一般的な文だけを載せる(URLも載せない)。
  // 金額、条件、期限、電話、時間、判定は、載せない(だから、紙には、判定の結果を使わない)。
  // 文面は、ここ1か所にまとめてある。
  const PAPER_TEXT = {
    title: { simple: "相談メモ(あきやナビ)", detail: "相談メモ(くわしい版)" },
    undecided: "相談で確認",
    // 手書き欄(アプリは預からない。面積も手書き)。lines は、書く行の数。
    handwriting: [
      { label: "住所", lines: 1 }, { label: "築年数", lines: 1 }, { label: "土地面積", lines: 1 },
      { label: "建物面積", lines: 1 }, { label: "氏名", lines: 1 }, { label: "電話番号", lines: 1 },
      { label: "所有者との関係", lines: 1 },   // 「困っていること」は、抽象的なので外した(2026-12-03、北川さん)
    ],
    // 基本の2つ(上のものが先)。ほかの文は、答え由来の文と、「窓口で、聞いてみたいこと」で選んだ文。
    baseAsks: ["まず何から始めればよいですか。", "契約や工事の前に必要な手続きはありますか。"],
  // 質問「窓口で、聞いてみたいこと」(複数選択。選ばなくても進める)。最初は、どれも選んでいない(代理の方の文も、ほかと同じ普通の選択肢)。
    // 判定には使わない。選んだ順に、紙の「窓口に聞きたいこと」と、画面の「相談で話すこと」に出る。
    // 文は、紙に載せてはいけない形(電話、お金、時刻、日付、判定の語など)に当たらない言い方にしてある。
    consult: {
      label: "窓口で聞いてみたいこと",
      options: [
        { value: "proxy", label: "代理の方が、相談してもよいですか。" },
        { value: "start", label: "まず何から始めればよいですか。" },
        { value: "before", label: "契約や工事の前に必要な手続きはありますか。" },
        { value: "sellrent", label: "売ったり貸したりしたいとき、どこに相談すればよいですか。" },
        { value: "registry", label: "名義(相続登記)は、どう進めればよいですか。" },
        { value: "heirs", label: "相続人が何人かいます。話し合いは、どう進めればよいですか。" },
        { value: "demolish", label: "家を壊すときの補助はありますか。" },
        { value: "belongings", label: "家の中の荷物(家財)の片づけで、相談できる所はありますか。" },
        { value: "remote", label: "遠くに住んでいます。見回りや管理は、どうすればよいですか。" },
        { value: "tax", label: "固定資産税などの税金は、どこに相談すればよいですか。" },
        { value: "loan", label: "家に抵当権(ローンの担保)が残っていないか、どう調べればよいですか。" },
        { value: "boundary", label: "土地の境界がわからないときは、どうすればよいですか。" },
      ],
    },
    // 答えによって加える、窓口への質問(derivedAsks が、この順で選ぶ。上のものが先。上限を超えたら、下のものから外れる)
    derivedAsks: {
      unlisted: "この市町村の、空き家の相談窓口は、どこですか。",
      outside: "家がある市町村の、空き家の相談窓口は、どこですか。",
      contractedApplied: "補助金の交付決定(出すと正式に決まった通知)を受けています。このあとの手続きで、気をつけることはありますか。",
      contractedYes: "契約や工事を、もう始めています。今からでも相談できる手続きはありますか。",
      registeredNo: "名義(相続登記)が済んでいません。何から進めればよいですか。",
      ownersOpen: "所有者(相続人)の間で、まだ話し合えていません。窓口では何を相談できますか。",
      heirs: "連絡のつかない相続人がいます。どう進めればよいですか。",
      far: "遠くに住んでいます。見回りや手続きは、どうすればよいですか。",
    },
    bring: ["固定資産税の納税通知書", "登記事項証明書", "図面や間取り図", "家の写真", "相続の書類(戸籍など)", "鍵や地図"],
    footer: "この紙は、ご本人の答えをもとにしています。",
    firstStep: {
      title: "まず、窓口に、先に相談してください",
      titleStarted: "もう契約や工事を始めていても、まず、窓口に相談してください",
      detail: "契約や工事の前に相談すると、話が早く進みます。行く前に、公式ページで、窓口の場所と受付の方法を確かめてください。",
      detailStarted: "始めたあとでも、相談できることがあります。行く前に、公式ページで、窓口の場所と受付の方法を確かめてください。",
      titleApproved: "交付決定後の手続きを、窓口に確認してください",
      detailApproved: "交付決定の通知内容と、契約・工事の状況を窓口に伝え、このあとの手続きを確認してください。",
    },
    labels: { municipality: "市町村", "intent": "どうしたいか", registered: "名義の変更(相続登記)", owners: "所有者(相続人)",
      contracted: "工事の契約", inheritance: "相続", built: "建てられた時期", structure: "構造",
      type: "建物の種類", distance: "所有者の住まい", bank: "空き家バンクへの登録",
      status: "今の状況", vacant_years: "誰も住まなくなってから",
      heirs_contact: "連絡のつかない相続人", topic: "いちばん相談したいこと" },
    // 選択肢の文を、そのまま使う(言い換えは無い。市町村は紙に載せない。2026-12-03)
    values: {},
  };
  // 状況の欄: 先頭の3つは、答えていなくても出す。残りは、答えたものだけ。
  const STATUS_ALWAYS = ["registered", "owners", "contracted"];
  // 市町村は載せない(住所を手書きするため。1問目は、最初の一歩の窓口に使う。2026-12-03、北川さん)
  // 「相談したいこと」の欄は外し、「いちばん相談したいこと」は、ここに載せる(同日)
  const STATUS_ORDER = ["intent", "topic", "registered", "owners", "heirs_contact", "contracted", "inheritance", "built",
    "structure", "type", "distance", "bank", "status", "vacant_years"];
  const LIMITS = {
    simple: { status: 6, asks: 7, bring: 6 },
    detail: { status: 14, asks: 7, bring: 6 },
  };
  const isBlank = v => v === undefined || v === null || v === "" || v === UNKNOWN;

  function deskUrl(measures, steps, answers) {
    const mun = answers.municipality;
    if (isBlank(mun) || mun === OUTSIDE) return null;
    if (mun === OTHER) {
      const desk = measures.find(m => m.scope === PREF && m.category === "相談窓口" && m.source_url);
      return desk ? desk.source_url : null;
    }
    const mine = steps.filter(s => s.scope === mun && s.source).sort((a, b) => cmp(a.priority, b.priority) || cmp(a.step_id, b.step_id));
    return mine.length ? mine[0].source : null;
  }

  function firstStep(measures, steps, answers) {
    const t = PAPER_TEXT.firstStep;
    const c = answers.contracted;   // yes: 契約や工事を始めた。applied: 補助の交付決定を受けた
    return { title: c === "yes" ? t.titleStarted : c === "applied" ? t.titleApproved : t.title,
      detail: c === "yes" ? t.detailStarted : c === "applied" ? t.detailApproved : t.detail, url: deskUrl(measures, steps, answers) };
  }

  // 答えから作る、窓口への質問。優先順位(上が先): 収録していない市町村、交付決定、契約や工事の開始、名義、所有者、連絡のつかない相続人、遠方。
  // twin: 「窓口で、聞いてみたいこと」に、ほぼ同じ意味の選択肢があるもの(選んだときは、重ねて出さない)
  function derivedAsks(a) {
    const T = PAPER_TEXT.derivedAsks, asks = [];
    if (a.municipality === OTHER) asks.push({ key: "unlisted", text: T.unlisted });
    if (a.municipality === OUTSIDE) asks.push({ key: "unlisted", text: T.outside });
    if (a.contracted === "applied") asks.push({ key: "contractedApplied", text: T.contractedApplied });
    if (a.contracted === "yes") asks.push({ key: "contractedYes", text: T.contractedYes });
    if (a.registered === "no" && a.inheritance !== "none") asks.push({ key: "registeredNo", text: T.registeredNo, twin: "registry" });
    if (a.owners === "multi_open") asks.push({ text: T.ownersOpen });
    if (a.heirs_contact === "yes") asks.push({ text: T.heirs });
    if (a.distance === "far_out" || a.distance === "far_pref") asks.push({ text: T.far, twin: "remote" });
    return asks;
  }

  // 質問「窓口で、聞いてみたいこと」。いくつでも選べる(12個の選択肢のどれも、同じ扱い。2026-11-29、北川さん)。
  // 紙には、窓口への質問の上限(LIMITS の asks、7行)まで、選んだ順に載る。入らない分は、画面で一覧にする
  const CONSULT_MAX = PAPER_TEXT.consult.options.length;
  // 結果の「今の状況」のボタンの項目名(紙の項目名と同じ)
  const summaryLabel = id => PAPER_TEXT.labels[id];
  function consultQuestion() {
    const c = PAPER_TEXT.consult;
    return { id: "asks", label: c.label, multi: true, max: CONSULT_MAX, options: c.options.map(o => ({ value: o.value, label: o.label })),
      help: "選んだ文は、選んだ順に、相談メモに載ります。" };
  }
  // 選んだ文の印(選んだ順)。まだ選んでいない(answers.asks が無い)ときは、空
  function selectedAsks(answers) {
    const known = PAPER_TEXT.consult.options.map(o => o.value);
    if (!Array.isArray(answers.asks)) return [];
    const out = [];
    for (const id of answers.asks) if (known.includes(id) && !out.includes(id)) out.push(id);
    return out;
  }
  function consultText(id) { return PAPER_TEXT.consult.options.find(o => o.value === id).label; }

  // 窓口への質問(上限 max。選んだ文は、代理の方の文も含めて、選んだ順)。
  // 順番: 重要な固定の質問(収録していない市町村、交付決定、契約や工事の開始、名義)、選んだ文(選んだ順)、
  // そのほかの答え由来の文(優先順位の順)、基本の文。上限を超えた分は、下のものから外れる。
  const FIXED_KEYS = ["unlisted", "contractedApplied", "contractedYes", "registeredNo"];
  function paperAsks(answers, max) {
    const picked = selectedAsks(answers);
    const list = [];
    const add = t => { if (!list.includes(t)) list.push(t); };
    const derived = derivedAsks(answers).filter(d => !(d.twin && picked.includes(d.twin)));
    derived.filter(d => FIXED_KEYS.includes(d.key)).forEach(d => add(d.text));
    picked.forEach(id => add(consultText(id)));
    derived.forEach(d => add(d.text));
    PAPER_TEXT.baseAsks.forEach(add);
    return list.slice(0, max);
  }

  function japaneseDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return `${y}年${m}月${d}日`;
  }

  const otherText = answers => answers.intent === "other" && typeof answers.intent_other === "string"
    ? answers.intent_other.replace(/\s+/g, " ").trim().slice(0, 30) : "";
  // 状況の欄: STATUS_ORDER の順。上限を超えるときは、工事の契約の行を必ず残し、残りは順番で上限まで。
  const STATUS_MUST = ["contracted"];
  function statusRows(answers, qs, max) {
    const T = PAPER_TEXT;
    const rows = [];
    for (const id of STATUS_ORDER) {
      const q = qs.find(q => q.id === id);
      if (!q) continue;
      const blank = isBlank(answers[id]);
      if (blank && !STATUS_ALWAYS.includes(id)) continue;
      const own = (T.values[id] || {})[answers[id]];
      const typed = id === "intent" ? otherText(answers) : "";   // 「その他」で書いた文があれば、「その他」の代わりに、その文
      rows.push({ id, label: T.labels[id], value: blank ? T.undecided : typed || own || optionLabel(q, answers[id]) });
    }
    const keep = new Set(rows.filter(r => STATUS_MUST.includes(r.id)).map(r => r.id));
    for (const r of rows) if (keep.size < max) keep.add(r.id);
    return rows.filter(r => keep.has(r.id)).map(r => ({ label: r.label, value: r.value }));
  }

  // 紙: 窓口の人が読むものだけ。「相談したいこと」の欄は外した(2026-12-03、北川さん。意向は「家の状況」の行に載る)。窓口の欄、最初の一歩、制度名、未確認の札、免責の文は、載せない。
  function buildPaper(answers, questions, munQ, measures, steps, today, kind) {
    const T = PAPER_TEXT, limit = LIMITS[kind] || LIMITS.simple;
    return {
      kind: LIMITS[kind] ? kind : "simple", title: T.title[kind] || T.title.simple, date: japaneseDate(today),
      status: statusRows(answers, [munQ].concat(questions), limit.status),
      handwriting: T.handwriting.slice(),
      asks: paperAsks(answers, limit.asks),
      bring: T.bring.slice(0, limit.bring),
      footer: T.footer,
    };
  }

  const api = { UNKNOWN, OTHER, OUTSIDE, PREF, ALL, LIKELY, CHECK, NO, STALE_DAYS,
    matchConditions, evaluateMeasures, evaluateSteps, unmatchedMunicipality, municipalitiesOf,
    municipalityQuestion, evaluateTopics, collectDocuments, isExpired, isStale,
    firstStep, deskUrl, windowFor, buildPaper, consultQuestion, selectedAsks, summaryLabel };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AkiyaEngine = api;
})(typeof self !== "undefined" ? self : this);
