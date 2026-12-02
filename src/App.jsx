import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Compass,
  Utensils,
  ShoppingBag,
  Info,
  Train,
  MapPin,
  Clock,
  ChevronDown,
  ChevronUp,
  Check,
  Sparkles,
  Coffee,
  Baby,
  Building2,
  RotateCcw,
  Heart,
  ExternalLink,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  XCircle
} from 'lucide-react';

// ============================================================================
// 工具函式：產生 Google Maps 搜尋連結
// ============================================================================
const getMapUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// ============================================================================
// 共用元件：Google 地圖按鈕
// ============================================================================
function MapLinkButton({ query, label = 'Google 地圖', compact = false }) {
  if (!query) return null;
  return (
    <a
      href={getMapUrl(query)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-1 font-semibold rounded-full border transition-all active:scale-95 ${
        compact
          ? 'text-[11px] px-2.5 py-0.5 bg-[#FDFBF7] text-[#E07A5F] border-[#F3A683]/60 hover:bg-[#E07A5F] hover:text-white'
          : 'text-xs px-3 py-1.5 bg-[#FDFBF7] text-[#E07A5F] border-[#F3A683]/70 hover:bg-[#E07A5F] hover:text-white shadow-xs'
      }`}
    >
      <MapPin className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{label}</span>
      <ExternalLink className={compact ? 'w-2.5 h-2.5 opacity-80' : 'w-3 h-3 opacity-80'} />
    </a>
  );
}

// ============================================================================
// 資料區塊 1：每日行程 (ITINERARY_DATA)
// ============================================================================
const ITINERARY_DATA = [
  {
    id: 'day1',
    dayLabel: 'Day 1',
    dateLabel: '1/30 (六)',
    theme: '抵達名古屋、輕鬆入住與補給',
    summary: '搭 μ-SKY 直達飯店連通道，飯店樓下吃清甜烏龍麵、採買第一盒草莓。',
    items: [
      {
        time: '19:30–21:00',
        category: 'transit',
        title: '抵達中部國際機場 ＆ 入住飯店',
        location: '中部國際機場 → 名鐵特急 μ-SKY (28分) → Nagoya JR Gate Tower Hotel',
        mapQuery: 'Nagoya JR Gate Tower Hotel 名古屋',
        desc: '入境後搭乘名鐵特急 μ-SKY 直達名鐵名古屋站，走連通道直接入住飯店，完全免吹冷風。',
        badge: '直達免轉車',
        details: {
          note: '推車可直接推進 μ-SKY 車廂，建議預留行李放置區附近座位。',
          backups: [
            { name: '中部國際機場（新特麗亞）', query: '中部国際空港 セントレア' }
          ]
        }
      },
      {
        time: '21:00–22:00',
        category: 'food',
        title: '晚餐：讃岐うどん 野らぼー',
        location: '飯店同棟 Gate Tower 12F（營業至 23:00）',
        mapQuery: '讃岐うどん 野らぼー 名古屋JRゲートタワー店',
        desc: '主打瀨戶內海小魚乾高湯，清甜不死鹹，溫熱讚岐烏龍麵對 2 歲小孩非常好入口，吃完直接搭電梯回房。',
        badge: '親子友善',
        details: {
          note: '若小孩已經很累，也可直接去車站內翻桌最快的棊子麵解決。',
          backups: [
            { name: '備案：驛釜棊子麵 中央通店（營業至 22:00）', query: '驛釜きしめん 中央通り店 名古屋駅' }
          ]
        }
      },
      {
        time: '21:30–22:00',
        category: 'shop',
        title: '草莓 ＆ 隔天早餐補給',
        location: '成城石井 名古屋站廣小路口店（營業至 22:00）',
        mapQuery: '成城石井 名古屋駅広小路口店',
        desc: '趁 22:00 打烊前派一位大人下樓，買第一盒當季草莓、牛奶、優格與隔天簡易早餐。',
        badge: '草莓補給'
      }
    ]
  },
  {
    id: 'day2',
    dayLabel: 'Day 2',
    dateLabel: '1/31 (日)',
    theme: '東山動植物園（親子主場）＋ 飛驒牛包廂晚餐',
    summary: '園區平坦好推車，晚上享受獨立包廂飛驒牛燒肉，大人小孩都滿足。',
    items: [
      {
        time: '08:00–09:30',
        category: 'food',
        title: '早餐：高島屋 1F 麵包外帶',
        location: "BOUL'ANGE 或 梅森凱瑟（皆 07:30 開門）",
        mapQuery: "BOUL'ANGE ジェイアール名古屋タカシマヤ店",
        desc: '在房間悠閒吃完再出門，順便多買 2 顆軟麵包當作推車防餓備糧。',
        details: {
          note: '高島屋 1F 北區（櫻通口旁）有多家 07:30 營業的麵包店，非常方便。',
          backups: [
            { name: '備案：梅森凱瑟 JR名古屋高島屋店', query: 'メゾンカイザー ジェイアール名古屋タカシマヤ店' },
            { name: '備案：Tsubame Bread & Milk 名駅店 (08:00開)', query: 'つばめパン&Milk 名駅店 名古屋' }
          ]
        }
      },
      {
        time: '09:30–14:30',
        category: 'spot',
        title: '東山動植物園',
        location: '地鐵東山線直達「東山公園站」',
        mapQuery: '東山動植物園 名古屋',
        desc: '園區寬敞平坦非常好推車，2 歲小孩看大象、長頸鹿、無尾熊最直覺有感。若冬天風大，可穿插室內無尾熊館、北極熊與熱帶鳥類區避寒。',
        badge: '推車友善',
        details: {
          note: '午餐直接在園內中央美食區「ZOOASIS」用餐（有烏龍麵、咖哩飯、兒童餐，推車可直接停桌邊）。若遇雨天或寒流，可改去「備案」分頁挑選室內點！',
          backups: [
            { name: '園內午餐：ZOOASIS 東山動植物園', query: 'ZOOASIS 東山動植物園 名古屋' }
          ]
        }
      },
      {
        time: '15:00–16:30',
        category: 'rest',
        title: '推車午睡 ＆ 回程',
        location: '地鐵東山線回名站（或中途停榮區）',
        mapQuery: '久屋大通公園 RAYARD Hisaya-odori Park 名古屋',
        desc: '小孩剛好在回程推車上睡午覺。大人若有體力可中途在榮區下車順逛久屋大通公園，或直接回飯店休息。',
        badge: '午睡黃金時段'
      },
      {
        time: '17:30–19:00',
        category: 'food',
        title: '晚餐：飛驒牛燒肉（馬喰一代 名古屋WEST）',
        location: '離飯店步行約 5 分鐘',
        mapQuery: '飛騨牛一頭家 馬喰一代 名古屋WEST',
        desc: '強烈建議提前線上預訂「獨立包廂」，免排隊且 2 歲小孩坐得自在、大人也能安心大口吃飛驒牛。',
        badge: '必訂包廂',
        details: {
          note: 'WEST 與 EAST 兩間都在名站步行圈內且多為包廂座位，可依訂位狀況擇一。',
          backups: [
            { name: '備案：馬喰一代 名古屋EAST', query: '飛騨牛一頭家 馬喰一代 名古屋EAST' }
          ]
        }
      }
    ]
  },
  {
    id: 'day3',
    dayLabel: 'Day 3',
    dateLabel: '2/1 (一)',
    theme: '熱田神宮 ＆ 大須商店街 ＋ 順路買鵜鶘史努比',
    summary: '完美避開週一休館潮！大人平衡日，最後搭地鐵 2 站零繞路收服限定史努比。',
    items: [
      {
        time: '08:00–09:30',
        category: 'food',
        title: '早餐：生吐司或麵包外帶',
        location: 'Tsubame Bread & Milk 名駅店（08:00 開門）',
        mapQuery: 'つばめパン&Milk 名駅店 名古屋',
        desc: '奶香鬆軟生吐司免烤就能手撕給幼兒吃，或直接於高島屋 1F 麵包區外帶。'
      },
      {
        time: '09:45–11:30',
        category: 'spot',
        title: '熱田神宮',
        location: '名鐵名古屋站直達「神宮前站」（約 6 分免轉車）',
        mapQuery: '熱田神宮 名古屋',
        desc: '感受古木參天的莊嚴氛圍，停留 1–1.5 小時剛剛好，不至於在冬天吹風太久。',
        badge: '週一照常開放',
        details: {
          note: '推車技巧：中央參道為厚碎石子，建議沿參道兩側較平整的石板邊緣推行，並讓小孩短暫下來牽手散步、撿落葉或找境內的神雞。'
        }
      },
      {
        time: '11:30–13:00',
        category: 'food',
        title: '午餐：Atsuta nagAya',
        location: '神宮前站旁步行 1 分鐘',
        mapQuery: 'あつたnagAya 熱田神宮前 名古屋',
        desc: '木造風格新商場，集結名古屋在地餐飲、棊子麵、甜點與伴手禮。全室內暖氣座位、動線平坦，比露天麵攤舒適許多。',
        badge: '室內暖氣'
      },
      {
        time: '13:30–16:00',
        category: 'spot',
        title: '大須觀音 ＆ 大須商店街（含推車午睡輪流放風）',
        location: '地鐵名城線直達「上前津站」（約 8 分免轉車）',
        mapQuery: '大須商店街 名古屋',
        desc: '先看大須觀音大紅燈籠與鴿子，再進拱廊遮風商店街。15:00 小孩午睡時，一人在 1F 咖啡廳顧推車，另一人輕裝快閃妙香園現焙焙茶、MATO OBJECTS STORE 與新雀本店糰子！',
        badge: '輪流放風策略',
        details: {
          note: '大須 1F 推車友善咖啡基地推薦以下三間（避開需爬樓梯的 singular cafe、npura）。',
          backups: [
            { name: '大須觀音', query: '大須観音 名古屋' },
            { name: '星巴克 名古屋大須萬松寺店 (1F推車友善)', query: 'スターバックス コーヒー 名古屋大須万松寺店' },
            { name: '妙香園 大須總店（現焙焙茶）', query: '妙香園 本店 大須 名古屋' },
            { name: 'MATO OBJECTS STORE（職人器皿）', query: 'MATO OBJECTS STORE 名古屋' },
            { name: '新雀本店（炭火現烤糰子）', query: '新雀本店 大須 名古屋' }
          ]
        }
      },
      {
        time: '16:00–16:30',
        category: 'shop',
        title: '順路買鵜鶘史努比娃娃（PEANUTS Cafe 名古屋）',
        location: '上前津搭名城線 2 站（4分）→ 久屋大通站',
        mapQuery: 'PEANUTS Cafe 名古屋 久屋大通公園',
        desc: '地址：中區丸之內 3-18-15（RAYARD Hisaya-odori Park 內）。不需內用直接逛周邊商店買限定娃娃！買完搭櫻通線 5 分鐘直達回名站，零繞路迴圈。',
        badge: '零繞路迴圈'
      },
      {
        time: '17:30–19:00',
        category: 'food',
        title: '晚餐：鰻魚飯（ひつまぶし備長 大名古屋大廈店）',
        location: '大名古屋大廈 3F（飯店地下道直達）',
        mapQuery: 'ひつまぶし備長 大名古屋ビルヂング店',
        desc: '炭烤香氣迷人、空間寬敞舒適，建議事先預約或 17:30 前入座避開尖峰。',
        details: {
          note: '名站周邊還有兩間翻桌快或車站直結的鰻魚飯備案：',
          backups: [
            { name: '備案：稻生鰻魚飯（いば昇 / 稲生）ESCA 店', query: 'ひつまぶし稲生 エスカ店 名古屋' },
            { name: '備案：Maruya Honten（まるや本店）JR名古屋站店', query: 'まるや本店 JR名古屋駅店' }
          ]
        }
      }
    ]
  },
  {
    id: 'day4',
    dayLabel: 'Day 4',
    dateLabel: '2/2 (二)',
    theme: '必去重點！名古屋港水族館（平日舒適場）',
    summary: '週二人潮少很多！上午北館看虎鯨海豚、下午南館看沙丁魚龍捲風與企鵝。',
    items: [
      {
        time: '08:00–09:30',
        category: 'food',
        title: '早餐：高島屋 1F 麵包或驛釜棊子麵',
        location: '高島屋 1F / JR 名古屋站內（07:00 開門）',
        mapQuery: '驛釜きしめん 中央通り店 名古屋駅',
        desc: '悠閒吃完早餐後，09:30 出發前往名古屋港。'
      },
      {
        time: '10:00–14:30',
        category: 'spot',
        title: '名古屋港水族館',
        location: 'JR/名鐵轉地鐵名港線 →「名古屋港站」電梯出站走 5 分',
        mapQuery: '名古屋港水族館',
        desc: '入館先拍時刻表！上午主攻北館（虎鯨、白鯨、2F 水中觀覽席、3F 海豚表演務必加穿防風外套）；下午慢逛南館（沙丁魚龍捲風僅 5 分鐘必卡位、海龜、水母、企鵝）。',
        badge: '3 歲以下免費',
        details: {
          note: '午餐建議 11:30 提早吃：不出館選南館 2F Arribada（有兒童餐）；想選擇多可蓋「再入館透明章」步行 3 分鐘到旁邊 JETTY 美食街。完整育兒室與電梯秘訣請看底部「資訊」分頁！',
          backups: [
            { name: '旁邊午餐：JETTY 美食街（名古屋港）', query: 'JETTY ジェティ 名古屋港' }
          ]
        }
      },
      {
        time: '15:00–16:30',
        category: 'rest',
        title: '推車午睡 ＆ 回名站休息',
        location: '地鐵回名古屋站',
        mapQuery: 'Nagoya JR Gate Tower Hotel 名古屋',
        desc: '水族館走比較多路，回程讓小孩在推車上安穩睡午覺，回飯店稍作整理。'
      },
      {
        time: '17:30–18:30',
        category: 'food',
        title: '晚餐：名古屋寬烏龍 吉田きし麵',
        location: 'ESCA 地下街內（48 席翻桌快）',
        mapQuery: 'きしめんよしだ エスカ店 名古屋',
        desc: '柴魚高湯溫潤不死鹹，寬扁滑嫩麵條 2 歲小孩超好吸入口，完全不需久等。',
        badge: '小孩最愛清淡麵',
        details: {
          note: '若全家想吃不同品項或滑嫩親子丼，以下兩間都在地下通道直達範圍內：',
          backups: [
            { name: '備案：名古屋丸八（Lucent Tower B1F）', query: '名古屋めし食堂 丸八 ルーセントタワー' },
            { name: '備案：鳥開總本家 名駅 ESCA 店（親子丼）', query: '鳥開総本家 名駅エスカ店 名古屋' }
          ]
        }
      }
    ]
  },
  {
    id: 'day5',
    dayLabel: 'Day 5',
    dateLabel: '2/3 (三)',
    theme: '則武之森 ＆ AEON MALL 放鬆採買日',
    summary: '不搭地鐵轉車！放慢步調散步與採買，晚上 20:00 前完成茅乃舍與高島屋補貨。',
    items: [
      {
        time: '10:00–14:30',
        category: 'spot',
        title: '則武之森 ＆ AEON MALL Nagoya Noritake Garden',
        location: '飯店步行 12 分鐘（或計程車 5 分鐘）',
        mapQuery: 'イオンモール Nagoya Noritake Garden 名古屋',
        desc: '先在則武之森紅磚花園與大草皮讓小孩跑跳，再進全室內暖氣充足的 AEON MALL 逛 212 KITCHEN STORE（1F）、童裝與兒童遊戲區；午餐推薦 3F 兒童低矮座位美食街。',
        badge: '全室內暖氣',
        details: {
          note: '若當天不想一直逛商場且小孩精神很好，步行 3 分鐘就是 TOYOTA 產業技術紀念館（週三有開），看會動的大織布機與汽車機器人！',
          backups: [
            { name: '則武之森（紅磚花園草皮）', query: 'ノリタケの森 名古屋' },
            { name: '彈性加碼：TOYOTA 產業技術紀念館', query: 'トヨタ産業技術記念館 名古屋' }
          ]
        }
      },
      {
        time: '15:00–17:30',
        category: 'shop',
        title: 'AEON 超市掃草莓 → 高島屋 ＆ Gate Tower 補貨',
        location: 'AEON STYLE 1F → JR 名古屋高島屋 ＆ Gate Tower',
        mapQuery: 'ジェイアール名古屋タカシマヤ',
        desc: '先在 AEON 超市掃貨草莓，回名站趁午睡補齊：B1F 茅乃舍、5F–11F HANDS 廚具、Gate Tower 6F 中川政七商店、B2F 精品草莓。',
        badge: '⚠️ 20:00 前買茅乃舍',
        details: {
          note: '重要提醒：Day 6 早上 09:15 就要出發去機場，高島屋 10:00 才開門！茅乃舍高湯包與瓶裝調味料務必在 Day 5 晚上 20:00 前買完打包進托運行李。',
          backups: [
            { name: 'AEON STYLE Nagoya Noritake（1F 超市）', query: 'イオンスタイル名古屋則武' },
            { name: 'Gate Tower Mall（中川政七商店 6F）', query: 'タカシマヤ ゲートタワーモール 名古屋' }
          ]
        }
      },
      {
        time: '17:30–18:30',
        category: 'food',
        title: '晚餐：飯店同棟 Gate Tower 餐廳街',
        location: 'Gate Tower 12F–13F 餐廳街',
        mapQuery: 'JRゲートタワー レストラン街 名古屋',
        desc: '輕鬆挑選日式定食或回訪野らぼー烏龍麵，吃完直接搭電梯回房收行李。'
      }
    ]
  },
  {
    id: 'day6',
    dayLabel: 'Day 6',
    dateLabel: '2/4 (四)',
    theme: '悠閒收尾、前往機場（12:05 起飛）',
    summary: '不排觀光行程，房內吃完最後一盒草莓從容搭車，機場買蝦仙貝完美收尾。',
    items: [
      {
        time: '08:00–09:15',
        category: 'food',
        title: '房內早餐 ＆ 退房',
        location: 'Nagoya JR Gate Tower Hotel',
        mapQuery: 'Nagoya JR Gate Tower Hotel 名古屋',
        desc: '在房間悠閒吃前晚買好的麵包與最後一盒草莓，整理行李從容退房。'
      },
      {
        time: '09:15–09:50',
        category: 'transit',
        title: '搭名鐵 μ-SKY 前往機場',
        location: '名鐵名古屋站 → 中部國際機場（約 28 分）',
        mapQuery: '名鉄名古屋駅',
        desc: '約 09:50 抵達中部國際機場，剛好達成起飛前 2 小時抵達的目標。',
        badge: '起飛前 2 小時'
      },
      {
        time: '10:00–12:05',
        category: 'shop',
        title: '報到托運 ＆ 機場買蝦仙貝',
        location: '中部國際機場 第一航廈 4F「蝦仙貝之里」→ 候機',
        mapQuery: 'えびせんべいの里 セントレア店 中部国際空港',
        desc: '託運行李後若時間充裕，可至第一航廈 4F 採買「蝦仙貝之里」伴手禮，接著過海關候機，12:05 順利起飛。'
      }
    ]
  }
];

// ============================================================================
// 資料區塊 2：備案區 (PLAN_B_DATA) — 不逛百貨公司的臨時救星
// ============================================================================
const PLAN_B_SCENARIOS = [
  { id: 'all', label: '全部備案' },
  { id: 'indoor', label: '🏠 全室內暖氣（雨天/寒流）' },
  { id: 'kids', label: '🚂 小孩放電看車/玩樂' },
  { id: 'adult', label: '🏯 大人文化散步（不逛街）' },
  { id: 'quick', label: '⚡ 名站 10 分鐘急救' }
];

const PLAN_B_DAYS = [
  { id: 'any', label: '不限星期' },
  { id: 'sun', label: '週日 1/31' },
  { id: 'mon', label: '週一 2/1' },
  { id: 'tue', label: '週二 2/2' },
  { id: 'wed', label: '週三 2/3' }
];

const PLAN_B_SPOTS = [
  {
    id: 'pb1',
    name: '磁浮鐵道館（リニア・鉄道館）',
    scenarios: ['indoor', 'kids'],
    closedDays: ['tue'],
    closedText: '週二休館（週一有開！）',
    transit: '青波線直達 24 分至「金城埠頭站」',
    toddlerRating: '★★★★★ 推車滿分・有幼兒遊戲區',
    whyGreat: '全室內暖氣充足！近距離看巨大新幹線與蒸氣火車，館內還有學齡前專屬 Kids Corner 讓 2 歲小孩安全放電，完全不用逛百貨。',
    mapQuery: 'リニア・鉄道館 名古屋'
  },
  {
    id: 'pb2',
    name: 'TOYOTA 產業技術紀念館',
    scenarios: ['indoor', 'kids', 'adult', 'quick'],
    closedDays: ['mon'],
    closedText: '週一休館',
    transit: '名鐵 1 站至「榮生站」或計程車 5 分鐘',
    toddlerRating: '★★★★★ 推車平坦・看大機器目不轉睛',
    whyGreat: '離名站超近的全室內神點！現場實際運轉的巨型織布機與造車機械手臂，2 歲小孩會看得目不轉睛，大人也會驚嘆日本工藝，逛完超有收穫。',
    mapQuery: 'トヨタ産業技術記念館 名古屋'
  },
  {
    id: 'pb3',
    name: '名古屋城 ＆ 本丸御殿（＋金鯱橫丁）',
    scenarios: ['indoor', 'adult'],
    closedDays: [],
    closedText: '1/30–2/4 天天開放（週一也 OK！）',
    transit: '地鐵名城線「名古屋城站」',
    toddlerRating: '★★★★☆ 園區平緩・無犬山城陡梯',
    whyGreat: '想看古城又不想爬陡梯的最佳解！金碧輝煌的「本丸御殿」全室內暖氣（最後入館 16:00，成人 1,000 日圓，入口可寄放推車），逛完直接在門口金鯱橫丁吃名古屋美食。',
    mapQuery: '名古屋城 本丸御殿'
  },
  {
    id: 'pb4',
    name: '名古屋市科學館',
    scenarios: ['indoor', 'kids', 'quick'],
    closedDays: ['mon'],
    closedText: '週一休館',
    transit: '地鐵東山線 1 站至「伏見站」（超近）',
    toddlerRating: '★★★★☆ 推車友善・互動光影有趣',
    whyGreat: '離名站僅 1 站的全室內大型展館！擁有世界級巨型球體天文館，館內有許多風、水、光影互動裝置，下雨或寒流來襲時大人小孩都能待上大半天。',
    mapQuery: '名古屋市科学館'
  },
  {
    id: 'pb5',
    name: '四間道（Shikemichi）老街散步 ＆ 咖啡',
    scenarios: ['adult', 'quick'],
    closedDays: [],
    closedText: '街道無休（部分咖啡店週一/二休）',
    transit: '名站步行約 12 分鐘（近國際中心站）',
    toddlerRating: '★★★★☆ 街道平坦安靜・適合推車午睡',
    whyGreat: '零百貨人潮！保留江戶時代白牆土藏建築的靜謐老街，非常適合小孩在推車睡午覺時，大人悠閒散步拍照、找間古民家咖啡廳坐著喝杯好咖啡。',
    mapQuery: '四間道 名古屋'
  },
  {
    id: 'pb6',
    name: '德川園 ＆ 德川美術館',
    scenarios: ['adult'],
    closedDays: ['mon'],
    closedText: '週一休館',
    transit: '觀光巴士 Me~guru 或 JR 大曾根站步行 10 分',
    toddlerRating: '★★★☆☆ 庭園靜謐・適合大人賞景喝茶',
    whyGreat: '想徹底遠離逛街與喧囂的首選！池泉迴游式日本庭園搭配德川家珍藏美術館，冬天賞景配熱抹茶非常有質感。',
    mapQuery: '徳川園 名古屋'
  },
  {
    id: 'pb7',
    name: 'BorneLund あそびのせかい（Kid-O-Kid）',
    scenarios: ['indoor', 'kids', 'quick'],
    closedDays: [],
    closedText: '無固定公休（10:00–17:00，最後入場 16:30）',
    transit: '飯店搭電梯直達 Gate Tower Mall 7F！',
    toddlerRating: '★★★★★ 2 歲放電急救站',
    whyGreat: '就在飯店同棟 7 樓！如果突然下大雨、寒流太冷或小孩精力過剩崩潰，直接搭電梯下樓進室內體能與益智遊戲場，30 秒解決行程危機。',
    mapQuery: 'ボーネルンド あそびのせかい タカシマヤ ゲートタワーモール店'
  },
  {
    id: 'pb8',
    name: 'TSUTAYA BOOKSTORE 則武新町（巨型書牆）',
    scenarios: ['indoor', 'kids', 'adult', 'quick'],
    closedDays: [],
    closedText: '無固定公休',
    transit: '名站步行 12 分鐘或計程車 5 分（AEON 內）',
    toddlerRating: '★★★★★ 繪本區＋星巴克座位舒適',
    whyGreat: '雖然在 AEON 內但完全不用逛街！壯觀的鏡面巨型書牆搭配豐富的兒童繪本區與星巴克，點杯咖啡陪小孩看繪本，輕鬆度過沒有購物壓力的暖氣午後。',
    mapQuery: 'TSUTAYA BOOKSTORE 則武新町 名古屋'
  }
];

// ============================================================================
// 資料區塊 3：美食清單 (FOOD_DATA)
// ============================================================================
const FOOD_CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'bakery', label: '🥖 外帶麵包' },
  { id: 'udon', label: '🍜 親子烏龍麵' },
  { id: 'meat', label: '🥩 飛驒牛＆鰻魚飯' },
  { id: 'osu', label: '🍡 大須小吃＆咖啡' },
  { id: 'strawberry', label: '🍓 買草莓清單' }
];

const FOOD_ITEMS = [
  // 外帶麵包
  {
    category: 'bakery',
    name: "BOUL'ANGE JR名古屋高島屋店",
    location: '高島屋 1F 北區（櫻通口旁）',
    hours: '07:30 起營業',
    desc: '可頌、丹麥麵包與軟質餐包水準極高，離飯店超近，大人小孩都愛。',
    tag: '早餐首選',
    mapQuery: "BOUL'ANGE ジェイアール名古屋タカシマヤ店"
  },
  {
    category: 'bakery',
    name: '梅森凱瑟（Maison Kayser）JR名古屋高島屋店',
    location: '高島屋 1F 北區',
    hours: '07:30 起營業',
    desc: '法式吐司與小圓麵包紮實香甜，很適合切小塊給 2 歲小孩拿著當推車點心。',
    tag: '早餐首選',
    mapQuery: 'メゾンカイザー ジェイアール名古屋タカシマヤ店'
  },
  {
    category: 'bakery',
    name: 'Tsubame Bread & Milk 名駅店',
    location: '名站周邊',
    hours: '08:00 起營業',
    desc: '名古屋超人氣生吐司專賣店，奶香濃郁、免烤就極度鬆軟，適合幼兒直接手撕吃。',
    tag: '幼兒最愛',
    mapQuery: 'つばめパン&Milk 名駅店 名古屋'
  },
  {
    category: 'bakery',
    name: 'Pompadour Bakery（ポンパドウル）',
    location: '名站高島屋周邊',
    hours: '10:00 起營業',
    desc: '主打日式軟麵包，這間分店有限定超可愛的「Piyorin 小雞造型奶油麵包」。',
    tag: '小雞麵包',
    mapQuery: 'ポンパドウル 名古屋駅'
  },
  // 親子烏龍麵
  {
    category: 'udon',
    name: '讃岐うどん 野らぼー',
    location: 'Gate Tower 12F（飯店同棟）',
    hours: '營業至 23:00',
    desc: '主打清澈甘甜的瀨戶內海小魚乾高湯，不死鹹；大人可點天婦羅或風味湯頭搭配。',
    tag: '清甜不鹹',
    mapQuery: '讃岐うどん 野らぼー 名古屋JRゲートタワー店'
  },
  {
    category: 'udon',
    name: '名古屋寬烏龍 吉田きし麵',
    location: 'ESCA 地下街內',
    hours: '48 席・翻桌快',
    desc: '寬扁滑嫩的棊子麵非常容易咬斷，柴魚高湯溫和清爽，帶幼兒零壓力。',
    tag: '免久等',
    mapQuery: 'きしめんよしだ エスカ店 名古屋'
  },
  {
    category: 'udon',
    name: '驛釜棊子麵 中央通店',
    location: 'JR 名古屋站內',
    hours: '07:00–22:00',
    desc: '點餐快速、翻桌率高，很適合當成彈性早餐或不想等太久的晚餐備案。',
    tag: '快速滑順',
    mapQuery: '驛釜きしめん 中央通り店 名古屋駅'
  },
  // 飛驒牛 & 鰻魚飯
  {
    category: 'meat',
    name: '馬喰一代 名古屋WEST',
    location: '名站步行約 5 分鐘',
    hours: '建議提前線上訂位',
    desc: '飛驒牛一頭家名店！強烈建議指定「獨立包廂」，免排隊且小孩坐得自在。',
    tag: '獨立包廂',
    mapQuery: '飛騨牛一頭家 馬喰一代 名古屋WEST'
  },
  {
    category: 'meat',
    name: '馬喰一代 名古屋EAST',
    location: '名站周邊步行圈',
    hours: '建議提前線上訂位',
    desc: '同為多包廂配置的飛驒牛名店，可與 WEST 視訂位空檔擇一預約。',
    tag: '包廂備案',
    mapQuery: '飛騨牛一頭家 馬喰一代 名古屋EAST'
  },
  {
    category: 'meat',
    name: 'ひつまぶし備長 大名古屋大廈店',
    location: '大名古屋大廈 3F（地下道直達）',
    hours: '建議預約或 17:30 前入座',
    desc: '炭烤香氣迷人、空間寬敞舒適，從飯店走地下道即可抵達不怕冷。',
    tag: '可預約',
    mapQuery: 'ひつまぶし備長 大名古屋ビルヂング店'
  },
  {
    category: 'meat',
    name: '稻生鰻魚飯（ひつまぶし稲生）ESCA 店',
    location: 'ESCA 地下街',
    hours: '可預約・翻桌快',
    desc: '備有中英文菜單、離飯店近，不想排長隊的優質鰻魚飯備案。',
    tag: '翻桌快',
    mapQuery: 'ひつまぶし稲生 エスカ店 名古屋'
  },
  {
    category: 'meat',
    name: 'Maruya Honten（まるや本店）JR名古屋站店',
    location: 'JR 名古屋站內美食街',
    hours: '建議避開尖峰時段',
    desc: '就在車站內直結，交通最省力。',
    tag: '車站直結',
    mapQuery: 'まるや本店 JR名古屋駅店'
  },
  // 大須小吃 & 咖啡
  {
    category: 'osu',
    name: '星巴克 名古屋大須萬松寺店',
    location: '大須商店街入口（萬松寺通）',
    hours: '1F 平面寬敞・推車友善',
    desc: '出入口無階梯，平日下午座位多，最適合當作小孩午睡時大人輪流逛街的停泊基地。',
    tag: '推車基地',
    mapQuery: 'スターバックス コーヒー 名古屋大須万松寺店'
  },
  {
    category: 'osu',
    name: '客美多咖啡（Komeda）大須周邊分店',
    location: '大須商圈',
    hours: '14:00–16:00 最安靜舒適',
    desc: '名古屋老牌連鎖咖啡，避開早午餐尖峰後推車好停放，大人可真正坐下喘口氣。',
    tag: '推車基地',
    mapQuery: 'コメダ珈琲店 大須 名古屋'
  },
  {
    category: 'osu',
    name: "The Y's Cafe",
    location: '大須商圈內',
    hours: '1F 寬敞風格空間',
    desc: '對推嬰兒車與親子客群相當友善，氣氛比連鎖店更有旅遊度假感。',
    tag: '推車基地',
    mapQuery: "The Y's Cafe 大須 名古屋"
  },
  {
    category: 'osu',
    name: '新雀本店（炭火現烤糰子）',
    location: '大須商店街',
    hours: '約 13:00 開門',
    desc: '超過 50 年老店，只賣醬油與黃豆粉兩種口味，熱呼呼軟糯銅板價（需站店旁吃完）。',
    tag: '冬季暖胃',
    mapQuery: '新雀本店 大須 名古屋'
  },
  {
    category: 'osu',
    name: '鯛福茶庵 八代目澤屋',
    location: '大須商店街',
    hours: '大須必吃傳統甜點',
    desc: '傳承八代的傳統薄皮鯛魚燒，外皮酥香、紅豆餡飽滿不甜膩。',
    tag: '薄皮鯛魚燒',
    mapQuery: '鯛福茶庵 八代目澤屋 大須 名古屋'
  },
  {
    category: 'osu',
    name: 'KONPARU（コンパル）大須本店',
    location: '大須商店街',
    hours: '名古屋老字號喫茶店',
    desc: '招牌「炸蝦三明治（エビフライサンド）」夾著現炸熱呼呼炸蝦與高麗菜絲，適合分食。',
    tag: '招牌炸蝦',
    mapQuery: 'コンパル 大須本店 名古屋'
  },
  {
    category: 'osu',
    name: '妙香園 大須總店（現焙焙茶）',
    location: '大須商店街',
    hours: '百年日本茶老舖',
    desc: '門口就能聞到現場高溫焙炒的厚實焙茶香，不苦澀，適合現場喝一杯與買茶葉回家。',
    tag: '必買焙茶',
    mapQuery: '妙香園 本店 大須 名古屋'
  },
  {
    category: 'osu',
    name: '大須外郎糕（大須ういろ）',
    location: '大須商店街',
    hours: '創業超過 70 年老店',
    desc: '口感軟 Q 像米布丁，推薦買冰棒造型的「外郎糕棒（ういろバー）」，好拿不沾手。',
    tag: '伴手禮',
    mapQuery: '大須ういろ 本店 名古屋'
  },
  {
    category: 'osu',
    name: '青柳總本家（青蛙饅頭）',
    location: '大須商店街',
    hours: '名古屋經典和菓子',
    desc: '圓滾滾的手工青蛙造型和菓子，外型可愛、內餡細緻，大人小孩看到都會笑。',
    tag: '伴手禮',
    mapQuery: '青柳総本家 大須本店 名古屋'
  },
  // 買草莓清單
  {
    category: 'strawberry',
    name: 'JR 名古屋高島屋 B2F 生鮮蔬果區',
    location: '飯店正樓下 B2F',
    hours: '10:00–20:00',
    desc: '品質最頂級！1 月底～2 月初正值盛產季，常能買到甜王、紅臉頰、淡雪等精品品種。',
    tag: '精品草莓',
    mapQuery: 'ジェイアール名古屋タカシマヤ'
  },
  {
    category: 'strawberry',
    name: '成城石井 名古屋站廣小路口店',
    location: '名古屋站廣小路口',
    hours: '營業至 22:00',
    desc: '晚間回飯店前最方便的補給點，草莓、鮮奶、優格與點心一次買齊。',
    tag: '晚間補貨',
    mapQuery: '成城石井 名古屋駅広小路口店'
  },
  {
    category: 'strawberry',
    name: 'AEON STYLE Nagoya Noritake（1F 超市）',
    location: 'AEON MALL 1F（Day 5 行程內）',
    hours: '大型超市・價格親民',
    desc: '份量選擇多、CP 值最高！Day 5 逛完剛好買大盒草莓回飯店吃個過癮。',
    tag: '高 CP 值',
    mapQuery: 'イオンスタイル名古屋則武'
  }
];

// ============================================================================
// 資料區塊 4：採買清單與樓層攻略 (SHOPPING_DATA)
// ============================================================================
const INITIAL_SHOPPING_ITEMS = [
  { id: 'shop-1', title: '鵜鶘史努比娃娃', note: 'PEANUTS Cafe 名古屋（久屋大通公園・Day 3 順路買）', mapQuery: 'PEANUTS Cafe 名古屋 久屋大通公園' },
  { id: 'shop-2', title: '妙香園 現焙焙茶（ほうじ茶）', note: '大須總店百年老舖，香氣厚實不苦澀', mapQuery: '妙香園 本店 大須 名古屋' },
  { id: 'shop-3', title: '茅乃舍 高湯包 ＆ 調味料', note: '⚠️ 高島屋 B1F｜務必 Day 5 晚上 20:00 前買完打包！', mapQuery: '茅乃舎 ジェイアール名古屋タカシマヤ店' },
  { id: 'shop-4', title: '柳宗理 / 富士琺瑯 / 燕三條 / 貝印 / 龜之子刷', note: 'HANDS 名古屋店（高島屋 5F–11F，可退稅；含下村企販、LUCKYWOOD）', mapQuery: 'ハンズ名古屋店 ジェイアール名古屋タカシマヤ' },
  { id: 'shop-5', title: '中川政七商店 奈良蚊帳抹布 ＆ 廚房小物', note: 'Gate Tower Mall 6F（飯店同棟）', mapQuery: '中川政七商店 タカシマヤ ゲートタワーモール' },
  { id: 'shop-6', title: '212 KITCHEN STORE 餐廚雜貨', note: 'AEON MALL Noritake Garden 1F（Day 5 行程內）', mapQuery: '212 KITCHEN STORE イオンモール Nagoya Noritake Garden' },
  { id: 'shop-7', title: 'MATO OBJECTS STORE 職人陶器 ＆ 木工', note: '大須外圍步行 5 分（週三及不定休，出發前看 IG）', mapQuery: 'MATO OBJECTS STORE 名古屋' },
  { id: 'shop-8', title: '當季日本草莓（甜王 / 紅臉頰 / 淡雪）', note: '高島屋 B2F / 成城石井 / AEON STYLE 1F', mapQuery: 'ジェイアール名古屋タカシマヤ' },
  { id: 'shop-9', title: '大須外郎糕棒 ＆ 青柳總本家青蛙饅頭', note: '大須商店街經典伴手禮', mapQuery: '大須ういろ 本店 名古屋' },
  { id: 'shop-10', title: '蝦仙貝之里（えびせんべいの里）', note: 'Day 6 中部國際機場第一航廈 4F 最後伴手禮', mapQuery: 'えびせんべいの里 セントレア店 中部国際空港' }
];

const FLOOR_GUIDES = [
  {
    mall: 'JR 名古屋高島屋',
    sub: '飯店直結・由低樓層 B2F 往上逛',
    mapQuery: 'ジェイアール名古屋タカシマヤ',
    floors: [
      { floor: 'B2F', name: '生鮮蔬果區', desc: '當季精品草莓（甜王、紅臉頰、淡雪等）' },
      { floor: 'B1F', name: '茅乃舍', desc: '高湯包、高湯醬油 ⚠️ 務必 Day 5 晚上 20:00 前買完！', highlight: true },
      { floor: '1F', name: '北區麵包專區（櫻通口旁）', desc: "BOUL'ANGE、梅森凱瑟（07:30 起營業）" },
      { floor: '5F–11F', name: 'HANDS 名古屋店（可退稅）', desc: '柳宗理、富士琺瑯、燕三條、貝印、龜之子刷一次掃齊' }
    ]
  },
  {
    mall: 'JR Gate Tower Mall',
    sub: '飯店同棟・搭電梯直達',
    mapQuery: 'タカシマヤ ゲートタワーモール 名古屋',
    floors: [
      { floor: '6F', name: '中川政七商店', desc: '奈良蚊帳抹布、日本製溫潤居家與廚房小物' },
      { floor: '7F', name: 'BorneLund 室內遊戲場', desc: 'Kid-O-Kid 幼兒放電急救站（10:00–17:00）' },
      { floor: '12F–13F', name: '餐廳街', desc: '讃岐うどん 野らぼー（營業至 23:00）與多家親子友善餐廳' }
    ]
  },
  {
    mall: 'AEON MALL Nagoya Noritake Garden',
    sub: 'Day 5 行程內・走道寬敞極好推車',
    mapQuery: 'イオンモール Nagoya Noritake Garden 名古屋',
    floors: [
      { floor: '1F', name: 'AEON STYLE 超市 / 212 KITCHEN STORE / 餐廳街', desc: '高 CP 值大盒草莓、餐廚雜貨、寬敞可推車餐廳' },
      { floor: '3F', name: '美食街', desc: '設有專屬「低矮兒童座位區」，免排隊好用餐' }
    ]
  }
];

// ============================================================================
// 資料區塊 5：資訊手風琴 (INFO_SECTIONS)
// ============================================================================
const INFO_SECTIONS = [
  {
    id: 'basic',
    icon: '📋',
    title: '基本條件與慢旅作息原則',
    items: [
      { label: '日期與成員', text: '2027/1/30（六）～ 2/4（四），2 位大人 ＋ 1 位約 2 歲幼兒。' },
      { label: '班機與住宿', text: '去程 1/30 19:30 抵機場；回程 2/4 12:05 起飛（目標 10:00 前抵機場）。全程入住 Nagoya JR Gate Tower Hotel（不含早餐），大眾運輸不租車。' },
      { label: '每日節奏', text: '09:00–10:00 從容出門｜11:30–13:00 吃午餐｜15:00–16:30 推車午睡、移動或大人輪流放風。' }
    ]
  },
  {
    id: 'weather',
    icon: '🧥',
    title: '1 月底–2 月初氣溫與冬季穿搭',
    items: [
      { label: '與福岡比較', text: '名古屋 1 月底～2 月初白天約 8–10°C、早晚 1–2°C，會比去年 2 月底的福岡再冷 3–5°C。' },
      { label: '伊吹颪防風提醒', text: '屬於乾冷、晴天多、市區極少積雪（不需雪靴），但西北季風「伊吹颪」吹來體感會瞬間掉 2–3°C。' },
      { label: '洋蔥式穿法', text: '必備防風外套、圍巾、毛帽與「推車防風罩」；室內商場與電車暖氣很強，內層穿好脫的保暖衣最實用。' }
    ]
  },
  {
    id: 'aquarium',
    icon: '🐬',
    title: '名古屋港水族館 2 歲幼兒完整攻略',
    items: [
      { label: '冬季時間與門票', text: '冬季 09:30–17:00（最後入館 16:00，週一休）。成人 2,030 日圓，3 歲以下免費。' },
      { label: '入館先拍時刻表', text: '拍下海豚表演（15–20分）、虎鯨公開訓練（15分）、白鯨公開訓練（10分）、沙丁魚龍捲風（僅 5 分鐘必提早卡位）。' },
      { label: '看台防風與電梯', text: '北館 3F 海豚表演看台靠海風大，務必幫小孩加穿防風外套與帽子；散場時電梯易塞車，建議晚 5 分鐘再移動。' },
      { label: '育兒室與光線', text: '北館 2F 水中觀覽席後方有獨立育兒室 mamaro 與泡奶熱水；南北館 2F 皆有尿布台與哺乳室（館內無微波爐）。南館深海與水母區偏暗，若小孩怕黑可先抱起。' }
    ]
  },
  {
    id: 'transit',
    icon: '🚆',
    title: '交通速查與名站商場異動',
    items: [
      { label: '機場直達', text: '名鐵特急 μ-SKY 約 28 分鐘直達名鐵名古屋站，走連通道直接進飯店。' },
      { label: '名鐵百貨已歇業', text: '名鐵百貨本店已於 2026 年 2 月底結束營業，所有餐飲、麵包與採買均已安排在 JR 高島屋、Gate Tower、ESCA 與大名古屋大廈。' },
      { label: '茅乃舍採買死線', text: 'Day 6 早上 09:15 就要搭車去機場，但高島屋 10:00 才開門！茅乃舍務必在 Day 5 晚上 20:00 前買完打包進托運行李。' }
    ]
  }
];

// ============================================================================
// 主應用程式元件 (App)
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('itinerary');
  const [selectedDay, setSelectedDay] = useState('day1');
  const [expandedCards, setExpandedCards] = useState({});

  // 備案區狀態
  const [planBScenario, setPlanBScenario] = useState('all');
  const [planBDay, setPlanBDay] = useState('any');

  // 美食區狀態
  const [foodFilter, setFoodFilter] = useState('all');

  // 採買清單狀態（含自訂項目 + localStorage）
  const [shoppingData, setShoppingData] = useState(() => {
    try {
      const saved = localStorage.getItem('nagoya_2027_shopping_checklist');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.items)) return parsed;
      }
    } catch {
      // 忽略讀取錯誤
    }
    return { items: INITIAL_SHOPPING_ITEMS, checked: {} };
  });
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemNote, setNewItemNote] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // 資訊手風琴狀態
  const [openAccordions, setOpenAccordions] = useState({
    basic: true,
    weather: false,
    aquarium: true,
    transit: false
  });

  // 儲存採買清單至 localStorage
  useEffect(() => {
    try {
      localStorage.setItem('nagoya_2027_shopping_checklist', JSON.stringify(shoppingData));
    } catch {
      // 忽略寫入錯誤
    }
  }, [shoppingData]);

  // 切換行程卡片細節
  const toggleCardDetail = (key) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // 採買清單操作
  const toggleCheckItem = (id) => {
    setShoppingData((prev) => ({
      ...prev,
      checked: { ...prev.checked, [id]: !prev.checked[id] }
    }));
  };

  const handleAddCustomItem = (e) => {
    e.preventDefault();
    const trimmed = newItemTitle.trim();
    if (!trimmed) return;
    const newItem = {
      id: `custom-${Date.now()}`,
      title: trimmed,
      note: newItemNote.trim() || '自訂採買項目',
      custom: true
    };
    setShoppingData((prev) => ({
      ...prev,
      items: [newItem, ...prev.items]
    }));
    setNewItemTitle('');
    setNewItemNote('');
  };

  const handleDeleteCustomItem = (id) => {
    setShoppingData((prev) => {
      const nextChecked = { ...prev.checked };
      delete nextChecked[id];
      return {
        items: prev.items.filter((i) => i.id !== id),
        checked: nextChecked
      };
    });
  };

  const handleResetChecked = () => {
    setShoppingData((prev) => ({ ...prev, checked: {} }));
    setShowResetConfirm(false);
  };

  // 資訊手風琴操作
  const toggleAccordion = (id) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = Object.values(openAccordions).every(Boolean);
  const toggleAllAccordions = () => {
    const next = !allExpanded;
    const updated = {};
    INFO_SECTIONS.forEach((s) => {
      updated[s.id] = next;
    });
    setOpenAccordions(updated);
  };

  // 取得目前資料
  const currentDayData = ITINERARY_DATA.find((d) => d.id === selectedDay) || ITINERARY_DATA[0];

  // 篩選備案（並將當日有營業的排在前面）
  const filteredPlanB = PLAN_B_SPOTS.filter((spot) =>
    planBScenario === 'all' ? true : spot.scenarios.includes(planBScenario)
  ).sort((a, b) => {
    if (planBDay === 'any') return 0;
    const aClosed = a.closedDays.includes(planBDay) ? 1 : 0;
    const bClosed = b.closedDays.includes(planBDay) ? 1 : 0;
    return aClosed - bClosed;
  });

  // 篩選美食
  const filteredFoods =
    foodFilter === 'all'
      ? FOOD_ITEMS
      : FOOD_ITEMS.filter((item) => item.category === foodFilter);

  // 採買進度
  const totalShopCount = shoppingData.items.length;
  const doneShopCount = shoppingData.items.filter((i) => shoppingData.checked[i.id]).length;
  const shopPercent = totalShopCount > 0 ? Math.round((doneShopCount / totalShopCount) * 100) : 0;

  // 圖示對應
  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'transit':
        return <Train className="w-4 h-4 text-[#E07A5F]" />;
      case 'food':
        return <Utensils className="w-4 h-4 text-[#E07A5F]" />;
      case 'shop':
        return <ShoppingBag className="w-4 h-4 text-[#E07A5F]" />;
      case 'rest':
        return <Coffee className="w-4 h-4 text-[#6B8E67]" />;
      default:
        return <MapPin className="w-4 h-4 text-[#E07A5F]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#5D4037] font-sans antialiased selection:bg-[#F3A683]/30">
      {/* 手機優先居中容器 */}
      <div className="max-w-md mx-auto min-h-screen bg-[#FDFBF7] sm:shadow-xl sm:border-x sm:border-[#EFE8DF] flex flex-col relative pb-24">
        {/* ================= 頂部頁首 (Header) ================= */}
        <header className="bg-white/95 backdrop-blur-md sticky top-0 z-30 border-b border-[#EFE8DF] px-4 pt-4 pb-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FDFBF7] border border-[#EFE8DF] text-[11px] font-medium text-[#8D6E63] mb-1">
                <Calendar className="w-3 h-3 text-[#E07A5F]" />
                <span>1/30（六）– 2/4（四）</span>
                <span className="text-[#EFE8DF]">|</span>
                <span>2大1小・不租車</span>
              </div>
              <h1 className="text-lg font-bold tracking-tight text-[#5D4037]">
                2027 名古屋親子慢旅｜1/30–2/4
              </h1>
              <p className="text-[11px] text-[#8D6E63] mt-0.5 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-[#6B8E67]" />
                <span>宿：Nagoya JR Gate Tower Hotel</span>
              </p>
            </div>
            <div className="w-9 h-9 rounded-2xl bg-[#FDFBF7] border border-[#EFE8DF] flex items-center justify-center text-base shadow-xs shrink-0">
              🍓
            </div>
          </div>
        </header>

        {/* ================= 主內容區 (Main) ================= */}
        <main className="flex-1 px-4 pt-4">
          {/* ---------------- TAB 1: 行程 ---------------- */}
          {activeTab === 'itinerary' && (
            <div className="space-y-4">
              {/* 橫向 Day 1 - Day 6 選擇器 */}
              <div className="flex gap-2 overflow-x-auto pb-1.5 -mx-4 px-4 no-scrollbar">
                {ITINERARY_DATA.map((day) => {
                  const isActive = day.id === selectedDay;
                  return (
                    <button
                      key={day.id}
                      onClick={() => setSelectedDay(day.id)}
                      className={`shrink-0 px-3.5 py-2 rounded-2xl text-left transition-all border ${
                        isActive
                          ? 'bg-[#E07A5F] text-white border-[#E07A5F] shadow-sm'
                          : 'bg-white text-[#5D4037] border-[#EFE8DF] hover:border-[#F3A683]'
                      }`}
                    >
                      <div className={`text-[10px] font-medium ${isActive ? 'text-white/90' : 'text-[#8D6E63]'}`}>
                        {day.dayLabel}
                      </div>
                      <div className="text-xs font-bold mt-0.5 whitespace-nowrap">
                        {day.dateLabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 作息小提醒條 */}
              <div className="bg-[#FDFBF7] border border-[#EFE8DF] rounded-xl px-3 py-2 text-[11px] text-[#8D6E63] flex items-center justify-between gap-2">
                <span>🕘 9:00–10:00 出門</span>
                <span>🍽️ 11:30–13:00 午餐</span>
                <span>😴 15:00–16:30 午睡</span>
              </div>

              {/* 當日主題橫幅 */}
              <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                <span className="inline-block px-2 py-0.5 rounded-md bg-[#E07A5F]/10 text-[#E07A5F] text-[11px] font-bold mb-1">
                  {currentDayData.dayLabel}・{currentDayData.dateLabel}
                </span>
                <h2 className="text-base font-bold text-[#5D4037] leading-snug">
                  {currentDayData.theme}
                </h2>
                <p className="text-xs text-[#8D6E63] mt-1 leading-relaxed">
                  {currentDayData.summary}
                </p>
              </div>

              {/* 垂直時間軸卡片 */}
              <div className="space-y-3 relative before:absolute before:left-[17px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[#EFE8DF]">
                {currentDayData.items.map((item, idx) => {
                  const cardKey = `${currentDayData.id}-${idx}`;
                  const isExpanded = !!expandedCards[cardKey];
                  return (
                    <div key={cardKey} className="relative pl-9">
                      {/* 時間軸節點 */}
                      <div className="absolute left-2 top-4 w-5 h-5 rounded-full bg-[#FDFBF7] border-2 border-[#F3A683] flex items-center justify-center z-10">
                        <div className="w-2 h-2 rounded-full bg-[#E07A5F]" />
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                        {/* 時間與狀態標籤 */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="inline-flex items-center gap-1 text-xs font-bold text-[#E07A5F] bg-[#FDFBF7] px-2.5 py-0.5 rounded-lg border border-[#EFE8DF]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{item.time}</span>
                          </div>
                          {item.badge && (
                            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#6B8E67]/15 text-[#4A6B46]">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        {/* 標題 */}
                        <div className="flex items-start gap-2">
                          <div className="mt-0.5 shrink-0">{getCategoryIcon(item.category)}</div>
                          <h3 className="text-sm font-bold text-[#5D4037] leading-snug">
                            {item.title}
                          </h3>
                        </div>

                        {/* 地點 */}
                        <div className="mt-1.5 text-xs text-[#8D6E63] flex items-start gap-1.5 bg-[#FDFBF7] px-2.5 py-1.5 rounded-lg border border-[#EFE8DF]/60">
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#F3A683]" />
                          <span>{item.location}</span>
                        </div>

                        {/* 說明 */}
                        <p className="mt-2.5 text-xs text-[#5D4037]/90 leading-relaxed">
                          {item.desc}
                        </p>

                        {/* 底部操作列：Google 地圖按鈕 */}
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <MapLinkButton query={item.mapQuery} />
                        </div>

                        {/* 可展開的備案與推車提醒 */}
                        {item.details && (
                          <div className="mt-3 pt-2.5 border-t border-[#EFE8DF]">
                            <button
                              onClick={() => toggleCardDetail(cardKey)}
                              className="flex items-center justify-between w-full text-xs font-semibold text-[#E07A5F] hover:text-[#c25f45] transition-colors py-0.5"
                            >
                              <span className="flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                備案與推車提醒
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </button>
                            {isExpanded && (
                              <div className="mt-2 p-3 rounded-xl bg-[#FDFBF7] border border-[#EFE8DF] space-y-2.5">
                                {item.details.note && (
                                  <p className="text-xs text-[#6D564B] leading-relaxed">
                                    {item.details.note}
                                  </p>
                                )}
                                {item.details.backups && item.details.backups.length > 0 && (
                                  <div className="space-y-1.5 pt-1">
                                    {item.details.backups.map((b, bIdx) => (
                                      <div
                                        key={bIdx}
                                        className="flex items-center justify-between gap-2 bg-white px-2.5 py-2 rounded-lg border border-[#EFE8DF]"
                                      >
                                        <span className="text-[11px] font-semibold text-[#5D4037]">
                                          {b.name}
                                        </span>
                                        <MapLinkButton query={b.query} label="地圖" compact />
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---------------- TAB 2: 備案區 (Plan B) ---------------- */}
          {activeTab === 'planb' && (
            <div className="space-y-4">
              {/* 頂部說明卡片 */}
              <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <Compass className="w-5 h-5 text-[#E07A5F]" />
                  <h2 className="text-base font-bold text-[#5D4037]">
                    臨時改行程救星（不逛百貨專區）
                  </h2>
                </div>
                <p className="text-xs text-[#8D6E63] leading-relaxed">
                  下雨、寒流或小孩臨時換心情時，直接挑「情境」＋「當天星期」就能馬上找到有開、不用漫無目的逛百貨的好去處！
                </p>
              </div>

              {/* 星期幾營業檢查器 */}
              <div className="bg-white rounded-2xl p-3.5 border border-[#EFE8DF] shadow-xs space-y-2">
                <div className="text-[11px] font-bold text-[#5D4037] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>檢查哪一天有開（自動標示休館日）：</span>
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                  {PLAN_B_DAYS.map((d) => {
                    const active = planBDay === d.id;
                    return (
                      <button
                        key={d.id}
                        onClick={() => setPlanBDay(d.id)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                          active
                            ? 'bg-[#5D4037] text-white border-[#5D4037]'
                            : 'bg-[#FDFBF7] text-[#5D4037] border-[#EFE8DF] hover:border-[#8D6E63]'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 情境篩選膠囊 */}
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
                {PLAN_B_SCENARIOS.map((sc) => {
                  const active = planBScenario === sc.id;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => setPlanBScenario(sc.id)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-[#E07A5F] text-white border-[#E07A5F] shadow-xs'
                          : 'bg-white text-[#5D4037] border-[#EFE8DF] hover:border-[#F3A683]'
                      }`}
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>

              {/* 備案卡片列表 */}
              <div className="space-y-3">
                {filteredPlanB.map((spot) => {
                  const isClosedToday = planBDay !== 'any' && spot.closedDays.includes(planBDay);
                  const isOpenToday = planBDay !== 'any' && !isClosedToday;

                  return (
                    <div
                      key={spot.id}
                      className={`rounded-2xl p-4 border shadow-xs transition-all ${
                        isClosedToday
                          ? 'bg-[#F5F1EC] border-[#E5DDD5] opacity-75'
                          : 'bg-white border-[#EFE8DF]'
                      }`}
                    >
                      {/* 營業狀態標章 */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        {isClosedToday ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 border border-red-200">
                            <XCircle className="w-3.5 h-3.5" />
                            當天休館！請勿白跑（{spot.closedText}）
                          </span>
                        ) : isOpenToday ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#6B8E67]/15 text-[#3F623B] border border-[#6B8E67]/30">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            當天有開！・{spot.closedText}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80">
                            <AlertCircle className="w-3.5 h-3.5" />
                            休館資訊：{spot.closedText}
                          </span>
                        )}
                      </div>

                      {/* 名稱 */}
                      <h3 className="text-sm font-bold text-[#5D4037]">{spot.name}</h3>

                      {/* 交通與幼兒評價 */}
                      <div className="mt-2 space-y-1 text-xs text-[#8D6E63] bg-[#FDFBF7] p-2.5 rounded-xl border border-[#EFE8DF]/70">
                        <div className="flex items-start gap-1.5">
                          <Train className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#E07A5F]" />
                          <span>{spot.transit}</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <Baby className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#6B8E67]" />
                          <span className="font-medium text-[#5D4037]">{spot.toddlerRating}</span>
                        </div>
                      </div>

                      {/* 不逛街推薦理由 */}
                      <p className="mt-2.5 text-xs text-[#5D4037]/90 leading-relaxed">
                        {spot.whyGreat}
                      </p>

                      {/* Google 地圖連結 */}
                      <div className="mt-3 pt-2.5 border-t border-[#EFE8DF]/80 flex items-center justify-between">
                        <MapLinkButton query={spot.mapQuery} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---------------- TAB 3: 美食 ---------------- */}
          {activeTab === 'food' && (
            <div className="space-y-4">
              {/* 分類篩選膠囊 */}
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
                {FOOD_CATEGORIES.map((cat) => {
                  const active = foodFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setFoodFilter(cat.id)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-[#E07A5F] text-white border-[#E07A5F] shadow-xs'
                          : 'bg-white text-[#5D4037] border-[#EFE8DF] hover:border-[#F3A683]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* 幼兒烏龍麵溫馨提示 */}
              {(foodFilter === 'all' || foodFilter === 'udon') && (
                <div className="bg-[#6B8E67]/10 border border-[#6B8E67]/30 rounded-2xl p-3.5 flex items-start gap-2.5">
                  <Baby className="w-5 h-5 text-[#4A6B46] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#5D4037] leading-relaxed">
                    <span className="font-bold text-[#4A6B46]">幼兒點餐小撇步：</span>
                    名古屋「味噌煮烏龍麵」通常偏鹹且麵體偏硬，2 歲小孩建議優先點清甜高湯的
                    <strong>讚岐烏龍麵</strong>或滑嫩好咬的<strong>柴魚高湯棊子麵</strong>！
                  </p>
                </div>
              )}

              {/* 美食卡片 */}
              <div className="space-y-3">
                {filteredFoods.map((food, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#5D4037] leading-snug">{food.name}</h3>
                      <span className="shrink-0 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#FDFBF7] text-[#E07A5F] border border-[#EFE8DF]">
                        {food.tag}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#8D6E63]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#F3A683]" />
                        {food.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#6B8E67]" />
                        {food.hours}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#5D4037]/90 leading-relaxed">{food.desc}</p>
                    <div className="mt-3 pt-2.5 border-t border-[#EFE8DF]/70">
                      <MapLinkButton query={food.mapQuery} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- TAB 4: 採買 ---------------- */}
          {activeTab === 'shopping' && (
            <div className="space-y-5">
              {/* 採買進度條 */}
              <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-sm font-bold text-[#5D4037] flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-[#E07A5F] fill-[#E07A5F]/20" />
                      互動採買清單
                    </h2>
                    <p className="text-[11px] text-[#8D6E63] mt-0.5">
                      自動儲存於手機瀏覽器・可自由新增項目
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-[#E07A5F]">{doneShopCount}</span>
                    <span className="text-xs text-[#8D6E63]"> / {totalShopCount}</span>
                  </div>
                </div>
                <div className="w-full h-2.5 bg-[#FDFBF7] rounded-full overflow-hidden border border-[#EFE8DF]">
                  <div
                    className="h-full bg-[#6B8E67] rounded-full transition-all duration-300"
                    style={{ width: `${shopPercent}%` }}
                  />
                </div>
                {doneShopCount > 0 && (
                  <div className="mt-2.5 flex justify-end">
                    {!showResetConfirm ? (
                      <button
                        onClick={() => setShowResetConfirm(true)}
                        className="text-[11px] text-[#8D6E63] hover:text-[#E07A5F] flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" />
                        重設勾選
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="text-[#8D6E63]">確定清空勾選？</span>
                        <button
                          onClick={handleResetChecked}
                          className="px-2 py-0.5 rounded bg-[#E07A5F] text-white font-medium"
                        >
                          確定
                        </button>
                        <button
                          onClick={() => setShowResetConfirm(false)}
                          className="px-2 py-0.5 rounded bg-[#FDFBF7] text-[#8D6E63] border border-[#EFE8DF]"
                        >
                          取消
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 新增自訂採買項目表單 */}
              <form
                onSubmit={handleAddCustomItem}
                className="bg-white rounded-2xl p-3.5 border border-[#EFE8DF] shadow-xs space-y-2"
              >
                <div className="text-xs font-bold text-[#5D4037]">＋ 新增想買的東西</div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newItemTitle}
                    onChange={(e) => setNewItemTitle(e.target.value)}
                    placeholder="品項名稱（例：合利他命、童裝）"
                    className="flex-1 text-xs px-3 py-2 rounded-xl bg-[#FDFBF7] border border-[#EFE8DF] text-[#5D4037] placeholder:text-[#8D6E63]/60 focus:outline-none focus:border-[#E07A5F]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-[#E07A5F] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#c8664c] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    新增
                  </button>
                </div>
                <input
                  type="text"
                  value={newItemNote}
                  onChange={(e) => setNewItemNote(e.target.value)}
                  placeholder="備註或購買地點（選填）"
                  className="w-full text-xs px-3 py-1.5 rounded-xl bg-[#FDFBF7] border border-[#EFE8DF] text-[#5D4037] placeholder:text-[#8D6E63]/60 focus:outline-none focus:border-[#E07A5F]"
                />
              </form>

              {/* 採買勾選列表 */}
              <div className="bg-white rounded-2xl p-3.5 border border-[#EFE8DF] shadow-xs space-y-2.5">
                {shoppingData.items.map((item) => {
                  const isChecked = !!shoppingData.checked[item.id];
                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border transition-all ${
                        isChecked
                          ? 'bg-[#FDFBF7]/70 border-transparent'
                          : 'bg-white border-[#EFE8DF]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleCheckItem(item.id)}
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors border ${
                            isChecked
                              ? 'bg-[#6B8E67] border-[#6B8E67] text-white'
                              : 'bg-white border-[#D5C9BE]'
                          }`}
                          aria-label="勾選項目"
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div
                            onClick={() => toggleCheckItem(item.id)}
                            className={`text-xs font-bold cursor-pointer ${
                              isChecked ? 'line-through text-[#8D6E63]' : 'text-[#5D4037]'
                            }`}
                          >
                            {item.title}
                          </div>
                          <div className="text-[11px] text-[#8D6E63] mt-0.5 leading-relaxed">
                            {item.note}
                          </div>
                          {item.mapQuery && (
                            <div className="mt-2">
                              <MapLinkButton query={item.mapQuery} label="Google 地圖" compact />
                            </div>
                          )}
                        </div>
                        {item.custom && (
                          <button
                            onClick={() => handleDeleteCustomItem(item.id)}
                            className="p-1 text-[#8D6E63] hover:text-red-500 transition-colors"
                            aria-label="刪除自訂項目"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 商場樓層攻略（由低樓層 B2F 往上排序） */}
              <div className="space-y-3 pt-1">
                <h2 className="text-sm font-bold text-[#5D4037] px-1 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#E07A5F]" />
                  商場樓層攻略（由低樓層往上）
                </h2>
                {FLOOR_GUIDES.map((guide, gIdx) => (
                  <div
                    key={gIdx}
                    className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-sm font-bold text-[#5D4037]">{guide.mall}</h3>
                        <p className="text-[11px] text-[#8D6E63] mt-0.5">{guide.sub}</p>
                      </div>
                      <MapLinkButton query={guide.mapQuery} label="地圖" compact />
                    </div>
                    <div className="space-y-2">
                      {guide.floors.map((f, fIdx) => (
                        <div
                          key={fIdx}
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl text-xs ${
                            f.highlight
                              ? 'bg-[#E07A5F]/10 border border-[#E07A5F]/30'
                              : 'bg-[#FDFBF7]'
                          }`}
                        >
                          <span className="shrink-0 font-bold text-[#E07A5F] bg-white px-2 py-0.5 rounded-md border border-[#EFE8DF] min-w-[54px] text-center">
                            {f.floor}
                          </span>
                          <div>
                            <div className="font-bold text-[#5D4037]">{f.name}</div>
                            <div className="text-[11px] text-[#6D564B] mt-0.5 leading-relaxed">
                              {f.desc}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- TAB 5: 資訊 ---------------- */}
          {activeTab === 'info' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-bold text-[#5D4037]">行前攻略與重要提醒</h2>
                <button
                  onClick={toggleAllAccordions}
                  className="text-xs font-semibold text-[#E07A5F] bg-white px-3 py-1.5 rounded-full border border-[#EFE8DF] shadow-xs hover:border-[#F3A683] transition-colors"
                >
                  {allExpanded ? '全部收合' : '全部展開'}
                </button>
              </div>

              {INFO_SECTIONS.map((sec) => {
                const isOpen = !!openAccordions[sec.id];
                return (
                  <div
                    key={sec.id}
                    className="bg-white rounded-2xl border border-[#EFE8DF] shadow-xs overflow-hidden"
                  >
                    <button
                      onClick={() => toggleAccordion(sec.id)}
                      className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-[#FDFBF7]/60 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{sec.icon}</span>
                        <span className="text-sm font-bold text-[#5D4037]">{sec.title}</span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#8D6E63] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#8D6E63] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-[#EFE8DF]/70 space-y-2.5">
                        {sec.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-[#FDFBF7] rounded-xl p-3 text-xs leading-relaxed"
                          >
                            <div className="font-bold text-[#E07A5F] mb-0.5">{item.label}</div>
                            <div className="text-[#5D4037]/90">{item.text}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </main>

        {/* ================= 底部固定導覽列 (5 Tabs) ================= */}
        <nav className="fixed bottom-0 left-0 right-0 z-40">
          <div className="max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-[#EFE8DF] px-1.5 py-2 flex items-center justify-around shadow-[0_-4px_20px_rgba(93,64,55,0.06)]">
            {[
              { id: 'itinerary', label: '行程', icon: Calendar },
              { id: 'planb', label: '備案', icon: Compass },
              { id: 'food', label: '美食', icon: Utensils },
              { id: 'shopping', label: '採買', icon: ShoppingBag },
              { id: 'info', label: '資訊', icon: Info }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all ${
                    isActive ? 'text-[#E07A5F] bg-[#FDFBF7]' : 'text-[#8D6E63] hover:text-[#5D4037]'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                  <span className={`text-[11px] mt-1 ${isActive ? 'font-bold' : 'font-medium'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* 隱藏橫向捲軸樣式 */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}