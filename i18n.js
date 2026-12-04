/* Bone Collector language switcher */
(function () {
  'use strict';

  var STORAGE_KEY = 'bc-lang';
  var SUPPORTED = ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko', 'fil'];
  var NAMES = {
    en: 'English',
    'zh-Hans': '简体中文',
    'zh-Hant': '繁體中文',
    ja: '日本語',
    ko: '한국어',
    fil: 'Filipino'
  };
  var FONT_HREFS = {
    'zh-Hans': 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap',
    'zh-Hant': 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&display=swap',
    ja: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap',
    ko: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap'
  };

  var ALIASES = {
    en: 'en',
    'en-us': 'en',
    'en-gb': 'en',
    zh: 'zh-Hans',
    'zh-cn': 'zh-Hans',
    'zh-sg': 'zh-Hans',
    'zh-hans': 'zh-Hans',
    'zh-tw': 'zh-Hant',
    'zh-hk': 'zh-Hant',
    'zh-mo': 'zh-Hant',
    'zh-hant': 'zh-Hant',
    ja: 'ja',
    'ja-jp': 'ja',
    jp: 'ja',
    ko: 'ko',
    'ko-kr': 'ko',
    kr: 'ko',
    fil: 'fil',
    'fil-ph': 'fil',
    tl: 'fil',
    'tl-ph': 'fil',
    tagalog: 'fil'
  };

  var STRINGS = {
    en: {
      nav_about: 'About',
      nav_highlights: 'Highlights',
      nav_merch: 'Merch',
      nav_book: 'Book',
      nav_shop: 'SHOP',
      hero_eyebrow: 'Streetball Icon',
      hero_tagline: 'The Most Dangerous Streetball Player in the World',
      hero_watch: 'Watch Highlights',
      hero_shop_merch: 'Shop Merch',
      hero_scroll: 'Scroll',
      about_heading: 'THE LEGEND',
      about_lead: 'Larry “Bone Collector” Williams earned his name the hard way — by breaking ankles and collecting bones on the blacktop of Rucker Park.',
      about_body: 'Born in Tyler, Texas and raised in Pasadena, California, Williams became a streetball phenomenon at the Entertainers Basketball Classic. He won MVP five consecutive years (2001–2006), a record that still stands. SLAM Magazine named him the Most Dangerous Streetball Player in the World. He has challenged NBA stars, trained current pros, and continues to run clinics worldwide while coaching the next generation.',
      stat_ebc_mvp: 'EBC MVP',
      stat_most_dangerous: 'Most Dangerous',
      stat_mixtape: 'Mixtape Tour',
      gallery_heading: 'ON THE COURT',
      gallery_sub: 'Real photos from the floor.',
      alt_stage_arms: 'Bone Collector on stage in a red #23 Ball Up jersey with arms outstretched',
      alt_tank: 'Bone Collector in a white tank top and headband, with Bone Collector script overlay',
      alt_duo: 'Bone Collector in a white tank top and headband standing with a teammate in a Scarborough Shooting Stars #11 jersey',
      alt_bench: 'Bone Collector sitting on a gym bench, seen from behind, in a black BONE COLLECTOR #3 jersey',
      alt_jersey: 'Back of a maroon BONE COLLECTOR #23 jersey on the court',
      alt_merch: 'Official Bone Collector jerseys in red, white, and black with the COLLECTOR wordmark, skull, and star',
      highlights_heading: 'ANKLE BREAKERS',
      highlights_sub: 'Watch the moves that made the name.',
      video_unsupported: 'Your browser does not support the video tag.',
      highlights_youtube: 'Full Channel on YouTube',
      merch_heading: 'THE COLLECTION',
      merch_sub: 'Wear the legend. Official Bone Collector gear.',
      merch_jerseys: 'Official Jerseys',
      merch_body: 'Red, white, and black mesh with the signature COLLECTOR wordmark, skull, and star. Built for the court and the culture.',
      merch_shop: 'Shop the Store',
      booking_heading: 'BOOK A CLINIC',
      booking_sub: 'Bring the Bone Collector to your gym, camp, or event. Ball-handling clinics, open runs, and private training available.',
      label_email: 'Email:',
      label_instagram: 'Instagram:',
      label_phone: 'Phone:',
      footer_store: 'Store',
      footer_copyright: '© 2026 Bone Collector. All rights reserved. Larry Williams.',
      meta_title: 'Bone Collector | Larry Williams | Streetball Legend',
      meta_description: "Official site of Larry 'Bone Collector' Williams — 5x EBC Rucker Park MVP, the Most Dangerous Streetball Player in the World. Ankle breaker, NBA trainer, and global icon.",
      switcher_label: 'Language'
    },
    'zh-Hans': {
      nav_about: '简介',
      nav_highlights: '精彩集锦',
      nav_merch: '周边',
      nav_book: '预约',
      nav_shop: '商店',
      hero_eyebrow: '街头篮球偶像',
      hero_tagline: '全球最危险的街头篮球运动员',
      hero_watch: '观看精彩集锦',
      hero_shop_merch: '购买周边',
      hero_scroll: '向下滚动',
      about_heading: '传奇',
      about_lead: 'Larry “Bone Collector” Williams 这个名号来之不易——他在 Rucker Park 的柏油球场上晃断脚踝、收集骨头。',
      about_body: '他出生于得克萨斯州 Tyler，成长于加利福尼亚州 Pasadena，并在 Entertainers Basketball Classic 上成为街头篮球的现象级人物。他连续五年（2001–2006）获得 MVP，这一纪录至今仍然保持。SLAM Magazine 将他评为全球最危险的街头篮球运动员。他曾向 NBA 球星发起挑战，训练现役职业球员，并继续在全球开办训练营，同时培养下一代球员。',
      stat_ebc_mvp: 'EBC MVP',
      stat_most_dangerous: '最危险',
      stat_mixtape: 'Mixtape Tour',
      gallery_heading: '赛场之上',
      gallery_sub: '来自球场的真实照片。',
      alt_stage_arms: 'Bone Collector 在舞台上张开双臂，身穿红色 23 号 Ball Up 球衣',
      alt_tank: 'Bone Collector 身穿白色背心、头戴头带，带有 Bone Collector 手写字样叠层',
      alt_duo: 'Bone Collector 身穿白色背心、头戴头带，与身穿 Scarborough Shooting Stars 11 号球衣的队友站在一起',
      alt_bench: 'Bone Collector 坐在体育馆长凳上，背对镜头，身穿黑色 BONE COLLECTOR 3 号球衣',
      alt_jersey: '球场上一件栗色 BONE COLLECTOR 23 号球衣的背面',
      alt_merch: '官方 Bone Collector 球衣，红、白、黑色，带有 COLLECTOR 字标、骷髅与星星',
      highlights_heading: '脚踝终结者',
      highlights_sub: '观看成就这个名号的那些动作。',
      video_unsupported: '您的浏览器不支持 video 标签。',
      highlights_youtube: '在 YouTube 观看完整频道',
      merch_heading: '系列装备',
      merch_sub: '穿上传奇。官方 Bone Collector 装备。',
      merch_jerseys: '官方球衣',
      merch_body: '红、白、黑网眼面料，饰有标志性的 COLLECTOR 字标、骷髅与星星。为球场与文化而生。',
      merch_shop: '前往商店',
      booking_heading: '预约训练营',
      booking_sub: '把 Bone Collector 请到你的球馆、训练营或活动现场。可提供运球训练营、公开球局和私人训练。',
      label_email: '邮箱：',
      label_instagram: 'Instagram：',
      label_phone: '电话：',
      footer_store: '商店',
      footer_copyright: '© 2026 Bone Collector. 保留所有权利。Larry Williams.',
      meta_title: 'Bone Collector | Larry Williams | 街头篮球传奇',
      meta_description: "Larry 'Bone Collector' Williams 的官方网站——五届 EBC Rucker Park MVP，全球最危险的街头篮球运动员。脚踝终结者、NBA 训练师、全球偶像。",
      switcher_label: '语言'
    },
    'zh-Hant': {
      nav_about: '簡介',
      nav_highlights: '精彩集錦',
      nav_merch: '周邊',
      nav_book: '預約',
      nav_shop: '商店',
      hero_eyebrow: '街頭籃球偶像',
      hero_tagline: '全球最危險的街頭籃球運動員',
      hero_watch: '觀看精彩集錦',
      hero_shop_merch: '購買周邊',
      hero_scroll: '向下捲動',
      about_heading: '傳奇',
      about_lead: 'Larry “Bone Collector” Williams 這個名號來得不易——他在 Rucker Park 的柏油球場上晃斷腳踝、收集骨頭。',
      about_body: '他出生於德克薩斯州 Tyler，成長於加利福尼亞州 Pasadena，並在 Entertainers Basketball Classic 上成為街頭籃球的現象級人物。他連續五年（2001–2006）獲得 MVP，這項紀錄至今仍然保持。SLAM Magazine 將他評為全球最危險的街頭籃球運動員。他曾向 NBA 球星發起挑戰，訓練現役職業球員，並繼續在全球開辦訓練營，同時培養下一代球員。',
      stat_ebc_mvp: 'EBC MVP',
      stat_most_dangerous: '最危險',
      stat_mixtape: 'Mixtape Tour',
      gallery_heading: '賽場之上',
      gallery_sub: '來自球場的真實照片。',
      alt_stage_arms: 'Bone Collector 在舞台上張開雙臂，身穿紅色 23 號 Ball Up 球衣',
      alt_tank: 'Bone Collector 身穿白色背心、頭戴頭帶，帶有 Bone Collector 手寫字樣疊層',
      alt_duo: 'Bone Collector 身穿白色背心、頭戴頭帶，與身穿 Scarborough Shooting Stars 11 號球衣的隊友站在一起',
      alt_bench: 'Bone Collector 坐在體育館長凳上，背對鏡頭，身穿黑色 BONE COLLECTOR 3 號球衣',
      alt_jersey: '球場上一件栗色 BONE COLLECTOR 23 號球衣的背面',
      alt_merch: '官方 Bone Collector 球衣，紅、白、黑色，帶有 COLLECTOR 字標、骷髏與星星',
      highlights_heading: '腳踝終結者',
      highlights_sub: '觀看成就這個名號的那些動作。',
      video_unsupported: '您的瀏覽器不支援 video 標籤。',
      highlights_youtube: '在 YouTube 觀看完整頻道',
      merch_heading: '系列裝備',
      merch_sub: '穿上傳奇。官方 Bone Collector 裝備。',
      merch_jerseys: '官方球衣',
      merch_body: '紅、白、黑網眼面料，飾有標誌性的 COLLECTOR 字標、骷髏與星星。為球場與文化而生。',
      merch_shop: '前往商店',
      booking_heading: '預約訓練營',
      booking_sub: '把 Bone Collector 請到你的球館、訓練營或活動現場。可提供運球訓練營、公開球局和私人訓練。',
      label_email: '電子郵件：',
      label_instagram: 'Instagram：',
      label_phone: '電話：',
      footer_store: '商店',
      footer_copyright: '© 2026 Bone Collector. 保留所有權利。Larry Williams.',
      meta_title: 'Bone Collector | Larry Williams | 街頭籃球傳奇',
      meta_description: "Larry 'Bone Collector' Williams 的官方網站——五屆 EBC Rucker Park MVP，全球最危險的街頭籃球運動員。腳踝終結者、NBA 訓練師、全球偶像。",
      switcher_label: '語言'
    },
    ja: {
      nav_about: 'プロフィール',
      nav_highlights: 'ハイライト',
      nav_merch: 'グッズ',
      nav_book: '予約',
      nav_shop: 'ショップ',
      hero_eyebrow: 'ストリートボールのアイコン',
      hero_tagline: '世界で最も危険なストリートボール選手',
      hero_watch: 'ハイライトを見る',
      hero_shop_merch: 'グッズを買う',
      hero_scroll: 'スクロール',
      about_heading: '伝説',
      about_lead: 'Larry “Bone Collector” Williams という名前は、楽して得たものではない。Rucker Park のコートで相手の足首を砕き、ボーンを集めてきたからだ。',
      about_body: 'テキサス州タイラー出身、カリフォルニア州パサデナ育ちの Williams は、Entertainers Basketball Classic でストリートボールの現象となった。2001年から2006年まで5年連続で MVP を獲得し、その記録は今もなお維持されている。SLAM Magazine は彼を「世界で最も危険なストリートボール選手」と称した。NBA スターに挑み、現役プロを指導し、今も世界各地でクリニックを開催しながら次世代を育てている。',
      stat_ebc_mvp: 'EBC MVP',
      stat_most_dangerous: '最も危険',
      stat_mixtape: 'Mixtape Tour',
      gallery_heading: 'コートの上で',
      gallery_sub: 'コートで撮ったリアルな写真。',
      alt_stage_arms: '赤い Ball Up の 23 番ジャージを着て、ステージで両腕を広げる Bone Collector',
      alt_tank: '白いタンクトップとヘッドバンド姿の Bone Collector。Bone Collector のスクリプトが重ねられている',
      alt_duo: '白いタンクトップとヘッドバンド姿の Bone Collector が、Scarborough Shooting Stars の 11 番ジャージを着たチームメイトと並んでいる',
      alt_bench: '黒い BONE COLLECTOR 3 番ジャージを着て、体育館のベンチに背を向けて座る Bone Collector',
      alt_jersey: 'コートに置かれたマルーンの BONE COLLECTOR 23 番ジャージの背面',
      alt_merch: 'COLLECTOR のワードマーク、スカル、スターが入った赤・白・黒の公式 Bone Collector ジャージ',
      highlights_heading: 'アンクルブレーカー',
      highlights_sub: 'その名を生んだプレーを見よう。',
      video_unsupported: 'お使いのブラウザは動画タグに対応していません。',
      highlights_youtube: 'YouTubeでチャンネルを見る',
      merch_heading: 'コレクション',
      merch_sub: '伝説を身にまとう。公式 Bone Collector ギア。',
      merch_jerseys: '公式ジャージ',
      merch_body: '赤、白、黒のメッシュに、象徴的な COLLECTOR のワードマーク、スカル、スター。コートとカルチャーのために作られた。',
      merch_shop: 'ストアで買う',
      booking_heading: 'クリニックを予約',
      booking_sub: 'あなたのジム、キャンプ、イベントに Bone Collector を。ボールハンドリングクリニック、オープンラン、個人レッスンに対応。',
      label_email: 'メール：',
      label_instagram: 'Instagram：',
      label_phone: '電話：',
      footer_store: 'ストア',
      footer_copyright: '© 2026 Bone Collector. All rights reserved. Larry Williams.',
      meta_title: 'Bone Collector | Larry Williams | ストリートボールの伝説',
      meta_description: "Larry 'Bone Collector' Williams の公式サイト。5度の EBC Rucker Park MVP、世界で最も危険なストリートボール選手。アンクルブレーカー、NBA トレーナー、そしてグローバルアイコン。",
      switcher_label: '言語'
    },
    ko: {
      nav_about: '소개',
      nav_highlights: '하이라이트',
      nav_merch: '굿즈',
      nav_book: '예약',
      nav_shop: '샵',
      hero_eyebrow: '스트리트볼 아이콘',
      hero_tagline: '세계에서 가장 위험한 스트리트볼 플레이어',
      hero_watch: '하이라이트 보기',
      hero_shop_merch: '굿즈 쇼핑',
      hero_scroll: '스크롤',
      about_heading: '전설',
      about_lead: 'Larry “Bone Collector” Williams라는 이름은 쉽게 얻은 것이 아니다. Rucker Park의 아스팔트 코트에서 상대의 발목을 꺾고 뼈를 모아 온 결과다.',
      about_body: '텍사스주 타일러에서 태어나 캘리포니아주 패서디나에서 자란 Williams는 Entertainers Basketball Classic에서 스트리트볼의 센세이션이 되었다. 5년 연속(2001–2006) MVP를 수상했으며, 이 기록은 지금도 유효하다. SLAM Magazine은 그를 세계에서 가장 위험한 스트리트볼 플레이어로 선정했다. 그는 NBA 스타들에게 도전하고, 현역 프로 선수들을 훈련해 왔으며, 지금도 전 세계에서 클리닉을 운영하며 다음 세대를 지도하고 있다.',
      stat_ebc_mvp: 'EBC MVP',
      stat_most_dangerous: '가장 위험',
      stat_mixtape: 'Mixtape Tour',
      gallery_heading: '코트 위에서',
      gallery_sub: '코트에서 찍은 실제 사진.',
      alt_stage_arms: '빨간 Ball Up 23번 저지를 입고 무대에서 양팔을 벌린 Bone Collector',
      alt_tank: '흰색 탱크톱과 헤드밴드를 한 Bone Collector. Bone Collector 스크립트가 오버레이되어 있다',
      alt_duo: '흰색 탱크톱과 헤드밴드를 한 Bone Collector가 Scarborough Shooting Stars 11번 저지를 입은 팀 동료와 함께 서 있다',
      alt_bench: '검은색 BONE COLLECTOR 3번 저지를 입고 체육관 벤치에 등을 보이며 앉아 있는 Bone Collector',
      alt_jersey: '코트 위에 놓인 마룬 컬러 BONE COLLECTOR 23번 저지의 뒷면',
      alt_merch: 'COLLECTOR 워드마크, 스컬, 스타가 들어간 레드, 화이트, 블랙의 공식 Bone Collector 저지',
      highlights_heading: '앵클 브레이커',
      highlights_sub: '그 이름을 만든 플레이를 확인하세요.',
      video_unsupported: '사용 중인 브라우저가 video 태그를 지원하지 않습니다.',
      highlights_youtube: 'YouTube에서 전체 채널 보기',
      merch_heading: '컬렉션',
      merch_sub: '전설을 입다. 공식 Bone Collector 기어.',
      merch_jerseys: '공식 저지',
      merch_body: '시그니처 COLLECTOR 워드마크, 스컬, 스타가 들어간 레드, 화이트, 블랙 메시. 코트와 문화를 위해 만들어졌다.',
      merch_shop: '스토어에서 쇼핑',
      booking_heading: '클리닉 예약',
      booking_sub: '당신의 체육관, 캠프, 이벤트로 Bone Collector를 초청하세요. 볼 핸들링 클리닉, 오픈런, 개인 트레이닝이 가능합니다.',
      label_email: '이메일:',
      label_instagram: 'Instagram:',
      label_phone: '전화:',
      footer_store: '스토어',
      footer_copyright: '© 2026 Bone Collector. 판권 소유. Larry Williams.',
      meta_title: 'Bone Collector | Larry Williams | 스트리트볼의 전설',
      meta_description: "Larry 'Bone Collector' Williams의 공식 사이트 — 5회 EBC Rucker Park MVP, 세계에서 가장 위험한 스트리트볼 플레이어. 앵클 브레이커, NBA 트레이너, 글로벌 아이콘.",
      switcher_label: '언어'
    },
    fil: {
      nav_about: 'Tungkol',
      nav_highlights: 'Highlights',
      nav_merch: 'Merch',
      nav_book: 'Book',
      nav_shop: 'MAMILI',
      hero_eyebrow: 'Icon ng Streetball',
      hero_tagline: 'Ang Pinaka-delikadong Streetball Player sa Buong Mundo',
      hero_watch: 'Manood ng Highlights',
      hero_shop_merch: 'Bumili ng Merch',
      hero_scroll: 'I-scroll',
      about_heading: 'ANG ALAMAT',
      about_lead: 'Pinaghirapan ni Larry “Bone Collector” Williams ang kanyang pangalan — sa pagbasag ng mga ankle at pagkolekta ng mga buto sa blacktop ng Rucker Park.',
      about_body: 'Ipinanganak sa Tyler, Texas at lumaki sa Pasadena, California, naging phenomenon si Williams sa streetball sa Entertainers Basketball Classic. Nanalo siya ng MVP sa loob ng limang magkakasunod na taon (2001–2006), isang record na nananatili hanggang ngayon. Binigyan siya ng SLAM Magazine ng titulong The Most Dangerous Streetball Player in the World. Nakipaghamok na siya sa mga bituin ng NBA, nagsanay ng mga kasalukuyang pro, at patuloy na nagfa-facilitate ng mga clinic sa buong mundo habang tinuturuan ang susunod na henerasyon.',
      stat_ebc_mvp: 'EBC MVP',
      stat_most_dangerous: 'Most Dangerous',
      stat_mixtape: 'Mixtape Tour',
      gallery_heading: 'SA KANCHA',
      gallery_sub: 'Mga tunay na litrato mula sa court.',
      alt_stage_arms: 'Si Bone Collector sa entablado, naka-red #23 Ball Up jersey, nakabuka ang mga braso',
      alt_tank: 'Si Bone Collector na naka-white tank top at headband, may Bone Collector script overlay',
      alt_duo: 'Si Bone Collector na naka-white tank top at headband, kasama ang isang teammate na naka-Scarborough Shooting Stars #11 jersey',
      alt_bench: 'Si Bone Collector na nakaupo sa gym bench, kita mula sa likod, naka-black BONE COLLECTOR #3 jersey',
      alt_jersey: 'Likod ng maroon BONE COLLECTOR #23 jersey sa court',
      alt_merch: 'Opisyal na Bone Collector jersey sa pula, puti, at itim, may COLLECTOR wordmark, bungo, at bituin',
      highlights_heading: 'MGA ANKLE BREAKER',
      highlights_sub: 'Panoorin ang mga galaw na nagsilang sa pangalan.',
      video_unsupported: 'Hindi suportado ng iyong browser ang video tag.',
      highlights_youtube: 'Buong Channel sa YouTube',
      merch_heading: 'ANG KOLEKSYON',
      merch_sub: 'Isuot ang alamat. Opisyal na Bone Collector gear.',
      merch_jerseys: 'Opisyal na Jersey',
      merch_body: 'Pula, puti, at itim na mesh na may pirmahang COLLECTOR wordmark, bungo, at bituin. Ginawa para sa court at sa kultura.',
      merch_shop: 'Bumili sa Tindahan',
      booking_heading: 'MAG-BOOK NG CLINIC',
      booking_sub: 'Dalhin ang Bone Collector sa inyong gym, camp, o event. Available ang ball-handling clinics, open runs, at private training.',
      label_email: 'Email:',
      label_instagram: 'Instagram:',
      label_phone: 'Telepono:',
      footer_store: 'Tindahan',
      footer_copyright: '© 2026 Bone Collector. Lahat ng karapatan ay nakalaan. Larry Williams.',
      meta_title: 'Bone Collector | Larry Williams | Alamat ng Streetball',
      meta_description: "Opisyal na site ni Larry 'Bone Collector' Williams — 5x EBC Rucker Park MVP, the Most Dangerous Streetball Player in the World. Ankle breaker, tagapagsanay sa NBA, at global icon.",
      switcher_label: 'Wika'
    }
  };

  function normalizeLang(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var code = raw.trim().replace(/_/g, '-');
    if (!code) return null;
    var lower = code.toLowerCase();
    if (ALIASES[lower]) return ALIASES[lower];
    var base = lower.split('-')[0];
    if (ALIASES[base]) return ALIASES[base];
    return null;
  }

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalizeLang(params.get('lang'));
      if (fromQuery) return fromQuery;
    } catch (e) {}

    try {
      var stored = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (stored) return stored;
    } catch (e) {}

    var navLangs = [];
    if (navigator.languages && navigator.languages.length) {
      navLangs = navigator.languages;
    } else if (navigator.language) {
      navLangs = [navigator.language];
    }
    for (var i = 0; i < navLangs.length; i++) {
      var match = normalizeLang(navLangs[i]);
      if (match) return match;
    }
    return 'en';
  }

  function dictFor(lang) {
    var base = STRINGS[lang] || STRINGS.en;
    if (lang === 'en') return base;
    var merged = {};
    var key;
    for (key in STRINGS.en) {
      if (Object.prototype.hasOwnProperty.call(STRINGS.en, key)) {
        merged[key] = Object.prototype.hasOwnProperty.call(base, key) ? base[key] : STRINGS.en[key];
      }
    }
    return merged;
  }

  function loadCjkFont(lang) {
    var href = FONT_HREFS[lang];
    if (!href) return;
    if (document.querySelector('link[data-i18n-font="' + lang + '"]')) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.setAttribute('data-i18n-font', lang);
    document.head.appendChild(link);
  }

  function applyTranslations(lang) {
    var dict = dictFor(lang);
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    loadCjkFont(lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && dict[key] != null) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (key && dict[key] != null) el.setAttribute('alt', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key && dict[key] != null) el.setAttribute('aria-label', dict[key]);
    });

    if (dict.meta_title) document.title = dict.meta_title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && dict.meta_description) desc.setAttribute('content', dict.meta_description);

    var current = document.getElementById('lang-current');
    if (current) current.textContent = NAMES[lang] || NAMES.en;

    document.querySelectorAll('#lang-menu [data-lang]').forEach(function (btn) {
      var selected = btn.getAttribute('data-lang') === lang;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  }

  function persist(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function updateUrl(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState({}, '', url);
    } catch (e) {}
  }

  function setLang(lang, options) {
    options = options || {};
    var resolved = normalizeLang(lang) || 'en';
    if (SUPPORTED.indexOf(resolved) === -1) resolved = 'en';
    applyTranslations(resolved);
    if (options.persist !== false) persist(resolved);
    if (options.updateUrl) updateUrl(resolved);
    document.documentElement.removeAttribute('data-i18n-pending');
    return resolved;
  }

  function closeMenu() {
    var toggle = document.getElementById('lang-toggle');
    var menu = document.getElementById('lang-menu');
    if (!toggle || !menu) return;
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    var toggle = document.getElementById('lang-toggle');
    var menu = document.getElementById('lang-menu');
    if (!toggle || !menu) return;
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    var selected = menu.querySelector('[aria-selected="true"]') || menu.querySelector('[data-lang]');
    if (selected) selected.focus();
  }

  function toggleMenu() {
    var menu = document.getElementById('lang-menu');
    if (!menu) return;
    if (menu.hidden) openMenu();
    else closeMenu();
  }

  function optionButtons() {
    return Array.prototype.slice.call(document.querySelectorAll('#lang-menu [data-lang]'));
  }

  function initSwitcher() {
    var switcher = document.getElementById('lang-switcher');
    var toggle = document.getElementById('lang-toggle');
    var menu = document.getElementById('lang-menu');
    if (!switcher || !toggle || !menu) return;

    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggleMenu();
    });

    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      }
    });

    menu.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-lang]');
      if (!btn) return;
      e.preventDefault();
      setLang(btn.getAttribute('data-lang'), { persist: true, updateUrl: true });
      closeMenu();
      toggle.focus();
    });

    menu.addEventListener('keydown', function (e) {
      var buttons = optionButtons();
      var index = buttons.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        toggle.focus();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (buttons.length) buttons[(index + 1 + buttons.length) % buttons.length].focus();
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (buttons.length) buttons[(index - 1 + buttons.length) % buttons.length].focus();
        return;
      }
      if (e.key === 'Home') {
        e.preventDefault();
        if (buttons[0]) buttons[0].focus();
        return;
      }
      if (e.key === 'End') {
        e.preventDefault();
        if (buttons.length) buttons[buttons.length - 1].focus();
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        if (index >= 0) {
          e.preventDefault();
          setLang(buttons[index].getAttribute('data-lang'), { persist: true, updateUrl: true });
          closeMenu();
          toggle.focus();
        }
      }
      if (e.key === 'Tab') {
        closeMenu();
      }
    });

    document.addEventListener('click', function (e) {
      if (!switcher.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  var initial = detectLang();
  setLang(initial, { persist: true, updateUrl: false });
  initSwitcher();

  window.BC_I18N = {
    setLang: setLang,
    detectLang: detectLang,
    supported: SUPPORTED
  };
})();
