/* PolyDaily 題庫：純資料檔，新增單字／短文／任務只需改這裡。
   用 .js 而非 .json，是為了直接開檔（file://）也能載入。 */
window.POLY_CONTENT = (function () {
"use strict";
const BASE_VOCAB = {
  ko: [
    { word: "화장실", reading: "hwajangsil", meaning: "洗手間", hint: "漢字詞「化粧室」", cross: { ja: { word: "お手洗い", reading: "おてあらい" }, es: { word: "el baño", reading: "m. 陽性名詞" }, en: { word: "restroom", reading: "美式禮貌用法" } } },
    { word: "얼음", reading: "eoreum", meaning: "冰塊", hint: "唸起來像「哦冷」", cross: { ja: { word: "氷", reading: "こおり" }, es: { word: "hielo", reading: "m. h 不發音" }, en: { word: "ice", reading: "n." } } },
    { word: "포장", reading: "pojang", meaning: "外帶", hint: "漢字詞「包裝」，唸「剖江」", cross: { ja: { word: "持ち帰り", reading: "もちかえり" }, es: { word: "para llevar", reading: "動詞片語" }, en: { word: "to go", reading: "美式口語" } } }
  ],
  ja: [
    { word: "お手洗い", reading: "おてあらい (otearai)", meaning: "洗手間", hint: "在百貨或餐廳比トイレ更禮貌", cross: { ko: { word: "화장실", reading: "hwajangsil" }, es: { word: "el baño", reading: "m. 陽性名詞" }, en: { word: "restroom", reading: "美式禮貌用法" } } },
    { word: "氷", reading: "こおり (kōri)", meaning: "冰塊", hint: "點少冰常說「氷少なめで」", cross: { ko: { word: "얼음", reading: "eoreum" }, es: { word: "hielo", reading: "m. h 不發音" }, en: { word: "ice", reading: "n." } } },
    { word: "持ち帰り", reading: "もちかえり (mochikaeri)", meaning: "外帶", hint: "拿著（持ち）回去（帰り）", cross: { ko: { word: "포장", reading: "pojang" }, es: { word: "para llevar", reading: "動詞片語" }, en: { word: "to go", reading: "美式口語" } } }
  ],
  es: [
    { word: "el baño", reading: "m. 陽性名詞", meaning: "洗手間", hint: "ñ 唸作「ny」", cross: { ko: { word: "화장실", reading: "hwajangsil" }, ja: { word: "お手洗い", reading: "おてあらい" }, en: { word: "restroom", reading: "美式禮貌用法" } } },
    { word: "hielo", reading: "m. 陽性名詞", meaning: "冰塊", hint: "開頭 h 不發音，唸「耶摟」", cross: { ko: { word: "얼음", reading: "eoreum" }, ja: { word: "氷", reading: "こおり" }, en: { word: "ice", reading: "n." } } },
    { word: "para llevar", reading: "動詞片語", meaning: "外帶", hint: "llevar 是「攜帶」的意思", cross: { ko: { word: "포장", reading: "pojang" }, ja: { word: "持ち帰り", reading: "もちかえり" }, en: { word: "to go", reading: "美式口語" } } }
  ],
  en: [
    { word: "restroom", reading: "/ˈrest.ruːm/", meaning: "洗手間", hint: "英式常用 toilet / loo", cross: { ko: { word: "화장실", reading: "hwajangsil" }, ja: { word: "お手洗い", reading: "おてあらい" }, es: { word: "el baño", reading: "m. 陽性名詞" } } },
    { word: "light ice", reading: "常用點餐片語", meaning: "少冰", hint: "少冰說 light ice，不是 little ice", cross: { ko: { word: "얼음", reading: "eoreum" }, ja: { word: "氷", reading: "こおり" }, es: { word: "hielo", reading: "m. h 不發音" } } },
    { word: "to go", reading: "美式口語", meaning: "外帶", hint: "英式常用 takeaway", cross: { ko: { word: "포장", reading: "pojang" }, ja: { word: "持ち帰り", reading: "もちかえり" }, es: { word: "para llevar", reading: "動詞片語" } } }
  ]
};

const BASE_LAB = {
  ko: [
    { title: "在咖啡廳點飲料", pattern: "〜 한 잔 주세요", tip: "點飲料都用「名詞 + 한 잔 주세요（請給我一杯）」。", template: "{0} 한 잔 주세요.", meaning: "請給我一杯 {0}。", blocks: ["아이스 아메리카노", "아이스 라떼", "복숭아 아이스티", "따뜻한 차"] },
    { title: "詢問付款方式", pattern: "-(으)로 계산할 수 있나요?", tip: "「-(으)로」表示方式，把 카드 換成 현금 就能問現金。", template: "{0}로 계산할 수 있나요?", meaning: "請問可以用 {0} 結帳嗎？", blocks: ["카드", "현금", "애플페이", "삼성페이"] }
  ],
  ja: [
    { title: "在咖啡廳點飲料", pattern: "〜をください / 少なめで", tip: "「少なめで」是點餐神句，前面換成「甘さ」就是少糖。", template: "{0}を一つください。", meaning: "請給我一杯 {0}。", blocks: ["アイスアメリカーノ", "アイスカフェラテ", "アイスティー", "抹茶ラテ"] },
    { title: "詢問付款方式", pattern: "〜で支払えますか？", tip: "「で」在這裡表示付款方式，自由替換超萬用。", template: "{0}で支払えますか？", meaning: "請問可以用 {0} 付款嗎？", blocks: ["カード", "現金", "PayPay", "交通系IC"] }
  ],
  es: [
    { title: "在咖啡廳點飲料", pattern: "Un ~ frío, por favor.", tip: "café 是陽性名詞，所以冠詞使用 un。", template: "Un {0} frío, por favor.", meaning: "請給我一杯冰 {0}。", blocks: ["café americano", "café con leche", "té helado", "chocolate"] },
    { title: "詢問付款方式", pattern: "¿Puedo pagar con ~?", tip: "「¿Puedo + 動詞原形?」就是旅行必備的「我可以…嗎？」。", template: "¿Puedo pagar con {0}?", meaning: "請問我可以用 {0} 付款嗎？", blocks: ["tarjeta", "efectivo", "Apple Pay", "monedas"] }
  ],
  en: [
    { title: "在咖啡廳點飲料", pattern: "Could I get ~ with light ice?", tip: "點飲料用 Could I get... 比 I want... 禮貌又道地。", template: "Could I get {0} with light ice?", meaning: "可以給我一杯少冰的 {0} 嗎？", blocks: ["an iced americano", "an iced latte", "an iced matcha", "a cold brew"] },
    { title: "詢問付款方式", pattern: "Do you take ~ here?", tip: "口語問付款方式常用 take，比 accept 更自然。", template: "Do you take {0} here?", meaning: "請問這裡可以收 {0} 嗎？", blocks: ["credit cards", "cash", "Apple Pay", "debit cards"] }
  ]
};

const BASE_READ = {
  ko: [
    { title: "週六早上的冰美式", tag: "日常", lines: [
      { text: "토요일 아침이에요.", reading: "toyoil achimieyo.", zh: "今天是星期六早上。" },
      { text: "날씨가 정말 좋아요.", reading: "nalssiga jeongmal joayo.", zh: "天氣真的很好。" },
      { text: "집 앞 카페에서 아이스 아메리카노를 시켰어요.", reading: "jip ap kapeeseo aiseu amerikanoreul sikyeosseoyo.", zh: "我在家門前的咖啡廳點了冰美式。" },
      { text: "시원해서 기분이 아주 좋아요!", reading: "siwonhaeseo gibuni aju joayo!", zh: "很冰涼，心情超級好！" }],
      keywords: [{ word: "아침", mean: "早上" }, { word: "날씨", mean: "天氣" }, { word: "기분", mean: "心情" }] },
    { title: "晚上的便利商店", tag: "超商", lines: [
      { text: "퇴근 후에 편의점에 들렀어요.", reading: "toegeun hue pyeonuijeome deulleosseoyo.", zh: "下班後順道去了便利商店。" },
      { text: "배가 고파서 도시락을 샀어요.", reading: "baega gopaseo dosirageul sasseoyo.", zh: "因為肚子餓，買了一個便當。" },
      { text: "직원에게 데워 달라고 부탁했어요.", reading: "jigwonege dewo dallago butakhaesseoyo.", zh: "請店員幫我加熱。" }],
      keywords: [{ word: "편의점", mean: "便利商店" }, { word: "도시락", mean: "便當" }, { word: "데워", mean: "加熱" }] }
  ],
  ja: [
    { title: "新宿的下午茶", tag: "咖啡廳", lines: [
      { text: "午後は新宿のカフェに行きました。", reading: "ごごは しんじゅくの かふぇに いきました。", zh: "下午去了新宿的咖啡廳。" },
      { text: "窓側の席に座りました。", reading: "まどがわの せきに すわりました。", zh: "坐在靠窗的位子。" },
      { text: "アイスラテとケーキを注文しました。", reading: "あいすらてと けーきを ちゅうもんしました。", zh: "點了冰拿鐵和蛋糕。" },
      { text: "とても静かでリラックスできました。", reading: "とても しずかで りらっくす できました。", zh: "非常安靜，讓我很放鬆。" }],
      keywords: [{ word: "窓側", mean: "靠窗" }, { word: "注文", mean: "點餐" }, { word: "静か", mean: "安靜" }] },
    { title: "車站前的親切站務員", tag: "旅遊", lines: [
      { text: "駅で道に迷ってしまいました。", reading: "えきで みちに まよって しまいました。", zh: "在車站不小心迷路了。" },
      { text: "駅員さんに「出口はどこですか」と聞きました。", reading: "えきいんさんに「でぐちは どこですか」と ききました。", zh: "我問站務員「出口在哪裡？」。" },
      { text: "とても親切に教えてくれました。", reading: "とても しんせつに おしえて くれました。", zh: "他非常親切地告訴了我。" }],
      keywords: [{ word: "出口", mean: "出口" }, { word: "親切", mean: "親切" }, { word: "道に迷う", mean: "迷路" }] }
  ],
  es: [
    { title: "Un café por la mañana", tag: "日常", lines: [
      { text: "Hoy es domingo y hace buen tiempo.", reading: "", zh: "今天是星期日，天氣很好。" },
      { text: "Voy a la cafetería cerca de mi casa.", reading: "", zh: "我去家附近的咖啡廳。" },
      { text: "Pido un café con leche y un croissant.", reading: "", zh: "我點了一杯拿鐵和一個可頌。" },
      { text: "La música es suave y estoy muy feliz.", reading: "", zh: "音樂很輕柔，我非常開心。" }],
      keywords: [{ word: "domingo", mean: "星期日" }, { word: "cerca de", mean: "在…附近" }, { word: "feliz", mean: "開心" }] },
    { title: "En el mercado local", tag: "購物", lines: [
      { text: "Por la tarde voy al mercado.", reading: "", zh: "下午我去當地市場。" },
      { text: "Compro frutas frescas y pan caliente.", reading: "", zh: "我買了新鮮水果和熱麵包。" },
      { text: "Pago con tarjeta y digo muchas gracias.", reading: "", zh: "我刷卡付款並說了非常感謝。" }],
      keywords: [{ word: "mercado", mean: "市場" }, { word: "frutas", mean: "水果" }, { word: "tarjeta", mean: "卡片" }] }
  ],
  en: [
    { title: "A Slow Sunday Morning", tag: "日常", lines: [
      { text: "It was a sunny Sunday morning.", reading: "", zh: "那是個陽光普照的星期天早上。" },
      { text: "I walked to a small café around the corner.", reading: "", zh: "我散步走到轉角的小咖啡廳。" },
      { text: "I ordered an iced americano with light ice.", reading: "", zh: "我點了一杯少冰的冰美式。" },
      { text: "Reading by the window felt so peaceful.", reading: "", zh: "坐在窗邊閱讀感覺真平靜。" }],
      keywords: [{ word: "around the corner", mean: "在轉角" }, { word: "light ice", mean: "少冰" }, { word: "peaceful", mean: "平靜的" }] },
    { title: "Quick Grocery Run", tag: "生活", lines: [
      { text: "I stopped by the store on my way home.", reading: "", zh: "我在回家路上順便去了商店。" },
      { text: "I just needed milk, eggs, and some apples.", reading: "", zh: "我只需要牛奶、雞蛋和蘋果。" },
      { text: "I grabbed my receipt and headed home.", reading: "", zh: "我拿了收據就回家了。" }],
      keywords: [{ word: "stopped by", mean: "順道去了" }, { word: "receipt", mean: "收據" }, { word: "headed home", mean: "回家" }] }
  ]
};

const BASE_SPEAK = {
  ko: [{ title: "首爾超商結帳", role: "店員", goal: "買便當並要求加熱與袋子", turns: [
    { ai: "안녕하세요! 계산 도와드릴까요?", reading: "annyeonghaseyo! gyesan dowadeurilkkayo?", meaning: "您好！需要幫您結帳嗎？", suggestions: ["네, 이거 계산해 주세요.", "네, 부탁합니다."] },
    { ai: "네, 데워 드릴까요? 봉투 필요하세요?", reading: "ne, dewo deurilkkayo? bongtu piryohaseyo?", meaning: "需要加熱嗎？需要袋子嗎？", suggestions: ["네, 데워 주세요. 봉투도 주세요.", "아니요, 괜찮아요."] },
    { ai: "5,500원입니다. 카드 꽂아 주세요!", reading: "ocheon-obaegwonimnida.", meaning: "總共 5,500 韓元，請插卡！", suggestions: ["감사합니다!", "영수증은 괜찮아요."] }],
    tip: "結帳時說「영수증은 괜찮아요（收據不用沒關係）」，非常道地！" }],
  ja: [{ title: "東京咖啡廳點餐", role: "店員", goal: "點一杯冰咖啡並選擇外帶", turns: [
    { ai: "いらっしゃいませ！ご注文をお伺いします。", reading: "ごちゅうもんを おうかがいします。", meaning: "歡迎光臨！請問要點什麼？", suggestions: ["アイスアメリカーノを一つください。", "アイスカフェラテをお願いします。"] },
    { ai: "店内でお召し上がりですか？", reading: "てんないで おめしあがりですか？", meaning: "請問是內用嗎？", suggestions: ["持ち帰りでお願いします。", "店内でお願いします。"] },
    { ai: "ありがとうございます。520円になります。", reading: "ごひゃくにじゅうえんに なります。", meaning: "謝謝您，總共 520 日圓。", suggestions: ["カードで支払えますか？", "はい、お願いします。"] }],
    tip: "外帶說「持ち帰りで（外帶）」或「テイクアウトで」都非常自然！" }],
  es: [{ title: "馬德里咖啡廳點餐", role: "店員", goal: "點一杯冰咖啡並要求刷卡", turns: [
    { ai: "¡Hola! ¿Qué te gustaría tomar?", reading: "", meaning: "你好！你想喝點什麼？", suggestions: ["Un café americano frío, por favor.", "Un café con leche, por favor."] },
    { ai: "¿Para tomar aquí o para llevar?", reading: "", meaning: "請問內用還是外帶？", suggestions: ["Para llevar, por favor.", "Para tomar aquí."] },
    { ai: "Muy bien, son tres euros.", reading: "", meaning: "好的，總共三歐元。", suggestions: ["¿Puedo pagar con tarjeta?", "¡Muchas gracias!"] }],
    tip: "問能不能刷卡用「¿Puedo pagar con tarjeta?」，輕快又禮貌！" }],
  en: [{ title: "紐約咖啡廳點餐", role: "店員", goal: "點一杯少冰的冰美式並外帶", turns: [
    { ai: "Hi there! What can I get for you today?", reading: "", meaning: "嗨！今天想點什麼？", suggestions: ["Could I get an iced americano with light ice?", "Just an iced latte, please."] },
    { ai: "Sure thing! Is that for here or to go?", reading: "", meaning: "沒問題！內用還是外帶？", suggestions: ["To go, please.", "For here, thanks!"] },
    { ai: "Tap your card whenever you are ready.", reading: "", meaning: "準備好就可以感應刷卡。", suggestions: ["Thanks, have a great one!", "Could I get a receipt?"] }],
    tip: "道謝時回一句「Have a great one!」，比普通 Thank you 更道地！" }]
};

// Offline fallback for "bonus" missions: a genuinely different dialogue (asking directions)
const EXTRA_MISSIONS = {
  ko: { role: "路人", goal: "問地鐵站怎麼走", tip: "「어디예요?」可套用在任何地點！", turns: [
    { ai: "네, 무엇을 도와드릴까요?", reading: "ne, mueoseul dowadeurilkkayo?", meaning: "好的，需要什麼幫忙？", suggestions: ["지하철역이 어디예요?", "실례합니다, 길을 잃었어요."] },
    { ai: "저기 앞에서 오른쪽으로 가세요.", reading: "jeogi apeseo oreunjjogeuro gaseyo.", meaning: "請在前面右轉。", suggestions: ["감사합니다!", "걸어서 얼마나 걸려요?"] }] },
  ja: { role: "通行人", goal: "問車站怎麼走", tip: "「〜はどこですか」可套用在任何地點！", turns: [
    { ai: "はい、どうされましたか？", reading: "はい、どう されましたか？", meaning: "請問怎麼了嗎？", suggestions: ["駅はどこですか？", "すみません、道に迷いました。"] },
    { ai: "この道をまっすぐ行って、右です。", reading: "このみちを まっすぐ いって、みぎです。", meaning: "沿這條路直走，在右邊。", suggestions: ["ありがとうございます！", "歩いてどのくらいですか？"] }] },
  es: { role: "peatón", goal: "問地鐵站怎麼走", tip: "「¿Dónde está ...?」可套用在任何地點！", turns: [
    { ai: "Hola, ¿necesitas ayuda?", reading: "", meaning: "你好，需要幫忙嗎？", suggestions: ["¿Dónde está el metro, por favor?", "Perdone, estoy perdido."] },
    { ai: "Sigue recto y gira a la derecha.", reading: "", meaning: "直走然後右轉。", suggestions: ["¡Muchas gracias!", "¿Está lejos de aquí?"] }] },
  en: { role: "passerby", goal: "問地鐵站怎麼走", tip: "「Could you tell me how to get to...?」比 Where is 更有禮貌！", turns: [
    { ai: "Hi! Do you need some help?", reading: "", meaning: "嗨！需要幫忙嗎？", suggestions: ["Could you tell me how to get to the subway?", "Excuse me, I think I'm lost."] },
    { ai: "Go straight and turn right at the light.", reading: "", meaning: "直走，在紅綠燈右轉。", suggestions: ["Thanks so much!", "Is it far from here?"] }] }
};
return { BASE_VOCAB: BASE_VOCAB, BASE_LAB: BASE_LAB, BASE_READ: BASE_READ, BASE_SPEAK: BASE_SPEAK, EXTRA_MISSIONS: EXTRA_MISSIONS };
})();
