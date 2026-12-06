window.AKIYA_DATA = {
 "dataset": "candidates",
 "built": "2026-12-03",
 "warnings": [],
 "questions": [
  {
   "id": "topic",
   "label": "いちばん相談したいことは",
   "help": "",
   "options": [
    {
     "value": "sell_rent",
     "label": "売る・貸す"
    },
    {
     "value": "inherit",
     "label": "相続・名義"
    },
    {
     "value": "manage",
     "label": "管理(見回りなど)"
    },
    {
     "value": "demolish",
     "label": "解体"
    },
    {
     "value": "belongings",
     "label": "家財の片づけ"
    },
    {
     "value": "reform",
     "label": "リフォーム"
    },
    {
     "value": "legal",
     "label": "法律・税金"
    },
    {
     "value": "other",
     "label": "その他"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "status",
   "label": "家の今の状況は",
   "help": "",
   "options": [
    {
     "value": "vacant",
     "label": "すでに誰も住んでいない"
    },
    {
     "value": "soon",
     "label": "もうすぐ誰も住まなくなる"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "vacant_years",
   "label": "誰も住まなくなって、どのくらいですか",
   "help": "",
   "options": [
    {
     "value": "lt1",
     "label": "1年未満"
    },
    {
     "value": "y1to3",
     "label": "1年から3年"
    },
    {
     "value": "gt3",
     "label": "3年より長い"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "built",
   "label": "いつ頃建てられましたか",
   "help": "1981年6月から、建築の耐震基準が変わっています。",
   "options": [
    {
     "value": "pre1981",
     "label": "1981年5月以前(昭和56年5月まで)"
    },
    {
     "value": "post1981",
     "label": "1981年6月以降"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "structure",
   "label": "建物の主な構造は",
   "help": "",
   "options": [
    {
     "value": "wood",
     "label": "木造"
    },
    {
     "value": "other",
     "label": "鉄骨・コンクリートなど"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "registered",
   "label": "名義の変更(相続登記)は済んでいますか",
   "help": "相続登記は、家や土地の名義を、受け継いだ方に変える手続きです。",
   "options": [
    {
     "value": "yes",
     "label": "済んでいる"
    },
    {
     "value": "no",
     "label": "済んでいない"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "inheritance",
   "label": "この家は、相続したものですか",
   "help": "相続の日から数えます。税の特例の期限に関わります。",
   "options": [
    {
     "value": "recent3",
     "label": "相続した(相続から3年以内)"
    },
    {
     "value": "over3",
     "label": "相続した(3年より前)"
    },
    {
     "value": "future",
     "label": "これから相続する"
    },
    {
     "value": "none",
     "label": "相続ではない"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "owners",
   "label": "所有者(相続人)は",
   "help": "相続人は、家などを受け継ぐ方のことです。分かる範囲で選んでください。",
   "options": [
    {
     "value": "one",
     "label": "1人"
    },
    {
     "value": "multi_agreed",
     "label": "複数いて、方針は話し合えている"
    },
    {
     "value": "multi_open",
     "label": "複数いて、まだ話し合えていない"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "type",
   "label": "建物の種類は",
   "help": "",
   "options": [
    {
     "value": "detached",
     "label": "一戸建て"
    },
    {
     "value": "mixed",
     "label": "店舗や事務所がついた一戸建て(併用住宅)"
    },
    {
     "value": "apartment",
     "label": "アパート・長屋(共同住宅)"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "intent",
   "label": "この家を、どうしたいですか",
   "help": "",
   "options": [
    {
     "value": "sell",
     "label": "売りたい"
    },
    {
     "value": "rent",
     "label": "貸したい"
    },
    {
     "value": "demolish",
     "label": "壊したい"
    },
    {
     "value": "use",
     "label": "自分や家族で使いたい"
    },
    {
     "value": "undecided",
     "label": "まだ決めていない"
    },
    {
     "value": "other",
     "label": "その他"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "contracted",
   "label": "解体や荷物の処分などの、工事の契約は",
   "help": "補助は、契約や着手の前に申請することが、条件のものがほとんどです。",
   "options": [
    {
     "value": "no",
     "label": "まだ契約していない"
    },
    {
     "value": "applied",
     "label": "窓口で申請して、交付決定(補助金を出すと正式に決まった通知)を受けている"
    },
    {
     "value": "yes",
     "label": "交付決定の前に、すでに契約した(または、工事を始めた)"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "bank",
   "label": "空き家情報バンクへの登録は",
   "help": "売る・貸すときに、市の「空き家情報バンク」に載せる制度があります。補助の条件になっているものがあります。",
   "options": [
    {
     "value": "registered",
     "label": "もう登録している"
    },
    {
     "value": "planned",
     "label": "これから登録を考えている"
    },
    {
     "value": "no",
     "label": "登録したくない"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "distance",
   "label": "所有者は、家からどのくらい離れて住んでいますか",
   "help": "",
   "options": [
    {
     "value": "near",
     "label": "近い(車で30分以内)"
    },
    {
     "value": "far_pref",
     "label": "遠い(県内)"
    },
    {
     "value": "far_out",
     "label": "県外"
    },
    {
     "value": "facility",
     "label": "施設などに入所している"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  },
  {
   "id": "heirs_contact",
   "label": "連絡のつかない相続人は",
   "help": "分かる範囲で大丈夫です。",
   "options": [
    {
     "value": "yes",
     "label": "いる"
    },
    {
     "value": "no",
     "label": "いない"
    },
    {
     "value": "unknown",
     "label": "わからない"
    }
   ]
  }
 ],
 "topics": [
  {
   "q": "intent",
   "title": "この家を、どうしたいか",
   "ask": "売る、貸す、壊す、自分たちで使う。どれにしたいか、まだ決めていないか。選ぶ方向で、使える制度や窓口が変わります。"
  },
  {
   "q": "registered",
   "title": "名義(相続登記)",
   "ask": "家の名義が、いま誰になっているか。相続の登記が済んでいるか。"
  },
  {
   "q": "owners",
   "title": "所有者(相続人)と、話し合い",
   "ask": "所有者は誰か。家族で、この家をどうするか、話し合えているか。"
  },
  {
   "q": "contracted",
   "title": "工事の契約",
   "ask": "解体や片付けの契約・着手は、まだか。補助は、契約や着手の前に申請することが条件のものが多いです。"
  },
  {
   "q": "distance",
   "title": "管理(見回り、手入れ)",
   "ask": "所有者が遠くに住んでいる場合、見回りや、草木の手入れを、誰がどうするか。"
  }
 ],
 "measures": [
  {
   "measure_id": "F01",
   "scope": "福井市",
   "category": "補助金",
   "name": "老朽危険空き家等除却支援事業(令和8年度)・老朽危険空き家等",
   "summary": "老朽危険空き家等の解体費の一部を補助。老朽危険空き家等とは、特定空き家等、または不良住宅(外観の目視評点が50点以上、かつ全体で100点以上の、主に居住用の建物)。補助は、延べ床面積×5,000円と、解体費の2分の1の、安い方(上限50万円)。特定空き家等で、特定の条件(接する道路が全部3m以内、非木造、延べ床200㎡以上のどれか)に当たる場合や、跡地を自治会等が10年以上地域利用する場合は、延べ床面積×1万円と解体費の2分の1の安い方(上限100万円)。建物や敷地内の物を全部撤去して更地にし、福井市内に事業所のある業者に頼む。対象になるかは、職員の現地調査(点数)で決まる。 申請の受付期間は令和8年11月30日まで(先着順。期間中でも予算額に達したら締め切る場合がある。パンフレットの記載)。代理受領制度を使うと、解体業者が補助金を受け取るので、申請者は、工事費と補助額の差額だけを先に払えばよい(例: 工事費150万円、補助50万円なら、100万円を払う)。ただし、業者によっては断られる場合があり、補助金が業者に払われるまでに時間がかかる。",
   "conditions": [
    {
     "q": "status",
     "label": "現在、誰も住んでいない空き家である",
     "in": [
      "vacant"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "soon"
     ]
    },
    {
     "q": "window",
     "label": "建物が、倒れそう・崩れそうな所がある(老朽危険の目安)",
     "in": [
      "confirm"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "intent",
     "label": "解体をする、または売却前に更地にする予定がある",
     "in": [
      "demolish"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "sell",
      "undecided"
     ]
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "事前説明を受ける → 交付申請 → 交付決定 → 工事の契約・着手(必ず交付決定の後) → 完了 → 実績報告(令和9年3月31日まで) → 補助額の確定 → 請求。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_elimination.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "2026-11-30",
   "documents": []
  },
  {
   "measure_id": "F02",
   "scope": "福井市",
   "category": "補助金",
   "name": "老朽危険空き家等除却支援事業(令和8年度)・準老朽/旧耐震基準",
   "summary": "準老朽危険空き家等・旧耐震基準の空き家等の解体費を補助。準老朽は、外観の目視評点が50点以上で、木造、昭和56年5月31日までに着工・建築、迷惑度の基準を満たすもの(または、床上浸水以上の水害を受けたもの)。旧耐震基準の空き家等は、評点25点以上で、同じ条件に加え、居住誘導区域内にあり、事業の用に供していないもの(跡地を地域利用・建替え居住・売却する場合)。補助額は、延べ床面積×5,000円と解体費の2分の1の安い方で、上限は30万円(要綱第7条)。パンフレットには「30万円又は10万円」とあるが、10万円になる条件は要綱に見当たらない(窓口で確認)。 申請の受付期間は令和8年11月30日まで(先着順。期間中でも予算額に達したら締め切る場合がある。パンフレットの記載)。代理受領制度を使うと、解体業者が補助金を受け取るので、申請者は、工事費と補助額の差額だけを先に払えばよい。ただし、業者によっては断られる場合があり、補助金が業者に払われるまでに時間がかかる。",
   "conditions": [
    {
     "q": "status",
     "label": "現在、誰も住んでいない空き家である",
     "in": [
      "vacant"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "soon"
     ]
    },
    {
     "q": "built",
     "label": "1981年6月より前(昭和56年5月31日まで)に建てられた",
     "in": [
      "pre1981"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "structure",
     "label": "木造である",
     "in": [
      "wood"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "window",
     "label": "建物が傷んでいる(迷惑度の基準は、現地調査で判定)",
     "in": [
      "confirm"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "intent",
     "label": "解体をする、または売却前に更地にする予定がある",
     "in": [
      "demolish"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "sell",
      "undecided"
     ]
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "F01と同じ。事前説明 → 交付申請 → 交付決定 → 契約・着手 → 実績報告 → 請求。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_elimination.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "2026-11-30",
   "documents": []
  },
  {
   "measure_id": "F03",
   "scope": "福井市",
   "category": "補助金",
   "name": "空き家家財処分支援事業(令和8年度)",
   "summary": "空き家に残された家具・寝具の処分費や、家電リサイクル法の対象の家電の処分費を、3分の2(上限5万円)補助。対象事業費が3万円以上。他者に頼む場合は一般廃棄物許可業者に。実績報告までに福井市空き家情報バンクに登録し、交付後2年以上登録を続ける一戸建てが対象。1戸につき1回。",
   "conditions": [
    {
     "q": "type",
     "label": "アパートや長屋(共同住宅)でない",
     "in": [],
     "not_in": [
      "apartment"
     ],
     "soft": false
    },
    {
     "q": "type",
     "label": "店舗や事務所がついていない一戸建てである(併用住宅が対象かは、市に確認)",
     "in": [
      "detached"
     ],
     "not_in": [],
     "soft": true
    },
    {
     "q": "window",
     "label": "家の中に荷物が残っている(荷物の量は、窓口で確認)",
     "in": [
      "confirm"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "intent",
     "label": "家を売る、または貸す",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    },
    {
     "q": "bank",
     "label": "空き家情報バンクに登録する(もう登録している、またはこれから登録する)",
     "in": [
      "registered",
      "planned"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "交付申請書を、着手の2週間前を目途に住宅政策課の窓口へ → 交付決定 → 決定から3か月以内に契約 → 完了 → 実績報告(申請と同じ年度内) → 請求。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_kazaisyobun.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": []
  },
  {
   "measure_id": "F04",
   "scope": "福井市",
   "category": "補助金",
   "name": "空き家診断支援事業(令和8年度)",
   "summary": "空き家診断士(既存住宅状況調査技術者)による、基礎や外壁のひび割れ・雨漏りなどの劣化の調査費を、3分の2(上限3万5千円)補助。実績報告までに福井市空き家情報バンクに登録する一戸建てが対象。1戸につき1回。市内業者の請負であること。",
   "conditions": [
    {
     "q": "type",
     "label": "アパートや長屋(共同住宅)でない",
     "in": [],
     "not_in": [
      "apartment"
     ],
     "soft": false
    },
    {
     "q": "type",
     "label": "店舗や事務所がついていない一戸建てである(併用住宅が対象かは、市に確認)",
     "in": [
      "detached"
     ],
     "not_in": [],
     "soft": true
    },
    {
     "q": "intent",
     "label": "家を売る、または貸す",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    },
    {
     "q": "bank",
     "label": "空き家情報バンクに登録する(もう登録している、またはこれから登録する)",
     "in": [
      "registered",
      "planned"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "交付申請書を、着手の2週間前を目途に住宅政策課の窓口へ → 交付決定 → 決定から3か月以内に契約 → 完了 → 実績報告 → 請求。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/sisei/hojyo/kurasi/akiya_shindan31.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": []
  },
  {
   "measure_id": "F05",
   "scope": "福井市",
   "category": "補助金",
   "name": "空き家適正管理促進事業(令和8年度)",
   "summary": "県に登録された管理代行サービス事業者に、空き家の管理を頼む費用の3分の1(年3万6千円まで、最長24か月)を補助。使われなくなって1年以上の市内の空き家の所有者等(法人を除く)が対象。外観調査(3か月に1回以上)と、所有者への報告を必ず含み、建物内部の確認・内部換気・通水・郵便物の確認・草刈りなどから2つ以上を含む、継続的なサービスが対象。",
   "conditions": [
    {
     "q": "status",
     "label": "現在、誰も住んでいない",
     "in": [
      "vacant"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "vacant_years",
     "label": "誰も住まなくなって1年以上",
     "in": [
      "y1to3",
      "gt3"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "intent",
     "label": "自分や家族で、すぐに再び使う予定ではない",
     "in": [],
     "not_in": [
      "use"
     ],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    }
   ],
   "how_to_apply": "申請 → 交付決定(この後で、管理代行サービスの契約を結ぶ) → 実績報告 → 請求。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/p024206.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": []
  },
  {
   "measure_id": "F06",
   "scope": "福井市",
   "category": "相談窓口",
   "name": "空き家流通アドバイザー派遣事業(令和8年度)",
   "summary": "市に登録された宅建業者などのアドバイザーを、無料で1回派遣。現地の確認と聞き取りをして、空き家の流通・活用の助言、市の支援制度の紹介、制度を使う手続きのサポートをしてくれる。",
   "conditions": [
    {
     "q": "type",
     "label": "アパートや長屋(共同住宅)でない",
     "in": [],
     "not_in": [
      "apartment"
     ],
     "soft": false
    },
    {
     "q": "type",
     "label": "店舗や事務所がついていない一戸建てである(併用住宅が対象かは、市に確認)",
     "in": [
      "detached"
     ],
     "not_in": [],
     "soft": true
    },
    {
     "q": "intent",
     "label": "売る・貸すことを検討している",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    }
   ],
   "how_to_apply": "様式第6号(派遣申請書)に、市町村税の納税証明書を添えて、住宅政策課の窓口へ。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_ad.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": [
    "市町村税の納税証明書"
   ]
  },
  {
   "measure_id": "F07",
   "scope": "福井市",
   "category": "空き家バンク",
   "name": "福井市空き家情報バンク(登録)",
   "summary": "売りたい・貸したい空き家の情報を、市のホームページで公開し、買いたい・借りたい人に紹介する。市は情報提供と連絡調整をするだけで、売買・賃貸の交渉や契約の仲介にはかかわらない。宅建業者でない所有者は、必ず宅建業者に媒介を頼む。農地付き空き家も登録できる。登録が、診断・家財処分などの補助の条件になっている。",
   "conditions": [
    {
     "q": "intent",
     "label": "売る・貸すつもりがある",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    }
   ],
   "how_to_apply": "登録申込フォームで、登録申込書(様式第1号)、空き家情報カード、位置図、間取り図、写真を提出。市街化調整区域は、先に都市計画課(0776-20-5450)に、公図と登記事項証明書で確認。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/p003410.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": [
    "位置図",
    "間取り図",
    "写真",
    "(市街化調整区域のときは)公図と登記事項証明書"
   ]
  },
  {
   "measure_id": "F10",
   "scope": "福井市",
   "category": "手続き",
   "name": "被相続人居住用家屋等確認書の発行(相続した空き家を売る場合の税の特例)",
   "summary": "相続した家(または壊した後の土地)を売ったとき、譲渡所得から3,000万円(相続人が3人以上なら2,000万円)を特別控除する特例を受けるために必要な「確認書」を、市が発行する。相続日から3年を過ぎる年の12月31日までに売ることなどが条件で、耐震性のない家は、耐震リフォームをしたものに限るのが原則。令和6年1月1日以降の譲渡では、譲渡のときから翌年2月15日までに耐震基準に適合した場合や、家屋の全部を取り壊した場合も、対象になる(市のページの記載)。適用期限は令和9年12月31日まで。",
   "conditions": [
    {
     "q": "inheritance",
     "label": "相続した家、またはこれから相続する家",
     "in": [],
     "not_in": [
      "none"
     ],
     "soft": false
    },
    {
     "q": "inheritance",
     "label": "売る時期が、相続から3年を経過する年の12月31日までに入ること(税務署・窓口で確認)",
     "in": [],
     "not_in": [
      "none"
     ],
     "soft": false,
     "to_check_in": [
      "recent3",
      "over3",
      "future"
     ]
    },
    {
     "q": "intent",
     "label": "家を売る、または壊して土地を売る",
     "in": [
      "sell"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "demolish",
      "undecided"
     ]
    }
   ],
   "how_to_apply": "様式(家を売る場合は1-1、壊した後の敷地を売る場合は1-2など)と必要書類を、住宅政策課の窓口に提出。確認書が届くまで通常2週間ほど。",
   "contact": "福井市 建設部 住宅政策課 0776-20-5571(平日8:30〜17:15)。〒910-8511 福井市大手3丁目10-1 市役所本館4階",
   "source_url": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/p017663.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": []
  },
  {
   "measure_id": "F11",
   "scope": "県全体",
   "category": "相談窓口",
   "name": "空き家相談総合窓口(のれん会空き家管理センター)",
   "summary": "空き家の相談を無料で受ける窓口。平日9:00〜12:00、13:00〜17:00(土日祝休日を除く)。物件の紹介を受けて売買・賃貸の契約をする場合は、料金がかかる。",
   "conditions": [],
   "how_to_apply": "電話か窓口で相談。",
   "contact": "福井市御幸4丁目12-15 / 0776-21-5151",
   "source_url": "https://akiya.pref.fukui.lg.jp/about/counselor",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": []
  },
  {
   "measure_id": "F12",
   "scope": "県全体",
   "category": "その他",
   "name": "福井県空き家管理代行サービス事業者登録名簿",
   "summary": "遠方に住むなどで、直接管理しにくい所有者向け。県に登録した管理代行事業者34社の名簿(PDF)から、事業者を探せる。サービスの内容、訪問の回数、費用は事業者ごとに違うので、各事業者に問い合わせる。市町村が、利用者への補助を実施している(福井市はF05)。",
   "conditions": [
    {
     "q": "distance",
     "label": "所有者が遠くに住んでいる(県内・県外)。施設に入所している場合は、窓口に確認",
     "in": [
      "far_pref",
      "far_out"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "facility"
     ]
    }
   ],
   "how_to_apply": "県のページの名簿(PDF)で事業者を選び、各事業者に問い合わせる。",
   "contact": "福井県 建築住宅課 住まいづくりグループ 0776-20-0506 / kenjyu@pref.fukui.lg.jp",
   "source_url": "https://www.pref.fukui.lg.jp/doc/kenchikujyuutakuka/akiyakanridaikoujigyousha.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": []
  },
  {
   "measure_id": "SK-M01",
   "scope": "坂井市",
   "category": "補助金",
   "name": "空家除却支援事業(令和8年度)・準老朽空家",
   "summary": "昭和56年5月31日以前に建築された木造の空家で、外観の目視評点が25点以上の基準を超え、危険と判断されたもの(準老朽空家)の解体費を補助。補助率は対象経費の3分の1以内、限度額30万円。次のどれかに当たる場合は40万円: 延床面積200㎡以上、敷地が幅3m未満の道路沿いか未接道、坂井市特定景観区域内、居住誘導区域内で除却後に一戸建てを建てて住む・敷地を売る・自治会等が活用する。動産、庭木、塀、門扉、地下埋設物の除却費は対象外。アパートや長屋でなく、空家の原因が火災でなく、所有権以外の権利(抵当権など)がなく、除却後に他の建物が残らず、令和9年1月31日までに工事が終わる見込みのもの。",
   "conditions": [
    {
     "q": "status",
     "label": "現在、誰も住んでいない空き家である",
     "in": [
      "vacant"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "soon"
     ]
    },
    {
     "q": "built",
     "label": "1981年6月より前(昭和56年5月31日以前)に建てられた",
     "in": [
      "pre1981"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "structure",
     "label": "木造である",
     "in": [
      "wood"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "window",
     "label": "建物が傷んでいる(外観の評点が25点以上かは、市の外観調査で判定)",
     "in": [
      "confirm"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "type",
     "label": "アパートや長屋(共同住宅)でない",
     "in": [],
     "not_in": [
      "apartment"
     ],
     "soft": false
    },
    {
     "q": "type",
     "label": "店舗や事務所がついていない一戸建てである(併用住宅が対象かは、市に確認)",
     "in": [
      "detached"
     ],
     "not_in": [],
     "soft": true
    },
    {
     "q": "intent",
     "label": "解体をする、または売却前に更地にする予定がある",
     "in": [
      "demolish"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "sell",
      "undecided"
     ]
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "まず、事前相談票(位置図、見取図・間取り図(建築年月つき)、現況写真(外観2面以上))を出す → 市の職員が外観調査で対象かを判定 → 対象なら交付申請(事業開始の2週間前を目途) → 交付決定 → 契約・着手 → 完了(令和9年1月31日まで)。オンライン申請もできる。",
   "contact": "坂井市 総合政策部 移住定住推進課 空家対策室 0776-50-3036(月〜金 8:30〜17:15)。〒919-0592 坂井市坂井町下新庄1-1",
   "source_url": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-jokyaku.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "2026-12-18",
   "documents": [
    "位置図",
    "見取図・間取り図(建築年月つき)",
    "現況写真(外観2面以上)"
   ]
  },
  {
   "measure_id": "SK-M02",
   "scope": "坂井市",
   "category": "補助金",
   "name": "空家除却支援事業(令和8年度)・老朽危険空家等",
   "summary": "外観の目視評点が100点以上の基準を超え、危険と判断された空家(老朽危険空家等)の解体費を補助。延床面積の2分の1以上が居住用だったこと(特定空家の場合は除く)。補助率は対象経費の3分の1以内、限度額50万円。次のどれかに当たる場合は100万円: 木造以外、延床面積200㎡以上、敷地が幅3m未満の道路沿いか未接道、坂井市特定景観区域内、居住誘導区域内で除却後に一戸建てを建てて住む・敷地を売る・自治会等が活用する。動産、庭木、塀、門扉、地下埋設物の除却費は対象外。アパートや長屋でなく、空家の原因が火災でなく、所有権以外の権利がなく、除却後に他の建物が残らず、令和9年1月31日までに工事が終わる見込みのもの。",
   "conditions": [
    {
     "q": "status",
     "label": "現在、誰も住んでいない空き家である",
     "in": [
      "vacant"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "soon"
     ]
    },
    {
     "q": "window",
     "label": "建物が、倒れそう・崩れそうな所がある(評点が100点以上かは、市の外観調査で判定)",
     "in": [
      "confirm"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "type",
     "label": "アパートや長屋(共同住宅)でない",
     "in": [],
     "not_in": [
      "apartment"
     ],
     "soft": false
    },
    {
     "q": "type",
     "label": "店舗や事務所がついていない一戸建てである(併用住宅が対象かは、市に確認)",
     "in": [
      "detached"
     ],
     "not_in": [],
     "soft": true
    },
    {
     "q": "intent",
     "label": "解体をする、または売却前に更地にする予定がある",
     "in": [
      "demolish"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "sell",
      "undecided"
     ]
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "SK-M01と同じ。事前相談票を出して外観調査 → 対象なら交付申請 → 交付決定 → 契約・着手 → 完了。補助額が50万円を超える場合は、完了後2週間以内に、書類検査と現地検査(施工業者と申請者の立ち会い)を受ける。",
   "contact": "坂井市 総合政策部 移住定住推進課 空家対策室 0776-50-3036(月〜金 8:30〜17:15)。〒919-0592 坂井市坂井町下新庄1-1",
   "source_url": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-jokyaku.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "2026-12-18",
   "documents": []
  },
  {
   "measure_id": "SK-M03",
   "scope": "坂井市",
   "category": "補助金",
   "name": "空家家財処分支援事業(令和8年度)",
   "summary": "空家の家財の収集・運搬・処分費、家電リサイクル法の対象の家電のリサイクル費、空家の清掃料などを、対象経費の3分の2以内(限度額10万円)補助。坂井市空き家情報バンクに、すでに登録されている空家、または家財処分のあと速やかに登録する空家の所有者等で、バンクに2年以上登録する見込みのある人が対象。第三者に委託する場合は、坂井市の一般廃棄物処理(収集・運搬)許可業者に。除草や草木の伐採・処分の費用は対象外。原則として、1棟につき1回。令和9年1月31日までに事業が終わる見込みが要る。",
   "conditions": [
    {
     "q": "window",
     "label": "家の中に荷物が残っている(荷物の量は、窓口で確認)",
     "in": [
      "confirm"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "intent",
     "label": "家を売る、または貸す",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    },
    {
     "q": "bank",
     "label": "空き家情報バンクに登録する(もう登録している、またはこれから登録する)",
     "in": [
      "registered",
      "planned"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "交付申請書と概要書などを、事業開始の2週間前を目途に空家対策室へ(オンライン申請もできる)→ 交付決定 → 事業着手 → 完了。所有権者が複数なら、全所有権者の同意書が要る。",
   "contact": "坂井市 総合政策部 移住定住推進課 空家対策室 0776-50-3036(月〜金 8:30〜17:15)。〒919-0592 坂井市坂井町下新庄1-1",
   "source_url": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/akiya/kazaishobun.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "2026-12-18",
   "documents": []
  },
  {
   "measure_id": "SK-M04",
   "scope": "坂井市",
   "category": "補助金",
   "name": "空家診断促進事業(令和8年度)",
   "summary": "空家診断(既存住宅状況調査)の費用を、対象経費の3分の2以内(限度額3万5千円)補助。空き家情報バンクに、すでに登録されている空家、または診断のあと速やかに登録する空家の所有者等、または、登録済みの空家を買う人が対象。バンクに2年以上登録する見込みの条件は、所有者等の場合だけ(購入者には求められない。ページの記載)。診断は、空家診断士が、既存住宅状況調査方法基準に沿って行うもの。原則として、1棟につき1回。令和9年1月31日までに事業が終わる見込みが要る。",
   "conditions": [
    {
     "q": "intent",
     "label": "家を売る、または貸す",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    },
    {
     "q": "bank",
     "label": "空き家情報バンクに登録する(もう登録している、またはこれから登録する)",
     "in": [
      "registered",
      "planned"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "contracted",
     "label": "交付決定の前に、工事や処分の契約・着手をしていない(補助は、契約や着手の前の申請が条件)",
     "in": [],
     "not_in": [
      "yes"
     ],
     "soft": false,
     "to_check_in": [
      "applied"
     ]
    }
   ],
   "how_to_apply": "交付申請書と概要書などを、事業開始の2週間前を目途に空家対策室へ → 交付決定 → 診断の実施 → 完了。登記事項証明書または固定資産税納税通知書などの写しが要る。",
   "contact": "坂井市 総合政策部 移住定住推進課 空家対策室 0776-50-3036(月〜金 8:30〜17:15)。〒919-0592 坂井市坂井町下新庄1-1",
   "source_url": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-sindan.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "2026-12-18",
   "documents": [
    "登記事項証明書または固定資産税納税通知書などの写し"
   ]
  },
  {
   "measure_id": "SK-M05",
   "scope": "坂井市",
   "category": "補助金",
   "name": "空家適正管理促進事業(令和8年度)",
   "summary": "福井県に登録された管理代行サービス事業者に、空家の管理を頼む費用を、対象経費の3分の1以内(1年度につき3万6千円まで)補助。対象は、坂井市内の空家の所有者等(法人を除く)で、**県外に住んでいる人、または施設等に入所している人**。補助の対象期間は、最長36か月(3年)。外観調査(2か月に1回以上)と所有者への報告は必ず含み、建物内部の確認・内部換気・通水・郵便物の確認・草刈りなどから、合わせて2つ以上を含むサービスが対象。原則として、1棟につき1回。",
   "conditions": [
    {
     "q": "distance",
     "label": "所有者が、県外に住んでいる(または施設に入所している)",
     "in": [
      "far_out",
      "facility"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "intent",
     "label": "自分や家族で、すぐに再び使う予定ではない",
     "in": [],
     "not_in": [
      "use"
     ],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    }
   ],
   "how_to_apply": "交付申請書と概要書などを、事業の開始の2週間前を目途に空家対策室へ → 交付決定(この後で、管理代行サービスの契約を結ぶ)→ 実績報告。",
   "contact": "坂井市 総合政策部 移住定住推進課 空家対策室 0776-50-3036(月〜金 8:30〜17:15)。〒919-0592 坂井市坂井町下新庄1-1",
   "source_url": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-kanri.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "2026-12-18",
   "documents": []
  },
  {
   "measure_id": "SK-M06",
   "scope": "坂井市",
   "category": "空き家バンク",
   "name": "坂井市空き家情報バンク(登録)",
   "summary": "坂井市内の空き家の情報を提供して、空き家の活用と定住の促進をはかる仕組み。登録するときは、宅地建物取引業者の媒介が必要。媒介の業者が決まっていない場合は、業者の選定を依頼する窓口が案内されている。登録すると、家財処分や診断の補助の条件を満たせる。",
   "conditions": [
    {
     "q": "intent",
     "label": "売る・貸すつもりがある",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    }
   ],
   "how_to_apply": "「空き家情報バンク登録申請書(様式第1号)」と「登録カード(様式第2号)」を空家対策室に出す(オンライン申請もできる。間取り図と物件写真(10枚まで)を添える)。",
   "contact": "坂井市 総合政策部 移住定住推進課 空家対策室 0776-50-3036(月〜金 8:30〜17:15)。〒919-0592 坂井市坂井町下新庄1-1",
   "source_url": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/akiya/bank.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": [
    "間取り図",
    "物件写真(10枚まで)"
   ]
  },
  {
   "measure_id": "SK-M07",
   "scope": "坂井市",
   "category": "相談窓口",
   "name": "坂井市 空家対策室(空家の相談・補助の窓口)",
   "summary": "坂井市の空家の補助と、空き家情報バンクの窓口。解体などの補助は、申請の前に、対象かどうかを判定するために、事前相談票を出す必要がある。書類を出す前に、空家対策室に連絡してほしい、と案内されている。",
   "conditions": [],
   "how_to_apply": "電話で相談する。オンライン申請の入力フォームもある。",
   "contact": "坂井市 総合政策部 移住定住推進課 空家対策室 0776-50-3036(月〜金 8:30〜17:15)。〒919-0592 坂井市坂井町下新庄1-1",
   "source_url": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/hozyo-itiran.html",
   "confirmed_date": "",
   "verified": false,
   "valid_until": "",
   "documents": []
  }
 ],
 "steps": [
  {
   "step_id": "T10",
   "priority": 1,
   "title": "まず、家がある市町村の役所に、空き家の相談窓口と補助があるか聞く",
   "detail": "空き家の制度は、市町村ごとに違います。家がある市町村の役所(住宅や空き家の担当の課)に、相談窓口、必要な手続き、申請と契約の順序を確認してください。契約済みの場合は、その経緯も伝えてください。",
   "conditions": [
    {
     "q": "municipality",
     "label": "家が福井市以外にある",
     "in": [
      "other",
      "outside"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "一般的な案内(公式の出典なし。市町村ごとの要件は、家がある市町村の窓口で確認する。人の確認前)",
   "reviewed": false,
   "scope": "全地域"
  },
  {
   "step_id": "T01",
   "priority": 1,
   "title": "まず、市の窓口(住宅政策課)に、いまの状況を伝える",
   "detail": "福井市の空き家の制度は、市の住宅政策課が窓口です(0776-20-5571)。補助は、条件や予算があり、対象になるかを職員の現地調査で決めるものもあるので、先に相談します。無料の相談会も開かれています。日程や申込は、下の公式ページで確認してください。",
   "conditions": [],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_soudankai_kaisai.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T02",
   "priority": 2,
   "title": "契約の前に、補助の申請の状況と、必要な手続きを確認する",
   "detail": "申請をしたか、交付決定を受けたかを窓口に伝えて、次の手続きを確認してください。福井市の空き家の補助は、すべて事業に着手(契約)する前の申請が必要です。解体は、交付決定の後で契約します。先に業者と契約してしまうと、補助を受けられなくなるおそれがあります。",
   "conditions": [
    {
     "q": "intent",
     "label": "自分や家族で使う予定ではない",
     "in": [],
     "not_in": [
      "use"
     ],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    },
    {
     "q": "contracted",
     "label": "工事や処分の契約は、まだしていない",
     "in": [
      "no"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_kazaisyobun.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T03",
   "priority": 3,
   "title": "所有者(相続人)全員で、この家をどうするか話し合う",
   "detail": "解体の補助の申請では、所有権の全部を持つ人、全部を相続した人、または所有権者全員の委任を受けた人が申請者になります。相続人が複数いる場合は、先に方針をそろえます。",
   "conditions": [
    {
     "q": "owners",
     "label": "所有者(相続人)が複数いて、まだ話し合えていない",
     "in": [
      "multi_open"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_elimination.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T04",
   "priority": 4,
   "title": "名義(相続登記)と、相続に関する書類を確認する",
   "detail": "申請には、登記があれば登記事項全部証明書、相続人が申請する場合は戸籍謄本の写しなどの相続に関する書類が必要になります(解体の補助の例)。名義がどうなっているか、先に確認します。",
   "conditions": [
    {
     "q": "registered",
     "label": "名義の変更(相続登記)がまだ",
     "in": [
      "no"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "inheritance",
     "label": "この家は、相続したものである",
     "in": [],
     "not_in": [
      "none"
     ],
     "soft": false,
     "to_check_in": [
      "future"
     ]
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_elimination.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T05",
   "priority": 5,
   "title": "相続した家を売る予定なら、税の特例と確認書を、早めに確認する",
   "detail": "相続日から3年を過ぎる年の12月31日までに売るなど、期限のある特例があります。市が「確認書」を発行しますが、特例を受けられるかは、税務署に確認します。",
   "conditions": [
    {
     "q": "intent",
     "label": "家を売る、または壊して土地を売る",
     "in": [
      "sell"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "demolish",
      "undecided"
     ]
    },
    {
     "q": "inheritance",
     "label": "相続した家、またはこれから相続する家",
     "in": [],
     "not_in": [
      "none"
     ],
     "soft": false
    },
    {
     "q": "inheritance",
     "label": "売る時期が、相続から3年を経過する年の12月31日までに入ること(税務署・窓口で確認)",
     "in": [],
     "not_in": [
      "none"
     ],
     "soft": false,
     "to_check_in": [
      "recent3",
      "over3",
      "future"
     ]
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/p017663.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T06",
   "priority": 6,
   "title": "売る・貸すなら、空き家情報バンクと、媒介する宅建業者を検討する",
   "detail": "所有者が宅建業者でない場合、空き家情報バンクへの登録には、宅建業者の媒介が必要です。市は仲介にはかかわりません。登録は、診断や家財処分の補助の条件にもなります。売買・賃貸を検討する所有者には、条件を満たせば、無料で1回、市からアドバイザーが派遣されます(市内の一戸建ての空き家の所有者で、市税の滞納がなく、過去にこの事業で派遣を受けていないことが条件。申請が必要です)。条件と申請は、市の公式ページで確認してください。",
   "conditions": [
    {
     "q": "intent",
     "label": "売る・貸すつもりがある",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/p003410.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T07",
   "priority": 7,
   "title": "遠くに住んでいるなら、管理代行サービスを検討する",
   "detail": "県に登録された管理代行事業者の名簿があります。使われなくなって1年以上の空き家なら、費用の一部を、市が補助する制度があります(申請してから契約します)。",
   "conditions": [
    {
     "q": "distance",
     "label": "所有者が遠くに住んでいる(県内・県外)。施設に入所している場合は、窓口に確認",
     "in": [
      "far_pref",
      "far_out"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "facility"
     ]
    }
   ],
   "source": "https://www.pref.fukui.lg.jp/doc/kenchikujyuutakuka/akiyakanridaikoujigyousha.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T08",
   "priority": 8,
   "title": "冬の前に、屋根雪への備えを考える",
   "detail": "冬の間に屋根雪が放置されて、雪の重みで倒壊したり、落雪で近隣に危害が及んだりする事例があります。近隣に損害を与えると、所有者が損害賠償責任を負う可能性があります。",
   "conditions": [
    {
     "q": "status",
     "label": "すでに誰も住んでいない",
     "in": [
      "vacant"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/p026121.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T09",
   "priority": 9,
   "title": "解体する前に、土地の固定資産税が変わることを確認する",
   "detail": "空き家を解体すると、土地の固定資産税が増える場合があります。解体を決める前に、市役所の資産税課(0776-20-5315)に、税額がどう変わるかを聞いておくと安心です。",
   "conditions": [
    {
     "q": "intent",
     "label": "解体をする、または売却前に更地にする予定がある",
     "in": [
      "demolish"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "sell",
      "undecided"
     ]
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_elimination_d/fil/R8tirashi.pdf",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "T11",
   "priority": 2,
   "title": "すでに契約や着手をしたときは、まず、いまからでも使える窓口や制度があるか、窓口に聞く",
   "detail": "補助の多くは、契約や着手の前の申請が条件で、契約のあとでは対象にならないことがあります。対象になるかは、窓口で確かめてください。補助のほかにも、相談窓口や、税の特例など、いまからでも使える制度があるかもしれません。",
   "conditions": [
    {
     "q": "contracted",
     "label": "すでに契約や着手をした",
     "in": [
      "yes"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui.lg.jp/kurasi/jutaku/akiyataisaku/akiya_kazaisyobun.html",
   "reviewed": false,
   "scope": "福井市"
  },
  {
   "step_id": "SK-T01",
   "priority": 1,
   "title": "まず、市の空家対策室に、いまの状況を伝える",
   "detail": "坂井市の空家の補助と空き家情報バンクは、移住定住推進課の空家対策室(0776-50-3036、月〜金 8:30〜17:15)が窓口です。解体の補助は、最初に「事前相談票」を出し、市の職員が外観調査で、補助の対象かを判定します。坂井市には、より幅広い対象の「空家対策早期決断応援事業」もあります。対象や受付は変わることがあるので、下の公式ページで、いまの情報を確認してください。",
   "conditions": [],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/hozyo-itiran.html",
   "reviewed": false,
   "scope": "坂井市"
  },
  {
   "step_id": "SK-T02",
   "priority": 2,
   "title": "契約の前に、補助の申請の状況と、必要な手続きを確認する",
   "detail": "申請をしたか、交付決定を受けたかを窓口に伝えて、次の手続きを確認してください。坂井市の補助は、補助の申請の前に、工事などの契約や着手をした人、または、申請のあと、市の交付決定を受ける前に契約した人は、対象外です。先に業者と契約してしまわないように、注意します。",
   "conditions": [
    {
     "q": "intent",
     "label": "自分や家族で使う予定ではない",
     "in": [],
     "not_in": [
      "use"
     ],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    },
    {
     "q": "contracted",
     "label": "工事や処分の契約は、まだしていない",
     "in": [
      "no"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-jokyaku.html",
   "reviewed": false,
   "scope": "坂井市"
  },
  {
   "step_id": "SK-T03",
   "priority": 3,
   "title": "所有者(相続人)全員で、この家をどうするか話し合う",
   "detail": "解体や家財処分の補助の申請では、所有権者が複数人いる場合、全所有権者の同意書が要ります。相続人が複数いる場合は、先に方針をそろえます。",
   "conditions": [
    {
     "q": "owners",
     "label": "所有者(相続人)が複数いて、まだ話し合えていない",
     "in": [
      "multi_open"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-jokyaku.html",
   "reviewed": false,
   "scope": "坂井市"
  },
  {
   "step_id": "SK-T04",
   "priority": 4,
   "title": "名義(相続登記)と、相続に関する書類を確認する",
   "detail": "解体の補助の申請には、建物が登記されている場合は登記事項証明書、所有権者の相続人が申請する場合は戸籍謄本の写しと誓約書などが必要です。名義がどうなっているか、先に確認します。",
   "conditions": [
    {
     "q": "registered",
     "label": "名義の変更(相続登記)がまだ",
     "in": [
      "no"
     ],
     "not_in": [],
     "soft": false
    },
    {
     "q": "inheritance",
     "label": "この家は、相続したものである",
     "in": [],
     "not_in": [
      "none"
     ],
     "soft": false,
     "to_check_in": [
      "future"
     ]
    }
   ],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-jokyaku.html",
   "reviewed": false,
   "scope": "坂井市"
  },
  {
   "step_id": "SK-T05",
   "priority": 5,
   "title": "解体するなら、代理受領制度を検討する",
   "detail": "代理受領制度を使うと、解体業者が補助金を受け取るので、申請者は、工事費と補助額の差額だけを払えば済み、最初の負担が軽くなります。ただし、業者によっては断られる場合があります。",
   "conditions": [
    {
     "q": "intent",
     "label": "解体をする、または売却前に更地にする予定がある",
     "in": [
      "demolish"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "sell",
      "undecided"
     ]
    }
   ],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-jokyaku.html",
   "reviewed": false,
   "scope": "坂井市"
  },
  {
   "step_id": "SK-T06",
   "priority": 6,
   "title": "売る・貸すなら、空き家情報バンクと、媒介する宅建業者を検討する",
   "detail": "空き家情報バンクに登録するには、宅地建物取引業者の媒介が必要です。登録すると、家財処分や診断の補助の条件を満たせます。",
   "conditions": [
    {
     "q": "intent",
     "label": "売る・貸すつもりがある",
     "in": [
      "sell",
      "rent"
     ],
     "not_in": [],
     "soft": false,
     "to_check_in": [
      "undecided"
     ]
    }
   ],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/akiya/bank.html",
   "reviewed": false,
   "scope": "坂井市"
  },
  {
   "step_id": "SK-T07",
   "priority": 7,
   "title": "県外に住んでいる、または施設に入所しているなら、管理代行サービスを検討する",
   "detail": "坂井市では、県外に住んでいる(または施設に入所している)所有者が、福井県に登録された管理代行サービス事業者を利用する費用の一部を、補助しています。補助の申請をして、交付決定を受けてから、契約します。",
   "conditions": [
    {
     "q": "distance",
     "label": "所有者が、県外に住んでいる、または施設に入所している",
     "in": [
      "far_out",
      "facility"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-kanri.html",
   "reviewed": false,
   "scope": "坂井市"
  },
  {
   "step_id": "SK-T08",
   "priority": 2,
   "title": "すでに契約や着手をしたときは、まず、いまからでも使える窓口や制度があるか、窓口に聞く",
   "detail": "補助の多くは、契約や着手の前の申請が条件で、契約のあとでは対象にならないことがあります。対象になるかは、窓口で確かめてください。補助のほかにも、相談窓口や、税の特例など、いまからでも使える制度があるかもしれません。",
   "conditions": [
    {
     "q": "contracted",
     "label": "すでに契約や着手をした",
     "in": [
      "yes"
     ],
     "not_in": [],
     "soft": false
    }
   ],
   "source": "https://www.city.fukui-sakai.lg.jp/iju/kurashi/sumai/sumai/hojo/akiya-jokyaku.html",
   "reviewed": false,
   "scope": "坂井市"
  }
 ],
 "municipalities": [
  "福井市",
  "敦賀市",
  "小浜市",
  "大野市",
  "勝山市",
  "鯖江市",
  "あわら市",
  "越前市",
  "坂井市",
  "永平寺町",
  "池田町",
  "南越前町",
  "越前町",
  "美浜町",
  "高浜町",
  "おおい町",
  "若狭町"
 ],
 "map": {
  "width": 600,
  "height": 508,
  "areas": [
   {
    "name": "福井市",
    "label": [
     331.5,
     134.8
    ],
    "d": "M 226.3,162.2 228.6,165.1 231,166.1 233.9,166.6 235.2,167.2 234.8,168.4 235.7,169.2 237,169 237.4,169.8 239.7,169.9 242.2,168 244.3,168 245,167.2 243.6,166.5 243,165.6 242.3,162.5 243.3,161.2 242.9,160.7 242.8,158.1 243.6,156.8 243.7,155.7 245.5,154.6 246.2,153.5 248.2,155.1 248.7,156.3 250.8,158 252,161 252.7,162.3 254.2,161 255.1,161.2 255.1,162.5 257.9,160.6 259.4,160.1 261.3,158.7 261.6,157 262.2,155.8 263.3,154.9 264.9,154.7 264.5,153.1 265.3,149 265.4,147 266.1,146.4 268.1,146.5 269.3,147.2 271.6,146.4 271.5,148.6 273,149.9 274.3,150.1 275.7,151.1 275.1,153 275.4,153.5 277.8,152.8 279,153.9 280.2,154.4 280.5,155.8 282.2,156.1 281.9,157.8 282.9,158.8 283.8,158.4 285.2,159.1 286.6,159 287.7,159.8 288.7,159.5 290.7,159.6 292.1,160.4 293,159.6 295.2,158.9 296.4,160.1 298.1,162.6 298.6,164.2 300.7,165 306.6,164.9 308.3,164.1 307.5,163.2 308.8,162.5 311.1,162.9 312.1,162 315.3,161 316.1,160.2 317.3,161.4 316.7,162.5 316.9,163.8 319.1,164.9 319.7,166.3 321,165.5 322.9,166.5 323.2,165.7 328.1,168.3 327.1,170.4 327.5,171 327,173.7 327.8,175.8 328.7,174.6 329.5,172.8 331,172.1 331.8,171 331.8,169.5 333.3,168.8 333.8,167.2 335.5,165.8 336.5,166.3 338.9,165.7 340.8,168.5 341.8,169.4 345.5,170.7 346,170.3 348.4,171.6 350.4,171 351.7,171.8 352.4,171.5 353.8,172.3 355.4,172.3 356.5,173.9 356.9,175.3 360.2,175.5 361.3,174.5 362.4,175 363.3,174.3 366.1,175.9 366.4,176.7 367.6,177.1 368.2,178.5 369.1,179.2 372.6,178.4 374.8,179.7 375.3,182.6 377.2,183.2 377.2,185.7 378.6,186 381.4,185.5 382.7,186 382.2,188.4 380.8,190.4 381,191.6 381.8,192.2 381.7,195 382,196.9 381.8,197.7 383.8,197.2 384.1,196.2 385,195.6 386.8,196.3 388.7,194.8 389.1,193.9 388.8,192.3 389.5,190.6 392.1,187.9 395.8,187.7 398.1,187 399.3,185.8 402.9,186 403.9,185.4 405.2,185.4 406.8,186.6 407.6,186.3 409.8,187.5 411.1,187.7 412.5,187.1 415,188.7 415.5,189.7 417,190.2 417.7,191.3 418.7,191.3 419.3,192.4 422,192.6 424.9,194 425,194.7 426.4,195.7 426,198 428.2,199.2 429.2,200.6 429.8,200.3 431.7,201.3 433.5,201.9 435.2,201.8 436,201.3 438,201.2 436.5,199.1 433.1,197.6 432.4,197.1 432.7,195.9 436.6,195.4 435.5,192.3 435.7,189.2 437.2,186.1 435.8,184.8 433.4,184.2 432.6,182 433.1,178.7 433.6,177.9 433.3,176.6 432.1,175.5 431.5,174 431.6,171.3 430.4,170.1 430.1,168.1 431.8,167.3 433.2,164.9 431.3,162.3 432.6,160.2 431.6,158.1 431.7,157.6 430.1,155.4 430.8,154.3 432.7,153.4 433.9,152.1 433.4,151.4 431.9,151.3 429.3,150 428.6,149.3 428.4,147.5 427.5,146.7 427.3,145 426.8,143.9 423.9,140.1 423.2,139.7 422.9,138.3 420.3,140.1 418.7,139.9 416.4,138.9 415.1,138.7 412.6,136.9 407.1,136.4 405.3,136 402.9,136.4 400.6,138.4 397.7,141.6 396.7,143 395.8,143.4 394.1,142.9 392.7,143.2 391.7,142.2 388.8,141.9 387.6,141.3 386.8,140.3 386.8,138.7 385.9,137.2 386.1,136.6 385.1,135.2 384.5,133.4 382.3,133.6 382,134.2 380.3,135 379.6,135.8 377.6,135.7 376.7,135.2 376,136.1 375.8,138 375.2,139.2 373.6,139.4 371.4,138.7 370.4,137.9 369.5,137.8 366.3,137 366.2,135.1 364.7,135.1 363.8,133.5 361.7,131.8 361.7,129 360.9,128.1 360.6,125.9 360.9,125.3 360.5,123.7 359.7,122.5 361.2,121.5 362.7,121.6 364.2,120 364.5,118.7 364.1,117.9 362.1,118 361.4,116.6 360.4,116.6 360.4,115.1 359,112.7 360,112 362.5,111.7 362.4,109.9 359.5,109.6 359.3,107.2 357.9,107.6 354.8,107 352.3,106.4 349.3,106.6 347.9,105.7 348.7,102.3 348.1,101.7 348,99.7 348.5,99.2 348.1,96.9 347.1,97 346.6,98 344.5,99.7 344.5,98.3 343.4,98.4 339.6,99.5 338.2,98.4 332.4,98.3 329.4,98.5 328.2,97.6 326.9,98.3 324.5,98 322.7,96.8 322.9,95.4 321.9,94.6 321.9,93.4 320.5,93.4 317.5,91.8 316,91.7 315.9,90.3 314.9,88.7 311.9,86.8 311.1,85.8 310.4,83.9 310,80.7 309.3,78.7 308.5,77.3 307.2,75.9 305,74.5 303.5,76.3 299.4,76.4 299.3,72.9 298.2,73.2 297.1,75.2 296.4,76.1 295.9,77.9 296.1,78.8 294.1,79.1 294.6,77.4 294.3,76.7 291.5,75.1 286.4,73.2 283.4,71.4 281.2,75.1 279.3,77.8 281.3,79.2 280.6,81.6 277.1,85.8 275.8,86.8 273.5,89.2 271.8,90.8 269.6,92.4 268,92.7 267.4,93.7 265.2,94 264.4,94.7 264.2,98.3 261.7,100.4 262.1,101.8 261.5,102.9 261.8,104 260.8,105 259.3,105.8 258.8,106.5 257.4,106.8 256.4,107.9 254.9,110.6 253.4,111.5 254.3,112.7 254.1,116.4 252.5,119.6 252.2,121 251.5,121.7 252.3,123.2 251.5,124.4 250.3,124.2 250.1,125.6 249.4,127.4 249.8,127.8 249.3,131.5 247.9,133.5 248.3,135.2 246.4,136.5 245.4,141.8 246.1,142.1 245.8,143.7 244.2,145.3 243.4,145.6 242.3,147.1 240.6,149.8 240.3,151 237.6,153.4 235.2,156.3 234,156.3 232.6,158.2 230.3,158.9 229.4,160.2 227.9,160.4 227.6,161.5Z"
   },
   {
    "name": "敦賀市",
    "label": [
     275.2,
     358.8
    ],
    "d": "M 226.2,300.6 227.8,303 233.3,303.6 235.4,303.2 238.3,302.2 239.1,302.8 240.6,301.8 242.3,301.5 243.4,300.7 245.1,301.6 245.6,302.8 246.4,303.3 246.9,307.2 246.3,308.2 246.1,310.2 245.4,311.9 246.2,312.3 245.5,315.6 246.5,317.6 245.9,318.2 245.7,319.7 246.1,322.1 245.7,322.6 246.6,324.5 244.9,327.7 245.5,328.6 245.1,331.4 246.9,333.2 246.7,334.3 244.5,336.4 243.9,337.8 243.1,338.2 241.7,339.8 240.6,340.1 240.4,341 241.6,343.6 242.7,344 243.6,349.2 244.7,350.4 245,351.7 244.3,352.7 244.2,355.2 243.8,356 244.2,358.8 243.6,359.7 243.7,360.9 245.1,363.3 244.4,365 244.4,367.5 243.9,369.4 243,370.1 245,375 246.2,375.8 249.1,374.7 249.6,375 252.2,375.1 252.5,377 252.2,377.9 253.3,378.9 253.6,380.6 253.6,383.9 252.5,386.2 251,388.1 250.8,391.1 251.7,393.2 251.2,395.8 251.5,397 252.7,397.7 252.3,400.8 252.7,401.4 252.3,404.5 253,404.7 256.5,403.8 258.4,403.1 258.8,403.8 260.7,404.1 261.5,401.9 263.8,402.6 264.7,402.4 265.5,403.2 266.7,403.3 267.4,405.2 268.7,405.2 270.3,406.2 271.8,404.8 273.6,404 273.5,401.9 274.6,401.3 275.1,399.6 276.3,398.8 279.2,400.3 280.6,400.4 282.3,402.2 285,404 286.4,404 285.9,402.7 286.2,401.7 285.9,399.8 286.7,399 287.3,396.4 286.7,395.2 287.2,394.1 285.7,391.1 287.6,389.1 287.9,387 287.1,385 288.7,381.8 288.5,378.4 288.9,377.3 289.9,376.9 290.7,377.9 290.4,379 291.1,379.8 292.5,380.3 297.2,381.2 298.6,380.5 299.7,380.6 301,381.5 301.7,382.9 303,383.1 304.3,382.8 304.9,382 307.7,382.9 308.7,382.5 310.1,382.9 311.6,385.9 312.9,385.4 312.6,384.6 313.1,383 312.7,381.5 313.2,380.7 312.3,379.7 311.5,377 314,374 314.3,372.8 316.1,370.6 314.8,366.1 313.3,363.5 313.1,361.6 312.4,360.6 311.6,358.3 310.6,357.7 309.8,355.6 308.7,354.9 308.6,349.9 307.6,346.6 306.8,346.3 305.1,343 304.5,339.8 305,339.2 304.6,337.5 303.6,335.6 301.8,335 300.5,335 299.2,334.3 298.1,333.1 297.9,331.9 300.1,327.6 301.2,327.1 301.7,325 302.8,323.2 303.7,322.8 304.6,320.8 304.4,318.6 304.6,317.4 303.3,316.6 302.5,315 303.7,314.6 304.1,313 304,310.7 301.3,307.9 298.7,306.2 296.9,304.5 297.5,303.3 297.6,301.7 297.1,300.8 297.4,298.9 297.1,296.9 296.1,294.9 294.7,294.3 293.3,291.2 291.2,289.4 291.4,289 290.8,286.3 290.1,285.8 289.8,284 288.7,282.4 286.7,282.5 284.2,282.2 282.6,282.5 282.9,284.5 283.9,286.1 283.9,288.8 283.4,289.8 283.3,292.1 281.1,294.4 278.4,294.8 277.7,296.5 281.5,297.3 282.2,298.7 281.7,301 282.8,302.6 281.6,304.6 281.2,305.9 279.5,307.5 279.6,309.4 280.2,310.5 279.1,311.7 277.9,312.4 276.7,312.4 275.8,313.7 274.3,314.4 275.6,316.5 274.9,317.6 275.4,319.4 275.5,321.8 277.4,323.2 277.5,323.8 276,325.9 273,326.8 272.5,327.6 272.5,333.1 271.4,333.9 270.8,333.2 269.3,332.7 267.5,332.8 267.4,335 269.8,334.7 271.4,335.3 271.5,336.6 264.8,338.7 261.5,338.5 259.7,337.5 259.4,336.9 260.4,335.1 259,333.3 259.2,332 257.1,330.6 256.5,328.9 255.2,328.8 253.2,327.2 252.3,327 251.9,324.8 252.5,323.3 254.4,320.6 256.4,319.2 257.6,319.2 257.9,320.4 259.8,320.8 260.1,318.9 259.8,317.2 258.4,316.9 258.8,313.1 257,311.1 258,309.5 257.7,308.2 256.5,307.2 256.2,305.3 257.4,303.2 256.5,300.9 255,298.7 254,298.4 253,296.9 252.8,294.8 250.6,292.8 251.3,290.3 253.5,293.2 256.3,295.8 256.5,294.5 255.1,291.8 255,290.3 253.9,288.7 252.1,287.8 251.1,284.9 249.6,283.3 248.3,283.2 248,284.8 246.5,286 245.6,286 245,287.6 243.4,287.2 241.6,290.4 239,291 236.1,294.3 234.6,295.6 234.5,297.7 233.2,299.1 231,299.4 230.4,297.9 229.3,298.4 227.8,298 227.4,299.4Z"
   },
   {
    "name": "小浜市",
    "label": [
     138.2,
     442.4
    ],
    "d": "M 90.8,430.4 90.6,432.2 91.5,433.6 91.2,434.9 92,437.6 89.8,438.5 88.9,440.6 89.2,442.1 91.3,443.8 91.5,445.2 90.3,446 88.3,446.8 87,446.7 85,448 83.2,447.4 81.5,447.6 78.4,450.3 76.2,449.5 74.4,450 73.3,451.4 72,452.1 71.3,453.1 68.4,453.1 66.9,453.9 66.8,455.4 68,456.5 70.8,458.2 71,461.1 73.1,462 73.4,462.8 75.8,462.2 78,463.5 79.5,462.1 80.4,459.7 82.9,460 84.1,459.3 85,457.3 87.1,457.7 88.9,458.4 89.9,462.5 91,462.1 92.7,462.8 94.5,463 95.7,464.4 96.5,464.1 99.3,465.8 100.2,464.9 101,463.3 102.2,461.9 106.3,461.5 106.3,463.2 107.3,463.3 111.1,465.8 113.1,465.9 114.6,466.3 115.9,465.6 117.6,466.4 119.6,466.3 120,465.1 122,463.6 123.2,463.9 125.6,464 126.6,461.7 128,461.8 129.2,462.9 130.6,462.5 132.6,463.6 137.4,464.9 138.3,466.1 139.4,466.2 140.9,468.7 142.7,469.3 143.5,470.8 143.6,472.9 145.1,474.7 146.6,474.3 147.7,475.2 150.1,475.8 151.4,476.6 152.3,478.2 154.2,477.9 155.8,479.1 158.4,479.4 159.4,478.9 160.5,475.6 159.6,473.8 160.2,472.2 160.7,469.7 160.8,466.5 161.8,464.6 164.4,464.9 166.6,463.8 167.5,463.8 169.8,465 171.6,465.2 172.5,464 174.9,464.6 175.7,465.5 177.3,465.9 178.7,465.4 179.3,463.6 180.5,462.4 181.1,459.4 181.2,457.8 181.9,456.6 181.3,454.7 180.5,454.3 179.5,452.4 178.5,451.7 177,449.5 176.3,449.8 174.4,449.4 173.6,450 171.5,448.9 168.6,446.3 166.8,445.5 164.6,445 162.8,441.9 162.9,439.3 162.6,438.6 160.6,437.1 160.7,435.6 161.6,433 161.3,432.2 159.5,431.4 157.1,429.9 155.8,428.5 156.1,427.2 154.8,425.7 155,424.9 157.6,424.3 159,424.3 161.4,425.3 162.6,426.2 163.8,428.1 166.3,430.1 167.4,430.2 168.5,429.2 171,428.2 172.2,428.7 174.7,427.7 175.3,426.4 174.3,421.9 175.3,419.9 175.6,418.6 174.2,416 174.3,414.6 173.9,412.9 172.3,411.6 171.1,409.2 170,408 171.7,405.7 172.5,405.3 174.2,403.4 174.5,402.2 176.4,401.2 177.4,400.3 178.1,398.4 176.9,396.1 176.1,395.9 175.1,394.2 173.1,393.7 171.5,391.6 168,389.4 165.9,388.7 164.5,385.4 162.5,384.8 162.1,383.6 162.9,382.5 161.3,381.3 160.8,382.6 159.7,383.5 158.5,383.4 157.8,384.2 158.6,386.3 160.3,386 161.9,386.8 162.2,387.9 161.4,389 163,390.3 164.4,390.2 165.6,391.6 165.4,393 166.8,392.4 167.6,393.1 166.9,394 167.2,395.4 168.6,395.7 168,397.1 169.6,397.7 170.7,401 167.9,402.4 165.7,402.2 165.1,400.8 162,401 163.4,402.5 162.9,404.2 161.5,405.3 159.1,405 158.9,403 156.4,404.9 156.5,406.3 154.8,406 154.4,403.5 153.1,404.1 151.5,403.3 150.6,401.9 150.4,400.6 151.6,400.3 152.2,398.6 150,397.3 148.5,394.3 147.8,393.5 146.2,394 145.2,393.4 143.6,391.3 142,389.9 141.2,391.2 141.3,392 143.2,394.6 144.3,395.4 143.5,397.1 142,397.1 141.2,396.2 140,396.5 139,397.5 138.3,396.5 137,395.7 137.7,394.3 136.4,393.6 137.2,392.3 136,391.9 135.3,390.7 136.5,389.4 135.9,388.3 135.6,385.5 134.2,385.2 133.2,386.2 131.6,384.1 129.3,382.5 126.3,383.7 122.5,383.7 120.6,383.2 119.2,384.7 119,386.4 117.4,386.1 115.8,388.7 115.7,389.4 112.2,392.7 111.2,392.9 109.9,394.2 109.5,396.2 111.8,397.3 113,396.5 115.3,396.5 117.4,397.6 119.4,397.4 121.2,398.4 121.9,400.9 121.4,402.8 121.5,404.4 121.1,406.3 121.7,409.3 123.8,408.2 125.6,408.3 127.7,406.3 128.4,406.3 128.7,404.5 129.8,401.2 132.5,400.3 134,400.8 134.2,402.3 135.5,400.8 135.5,400 138.1,400.3 138.7,399.5 140.9,400.1 141.6,401.9 140.9,403.4 139.2,403.8 138.4,403 136.1,402.9 135.7,404 135.7,407.4 135.5,410.5 134.9,412.4 131.2,418.1 130.2,417.4 129.3,419.1 131.3,420.2 129.9,422.4 128.4,423.1 127,422 125.5,423.7 123.3,423.7 122.5,424.1 122.8,425.6 122.3,427.2 120,428.1 118.6,427.2 117.3,424.7 116,425.2 114.9,424.9 114.1,423.2 112.4,424 112,424.9 110.5,425.8 108.9,425.6 105.8,426 103.6,425.8 99.4,424.5 99.2,423.4 98.3,422.6 97.2,423.4 97,425.4 96.3,426.9 94.7,428.7 94.6,429.5 92,430.6Z"
   },
   {
    "name": "大野市",
    "label": [
     499.4,
     208.7
    ],
    "d": "M 435.2,201.8 435.2,202.5 433.1,205.4 431.3,205.8 429.3,207.2 427.9,207.2 426,208 425.6,211.9 424.9,212.1 423.4,214.3 423.1,216.6 423.6,218.2 425,219.7 426.3,219.7 426.3,222.4 426.5,223.9 425.1,225.9 423.7,227 424.8,228.3 424.5,229.5 423.1,231.2 422.3,231.4 422.2,232.7 421.4,233.8 422.3,235.8 424.8,238.5 422.8,238.3 423.4,239.8 422.8,240.5 421.7,242.9 422,244 421.1,245.4 419.8,246.4 419.7,247.4 420.3,249.7 421.1,251.3 421.1,252.2 419.5,253.4 419.4,255.1 419.7,257.5 421,259 423.6,260.5 423.9,261.4 423,262.8 423.1,265.3 421.7,266.9 419.5,267.7 418.5,269.5 418.2,271 416.7,272.2 416.6,273.3 417.9,273.4 419.8,274.7 420,275.3 422.3,276.5 422.9,277.2 426.2,277.5 427.3,277.1 429.2,278.2 429.6,277.6 431.7,276.3 434.8,275 435.9,275.2 437.4,277.2 438.4,278 441.4,278.3 443,277.5 444.2,277.7 445.6,277 446.2,278.1 448.5,279.8 449.1,280.9 450.7,282 450.9,284.4 451.6,285.6 452.4,287.9 453.6,289.5 454.8,289.8 455.6,288.2 455.6,286.4 457.2,285.5 457.9,283.6 458,281.4 457.2,278.6 457.7,276.9 459.9,274.7 460.6,272.8 461.6,271.3 462.7,270.3 464.6,271.6 465,272.3 466.6,273 467.5,273.9 468.3,273.9 471.2,275.1 473.5,273.8 475.6,273.9 478.1,275 479.9,274.5 481.1,275.6 482.6,275.3 484.6,273.5 485.9,273.5 486.9,272.6 488.4,272 487.9,270.2 488.4,268.3 490,266.2 492.3,266.3 493.9,264.7 495.6,265.9 495.5,266.4 497.1,267.9 498.2,267.9 499.1,269.7 500.7,269.4 501.5,269.9 504,270.2 506,268.5 505.2,266.2 505.9,265.9 507.9,266.1 510.3,265.1 511.4,262 513.3,260.3 514.8,261.9 516.4,264.5 516.5,268.4 517.2,271.1 518.6,272.3 519.7,272.4 521.3,271.4 522.2,271.5 523.1,269.7 524.6,268.3 527,267.8 528.6,269 532.1,269.3 534.1,268.3 535.2,266.8 536.4,266.7 538.6,268.1 540.7,267.8 541.5,266.4 543.4,265.5 545.1,263.5 546,261.3 545.9,259.7 546.7,259.4 550,260.2 553.7,263 555.4,261.3 558.5,259.7 559.3,258.8 563.3,258 566.6,260 567.7,260 567.7,263.5 568.5,264.1 571.6,264.4 574.1,263.7 574.3,262.4 575.5,259.8 576.8,258.7 576.6,257.7 577.1,256.4 577.8,252.4 577.9,250.4 577.2,248.9 578.2,247.2 578.4,244.1 579,242.7 579.4,240.6 580.8,241.2 582,241 584.9,241.3 585.9,240.6 586.9,240.7 589,239.8 591.5,236.5 591.6,234.4 592,233.6 591,229.4 590,227.7 589.2,227 589.3,224.7 588.5,224.4 588,223 586.8,222.2 586.9,220.7 587.9,218.6 587.8,216.5 588.2,215.3 587.6,213.5 586.2,211 584.8,210.1 585.1,209 583.9,205.9 583,205.1 580.6,205 578.6,202.5 577.9,201.1 575.5,200.5 575,200.9 572.4,200.1 571.3,198.4 571.3,197.3 572.1,196 572.5,194.3 573.7,192.3 575.3,190.5 575.3,188.1 573.4,186.5 571.7,186.5 570,185.6 568.2,185.2 566.3,185.7 565.3,185.5 563.9,184.4 560.3,182.9 558.2,182.5 556.9,181 556.4,178.9 557.1,177.1 558.4,176.5 557.9,173.9 558.3,171.3 557.7,169 558,168.6 557.5,166.6 557.8,165.9 556.7,164.7 553.2,164.2 551.9,163.6 550.3,163.5 547.2,162.3 548.1,159.3 547.9,155.2 549.3,153.2 548.7,151 550.2,149.2 549.7,148.1 549.6,145.8 550.7,143.3 550.2,138.2 550.7,137.5 550.5,135.3 549.5,134.8 550.7,133.4 552.6,131.9 553.1,130.6 554.2,129 555.8,128.1 557.7,127.7 558.4,126.5 559.6,126.2 560.4,125.3 562.6,124.9 562.8,124 562.5,121.6 561.4,120.5 560.7,118.3 559.6,117.7 558.3,115.3 554.5,115.9 553.6,117.2 551.8,118.4 549.2,118.5 547.7,117.8 546.8,118.1 545.9,117.5 541.9,117.6 538.5,118.9 536.4,120.5 535.1,121.9 533.7,121.6 532.2,123 531.6,122.4 526.5,123.7 526.1,124.6 524.7,125.4 523.4,124.3 522.4,125.1 519.7,125.2 518.2,124.3 516.5,125 514.7,125.4 512.8,126.9 511.3,127.2 509.3,128.3 509.1,129.2 508,130.3 508.3,130.9 506.9,132.6 505.9,132.7 504.4,133.5 504.2,134.4 502.6,136.4 499.4,137.3 498.8,137.9 497.9,140.4 493.3,140.6 491,142.1 488.6,143.3 487.9,144.6 484.6,148 483.1,148.9 481.6,149.1 480.4,151.3 480.2,154.8 477.5,156 476.6,155.1 473.5,154.2 472.6,155.4 470.8,156 470.1,156.9 466,153.4 463.6,152.3 461.4,151.1 459.2,149.5 458.6,151.2 452.8,150.5 452,149.4 450.5,148.5 450.2,147.5 447,147.1 444.8,147.4 442.7,147 441,145.5 439.2,146.3 438.6,147.3 437.6,151 436.2,152 433.9,152.1 432.7,153.4 430.8,154.3 430.1,155.4 431.7,157.6 431.6,158.1 432.6,160.2 431.3,162.3 433.2,164.9 431.8,167.3 430.1,168.1 430.4,170.1 431.6,171.3 431.5,174 432.1,175.5 433.3,176.6 433.6,177.9 433.1,178.7 432.6,182 433.4,184.2 435.8,184.8 437.2,186.1 435.7,189.2 435.5,192.3 436.6,195.4 432.7,195.9 432.4,197.1 433.1,197.6 436.5,199.1 438,201.2 436,201.3Z"
   },
   {
    "name": "勝山市",
    "label": [
     461.7,
     117.1
    ],
    "d": "M 433.9,152.1 436.2,152 437.6,151 438.6,147.3 439.2,146.3 441,145.5 442.7,147 444.8,147.4 447,147.1 450.2,147.5 450.5,148.5 452,149.4 452.8,150.5 458.6,151.2 459.2,149.5 461.4,151.1 463.6,152.3 466,153.4 470.1,156.9 470.8,156 472.6,155.4 473.5,154.2 476.6,155.1 477.5,156 480.2,154.8 480.4,151.3 481.6,149.1 483.1,148.9 484.6,148 487.9,144.6 488.6,143.3 491,142.1 493.3,140.6 497.9,140.4 498.8,137.9 499.4,137.3 502.6,136.4 504.2,134.4 504.4,133.5 505.9,132.7 506.9,132.6 508.3,130.9 508,130.3 509.1,129.2 509.3,128.3 511.3,127.2 512.8,126.9 514.7,125.4 516.5,125 518.2,124.3 517.8,121.7 516.9,121.1 516.6,120 517.2,119 517.3,116.5 515.9,115.5 515,112.5 512.6,111.2 511.1,109.5 509.8,109 509,109.4 507,108.8 504.8,106.6 503.9,106.4 502.7,105.2 500.8,105.1 499.6,104.3 498.2,102 498.8,101 498.5,99.9 495.8,98 495.2,97.1 495.3,95.7 494.8,94.1 493.4,92.8 492,92.7 491.4,92 489.3,92.5 487.8,91.6 487,90 485.7,89.8 484.3,88.5 483.4,86.8 481.1,86.2 480.1,85.6 478.8,85.9 477.7,84.7 476.5,81.3 474.4,81.3 473,80.3 470.3,81.4 468.7,81 467.5,81.5 467.1,82.7 465.7,83 465.1,84.2 463.9,83.4 462.5,83.8 461.9,83 460.3,82.2 457,84 456.3,84.8 453.7,84.7 452.6,83.1 450.1,83.1 448.9,80.3 447.9,78.7 446.3,78.2 445.6,79.1 444.3,79.4 443.6,80.5 441.7,82.2 440.5,84.7 438.7,85.3 437.8,87 436.8,87.8 436.4,89.2 435.1,89.9 433.1,90.1 431.1,89.2 429.8,87.8 428.5,88.2 426.3,89.6 426,90.9 424.9,91.4 424,91.1 421.5,92.3 420,91.5 416,92.7 412.2,94.3 410.4,94.5 409.1,96 406.3,96.1 405.7,98.4 405.7,100.6 408.1,101.9 408.9,102.9 408.6,104.2 409.2,105.6 410.5,106.2 410.3,107.3 411.2,109.4 409,110.9 407.6,113 405.8,113.8 404.5,113.7 404.5,115.4 410.2,117.5 413.4,118.8 418.5,120.1 421.7,121.2 425.4,121.6 426,124.7 424.6,128.7 423.3,130.3 423.1,132.6 423.5,134.2 424.4,134.7 423.2,137.1 422.9,138.3 423.2,139.7 423.9,140.1 426.8,143.9 427.3,145 427.5,146.7 428.4,147.5 428.6,149.3 429.3,150 431.9,151.3 433.4,151.4Z"
   },
   {
    "name": "鯖江市",
    "label": [
     325.8,
     186.4
    ],
    "d": "M 306.6,164.9 307,167.6 306.1,170 304,171.3 303.1,173.2 300.5,176.3 299.4,176.7 299.1,178.5 299.7,179.5 298.5,182.1 297.1,183.2 295.7,187.5 295,188.5 293.7,189.1 293.8,191.6 294.6,192 297.1,195.4 298,195.7 299.7,194.8 300.3,193.2 301.5,192.9 302.2,193.5 304.4,194.2 309,194 309,192 311.4,192 311.4,192.9 312.5,194 315.1,193.7 315.3,199.1 316.5,198.9 316.8,197.6 316.3,197 325.3,196.8 325.9,197.7 329.2,197.3 329.9,197.6 332.5,197.5 333,195.8 335.8,196.7 336.4,195.6 336.2,192.8 338.9,191.5 340.4,189.6 342.4,189.6 342.6,187.7 346,187.5 346,189.9 346.6,191.2 348.8,190.3 351.3,191.4 353.8,191.6 355.8,191 357.6,191.4 359.9,191.1 362.1,190.1 363.1,189.2 366.2,190.3 367.2,189.6 369.1,190.4 371.4,190.5 371.9,191.6 373,192.3 373.6,193.4 375.9,194.2 377.9,197.3 380.5,197.9 381.8,197.7 382,196.9 381.7,195 381.8,192.2 381,191.6 380.8,190.4 382.2,188.4 382.7,186 381.4,185.5 378.6,186 377.2,185.7 377.2,183.2 375.3,182.6 374.8,179.7 372.6,178.4 369.1,179.2 368.2,178.5 367.6,177.1 366.4,176.7 366.1,175.9 363.3,174.3 362.4,175 361.3,174.5 360.2,175.5 356.9,175.3 356.5,173.9 355.4,172.3 353.8,172.3 352.4,171.5 351.7,171.8 350.4,171 348.4,171.6 346,170.3 345.5,170.7 341.8,169.4 340.8,168.5 338.9,165.7 336.5,166.3 335.5,165.8 333.8,167.2 333.3,168.8 331.8,169.5 331.8,171 331,172.1 329.5,172.8 328.7,174.6 327.8,175.8 327,173.7 327.5,171 327.1,170.4 328.1,168.3 323.2,165.7 322.9,166.5 321,165.5 319.7,166.3 319.1,164.9 316.9,163.8 316.7,162.5 317.3,161.4 316.1,160.2 315.3,161 312.1,162 311.1,162.9 308.8,162.5 307.5,163.2 308.3,164.1Z"
   },
   {
    "name": "あわら市",
    "label": [
     349.3,
     42.7
    ],
    "d": "M 318.2,27.5 318.9,29 318.1,30.6 318.8,31.6 320.6,31.7 321.8,30.6 322.6,31.3 323.4,30.9 324.9,32.2 325.6,33.5 324.5,33.9 322.6,36.2 323.8,38.7 322.9,39.8 320.9,39.7 320.2,41.7 318.8,40.3 317.4,41.5 318,42.4 319,42.7 318.6,45.5 317.7,44.9 314.7,46.1 314.8,47.8 313.5,49 312.5,48.9 311.4,50.8 315,51.5 315.5,52.4 314.7,54.1 313.9,54 314.3,56 313.9,58 315.3,58.3 316.2,59.2 316.2,60.3 317.1,61 321.3,61 321.3,62.4 323.4,62.9 324,61.9 329.8,61.6 330.8,63.1 332,62.3 331.8,61.3 335,60.2 335.1,59.1 337.3,58.7 338.1,60.5 340.6,60.8 341,61.7 340.2,62.4 341,65.7 347.1,64.9 347.1,65.6 349.3,65.9 349.9,67.6 351.5,68.5 354.2,68.5 355.9,69.1 356.5,67.7 357.6,68.9 358.8,68.3 359.3,69.5 361.2,70.4 366.2,68.1 368.1,66 369.5,65.1 369.7,63.3 370.5,62.3 371.9,62.5 374.4,60.8 375.9,57.8 377.3,57.8 379.6,56.2 379,52.1 379.9,50.5 379.8,49.6 380.3,47.8 379.4,46.3 379.4,44.7 380.8,41.9 379.4,41.6 378.6,40.6 377,40.9 374.2,39.1 373.7,37.5 374.6,36.2 373.6,33.5 370.8,33.1 369.3,31.2 368.5,29.6 368.1,27.5 366.8,27.4 365,25.9 362.8,26 361.1,25.4 359.7,23.3 358.8,24 356.8,23.1 355.7,23.5 354.3,23 352.9,23.2 353.9,21.5 352.1,20.5 351.1,19.3 352,18.7 351.2,17.9 352.2,16.8 351.5,16.1 350.4,17 348.8,16 349.3,14.4 349.1,12.4 349.8,11.1 345.9,9.8 343.6,8 342.3,10.1 337.9,14 332.6,18.1 327,21.7 324,24Z"
   },
   {
    "name": "越前市",
    "label": [
     314.8,
     217.6
    ],
    "d": "M 298,195.7 296.9,199 297.2,199.7 295.5,199.9 295.7,200.8 295.1,202.9 294.2,204.4 292.3,204.4 290.5,205 290.4,207 289,207 287.7,205.9 286.1,207.1 284.6,206.4 283.5,207.3 281.6,207.4 280.2,206.5 280.5,204.2 279,203.3 278.3,200.8 277.2,200.8 274.4,199.5 273.6,200.4 272.5,200.7 272.2,202.8 270.5,203.6 268.4,203.2 267.2,203.8 265.1,202.7 264.1,203.5 261.5,203.8 259.8,206.1 259.7,209.4 259,210.7 256.9,210.7 253.2,212.6 252.1,211.3 251.4,212.4 250.9,214.8 249.7,215.5 249.9,218.5 249.1,218.9 249.5,223.6 250.2,223.9 250.7,226 255,227.8 255.8,227.9 256.5,228.9 258.3,230 259.1,232.5 261.7,233.6 264,233 264.9,233.3 264.5,235 263.9,235.5 264.5,238.4 265.6,239.5 266.6,239 267.9,239.7 268.4,239.2 270.4,239.4 272,238.7 273.7,238.6 274.9,240.1 274.9,240.8 276,241.9 277.2,242.2 279.8,241.6 281.4,241.8 283.4,241.5 284.5,242.9 286.4,242.4 286.9,241.6 288.3,241.2 289.6,240.2 291,240.6 292.1,241.7 293.1,241.5 294.5,242.1 295.7,243.3 295.2,244.4 295.8,247.7 296.7,249.9 296,251.6 297.6,256.1 298.1,258.6 297.9,259.2 299.7,260.3 301.5,258.2 305.8,255.7 306,253.8 306.7,252.8 307.2,251.1 307.7,250.9 308.4,248.4 308.2,246.9 311.1,245.3 312.6,243.5 314.6,242 315.1,240.7 315,238.5 316,236.7 317.4,235.9 317.9,235.1 321.7,234.4 323.9,234.7 326.7,233.7 328.4,233.6 329.1,234.7 330.2,235 331.1,234.6 333.2,235.5 335.6,235.4 336.6,236.5 338.4,236.9 339.8,238.5 341.9,239.7 342.9,240.8 344,241.4 346.2,240.9 347.5,242.5 349.1,242.6 351.3,241.3 352,240.2 353.4,239.3 353.7,238.2 355.2,235.5 356.1,234.9 356.4,233 358,231.1 359.3,230.4 361.7,231 362.6,229.8 363.9,230.2 365.1,229.8 366,228.1 367.5,226.5 369,226 370.3,224.1 369.7,222.8 370.6,222.1 371,220.4 372.5,219.3 372.4,217.6 372.7,216.2 371.4,215.1 372,212.1 372.6,210.7 374,208.6 374,206.9 373.5,206 371.8,205.4 372.2,203.4 373.4,202.1 375.8,201.6 377.8,202.2 379.6,201.5 381.7,199.7 381.8,197.7 380.5,197.9 377.9,197.3 375.9,194.2 373.6,193.4 373,192.3 371.9,191.6 371.4,190.5 369.1,190.4 367.2,189.6 366.2,190.3 363.1,189.2 362.1,190.1 359.9,191.1 357.6,191.4 355.8,191 353.8,191.6 351.3,191.4 348.8,190.3 346.6,191.2 346,189.9 346,187.5 342.6,187.7 342.4,189.6 340.4,189.6 338.9,191.5 336.2,192.8 336.4,195.6 335.8,196.7 333,195.8 332.5,197.5 329.9,197.6 329.2,197.3 325.9,197.7 325.3,196.8 316.3,197 316.8,197.6 316.5,198.9 315.3,199.1 315.1,193.7 312.5,194 311.4,192.9 311.4,192 309,192 309,194 304.4,194.2 302.2,193.5 301.5,192.9 300.3,193.2 299.7,194.8Z"
   },
   {
    "name": "坂井市",
    "label": [
     341.5,
     82.3
    ],
    "d": "M 354.8,107 357.1,104.3 357.1,103.3 359.3,102.9 359.5,102.1 359.2,98.3 361.2,98.9 360.7,103.3 363.3,100.8 364.1,102.1 365.8,102.3 366.8,103.1 365.8,105.3 366.9,105.5 370,107.1 373.9,107.1 375.1,107.9 377,107.6 376.9,106.5 377.7,105.6 379.2,105.2 381.2,104 382.5,102.6 383.9,103.4 385.7,103.2 386.7,101.9 387.4,102.1 388.4,101.1 389.8,100.9 390.6,100.3 391.3,98.5 392.6,96.3 392.7,94.8 393.7,94.4 396.6,93.8 397.5,93.4 399.2,95.6 403,95 404,95.7 406.3,96.1 409.1,96 410.4,94.5 412.2,94.3 416,92.7 420,91.5 421.5,92.3 424,91.1 424.9,91.4 426,90.9 426.3,89.6 425.2,87 422.7,86.4 420.6,83.6 420.6,82.7 419.5,80.7 418.3,80.6 415.3,79.6 414.2,77.8 414.9,74.3 413.2,71.6 411.3,72.6 408.3,72.4 405.4,74 403.7,74.2 402.3,73.6 400.8,73.6 398.4,72.7 396.2,72.8 395,74.7 391.7,75.3 390.4,73.4 388.9,73.1 385.8,71.2 383.1,65.7 382.3,65.1 382.8,62 382.4,60 381.3,59.8 380.4,56.8 379.6,56.2 377.3,57.8 375.9,57.8 374.4,60.8 371.9,62.5 370.5,62.3 369.7,63.3 369.5,65.1 368.1,66 366.2,68.1 361.2,70.4 359.3,69.5 358.8,68.3 357.6,68.9 356.5,67.7 355.9,69.1 354.2,68.5 351.5,68.5 349.9,67.6 349.3,65.9 347.1,65.6 347.1,64.9 341,65.7 340.2,62.4 341,61.7 340.6,60.8 338.1,60.5 337.3,58.7 335.1,59.1 335,60.2 331.8,61.3 332,62.3 330.8,63.1 329.8,61.6 324,61.9 323.4,62.9 321.3,62.4 321.3,61 317.1,61 316.2,60.3 316.2,59.2 315.3,58.3 313.9,58 314.3,56 313.9,54 314.7,54.1 315.5,52.4 315,51.5 311.4,50.8 312.5,48.9 313.5,49 314.8,47.8 314.7,46.1 317.7,44.9 318.6,45.5 319,42.7 318,42.4 317.4,41.5 318.8,40.3 320.2,41.7 320.9,39.7 322.9,39.8 323.8,38.7 322.6,36.2 324.5,33.9 325.6,33.5 324.9,32.2 323.4,30.9 322.6,31.3 321.8,30.6 320.6,31.7 318.8,31.6 318.1,30.6 318.9,29 318.2,27.5 315.2,29.4 313.5,30.2 309.4,31.6 307.6,31.4 306,29.7 304.8,30.2 303.3,29.5 300.6,30 300.1,30.9 298.7,31.3 297.4,30.7 296.6,31.1 294.5,31 293.2,31.5 293.8,33.3 294.5,33.6 296.3,35.7 296.3,37 294,37.6 294.4,38.8 296.2,40.6 297.3,42.7 296.6,44.7 297.7,44.9 297.9,46.6 295.8,47.5 296.8,48.9 296.8,50.2 294.8,52.7 292.5,56.8 294.5,57.9 296.4,54.7 297.6,55.4 294.8,60.3 295.7,60.7 295,62.5 293.9,61.9 293.4,62.7 292.2,62.8 289.4,61.2 288.2,63 283.4,71.4 286.4,73.2 291.5,75.1 294.3,76.7 294.6,77.4 294.1,79.1 296.1,78.8 295.9,77.9 296.4,76.1 297.1,75.2 298.2,73.2 299.3,72.9 299.4,76.4 303.5,76.3 305,74.5 307.2,75.9 308.5,77.3 309.3,78.7 310,80.7 310.4,83.9 311.1,85.8 311.9,86.8 314.9,88.7 315.9,90.3 316,91.7 317.5,91.8 320.5,93.4 321.9,93.4 321.9,94.6 322.9,95.4 322.7,96.8 324.5,98 326.9,98.3 328.2,97.6 329.4,98.5 332.4,98.3 338.2,98.4 339.6,99.5 343.4,98.4 344.5,98.3 344.5,99.7 346.6,98 347.1,97 348.1,96.9 348.5,99.2 348,99.7 348.1,101.7 348.7,102.3 347.9,105.7 349.3,106.6 352.3,106.4Z"
   },
   {
    "name": "永平寺町",
    "label": [
     388.1,
     118.2
    ],
    "d": "M 422.9,138.3 423.2,137.1 424.4,134.7 423.5,134.2 423.1,132.6 423.3,130.3 424.6,128.7 426,124.7 425.4,121.6 421.7,121.2 418.5,120.1 413.4,118.8 410.2,117.5 404.5,115.4 404.5,113.7 405.8,113.8 407.6,113 409,110.9 411.2,109.4 410.3,107.3 410.5,106.2 409.2,105.6 408.6,104.2 408.9,102.9 408.1,101.9 405.7,100.6 405.7,98.4 406.3,96.1 404,95.7 403,95 399.2,95.6 397.5,93.4 396.6,93.8 393.7,94.4 392.7,94.8 392.6,96.3 391.3,98.5 390.6,100.3 389.8,100.9 388.4,101.1 387.4,102.1 386.7,101.9 385.7,103.2 383.9,103.4 382.5,102.6 381.2,104 379.2,105.2 377.7,105.6 376.9,106.5 377,107.6 375.1,107.9 373.9,107.1 370,107.1 366.9,105.5 365.8,105.3 366.8,103.1 365.8,102.3 364.1,102.1 363.3,100.8 360.7,103.3 361.2,98.9 359.2,98.3 359.5,102.1 359.3,102.9 357.1,103.3 357.1,104.3 354.8,107 357.9,107.6 359.3,107.2 359.5,109.6 362.4,109.9 362.5,111.7 360,112 359,112.7 360.4,115.1 360.4,116.6 361.4,116.6 362.1,118 364.1,117.9 364.5,118.7 364.2,120 362.7,121.6 361.2,121.5 359.7,122.5 360.5,123.7 360.9,125.3 360.6,125.9 360.9,128.1 361.7,129 361.7,131.8 363.8,133.5 364.7,135.1 366.2,135.1 366.3,137 369.5,137.8 370.4,137.9 371.4,138.7 373.6,139.4 375.2,139.2 375.8,138 376,136.1 376.7,135.2 377.6,135.7 379.6,135.8 380.3,135 382,134.2 382.3,133.6 384.5,133.4 385.1,135.2 386.1,136.6 385.9,137.2 386.8,138.7 386.8,140.3 387.6,141.3 388.8,141.9 391.7,142.2 392.7,143.2 394.1,142.9 395.8,143.4 396.7,143 397.7,141.6 400.6,138.4 402.9,136.4 405.3,136 407.1,136.4 412.6,136.9 415.1,138.7 416.4,138.9 418.7,139.9 420.3,140.1Z"
   },
   {
    "name": "池田町",
    "label": [
     396.3,
     228.4
    ],
    "d": "M 381.8,197.7 381.7,199.7 379.6,201.5 377.8,202.2 375.8,201.6 373.4,202.1 372.2,203.4 371.8,205.4 373.5,206 374,206.9 374,208.6 372.6,210.7 372,212.1 371.4,215.1 372.7,216.2 372.4,217.6 372.5,219.3 371,220.4 370.6,222.1 369.7,222.8 370.3,224.1 369,226 367.5,226.5 366,228.1 365.1,229.8 363.9,230.2 362.6,229.8 361.7,231 359.3,230.4 358,231.1 356.4,233 356.1,234.9 355.2,235.5 353.7,238.2 353.4,239.3 352,240.2 351.3,241.3 349.1,242.6 350.7,244.9 350.9,248.5 350.3,249.4 349.9,251.3 350.6,252.3 351.8,252 354.1,252.8 356.3,252.1 357.3,252.9 359.2,252.6 361.6,253.8 365.5,251.6 367.1,251.8 367.2,250.2 368.4,249.4 370.9,251.8 373.2,252.8 373.9,255.4 375.9,255 377,253.2 378.3,252 380.7,253.9 382,252.8 384.7,252.6 386,254.5 386.6,254.7 388.5,257.7 387.5,259.5 387.3,260.6 388,261.5 389.2,261.8 390.3,263.9 389.3,266.2 390.6,270.6 391.8,271.1 394.7,270.4 395.7,269.6 398,268.4 400,266.8 402.3,267.4 405.2,268.5 405.5,270.5 408.3,270.5 410,269.8 410.6,271.5 411.8,273 413.3,273.5 413.6,274.5 416.1,273.3 416.6,273.3 416.7,272.2 418.2,271 418.5,269.5 419.5,267.7 421.7,266.9 423.1,265.3 423,262.8 423.9,261.4 423.6,260.5 421,259 419.7,257.5 419.4,255.1 419.5,253.4 421.1,252.2 421.1,251.3 420.3,249.7 419.7,247.4 419.8,246.4 421.1,245.4 422,244 421.7,242.9 422.8,240.5 423.4,239.8 422.8,238.3 424.8,238.5 422.3,235.8 421.4,233.8 422.2,232.7 422.3,231.4 423.1,231.2 424.5,229.5 424.8,228.3 423.7,227 425.1,225.9 426.5,223.9 426.3,222.4 426.3,219.7 425,219.7 423.6,218.2 423.1,216.6 423.4,214.3 424.9,212.1 425.6,211.9 426,208 427.9,207.2 429.3,207.2 431.3,205.8 433.1,205.4 435.2,202.5 435.2,201.8 433.5,201.9 431.7,201.3 429.8,200.3 429.2,200.6 428.2,199.2 426,198 426.4,195.7 425,194.7 424.9,194 422,192.6 419.3,192.4 418.7,191.3 417.7,191.3 417,190.2 415.5,189.7 415,188.7 412.5,187.1 411.1,187.7 409.8,187.5 407.6,186.3 406.8,186.6 405.2,185.4 403.9,185.4 402.9,186 399.3,185.8 398.1,187 395.8,187.7 392.1,187.9 389.5,190.6 388.8,192.3 389.1,193.9 388.7,194.8 386.8,196.3 385,195.6 384.1,196.2 383.8,197.2Z"
   },
   {
    "name": "南越前町",
    "label": [
     331.2,
     279.8
    ],
    "d": "M 304.6,317.4 307.3,316 309.3,317.4 309.5,318.1 311.2,317.6 311.6,315.1 312.2,314.8 313.6,315.3 314.9,314.3 316.4,315.3 317.9,315.2 319.4,314.3 322.7,315.8 323.7,317.9 324.2,320.3 325,321.6 326.2,321.6 327.4,323 329,322.6 330,323.5 330.6,325.3 332.5,324.3 333.8,324.3 335.5,325.8 337.3,326.3 338.7,325.2 340.1,325.3 342.8,328.2 344.5,329.8 345.3,329 346.9,328.5 349.9,331 351,330.8 352.6,331.2 354.9,332.4 355.9,334 357,334.1 359.6,336.2 361.3,335.1 363.8,333.8 363,331.4 363.3,330.8 366.1,328.7 367.4,327.1 365.4,326 364.4,324.4 364.3,321.1 366.8,320.4 367.5,319.5 369.8,315.3 370.5,315.6 371.8,314.3 372.4,313.2 372.2,310.7 373.3,309.5 374.6,309.3 377.4,308 377.7,306.8 376.8,305.9 376.4,304.3 377.7,303.2 379.2,299.8 378.6,298.8 377.9,295.2 378.3,293 376.2,291.6 375.5,289.7 376.1,288.6 376.3,285.8 377,284.6 376.9,282.3 378.1,281.3 377.9,280.2 379.5,277.2 381.6,276.6 382.8,276.6 383.2,277.4 384.4,276.8 387.5,276.6 388.1,274.7 390.1,273 391.3,272.4 391.8,271.1 390.6,270.6 389.3,266.2 390.3,263.9 389.2,261.8 388,261.5 387.3,260.6 387.5,259.5 388.5,257.7 386.6,254.7 386,254.5 384.7,252.6 382,252.8 380.7,253.9 378.3,252 377,253.2 375.9,255 373.9,255.4 373.2,252.8 370.9,251.8 368.4,249.4 367.2,250.2 367.1,251.8 365.5,251.6 361.6,253.8 359.2,252.6 357.3,252.9 356.3,252.1 354.1,252.8 351.8,252 350.6,252.3 349.9,251.3 350.3,249.4 350.9,248.5 350.7,244.9 349.1,242.6 347.5,242.5 346.2,240.9 344,241.4 342.9,240.8 341.9,239.7 339.8,238.5 338.4,236.9 336.6,236.5 335.6,235.4 333.2,235.5 331.1,234.6 330.2,235 329.1,234.7 328.4,233.6 326.7,233.7 323.9,234.7 321.7,234.4 317.9,235.1 317.4,235.9 316,236.7 315,238.5 315.1,240.7 314.6,242 312.6,243.5 311.1,245.3 308.2,246.9 308.4,248.4 307.7,250.9 307.2,251.1 306.7,252.8 306,253.8 305.8,255.7 301.5,258.2 299.7,260.3 297.9,259.2 298.1,258.6 297.6,256.1 296,251.6 296.7,249.9 295.8,247.7 295.2,244.4 295.7,243.3 294.5,242.1 293.1,241.5 292.1,241.7 291,240.6 289.6,240.2 288.3,241.2 286.9,241.6 286.4,242.4 284.5,242.9 283.4,241.5 281.4,241.8 279.8,241.6 277.2,242.2 276,241.9 274.9,240.8 274.9,240.1 273.7,238.6 272,238.7 270.4,239.4 268.4,239.2 267.9,239.7 266.6,239 265.6,239.5 264.5,238.4 263.9,235.5 264.5,235 264.9,233.3 264,233 261.7,233.6 259.1,232.5 258.3,230 256.5,228.9 255.8,227.9 255,227.8 250.7,226 250.2,223.9 249.5,223.6 249.2,224.4 246.8,226.6 246,227 246.9,228.1 250.1,230.7 251.9,232.6 253.8,234.9 255.6,236.4 256.6,238.1 257.5,238.3 258.9,240 259.5,241.6 260.4,242.2 264.2,246.3 265.9,247.5 267.2,249.1 268.5,249.6 270.2,251.7 270.8,251.6 271.9,254.1 272.3,255.7 273.1,256.5 273.4,258.4 274.5,259.7 275.1,261.6 276.5,263.9 278.2,265.6 279.2,269.1 283.3,275.3 283.4,276.8 282.9,277.9 282.9,279.2 282,281.4 282.6,282.5 284.2,282.2 286.7,282.5 288.7,282.4 289.8,284 290.1,285.8 290.8,286.3 291.4,289 291.2,289.4 293.3,291.2 294.7,294.3 296.1,294.9 297.1,296.9 297.4,298.9 297.1,300.8 297.6,301.7 297.5,303.3 296.9,304.5 298.7,306.2 301.3,307.9 304,310.7 304.1,313 303.7,314.6 302.5,315 303.3,316.6Z"
   },
   {
    "name": "越前町",
    "label": [
     265.6,
     180.6
    ],
    "d": "M 226.3,162.2 226,163.1 226.7,165 224.8,165.8 225.3,167.8 223.7,169.5 223.5,170.3 224.7,172.2 223.8,173.2 225.3,175.6 227.4,176.6 227.6,178.2 228.4,180.4 232.2,183.8 233.4,184.5 235.7,187.3 235.9,188.8 235.6,189.9 237.1,190.9 238.7,192.4 239.9,194.1 240.2,197.7 240.5,198.4 240.2,200.6 239.3,204.4 239.2,206.3 240,208.8 239.7,209.5 240.3,211.1 239.2,213.5 239.1,216.6 239.6,217.7 238.7,218.9 239.9,219.4 240.2,220.7 243.9,225 246,227 246.8,226.6 249.2,224.4 249.5,223.6 249.1,218.9 249.9,218.5 249.7,215.5 250.9,214.8 251.4,212.4 252.1,211.3 253.2,212.6 256.9,210.7 259,210.7 259.7,209.4 259.8,206.1 261.5,203.8 264.1,203.5 265.1,202.7 267.2,203.8 268.4,203.2 270.5,203.6 272.2,202.8 272.5,200.7 273.6,200.4 274.4,199.5 277.2,200.8 278.3,200.8 279,203.3 280.5,204.2 280.2,206.5 281.6,207.4 283.5,207.3 284.6,206.4 286.1,207.1 287.7,205.9 289,207 290.4,207 290.5,205 292.3,204.4 294.2,204.4 295.1,202.9 295.7,200.8 295.5,199.9 297.2,199.7 296.9,199 298,195.7 297.1,195.4 294.6,192 293.8,191.6 293.7,189.1 295,188.5 295.7,187.5 297.1,183.2 298.5,182.1 299.7,179.5 299.1,178.5 299.4,176.7 300.5,176.3 303.1,173.2 304,171.3 306.1,170 307,167.6 306.6,164.9 300.7,165 298.6,164.2 298.1,162.6 296.4,160.1 295.2,158.9 293,159.6 292.1,160.4 290.7,159.6 288.7,159.5 287.7,159.8 286.6,159 285.2,159.1 283.8,158.4 282.9,158.8 281.9,157.8 282.2,156.1 280.5,155.8 280.2,154.4 279,153.9 277.8,152.8 275.4,153.5 275.1,153 275.7,151.1 274.3,150.1 273,149.9 271.5,148.6 271.6,146.4 269.3,147.2 268.1,146.5 266.1,146.4 265.4,147 265.3,149 264.5,153.1 264.9,154.7 263.3,154.9 262.2,155.8 261.6,157 261.3,158.7 259.4,160.1 257.9,160.6 255.1,162.5 255.1,161.2 254.2,161 252.7,162.3 252,161 250.8,158 248.7,156.3 248.2,155.1 246.2,153.5 245.5,154.6 243.7,155.7 243.6,156.8 242.8,158.1 242.9,160.7 243.3,161.2 242.3,162.5 243,165.6 243.6,166.5 245,167.2 244.3,168 242.2,168 239.7,169.9 237.4,169.8 237,169 235.7,169.2 234.8,168.4 235.2,167.2 233.9,166.6 231,166.1 228.6,165.1Z"
   },
   {
    "name": "美浜町",
    "label": [
     227.3,
     370.8
    ],
    "d": "M 226.2,300.6 225.2,300.9 225,302 223.7,302.2 221.9,304.4 221.9,305.8 224,307.6 223.6,310.6 224.1,312 223.8,313.5 222.5,314.7 224.1,315.2 225.3,316.4 227.1,315.4 226.7,312.7 224.9,314 225.6,311.4 226.6,310.6 229,310.1 229.6,311.7 228.8,312.4 228.8,314 229.9,315.5 230.8,317.1 231.2,319.7 231.1,321.6 231.6,323.1 229.7,327.8 227.7,329.5 228,332.3 227.1,333.1 226.8,335.6 227.1,337.1 225.5,338.4 227.4,339 229,338.9 230.4,339.7 231.1,341.6 232.7,342.7 232.8,343.5 235,345.6 235.3,346.4 234.7,349.1 233,352.3 231.9,353.7 230.2,355.2 227.7,356.4 226.1,356.7 225.2,356.3 224.7,355.2 221.9,352.9 221.6,351.7 222,350.7 220,350.4 219.2,351.3 220.6,353.1 220,354.2 217.9,355.6 217.7,357.2 216.1,358.7 215.6,359.8 213,361.5 209.7,362.7 206.4,363.2 204.5,363.1 203.8,362.4 204.1,361.1 202.7,361.1 202,359.5 202.4,356.9 202.2,355.3 200.8,355.7 198.3,355.5 197,356.6 196.5,357.5 197.2,359.4 196.9,360.9 196,361.9 195.2,361.7 194.1,359.9 192.5,358.7 191.1,359.5 190.3,359.4 188.9,362.5 187,363 186.2,363.6 184.3,363.3 184.1,362.5 181.6,362.1 180.8,360.7 180.6,358.5 181.8,357.3 181.6,355.9 180,355.1 177.3,356.1 176,355.3 175,354.1 175.4,353 176.1,349.5 174.8,348.7 173.2,348.4 172.3,349 171.1,349 169.2,347.6 168.3,347.7 167.2,346.3 167.2,345.4 166.2,345 164.6,345 162.8,346 164.2,346.6 165.3,346.4 169.3,348.5 171,350 172.8,349.8 173.9,350.7 173.4,353.9 173.9,354.8 176.9,358.8 176.9,360.1 178.7,362 180.2,363.8 182.2,364.5 183.8,366.4 186.3,367.2 188,365.9 187.8,364.1 189.8,363.4 191,364.2 192.6,368.5 194.2,369 196,368.2 196.3,367.6 197.9,367.1 198.7,366.1 199.7,366.3 199.2,368 199.7,369 201.2,367.8 202.5,370.9 201.9,372.2 202.1,373.3 204,374.4 205.1,375.4 205.2,376.9 205.9,377.9 207.5,378.6 211,378.6 212.1,378.4 214.2,379.5 214.5,380.4 215.8,381.4 216.4,382.9 216.5,384.7 217.3,385.9 216.8,387.6 217.3,389.4 218.3,391.3 217.7,393.2 219.8,395.7 221,398.4 221.6,401.9 221.7,406.1 220.5,406.9 218.6,409.1 220,412.1 220.6,413.9 220.9,416.5 223.1,416.6 224.5,418.6 225.2,419 227.1,418.2 229.4,419.7 231,422.9 232,424.3 233,426.6 235.5,424.7 236.6,423.5 238.1,424.1 239.6,423.6 240.2,424.2 242.1,424 242.9,424.4 243.8,424 246,421 246,417.2 247.4,415.2 247.8,413.4 249.6,413.6 251,409.8 253.2,407.6 252.1,405.9 252.3,404.5 252.7,401.4 252.3,400.8 252.7,397.7 251.5,397 251.2,395.8 251.7,393.2 250.8,391.1 251,388.1 252.5,386.2 253.6,383.9 253.6,380.6 253.3,378.9 252.2,377.9 252.5,377 252.2,375.1 249.6,375 249.1,374.7 246.2,375.8 245,375 243,370.1 243.9,369.4 244.4,367.5 244.4,365 245.1,363.3 243.7,360.9 243.6,359.7 244.2,358.8 243.8,356 244.2,355.2 244.3,352.7 245,351.7 244.7,350.4 243.6,349.2 242.7,344 241.6,343.6 240.4,341 240.6,340.1 241.7,339.8 243.1,338.2 243.9,337.8 244.5,336.4 246.7,334.3 246.9,333.2 245.1,331.4 245.5,328.6 244.9,327.7 246.6,324.5 245.7,322.6 246.1,322.1 245.7,319.7 245.9,318.2 246.5,317.6 245.5,315.6 246.2,312.3 245.4,311.9 246.1,310.2 246.3,308.2 246.9,307.2 246.4,303.3 245.6,302.8 245.1,301.6 243.4,300.7 242.3,301.5 240.6,301.8 239.1,302.8 238.3,302.2 235.4,303.2 233.3,303.6 227.8,303ZM 197.8,372.2 198.7,373.4 200.5,374.5 201.4,373.7 200.4,372.6 199.6,372.7 198.3,371.6Z"
   },
   {
    "name": "高浜町",
    "label": [
     29.6,
     429.3
    ],
    "d": "M 72.8,412 68.3,418 66.5,419.1 63.6,420.1 61.9,419.4 61.2,421.2 61,422.6 60.2,423.1 58.9,423.1 56.6,424.2 54.2,424.3 53.1,424 51.2,422.2 50.1,422.9 48.9,422 47.5,423.8 44.6,424.8 39.9,423.3 38.7,422.3 37.4,422.3 35.4,420.5 35.2,418.4 33.8,418.5 32.5,416.1 32.6,415 33.7,414.3 33.2,412.7 33.7,411.4 35.1,410.9 35.5,408 34.7,407.2 36.5,405.5 36.6,404 35.6,402.4 36.4,400.7 35.5,400.5 36.4,398.5 36.5,397.5 37.3,395.3 37.3,393.4 36.4,392.5 35.5,393.6 34.1,393.8 32.9,393.3 31.1,393.4 30.4,391.4 29.2,391.1 29,392.9 29.3,394.4 30.4,397 27.8,398.5 28.7,398.9 30,398.2 32.6,398.9 33.4,399.9 31.9,402 30.7,401.8 30.6,406.2 30,406.6 28.3,406.1 27.2,407.5 26,406.8 26.8,405.2 26.8,404.3 25.8,403.1 24.7,403.9 24.7,405.3 24.2,407.2 21.3,407.6 20.1,405.7 21.9,403.4 22.6,402.2 22.5,401.2 21.3,400.6 19.9,401.9 19.3,401.7 16.8,403.6 16,402.6 16.8,401.5 17.7,401.3 17.6,400.2 18.8,399.2 18.2,397.8 18.9,396.9 20.2,397.1 20.8,396.4 21,394.8 20,393.9 20.5,392.5 22.7,390.9 23.9,389.3 21.7,389.7 18.6,391.1 17.8,391.1 15.5,392 14.1,393.2 12.8,393.8 12.4,396.4 10.9,398.2 10.1,399.8 10.2,401.2 9.1,402.9 8.8,404.4 8.2,404.8 8,406.6 8.2,408.1 10.8,409.8 12.4,411.4 14,412.1 15.3,414 16.7,414.1 18,414.7 19.3,416.1 17.8,418.3 19.3,424.3 18.5,425 17.7,424.1 16.9,424.5 16.3,425.8 16.4,426.8 15.3,427.2 15.1,428.2 13.4,429.9 11.9,432.9 12.2,434.1 11.7,435 13.5,438.4 14.3,438.6 16.3,440.6 16.7,442.5 21.1,445.8 23.3,445.6 25.1,445 26.1,444.2 27.1,445 30.5,442.1 31.9,440.3 33.5,439.2 35.3,438.8 36.1,438.2 37,439.1 38.1,439.4 39.7,442 42.6,440.5 44.6,439.9 48,439.6 48.8,440.2 50.3,439.5 51.8,439.3 53.4,439.7 55.2,438.9 56,437.2 58.5,436.4 59.6,436.7 60.6,435.8 62,435.9 63.2,435.1 65.5,436.5 68.2,435.5 69.4,435.8 70.4,434.1 71.9,433 71.5,431.9 73.3,429.6 73.9,427.7 73.3,427.8 70.8,425.3 68.4,424.2 64.7,424 64.9,423 66.8,422.9 68.4,422 70.3,423.3 73.3,423.8 74.3,424.3 73.2,422.3 73.2,420.3 74.8,420.1 75.1,417.8 76.2,415.9 75.3,415.4 75.5,414.1 73.5,413Z"
   },
   {
    "name": "おおい町",
    "label": [
     89.8,
     475.4
    ],
    "d": "M 90.8,430.4 88,429.8 86.9,428.9 85.1,428.4 82.9,428.9 81.4,427.9 80.4,426.5 73.9,427.7 73.3,429.6 71.5,431.9 71.9,433 70.4,434.1 69.4,435.8 68.2,435.5 65.5,436.5 63.2,435.1 62,435.9 60.6,435.8 59.6,436.7 58.5,436.4 56,437.2 55.2,438.9 53.4,439.7 51.8,439.3 50.3,439.5 48.8,440.2 48,439.6 44.6,439.9 42.6,440.5 39.7,442 38.1,439.4 37,439.1 36.1,438.2 35.3,438.8 33.5,439.2 31.9,440.3 30.5,442.1 27.1,445 26.1,444.2 25.1,445 23.3,445.6 23.8,447.5 24.6,449.2 24.1,450.3 25.4,450.8 27.1,450.6 28.2,451.3 29.4,453.9 28.3,454 27.2,455.6 27.2,457.1 29.3,458.7 30,460.4 31.5,460 33.4,458.1 35.9,459.4 37.9,458.9 39.3,459.5 40.6,461.3 40.8,464.5 41.8,465.6 41.8,466.5 39.7,469.2 40,470.4 40.9,472 41.7,472.1 42.4,474.6 41.2,475.6 40.5,478.8 40.7,481.1 44.7,482.9 50.3,482.9 51.6,482.4 53.5,482.5 53.9,483.1 56.9,482.7 57.8,483.9 59.4,484.3 61.1,483.8 62.7,484 64.6,486.4 66.3,487.4 67.3,487.2 68.8,486.3 69.2,485.1 70.6,485.3 71.3,485.9 72.8,485.5 74.4,485.8 74.8,486.6 76.3,487 77.8,486 78.9,486.6 81.3,486.6 83.4,488.2 86.9,489.9 87.9,489.5 89.3,488.3 93.6,491.8 96.5,492.6 97.3,493.7 100.2,493.4 100.8,494.8 102.6,495.3 104,497.1 105.3,497 107.5,498.4 109.4,498.2 110.5,499.2 114.1,500.3 118.3,498.1 119.1,495.5 120.9,495.3 121.8,494.4 122.8,495.4 124.3,496.2 125.5,495.8 127.1,496.8 129.1,496.5 131,495.1 130.8,492.9 132.5,492.5 135.3,493.5 137.1,494.9 139.2,494.9 141,493.8 141.7,494.5 142.9,494.1 143.4,492 145.1,490.2 145.2,489.6 146.7,488.9 147.6,485.9 147.3,485 149,484 149.4,483.2 151.9,482.5 152.8,481.1 152.2,479.4 152.3,478.2 151.4,476.6 150.1,475.8 147.7,475.2 146.6,474.3 145.1,474.7 143.6,472.9 143.5,470.8 142.7,469.3 140.9,468.7 139.4,466.2 138.3,466.1 137.4,464.9 132.6,463.6 130.6,462.5 129.2,462.9 128,461.8 126.6,461.7 125.6,464 123.2,463.9 122,463.6 120,465.1 119.6,466.3 117.6,466.4 115.9,465.6 114.6,466.3 113.1,465.9 111.1,465.8 107.3,463.3 106.3,463.2 106.3,461.5 102.2,461.9 101,463.3 100.2,464.9 99.3,465.8 96.5,464.1 95.7,464.4 94.5,463 92.7,462.8 91,462.1 89.9,462.5 88.9,458.4 87.1,457.7 85,457.3 84.1,459.3 82.9,460 80.4,459.7 79.5,462.1 78,463.5 75.8,462.2 73.4,462.8 73.1,462 71,461.1 70.8,458.2 68,456.5 66.8,455.4 66.9,453.9 68.4,453.1 71.3,453.1 72,452.1 73.3,451.4 74.4,450 76.2,449.5 78.4,450.3 81.5,447.6 83.2,447.4 85,448 87,446.7 88.3,446.8 90.3,446 91.5,445.2 91.3,443.8 89.2,442.1 88.9,440.6 89.8,438.5 92,437.6 91.2,434.9 91.5,433.6 90.6,432.2ZM 74.3,424.3 75.7,423.4 76.3,423.6 78.5,423.2 81.8,423.9 83.7,423.5 84.5,421.2 85.8,419.6 86.1,418.5 87.1,417.3 89.5,415.8 89.6,414.3 87.6,412.9 88.4,411.7 88.5,410.6 86.5,409.5 88.4,407.8 90.4,406.5 90.5,406 94.9,403.3 96.3,403.3 97.7,404.2 97.8,405.9 99.7,407.2 100.9,406.3 99.6,401.9 98,402.3 97,401.4 97.7,399.4 99.8,399.3 99.4,397.9 97.2,396.7 94.1,395.5 93.8,397.2 91.7,397.2 90,397.8 89.6,399 87.3,400.2 85.8,399.9 84.5,401.7 83.1,402.2 80.1,405.5 80.5,408.1 79.3,409.5 77.1,409.5 76.5,410.2 74.6,410.4 72.8,412 73.5,413 75.5,414.1 75.3,415.4 76.2,415.9 75.1,417.8 74.8,420.1 73.2,420.3 73.2,422.3Z"
   },
   {
    "name": "若狭町",
    "label": [
     193.9,
     411.8
    ],
    "d": "M 178.7,465.4 179.8,466.7 179.3,468.3 179.6,469.9 179.2,471 181.8,473.9 183.5,474.3 188.2,472.8 190.2,471.1 193.2,469.9 194.6,469.8 195.9,465.9 196,463.8 195.6,461.2 196.9,460.1 197.8,458.9 199,458.1 199.8,456.2 202,456.2 203.7,455.7 204.6,454.8 204.8,451.8 204.1,450.7 204.2,448 203.1,447.8 202.9,446.8 203.9,446.3 204.8,444.6 205.2,442.4 204.9,440.8 206,436.9 205.4,434.9 206.3,433.2 207.9,432.1 207.8,431 208.7,429.2 208.1,427 208.7,426.6 209.2,424.9 211.3,423.9 211.9,422.4 212.8,418.5 213.6,417.7 214.3,415 214.8,413.9 214.6,412.5 215.5,409.1 217,408.7 218.6,409.1 220.5,406.9 221.7,406.1 221.6,401.9 221,398.4 219.8,395.7 217.7,393.2 218.3,391.3 217.3,389.4 216.8,387.6 217.3,385.9 216.5,384.7 216.4,382.9 215.8,381.4 214.5,380.4 214.2,379.5 212.1,378.4 211,378.6 207.5,378.6 205.9,377.9 205.2,376.9 205.1,375.4 204,374.4 202.1,373.3 201.9,372.2 202.5,370.9 201.2,367.8 199.7,369 199.2,368 199.7,366.3 198.7,366.1 197.9,367.1 196.3,367.6 196,368.2 194.2,369 192.6,368.5 191,364.2 189.8,363.4 187.8,364.1 188,365.9 186.3,367.2 183.8,366.4 182.2,364.5 180.2,363.8 178.7,362 176.9,360.1 176.9,358.8 173.9,354.8 173.4,353.9 173.9,350.7 172.8,349.8 171,350 169.3,348.5 165.3,346.4 164.2,346.6 162.8,346 163,347.1 162.2,347.6 162.1,349.7 163.1,351 165.1,349.7 165.9,348.4 168.3,349.6 168.7,350.5 170.4,351.6 170,352.5 168,351.5 166.5,351.6 166.3,353 167.4,353.9 166.6,355.4 168.9,355.3 171.1,356.1 172.1,355.7 173.1,357.9 172.9,359.5 171.3,359.8 169.3,361.6 168.1,361.9 167.9,362.9 168.6,364.1 169.3,364.2 170.4,366.3 171,365.4 173.2,364 174.7,364 175.6,365.2 175.2,366.4 176,367.2 177.4,366.3 179.1,366.3 180,367.7 179.6,368.6 180,370.2 178.6,372.1 180,372 180.8,373.3 180.6,374.2 179.6,374.8 180.6,376.2 180.8,377.3 179.6,377.8 179.4,379 178.3,378.8 177,379.5 177.6,381.5 176.9,382.9 174.6,382.9 173.6,384.2 173.2,386.9 171.1,387.6 170.3,387 168.3,386.5 168.2,384.1 166.4,383.2 165.4,381.4 162.9,382.5 162.1,383.6 162.5,384.8 164.5,385.4 165.9,388.7 168,389.4 171.5,391.6 173.1,393.7 175.1,394.2 176.1,395.9 176.9,396.1 178.1,398.4 177.4,400.3 176.4,401.2 174.5,402.2 174.2,403.4 172.5,405.3 171.7,405.7 170,408 171.1,409.2 172.3,411.6 173.9,412.9 174.3,414.6 174.2,416 175.6,418.6 175.3,419.9 174.3,421.9 175.3,426.4 174.7,427.7 172.2,428.7 171,428.2 168.5,429.2 167.4,430.2 166.3,430.1 163.8,428.1 162.6,426.2 161.4,425.3 159,424.3 157.6,424.3 155,424.9 154.8,425.7 156.1,427.2 155.8,428.5 157.1,429.9 159.5,431.4 161.3,432.2 161.6,433 160.7,435.6 160.6,437.1 162.6,438.6 162.9,439.3 162.8,441.9 164.6,445 166.8,445.5 168.6,446.3 171.5,448.9 173.6,450 174.4,449.4 176.3,449.8 177,449.5 178.5,451.7 179.5,452.4 180.5,454.3 181.3,454.7 181.9,456.6 181.2,457.8 181.1,459.4 180.5,462.4 179.3,463.6ZM 197.8,372.2 198.3,371.6 199.6,372.7 200.4,372.6 201.4,373.7 200.5,374.5 198.7,373.4Z"
   }
  ]
 },
 "windows": [
  {"municipality": "福井市", "desk": "住宅政策課", "url": "https://www.city.fukui.lg.jp/dept/d380/jutaku/index.html"},
  {"municipality": "敦賀市", "desk": "住宅政策課 空き家対策室", "url": "https://www.city.tsuruga.lg.jp/page/4188.html"},
  {"municipality": "小浜市", "desk": "移住定住交流課", "url": "https://www1.city.obama.fukui.jp/kurashi/sumaiakiya/index.html"},
  {"municipality": "大野市", "desk": "防災防犯課", "url": "https://www.city.ono.fukui.jp/kurashi/kankyo-sumai/akiya/akiyakanritirashi.html"},
  {"municipality": "勝山市", "desk": "営繕課", "url": "https://www.city.katsuyama.fukui.jp/soshiki/16/"},
  {"municipality": "鯖江市", "desk": "防災危機管理課 空き家対策グループ", "url": "https://www.city.sabae.fukui.jp/anzen_anshin/akiya_akichi_taisaku/akiya_taisaku/akiya.html"},
  {"municipality": "あわら市", "desk": "市民協働課 移住空き家対策グループ", "url": "https://www.city.awara.lg.jp/mokuteki/life/jyutaku1/p008646.html"},
  {"municipality": "越前市", "desk": "建築住宅課（売却・解体など）", "url": "https://www.city.echizen.lg.jp/office/070/040/jibunnoiewoshobunshitai.html"},
  {"municipality": "坂井市", "desk": "移住定住推進課 空家対策室", "url": "https://www.city.fukui-sakai.lg.jp/kikakuseisaku/shisei/gaiyo/soshiki/sogo-seisaku/akiyataisaku.html"},
  {"municipality": "永平寺町", "desk": "えい住支援課", "url": "https://www.town.eiheiji.lg.jp/200/206/209/p002294.html"},
  {"municipality": "池田町", "desk": "いけだ暮LASSEL（総務財政課内）", "url": "https://www.town.ikeda.fukui.jp/pick/pickjukyo/p001619.html"},
  {"municipality": "南越前町", "desk": "建設整備課（空き家情報バンク）・総務課防災安全室（管理不全）", "url": "https://www.pref.fukui.lg.jp/doc/kenchikujyuutakuka/akiyasoudan.html"},
  {"municipality": "越前町", "desk": "定住促進課", "url": "https://www.town.echizen.fukui.jp/kurashi/04/06/p006957.html"},
  {"municipality": "美浜町", "desk": "まちづくり推進課（利活用）・土木建築課（管理不全）", "url": "https://www.pref.fukui.lg.jp/doc/kenchikujyuutakuka/akiyasoudan.html"},
  {"municipality": "高浜町", "desk": "建設整備課", "url": "https://www.town.takahama.fukui.jp/page/kensetuseibi/index.html"},
  {"municipality": "おおい町", "desk": "建設課", "url": "https://www.town.ohi.fukui.jp/object/object05/p19983.html"},
  {"municipality": "若狭町", "desk": "観光まちづくり課", "url": "https://www.town.fukui-wakasa.lg.jp/soshiki/kankoumatizukurika/index.html"}
 ]
};
