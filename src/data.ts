export type Kind = "plane" | "car" | "drive" | "spot" | "food" | "coffee" | "shop" | "hotel" | "walk";

export type Place = {
  name: string;
  /** 구글맵 검색어 (일본어 이름이 가장 정확) */
  q: string;
  /** 구글맵 링크를 직접 지정할 때 */
  url?: string;
  meta: string;
  /** 동선 지도에 쓰는 짧은 이름 */
  short?: string;
  /** 렌터카 내비용 맵코드 */
  mapcode?: string;
  tel?: string;
  /** 대안으로 갈 때 동선 영향 (대안 식당에만) */
  fit?: string;
  /** 여분 주차장 · 대안 식당 키 */
  alt?: string[];
};

export type Item = {
  time: string;
  title: string;
  note?: string;
  kind: Kind;
  place: string;
  /** 펼치면 함께 보이는 가게 */
  extra?: string[];
  pick?: boolean;
  warn?: string;
};

export type Day = { date: string; iso: string; title: string; goal: string; notes?: string[]; route: string[]; /** 예보를 볼 곳 (weatherSpots의 place) */ wx: string; items: Item[] };

export const FLIGHT_OUT = "17:05";

export const places: Record<string, Place> = {
  airport: { short: "공항", name: "후쿠오카공항 국제선", q: "福岡空港 国際線旅客ターミナル", meta: "입국 · 출국" },
  rentPick: { short: "렌터카",
    name: "토요타 렌터카 공항 국제선점",
    q: "トヨタレンタカー 福岡空港国際線店",
    meta: "08:00–20:00 · 예약 영업소가 다르면 수정",
    mapcode: "13 293 345*35",
    tel: "092-778-0100",
  },
  dzPark: {
    name: "다자이후 텐만구 주차장",
    q: "太宰府天満宮 第二駐車場",
    meta: "08:00–17:00 · 신사까지 도보 7분",
    mapcode: "55 333 801*67",
    alt: ["dzPark2"],
  },
  dzPark2: { name: "다자이후 주차장 (사이후 2초메)", q: "太宰府駐車場 宰府2丁目", meta: "참배길 입구 쪽", mapcode: "55 334 723*68" },
  dazaifu: { short: "다자이후", name: "다자이후 텐만구", q: "太宰府天満宮", meta: "학문의 신 · 참배길 기념품 거리" },
  kasanoya: { name: "가사노야", q: "かさの家 太宰府", meta: "갓 구운 우메가에모치" },
  oishi: {
    name: "오이시차야",
    q: "お石茶屋 太宰府",
    meta: "11:00–16:30 · 텐만구 경내 찻집",
    mapcode: "55 364 318*28",
    tel: "092-922-4045",
  },
  yfPark: { short: "유후인",
    name: "NPC24H 유노츠보가도 주차장",
    q: "NPC24H湯布院湯の坪街道パーキング",
    meta: "24시간 · 유노츠보 거리 중간",
    mapcode: "269 358 500*74",
    alt: ["yfPark2"],
  },
  yfPark2: { name: "NPC24H 유후인 역앞 주차장", q: "NPC24H由布院駅前パーキング", meta: "24시간", mapcode: "269 328 870*46" },
  floral: { name: "유후인 플로랄빌리지", q: "湯布院フローラルヴィレッジ", meta: "09:30–17:30" },
  yunotsubo: { name: "유노츠보 거리", q: "湯の坪街道", meta: "역 → 긴린코 디저트·기념품 거리" },
  bspeak: {
    name: "비스피크 (P롤 롤케이크)",
    q: "B-speak 湯布院",
    meta: "10:00–17:00 · 주차장 옆",
    mapcode: "269 358 402*06",
    tel: "0977-28-2166",
  },
  milch: {
    name: "미르히 (푸딩·치즈케이크)",
    q: "ミルヒ 湯布院 川上3015-1",
    meta: "10:30–17:30 · 주차장 옆",
    mapcode: "269 358 500*00",
    tel: "0977-28-2800",
  },
  kinsho: {
    name: "금상고로케 본점",
    q: "湯布院金賞コロッケ 本店",
    meta: "09:00–18:00(일) · 주차장에서 도보 8분",
    mapcode: "269 359 635*54",
    tel: "0977-85-3053",
  },
  kinrin: { short: "긴린코", name: "긴린코 호수", q: "金鱗湖", meta: "겨울 아침 물안개", mapcode: "269 359 552*47" },
  ryokan: { short: "료칸",
    name: "료칸 레이메이 (여명 · ひすいの里 黎明)",
    q: "ひすいの里 黎明 湯布院",
    url: "https://www.google.com/maps/place/%EB%A3%8C%EC%B9%B8+%EC%97%AC%EB%AA%85/@33.256967,131.3664221,17z/data=!4m9!3m8!1s0x3546ae71048ede0b:0xd47721dd5d4dc1ca!5m2!4m1!1i2!8m2!3d33.2559297!4d131.3679645!16s%2Fg%2F1vxvfnvz",
    meta: "내비 전화번호 0977-84-2222 · 체크인 마감 17:30 · 늦으면 전화 0977-85-5016 또는 카톡 reimei1 · 무료 주차 15대",
    mapcode: "269 329 283*05",
    tel: "0977-85-5016",
  },
  lawson: { short: "로손",
    name: "로손 유후인카와카미점",
    q: "ローソン 由布院川上店",
    url: "https://maps.google.com/?cid=2408334687299106267",
    meta: "24시간 · 유노츠보 거리 위쪽",
    tel: "0977-85-3963",
    alt: ["aeon"],
  },
  aeon: { fit: "로손 대신 · 22시까지", name: "이온 유후인", q: "イオン 湯布院店", url: "https://maps.google.com/?cid=18399238745577390371", meta: "~22:00 · 마트", tel: "0977-76-5030" },
  umi: { short: "우미지고쿠", name: "우미지고쿠", q: "海地獄 別府", meta: "08:00–17:00 · 무료 주차", mapcode: "46 521 556*83", tel: "0977-66-0121" },
  kamado: { short: "가마도", name: "가마도지고쿠", q: "かまど地獄 別府", url: "https://maps.google.com/?cid=12642924979941360808", meta: "08:00–17:00", tel: "0977-66-0178" },
  mushi: { short: "지옥찜",
    name: "지옥찜공방 간나와",
    q: "地獄蒸し工房 鉄輪",
    meta: "10:00–18:00 · 번호표 대기",
    mapcode: "46 522 403*20",
    tel: "0977-66-3775",
    alt: ["hyotan", "toyotsune"],
  },
  hyotan: { fit: "동선 OK · 반납까지 이동 +2분", name: "효탄온천 식당", q: "ひょうたん温泉 別府", meta: "차로 3분 · 지옥찜 정식", mapcode: "46 522 294*24", tel: "0977-66-0527" },
  toyotsune: { fit: "반납까지 이동 +20분 · 13:30 전에 출발하기 빠듯해요",
    name: "토요츠네 본점",
    q: "とよ常 本店 別府",
    meta: "11:00–20:00 · 튀김덮밥 · 벳푸 시내",
    mapcode: "46 406 154*50",
    tel: "0977-22-3274",
  },
  stay: { short: "숙소", name: "스테이 에어포트", q: "Stay Airport 福岡 空港前2-11-15", meta: "구코마에 2-11-15 · 셀프 체크인 · 엘리베이터·파자마 없음 · 주차는 예약제 3대", tel: "092-406-8470" },
  gas: { short: "주유소", name: "ENEOS (공항 근처 24시간)", q: "ENEOS 福岡空港", url: "https://maps.google.com/?cid=16044152648257019742", meta: "24시간 · 레귤러(빨강) 가득 · 영수증 보관", tel: "092-611-2281", alt: ["gas2"] },
  gas2: { name: "apollostation (공항 근처)", fit: "ENEOS가 붐비면", q: "apollostation 福岡空港", url: "https://maps.google.com/?cid=7285427231560183646", meta: "레귤러(빨강) 가득" },
  hakata: { short: "하카타역", name: "하카타역 (JR 하카타시티)", q: "JR博多シティ", meta: "아뮤플라자 · 한큐 · 데이토스" },
  ooyama: {
    fit: "KITTE 9층 · 마루이와 같은 건물 · 예약 추천",
    name: "모츠나베 오오야마 KITTE점",
    q: "もつ鍋おおやま KITTE博多店",
    meta: "11:00–23:00 · 모츠나베",
    tel: "092-260-6303",
  },
  shinshin: { short: "점심", name: "신신라멘 하카타 데이토스점", q: "博多らーめん ShinShin 博多デイトス店", meta: "하카타역 데이토스 · 돈코츠 라멘", alt: ["kiwamiya", "takao", "ooyama", "taira"] },
  kiwamiya: { fit: "하카타 버스터미널 · 줄이 길면 다른 곳으로", name: "키와미야 함바그", q: "極味や 博多店", meta: "철판 함바그" },
  takao: { fit: "하카타역 아뮤플라자", name: "타카오 텐푸라", q: "天ぷらたかお 博多", meta: "갓 튀긴 텐푸라 정식" },
  taira: { fit: "역 밖이라 시간 여유 있을 때만", name: "타이라 우동", q: "うどん平 福岡", meta: "고보텐 우동" },
  wgc: { name: "화이트글래스커피", q: "WHITE GLASS COFFEE 福岡", meta: "08:00–20:00 · 하카타역 앞", tel: "092-483-1559" },
  canal: { short: "캐널시티", name: "캐널시티 하카타", q: "キャナルシティ博多", meta: "캐릭터숍 · 분수쇼" },
  muji: { name: "무인양품 캐널시티점", q: "無印良品 キャナルシティ博多", meta: "생활잡화·과자" },
  ichiran: { short: "이치란",
    name: "이치란 본사총본점",
    q: "一蘭 本社総本店",
    meta: "24시간 · 나카스",
    tel: "050-3733-2600",
  },
  mentaiju: { fit: "니시나카스 · 대기 20분 넘으면 포기", name: "원조 하카타 멘타이쥬", q: "元祖博多めんたい重", meta: "07:00–22:30 · 명란덮밥 · 대기 김", tel: "092-725-7220" },
  hankyu: { name: "하카타 한큐 백화점", q: "博多阪急", meta: "하카타역 직결 · 10시 개점" },
  yodobashi: {
    name: "요도바시카메라 하카타",
    q: "ヨドバシカメラ マルチメディア博多",
    meta: "09:30–22:00 · 하카타역 지쿠시 출구 · 피규어·프라모델·장난감·화장품 · 안에 GU",
  },
  pokemon: {
    name: "포켓몬센터 후쿠오카 (하카타 마루이 2층)",
    q: "ポケモンセンターフクオカ 博多マルイ",
    meta: "10:00–21:00 · 하카타역 하카타 출구에서 도보 3분",
  },
  gu: { name: "GU 요도바시점", q: "ジーユー ヨドバシ博多店", meta: "요도바시 건물 안" },
  fernanda: { name: "페르난다 아뮤에스트점", q: "フェルナンダ アミュエスト博多店", meta: "하카타역 지하 · 향수·바디미스트" },
  donki: { short: "돈키호테", name: "돈키호테 나카스점", q: "ドン・キホーテ 中洲店", meta: "24시간 · 면세 · 2층 PHOTOGRAY 네컷", tel: "0570-047-311" },
  lopia: { short: "로피아", name: "로피아 (요도바시 4층)", q: "ロピア 博多ヨドバシ店", meta: "12/29 특별영업 09:30–21:00 · 현금만 · 면세 안 됨" },
  jump: { name: "점프샵 (캐널시티 오파 B1F)", q: "ジャンプショップ 福岡 キャナルシティ", meta: "10:00–21:00 · 같은 층에 라페스타·포토이즘" },
  namco: { name: "남코 하카타 버스터미널 7F (네컷)", q: "namco 博多バスターミナル店", meta: "10:00–22:00 · 포토이즘 + 프리쿠라" },
  lockers: { short: "하카타역", name: "하카타역 코인라커", q: "博多駅 コインロッカー", meta: "연말이라 일찍 차요 · 100엔 동전 준비" },
  kiosk: { short: "국제선", name: "국제선 3층 남쪽 세관 키오스크", q: "福岡空港 国際線旅客ターミナル", meta: "J~M 카운터 앞 · 12대 · 06–21시" },
  marui: {
    short: "마루이",
    name: "하카타 마루이 (KITTE 하카타 건물)",
    q: "博多マルイ",
    meta: "10:00–21:00 · 3층 키라키라돈키 → 5층 프리쿠라 → 6층 스루가야 → 7층 라신반 · 2층 포켓몬센터",
  },
  surugaya: {
    name: "스루가야 하카타 마루이점 (6층)",
    q: "駿河屋 博多マルイ店",
    meta: "10:00–21:00 · 중고 피규어·프라모델·게임",
  },
  kirakira: {
    name: "키라키라돈키 (3층)",
    q: "キラキラドンキ 博多マルイ店",
    meta: "SNS 인기 과자·한국 화장품·소품",
  },
  rakutenchi: {
    short: "모츠나베",
    name: "원조 모츠나베 라쿠텐치 텐진본점",
    q: "元祖もつ鍋楽天地 天神本店",
    meta: "17:00–24:00 · 텐진 1초메 · 예약 추천",
    tel: "092-741-2746",
    alt: ["mentaiju"],
  },
  yatai: {
    short: "야타이",
    name: "텐진 야타이 · 코킨찬",
    q: "屋台 小金ちゃん 天神",
    url: "https://maps.google.com/?cid=13982637140375159800",
    meta: "월 18:15–24:00 · 근처에 겐카이·타카짱 · 현금만",
  },
  deai: {
    short: "나카스",
    name: "후쿠하쿠 데아이바시 (나카스 강변)",
    q: "福博であい橋",
    url: "https://maps.google.com/?cid=14573803784434390184",
    meta: "트윈 트리 조명 · 새벽 1시쯤까지 · ~1/12",
  },
  lindt: { name: "린트 아뮤에스트점 (1층)", q: "リンツ ショコラ アミュエスト博多", meta: "10:00–20:00 · 골라 담는 픽앤믹스" },
};

export const days: Day[] = [
  {
    date: "12.27 일",
    iso: "2026-12-27",
    wx: "유후인",
    route: ["rentPick", "dazaifu", "yfPark", "lawson", "ryokan"],
    title: "다자이후 · 유후인",
    goal: "16:30 료칸 도착",
    notes: [
      "료칸 체크인 마감은 17:30이에요. 17시를 넘길 것 같으면 0977-85-5016이나 카톡 reimei1로 연락하세요.",
      "석식은 17:00 / 17:30 / 18:00 중에 골라요. 18시가 넘으면 못 먹어요.",
      "가족탕은 무료 · 50분 · 15:00~24:00이고 체크인할 때 선착순이에요. 아침에는 안 열어요.",
      "수건은 객실에서 챙겨 가세요. 추가는 100엔이에요.",
      "대욕장은 16:00~23:00, 다음 날 06:00~10:00이에요.",
      "조식은 07:30 / 08:00 / 08:30 중 08:00으로 고르세요. 긴린코에 다녀올 수 있어요.",
      "눈으로 고속도로가 막히면 다자이후를 빼고 바로 유후인으로 가세요. 도로 상황은 ihighway.jp에서 봐요.",
    ],
    items: [
      { time: "09:50", title: "후쿠오카공항 도착", note: "LJ0503 · 부산 09:00 출발 · 입국심사 40~60분", kind: "plane", place: "airport", warn: "상륙허가 스티커를 받으면 Visit Japan Web에 바로 등록" },
      { time: "10:30", title: "렌터카 수령", note: "ETC · 면책보험 · 성에 제거기 확인", kind: "car", place: "rentPick", warn: "겨울 타이어(스터드리스) 꼭 확인" },
      { time: "11:05", title: "다자이후로 이동 · 주차", note: "약 40분", kind: "drive", place: "dzPark" },
      { time: "11:45", title: "다자이후 참배 · 점심", note: "우메가에모치 · 구마 겐고 스타벅스 · 오이시차야", kind: "food", place: "oishi", extra: ["dazaifu", "kasanoya"], pick: true },
      { time: "13:15", title: "유후인으로 출발", note: "눈길 1시간 40분~2시간 · 야마다SA에서 휴식", kind: "drive", place: "yfPark", warn: "해 지기 전(17:14)에 도착하려면 늦지 않게" },
      { time: "15:00", title: "비스피크 → 미르히", note: "비스피크 작은 롤은 품절이 잦아 큰 것 1통 추천", kind: "food", place: "bspeak", extra: ["milch"], pick: true, warn: "비스피크 먼저 · 17시 마감" },
      { time: "15:35", title: "금상고로케 → 플로랄빌리지", note: "1~2개만 나눠 먹고 사진 10~15분", kind: "food", place: "kinsho", extra: ["floral", "yunotsubo"], pick: true, warn: "줄이 10분 넘으면 패스" },
      { time: "16:00", title: "로손에서 야식·음료 사기", note: "물 · 푸딩 · 안주", kind: "shop", place: "lawson", warn: "료칸 근처엔 가게가 없어요" },
      { time: "16:15", title: "료칸으로 이동", note: "내비 0977-84-2222", kind: "drive", place: "ryokan", warn: "좁은 언덕길이 얼 수 있으니 천천히" },
      { time: "16:30", title: "체크인 · 가족탕 예약", note: "석식·조식 시간과 유카타 고르기", kind: "hotel", place: "ryokan", warn: "가족탕은 선착순이라 바로 예약" },
      { time: "18:00", title: "료칸 석식", note: "3층 · 분고규 가이세키", kind: "food", place: "ryokan" },
      { time: "19:30", title: "가족탕 · 대욕장", note: "가족탕은 예약한 시간에 50분 · 대욕장 23시까지", kind: "hotel", place: "ryokan", warn: "노천탕 돌바닥 미끄럼 주의" },
    ],
  },
  {
    date: "12.28 월",
    iso: "2026-12-28",
    wx: "벳푸",
    route: ["kinrin", "umi", "kamado", "mushi", "stay", "yatai", "deai", "donki"],
    title: "긴린코 · 벳푸 · 텐진 야경",
    goal: "16:45 렌터카 반납",
    notes: [
      "16:15 이후에 도착하면 숙소보다 렌터카 반납을 먼저 하세요.",
      "저녁은 실내에서 먹고, 야타이는 분위기만 즐겨요. 현금을 챙기고 화장실은 미리 다녀오세요.",
      "야타이 영업 여부는 18시에 후쿠오카시 공식 LINE 'FUKUOKA GUIDE'에서 확인해요.",
      "저녁 기온은 5~6도예요. 장갑과 목도리를 챙기세요.",
    ],
    items: [
      { time: "06:55", title: "긴린코 물안개 산책", note: "차로 5분 · 일출 07:16 · 07:40까지", kind: "spot", place: "kinrin", warn: "영하권 · 길 얼음 주의" },
      { time: "08:00", title: "조식 → 대욕장", note: "조식 08:00~08:40 · 대욕장 08:45~09:25", kind: "hotel", place: "ryokan" },
      { time: "09:40", title: "체크아웃 · 벳푸로 출발", note: "입탕세 1인 250엔 현금 · 30분(눈길 40분)", kind: "drive", place: "umi", warn: "체크아웃 마감 10시" },
      { time: "10:20", title: "우미지고쿠 → 가마도지고쿠", note: "우미 ~11:15 · 가마도 11:20~11:50", kind: "spot", place: "umi", extra: ["kamado"] },
      { time: "12:00", title: "점심 · 지옥찜공방", note: "번호표 대기 포함 1시간 20분", kind: "food", place: "mushi", pick: true, warn: "13:30 전에 마무리" },
      { time: "13:30", title: "후쿠오카로 출발", note: "약 1시간 50분 + 휴게소 15분", kind: "drive", place: "stay" },
      { time: "16:00", title: "숙소에 짐 내리기 · 셀프 체크인", note: "일행과 캐리어 먼저 내리기", kind: "hotel", place: "stay", warn: "오래 주차할 수 없어요" },
      { time: "16:15", title: "주유 → 렌터카 반납", note: "운전자만 · 16:45까지 반납", kind: "car", place: "rentPick", extra: ["gas", "gas2"], warn: "레귤러(빨강) 가득 · 영수증 보관" },
      { time: "17:45", title: "텐진으로 이동", note: "지하철 11분 · 와타나베도리 일루미네이션", kind: "drive", place: "rakutenchi" },
      { time: "18:10", title: "저녁 · 모츠나베 라쿠텐치", note: "따뜻한 실내에서 든든하게", kind: "food", place: "rakutenchi", pick: true },
      { time: "19:15", title: "텐진 야타이", note: "오뎅 · 야키라멘 · 음료만 가볍게", kind: "food", place: "yatai", pick: true, warn: "현금만 · 화장실 미리" },
      { time: "20:30", title: "나카스 강변 야경 산책", note: "데아이바시 트윈 트리 · 20분", kind: "walk", place: "deai" },
      { time: "21:00", title: "돈키호테 나카스 · 네컷사진", note: "1시간 15분 · 여권과 관광객 쿠폰 화면", kind: "shop", place: "donki", warn: "계산 줄 10~20분 · 면세 영수증 보관" },
      { time: "22:20", title: "숙소로 · 짐 정리", note: "나카스카와바타역 → 공항역 9분", kind: "hotel", place: "stay" },
    ],
  },
  {
    date: "12.29 화",
    iso: "2026-12-29",
    wx: "후쿠오카",
    route: ["stay", "wgc", "lopia", "canal", "marui", "shinshin", "kiosk"],
    title: "하카타 쇼핑 · 귀국",
    goal: "14:00 국제선 도착",
    notes: [
      "늦어지면 캐널시티부터 줄이세요. 13:45 하카타역 출발은 꼭 지켜요.",
      "LJ0514는 17:05 출발이고 짐은 16:15까지 부쳐야 해요.",
      "세관 확인이 먼저, 짐 부치기가 나중이에요.",
      "잼·소스 같은 100ml 넘는 액체는 부치는 짐에 넣으세요.",
      "면세품은 지퍼백에 따로 담아 두면 검사받을 때 바로 꺼낼 수 있어요.",
    ],
    items: [
      { time: "08:00", title: "체크아웃 · 하카타역 코인라커", note: "돈키호테에서 산 것까지 캐리어에 넣어 보관", kind: "hotel", place: "lockers", extra: ["stay"], warn: "연말이라 라커가 일찍 찰 수 있어요" },
      { time: "08:30", title: "화이트글래스커피", note: "티라미수 · 드립커피", kind: "coffee", place: "wgc" },
      { time: "09:30", title: "로피아 (요도바시 4층)", note: "연말 특별영업 · 100엔 카트 · 옆에 세븐 ATM", kind: "shop", place: "lopia", extra: ["yodobashi"], warn: "현금만 · 면세 안 됨" },
      { time: "10:05", title: "캐널시티 · 점프샵", note: "45분 · 라페스타 · 포토이즘", kind: "shop", place: "canal", extra: ["jump", "muji"] },
      { time: "11:05", title: "하카타 마루이", note: "3층 키라키라돈키 → 5층 프리쿠라 → 6층 스루가야 → 7층 라신반", kind: "shop", place: "marui", extra: ["kirakira", "surugaya", "pokemon"] },
      { time: "12:00", title: "아뮤에스트 린트 초콜릿", note: "15분 · 여유 있으면 한큐나 남코 네컷", kind: "shop", place: "lindt", extra: ["fernanda", "hankyu", "namco"] },
      { time: "12:15", title: "하카타역 점심", note: "신신라멘 · 다른 맛집은 눌러서 보기", kind: "food", place: "shinshin", pick: true },
      { time: "13:20", title: "짐 찾기 · 면세품 정리", note: "면세품은 바로 꺼낼 수 있게", kind: "hotel", place: "lockers" },
      { time: "13:45", title: "국제선으로 이동", note: "택시 약 15분 · 1,500~2,000엔", kind: "drive", place: "airport", warn: "늦어도 13:45 출발" },
      { time: "14:05", title: "세관 키오스크에서 면세 확인", note: "3층 남쪽 J~M 카운터 앞 · 레드면 물건 검사", kind: "plane", place: "kiosk", warn: "짐 부치기 전에" },
      { time: "14:45", title: "짐 부치기 · 출국심사", note: "무료 위탁 1인 15kg · 현금 환급은 출국심사 후 HAKATA FOOD HALL 옆", kind: "plane", place: "airport", warn: "16:15 마감" },
      { time: FLIGHT_OUT, title: "부산행 출발", note: "LJ0514 · 18:05 도착", kind: "plane", place: "airport" },
    ],
  },
];

/** 운전 순서대로 정리한 내비 목적지 (alt는 자동으로 여분 표시) */
export const drive: { day: string; keys: string[] }[] = [
  { day: "DAY 1 · 12.27", keys: ["rentPick", "dzPark", "yfPark", "lawson", "ryokan"] },
  { day: "DAY 2 · 12.28", keys: ["kinrin", "umi", "kamado", "mushi", "stay", "gas", "rentPick"] },
];

/** 맛집: 식사별 메인 + 메뉴. 대안은 places[].alt 에서 가져옴 */
export type Meal = { when: string; key: string; menu: string };

export const meals: Meal[] = [
  { when: "DAY 1 점심", key: "oishi", menu: "우동 · 우메가에모치" },
  { when: "DAY 1 간식", key: "kasanoya", menu: "우메가에모치" },
  { when: "DAY 1 간식", key: "bspeak", menu: "P롤" },
  { when: "DAY 1 간식", key: "milch", menu: "푸딩 · 반숙 치즈케이크" },
  { when: "DAY 1 간식", key: "kinsho", menu: "금상 고로케" },
  { when: "DAY 2 점심", key: "mushi", menu: "지옥찜 · 지옥찜 푸딩" },
  { when: "DAY 2 저녁", key: "rakutenchi", menu: "모츠나베 · 짬뽕면 마무리" },
  { when: "DAY 2 야식", key: "yatai", menu: "오뎅 · 야키라멘" },
  { when: "DAY 3 아침", key: "wgc", menu: "티라미수 · 드립커피" },
  { when: "DAY 3 점심", key: "shinshin", menu: "돈코츠 라멘" },
];

/* ---------------- 면세 (2026.11~ 환급 방식) ---------------- */

export type TaxStep = { when: string; title: string; points: string[] };

export const taxSteps: TaxStep[] = [
  {
    when: "입국 후",
    title: "Visit Japan Web 면세 QR 만들기",
    points: [
      "3인 모두. 여권에 붙은 상륙허가 스티커를 스캔하고 얼굴 사진을 등록하면 면세 QR이 생겨요.",
      "입국 QR은 캡처해도 되지만 면세 QR은 실시간 화면만 돼요.",
    ],
  },
  {
    when: "쇼핑할 때",
    title: "세금 포함 가격으로 결제",
    points: [
      "여권 원본 또는 면세 QR을 보여줘요.",
      "같은 가게·같은 날 세전 5,000엔 이상만 대상이에요.",
      "영수증 QR을 챙기고, 먹을 간식은 따로 계산해요. 한 영수증에서 하나라도 먹으면 그 영수증 전체가 환급에서 빠져요.",
    ],
  },
  {
    when: "DAY 2 밤",
    title: "환급 업체 가입",
    points: [
      "영수증 QR로 접속해 가입 → 여권 인증 → 환급 카드 등록.",
      "면세품은 영수증별로 모아 기내 가방에.",
    ],
  },
  {
    when: "DAY 3 공항",
    title: "짐 부치기 전에 세관 확인",
    points: [
      "국제선 3층 남쪽 J~M 카운터 앞 키오스크에서 여권 스캔 (또는 전용 와이파이로 Visit Japan Web).",
      "그린이면 끝, 레드면 세관 카운터에서 물건 확인.",
      "그 다음에 짐을 부쳐요. 마감은 16:15예요.",
    ],
  },
  {
    when: "귀국 후",
    title: "환급 입금 확인",
    points: ["업체마다 며칠~몇 주. 수수료를 떼는 곳도 있어요."],
  },
];

/** 동선 매장 → 환급 업체 */
export type Shop = { key: string; refunder: string; sure: boolean };

export const shops: Shop[] = [
  { key: "donki", refunder: "J-TaxRefund", sure: true },
  { key: "gu", refunder: "J-TaxRefund", sure: true },
  { key: "yodobashi", refunder: "Global Blue", sure: false },
  { key: "hankyu", refunder: "면세 카운터에서 확인", sure: false },
  { key: "muji", refunder: "J-TaxRefund (보도)", sure: false },
  { key: "hakata", refunder: "매장마다 다름", sure: false },
];

export type Refunder = { name: string; url: string };

export const refunders: Refunder[] = [
  { name: "J-TaxRefund", url: "https://www.donki.com/en/tax_free/" },
  { name: "Global Blue", url: "https://www.globalblue.com/" },
  { name: "PIE VAT", url: "https://pievat.com/japan" },
  { name: "JPrefund", url: "https://jprefund.com/" },
];

/* ---------------- 준비물 ---------------- */

export type Prep = { title: string; desc: string; url?: string; icon: string; guide?: string[] };

export const prep: Prep[] = [
  { title: "Visit Japan Web", desc: "3인 모두 · 입국 QR + 면세 QR", url: "https://www.vjw.digital.go.jp/", icon: "clipboard" },
  { title: "국제운전면허증", desc: "한국 면허증·여권 원본도 함께", url: "https://www.safedriving.or.kr/", icon: "file" },
  { title: "렌터카 옵션", desc: "겨울 타이어 · ETC 카드 · 면책(CDW+NOC)", url: "https://rent.toyota.co.jp/eng/", icon: "snow" },
  {
    title: "eSIM (데이터)",
    desc: "통신사 로밍보다 훨씬 저렴 · 1인 1개",
    icon: "wifi",
    guide: [
      "내 폰이 eSIM 되는지 확인: 아이폰은 설정 → 일반 → 정보에 'EID'가 있으면 OK (XS 이후). 갤럭시는 설정 → 연결 → SIM 관리자에 'eSIM 추가'가 있으면 OK.",
      "가격 비교: 통신사 로밍은 3일 약 6~7만 원(1인), eSIM은 3일 무제한 약 1~2만 원.",
      "구매: 유심사·말톡·도시락eSIM·Holafly·Airalo 중 하나에서 '일본 3일(또는 4일) 무제한' 구매 → 이메일로 QR 코드 도착.",
      "설치는 한국에서 출발 전에 (와이파이 필요): QR 스캔 → 회선 이름을 '일본'으로.",
      "일본 도착 후: 모바일 데이터를 '일본' 회선으로 바꾸고, 그 회선의 데이터 로밍을 켜기. 한국 회선의 데이터 로밍은 끄기.",
      "한국 번호 문자는 계속 받을 수 있어요 (인증 문자용). 전화가 꼭 필요하면 통신사 로밍을 따로 생각하세요.",
    ],
  },
  {
    title: "엔화 현금 · 100엔 동전",
    desc: "로피아 · 야타이 · 코인라커 · 네컷 · 입탕세(1인 250엔)",
    icon: "card",
    guide: [
      "후쿠오카공항 국제선 1층 세븐은행 ATM(05:00~21:30)에서 한 번에 뽑으세요.",
      "수수료: 트래블월렛은 1만 엔까지 110엔, 넘으면 220엔. 트래블로그 마스터카드는 0엔.",
      "이온은행 ATM은 건당 880엔이라 피하세요.",
      "통화는 엔화(JPY)를 고르세요.",
    ],
  },
  { title: "진에어 모바일 체크인", desc: "가는 편 12/26 09:00부터 · 오는 편 12/28 17:05부터", icon: "file" },
  { title: "방한 용품", desc: "두꺼운 외투 · 핫팩 · 장갑 · 미끄럽지 않은 방수 신발 · 우산", icon: "snow" },
  { title: "여행자보험", desc: "의료비 · 항공 지연 · 휴대품", icon: "shield" },
  {
    title: "모츠나베 예약",
    desc: "12/28 18:10 · 3인 · 라쿠텐치 텐진본점",
    icon: "food",
  },
  { title: "JCB 캐시백 응모", desc: "돈키호테 · 한큐한신백화점", url: "https://www.specialoffers.jcb/kr/campaign/detail/2026JCBig/92971/", icon: "card" },
  { title: "결제 준비", desc: "해외결제 카드 2장 · 엔화 현금 · 동전지갑", icon: "card" },
];

/* ---------------- 쇼핑 리스트 ---------------- */

export type Buy = {
  name: string;
  jp: string;
  where: string;
  note?: string;
  place?: string;
  cat: "내 리스트" | "후쿠오카 명물" | "과자·간식" | "드럭스토어";
};

export const buys: Buy[] = [
  { name: "사봉 드 사보타 헤어밀크·오일", jp: "サボンドサボタ", where: "마쓰키요 등 드럭스토어, 로프트·핸즈", note: "헤어밀크 약 1,540엔", cat: "내 리스트" },
  { name: "퓨레그미 프리미엄 아마오우", jp: "ピュレグミプレミアム あまおう苺", where: "편의점, 하카타역·공항 기념품점", note: "한정판 · 보이면 바로", cat: "내 리스트" },
  { name: "명란 오니기리", jp: "明太子おにぎり", where: "세븐일레븐·패밀리마트·로손", cat: "내 리스트" },
  { name: "페르난다", jp: "フェルナンダ", where: "하카타역 아뮤에스트", place: "fernanda", cat: "내 리스트" },
  { name: "린트 초콜릿", jp: "リンツ", where: "하카타역 아뮤에스트 1층", place: "lindt", cat: "내 리스트" },
  { name: "명란젓", jp: "辛子明太子", where: "데이토스 · 한큐 지하 · 공항", note: "냉장 · 마지막 날 구매", place: "hakata", cat: "후쿠오카 명물" },
  { name: "하카타 토리몬", jp: "博多通りもん", where: "하카타역 · 공항", place: "hakata", cat: "후쿠오카 명물" },
  { name: "멘베이", jp: "めんべい", where: "하카타역 · 공항 · 돈키호테", cat: "후쿠오카 명물" },
  { name: "아마오우 딸기 과자", jp: "あまおう スイーツ", where: "데이토스 · 한큐 지하 · 공항", cat: "과자·간식" },
  { name: "이치란 라멘 (봉지)", jp: "一蘭", where: "이치란 본점 · 돈키호테", place: "ichiran", cat: "과자·간식" },
  { name: "지역 한정 킷캣", jp: "キットカット 地域限定", where: "돈키호테 · 공항", place: "donki", cat: "과자·간식" },
  { name: "동전파스 · 휴족시간", jp: "ロイヒつぼ膏 / 休足時間", where: "돈키호테 · 드럭스토어", place: "donki", cat: "드럭스토어" },
  { name: "위장약", jp: "キャベジン / 太田胃散", where: "돈키호테 · 드럭스토어", place: "donki", cat: "드럭스토어" },
];

/* ---------------- 카드·쿠폰 ---------------- */

export type Deal = { title: string; benefit: string; when: string; how: string; best?: boolean; url?: string };

export const cards: Deal[] = [
  {
    title: "JCB 카드",
    benefit: "돈키호테·하카타 한큐 15,000엔 이상 20% (각 최대 3,000엔)",
    when: "~12/31",
    how: "가맹점별 사전 응모 · 실물카드 엔화 결제",
    best: true,
    url: "https://www.specialoffers.jcb/kr/campaign/detail/2026JCBig/92971/",
  },
  {
    title: "하나 트래블로그+ 신용",
    benefit: "돈키호테·유니클로 10만 원↑ 1만 원 · 편의점 2만 원↑ 5천 원",
    when: "~2027.4.14",
    how: "월 최대 5만 원",
  },
  {
    title: "신한 SOL트래블J 체크",
    benefit: "돈키호테 50% (반기 2만 원) · 편의점 5%",
    when: "상시",
    how: "전월 국내 30만 원 이용 조건",
    url: "https://www.shinhancard.com/pconts/company/html/promotion/press/1233252_3999.html",
  },
  {
    title: "네이버페이 해외 QR",
    benefit: "유니온페이 QR 최대 10% 랜덤 할인 (총 1만 엔)",
    when: "~12/31",
    how: "유니온페이 QR 가맹점만 · 일본여행 페이백은 종료",
    url: "https://m.blog.naver.com/nv_npay/224390780479",
  },
];

export const coupons: Deal[] = [
  {
    title: "돈키호테 관광객 쿠폰",
    benefit: "11,000엔↑ 5% · 33,000엔↑ 7%",
    when: "종료일 미정",
    how: "면세 결제 시 · 계산 전 화면 제시 · 카드사 쿠폰과 중복 불가",
    best: true,
    url: "https://japanportal.donki-global.com/coupon/cp001_en.html",
  },
  {
    title: "캐널시티 Alipay+",
    benefit: "1만 엔↑ 1,200엔 할인",
    when: "~2027.1.15",
    how: "네이버·카카오·토스페이",
    url: "https://canalcity.co.jp/event/detail/150",
  },
  {
    title: "텐진지하상가 Alipay+",
    benefit: "5,000엔↑ 600엔 할인",
    when: "~2027.1.15",
    how: "네이버·카카오·토스페이",
  },
  {
    title: "JR 하카타시티 Alipay+",
    benefit: "결제 할인 쿠폰",
    when: "~2027.1.15",
    how: "일부 매장 제외",
    url: "https://www.jrhakatacity.com/translation/coupon/",
  },
];

/* ---------------- 날씨 (Open-Meteo) ---------------- */

export type WeatherSpot = { place: string; lat: number; lon: number };

/** 여행지 실시간 날씨 (Open-Meteo) */
export const weatherSpots: WeatherSpot[] = [
  { place: "후쿠오카", lat: 33.59, lon: 130.401 },
  { place: "유후인", lat: 33.263, lon: 131.356 },
  { place: "벳푸", lat: 33.317, lon: 131.477 },
];

/* ---------------- 대중교통 ---------------- */

export type Leg = {
  day: string;
  time: string;
  from: string;
  to: string;
  mode: "subway" | "walk" | "bus" | "taxi";
  /** 노선 이름과 색 */
  line?: string;
  color?: string;
  /** 타는 방향 (승강장 표지) */
  dir?: string;
  ride?: string;
  fare?: string;
  steps: string[];
};

export const transitPay: { title: string; text: string }[] = [
  { title: "카드 터치로 타기 (추천)", text: "컨택트리스 표시가 있는 비자·마스터·JCB 카드를 개찰구 단말기에 대면 돼요. 1인 1카드 · 하루 최대 640엔" },
  { title: "표 사기", text: "발권기에서 한국어 선택 → 노선도에서 요금 확인 → 금액 버튼 → 현금 넣기" },
  { title: "노선 색", text: "공항선 주황색 · 나나쿠마선 초록색" },
];

export const legs: Leg[] = [
  {
    day: "DAY 2",
    time: "17:45",
    from: "숙소 (공항 근처)",
    to: "텐진",
    mode: "subway",
    line: "공항선",
    color: "#f08200",
    dir: "博多·天神 방면",
    ride: "5정거장 · 11분",
    fare: "260엔",
    steps: ["후쿠오카공항역(국내선 터미널 지하)에서 탑승", "天神(텐진)에서 하차"],
  },
  {
    day: "DAY 2",
    time: "19:10",
    from: "모츠나베",
    to: "야타이 → 나카스 강변 → 돈키호테",
    mode: "walk",
    steps: ["코킨찬 등 텐진 야타이로", "데아이바시까지 걸어가 강변 산책", "다리에서 돈키호테까지 도보 3분"],
  },
  {
    day: "DAY 2",
    time: "22:20",
    from: "나카스",
    to: "숙소",
    mode: "subway",
    line: "공항선",
    color: "#f08200",
    dir: "福岡空港 방면",
    ride: "4정거장 · 9분",
    fare: "260엔",
    steps: ["中洲川端(나카스카와바타)역에서 탑승", "종점 福岡空港(후쿠오카공항)에서 하차"],
  },
  {
    day: "DAY 3",
    time: "08:00",
    from: "숙소",
    to: "하카타역",
    mode: "subway",
    line: "공항선",
    color: "#f08200",
    dir: "博多·天神 방면",
    ride: "2정거장 · 5분",
    fare: "260엔",
    steps: ["캐리어를 모두 가지고 출발", "하카타역 코인라커에 보관"],
  },
  {
    day: "DAY 3",
    time: "09:55",
    from: "하카타역",
    to: "캐널시티",
    mode: "subway",
    line: "나나쿠마선",
    color: "#00a33e",
    dir: "橋本 방면",
    ride: "1정거장 · 3분",
    fare: "210엔",
    steps: ["櫛田神社前(구시다진자마에)에서 내려 도보 2분", "걸어가도 15분이에요"],
  },
  {
    day: "DAY 3",
    time: "10:50",
    from: "캐널시티",
    to: "하카타 마루이",
    mode: "subway",
    line: "나나쿠마선",
    color: "#00a33e",
    dir: "博多 방면",
    ride: "1정거장 · 3분",
    fare: "210엔",
    steps: ["博多(하카타)에서 내려 하카타 출구(博多口)로", "걸어가도 15분이에요"],
  },
  {
    day: "DAY 3",
    time: "13:45",
    from: "하카타역",
    to: "국제선 터미널 3층",
    mode: "taxi",
    line: "택시",
    color: "#2f5683",
    ride: "약 15분",
    fare: "1,500~2,000엔",
    steps: ["기사님께 '국제선(国際線)'이라고 꼭 말하세요", "택시 줄이 길면 지하철로 후쿠오카공항역 → 국내선 1층에서 무료 연결버스(10~15분)"],
  },
];
