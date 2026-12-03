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
          ? 'text-[11px] px-2.5 py-1 bg-[#FDFBF7] text-[#E07A5F] border-[#E07A5F]/40 hover:bg-[#E07A5F] hover:text-white'
          : 'text-xs px-3 py-1.5 bg-[#FDFBF7] text-[#E07A5F] border-[#E07A5F]/50 hover:bg-[#E07A5F] hover:text-white shadow-xs'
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
    theme: '抵達名古屋＆輕鬆補給',
    summary: '搭 μ-SKY 直達飯店連通道，飯店樓下吃清甜烏龍麵、採買第一盒草莓。',
    items: [
      {
        time: '19:30–21:00',
        category: 'transit',
        title: '抵達中部國際機場 ＆ 入住飯店',
        location: '中部國際機場 → 名鐵特急 μ-SKY (28分) → Nagoya JR Gate Tower Hotel',
        mapQuery: 'Nagoya JR Gate Tower Hotel 名古屋',
        desc: '19:30 抵達機場，出關後走空橋至 Access Plaza 搭名鐵特急 μ-SKY 直達名鐵名古屋站，走連通道入住飯店。詳細購票與推車電梯動線請見【資訊】頁 μ-SKY 攻略。',
        badge: '直達免轉車',
        details: {
          note: '去程過海關時間難抓，建議現場售票機（有中文）買票或刷 IC 卡＋單買 450 日圓 μ-ticket；名鐵下車找電梯出中央/北改札口走連通道至 JR Gate Tower 15F 大廳。',
          backups: [
            { name: '中部國際機場（新特麗亞）', query: '中部国際空港 セントレア' }
          ]
        }
      },
      {
        time: '21:00–22:00',
        category: 'food',
        title: '晚餐：讃岐うどん 野らぼー',
        location: '飯店同棟 JR Gate Tower 12F（營業至 23:00）',
        mapQuery: '讃岐うどん 野らぼー 名古屋JRゲートタワー店',
        desc: '主打瀨戶內海小魚乾清甜高湯，不死鹹、溫熱讚岐烏龍麵對 2 歲幼兒非常好入口，吃完直接搭電梯回房休息。',
        badge: '親子友善',
        details: {
          note: '若想更快速解決，車站內也有翻桌極快的棊子麵備案。',
          backups: [
            { name: '備案：驛釜棊子麵 中央通店（營業至 22:00）', query: '驛釜きしめん 中央通り店 名古屋駅' }
          ]
        }
      },
      {
        time: '21:30–22:00',
        category: 'shop',
        title: '草莓 ＆ 隔天早餐補給',
        location: '成城石井 名古屋站廣小路口店（22:00 打烊）',
        mapQuery: '成城石井 名古屋駅広小路口店',
        desc: '趁 22:00 打烊前派一位大人下樓，買第一盒當季草莓、鮮奶、優格與隔天簡易早餐。',
        badge: '草莓補給'
      }
    ]
  },
  {
    id: 'day2',
    dayLabel: 'Day 2',
    dateLabel: '1/31 (日)',
    theme: '東山動植物園 ＋ 飛驒牛 ＋ 手羽先宵夜',
    summary: '園區平坦好推車，晚上享受獨立包廂飛驒牛，回飯店前再外帶手羽先當大人宵夜。',
    items: [
      {
        time: '08:00–09:30',
        category: 'food',
        title: '早餐：高島屋 1F 北區麵包外帶',
        location: "BOUL'ANGE 或 梅森凱瑟（07:30 營業）",
        mapQuery: "BOUL'ANGE ジェイアール名古屋タカシマヤ店",
        desc: '在房內悠閒吃完再出門，順便多買兩顆軟麵包當作推車防餓備糧。',
        details: {
          note: '兩間都在高島屋 1F 北區（櫻通口旁），下樓即達超省時。',
          backups: [
            { name: '梅森凱瑟 JR名古屋高島屋店', query: 'メゾンカイザー ジェイアール名古屋タカシマヤ店' }
          ]
        }
      },
      {
        time: '09:30–14:30',
        category: 'spot',
        title: '東山動植物園',
        location: '地鐵東山線直達「東山公園站」',
        mapQuery: '東山動植物園 名古屋',
        desc: '園區平坦寬敞好推車，2 歲小孩看動物最直覺有感。冬天若風大可穿插室內無尾熊館、北極熊與熱帶鳥類區避寒；午餐直接吃園內 ZOOASIS 美食區免排長隊。',
        badge: '推車友善',
        details: {
          note: '若遇雨天或寒流，可立即切換至【備案】分頁選擇週日有開的室內景點（如磁浮鐵道館、TOYOTA 產業技術紀念館）。',
          backups: [
            { name: '園內午餐：ZOOASIS 美食區', query: 'ZOOASIS 東山動植物園 名古屋' }
          ]
        }
      },
      {
        time: '15:00–16:30',
        category: 'rest',
        title: '推車午睡 ＆ 回程（或榮區咖啡）',
        location: '地鐵東山線回名站／榮區',
        mapQuery: '久屋大通公園 RAYARD Hisaya-odori Park 名古屋',
        desc: '小孩在回程推車上睡午覺。大人若有體力可在「榮站」下車喝杯咖啡，或往北走 5–8 分鐘順道先去買鵜鶘史努比娃娃。',
        badge: '午睡黃金時段',
        details: {
          note: '提前買鵜鶘史努比備案動線：榮站往北步行 5–8 分鐘即達 RAYARD Hisaya-odori Park 內的 PEANUTS Cafe 名古屋。',
          backups: [
            { name: 'PEANUTS Cafe 名古屋（鵜鶘史努比）', query: 'PEANUTS Cafe 名古屋 久屋大通公園' }
          ]
        }
      },
      {
        time: '17:30–19:30',
        category: 'food',
        title: '晚餐：燒肉 飛驒牛一頭家 馬喰一代 名古屋WEST',
        location: '離飯店步行約 5 分鐘',
        mapQuery: '飛騨牛一頭家 馬喰一代 名古屋WEST',
        desc: '務必提前線上預訂「獨立包廂」！免排隊且小孩坐得自在，大人也能安心大口享用頂級飛驒牛。',
        badge: '務必訂包廂',
        details: {
          note: '若 WEST 滿位，同在名站步行圈內的 EAST 分店同樣多為包廂座位。',
          backups: [
            { name: '備案：馬喰一代 名古屋EAST', query: '飛騨牛一頭家 馬喰一代 名古屋EAST' }
          ]
        }
      },
      {
        time: '20:00',
        category: 'food',
        title: '大人宵夜彩蛋：外帶名古屋手羽先',
        location: '名站周邊（世界的山將／ESCA 風來坊）',
        mapQuery: '世界の山ちゃん 名駅 名古屋',
        desc: '回飯店前順路外帶一盒手羽先，等小孩睡了當大人宵夜！喜歡重胡椒香氣選「世界的山將」，偏愛甘甜醬汁選「風來坊」。',
        badge: '大人宵夜',
        details: {
          note: '兩間名店在名站周邊都很容易外帶。',
          backups: [
            { name: '風來坊 ESCA 店（甜口外帶）', query: '風来坊 エスカ店 名古屋' }
          ]
        }
      }
    ]
  },
  {
    id: 'day3',
    dayLabel: 'Day 3',
    dateLabel: '2/1 (一)',
    theme: '熱田神宮 ＋ 大須老街 ＋ 鵜鶘史努比 ＋ 鰻魚飯',
    summary: '完美避開週一休館潮！大人重點平衡日，一次收集小倉吐司、大須名物與限定史努比。',
    items: [
      {
        time: '08:00–09:30',
        category: 'food',
        title: '早餐：Tsubame Bread & Milk 名駅店',
        location: '名站周邊（08:00 營業）',
        mapQuery: 'つばめパン&Milk 名駅店 名古屋',
        desc: '外帶超人氣「小倉紅豆吐司」與奶香鬆軟生吐司，大人解鎖名古屋喫茶名物，幼兒手撕生吐司吃超開心。',
        badge: '小倉紅豆吐司'
      },
      {
        time: '09:45–11:30',
        category: 'spot',
        title: '熱田神宮',
        location: '名鐵直達「神宮前站」（6 分鐘免轉車）',
        mapQuery: '熱田神宮 名古屋',
        desc: '感受古木參天的莊嚴氛圍，停留 1–1.5 小時最舒適。推車請沿參道兩側石板邊緣推行避開厚碎石，讓小孩短暫下來牽手找神雞、撿落葉。',
        badge: '週一照常開放'
      },
      {
        time: '11:30–13:00',
        category: 'food',
        title: '午餐：Atsuta nagAya',
        location: '神宮前站旁步行 1 分鐘',
        mapQuery: 'あつたnagAya 熱田神宮前 名古屋',
        desc: '木造新商場，提供全室內暖氣座位與平坦推車動線，輕鬆享用棊子麵與名古屋在地餐飲。',
        badge: '室內暖氣'
      },
      {
        time: '13:30–16:00',
        category: 'spot',
        title: '大須觀音 ＆ 大須商店街（名物巡禮＋午睡輪流逛）',
        location: '地鐵名城線直達「上前津站」（8 分鐘）',
        mapQuery: '大須商店街 名古屋',
        desc: '先看大須觀音大紅燈籠與鴿子，再進挑高拱廊遮冷風商店街！吃 KONPARU 炸蝦三明治、買「天むす千壽」天婦羅飯糰、試吃大須外郎糕（冰棒造型）與青蛙饅頭，逛「妙香園」買現焙焙茶與「MATO OBJECTS STORE」。',
        badge: '15:00 輪流放風',
        details: {
          note: '15:00 小孩推車午睡時，建議一人留在 1F 推車友善咖啡廳當基地，另一人輕裝快閃逛街再換手！',
          backups: [
            { name: '大須觀音', query: '大須観音 名古屋' },
            { name: 'KONPARU 大須本店（炸蝦三明治）', query: 'コンパル 大須本店 名古屋' },
            { name: '天むす千壽 大須本店（天婦羅飯糰）', query: '天むす千寿 大須 名古屋' },
            { name: '妙香園 大須總店（現焙焙茶）', query: '妙香園 本店 大須 名古屋' },
            { name: 'MATO OBJECTS STORE（職人選物）', query: 'MATO OBJECTS STORE 名古屋' },
            { name: '星巴克 大須萬松寺店（1F 推車基地）', query: 'スターバックス コーヒー 名古屋大須万松寺店' },
            { name: '大須外郎糕（大須ういろ）', query: '大須ういろ 本店 名古屋' },
            { name: '青柳總本家（青蛙饅頭）', query: '青柳総本家 大須本店 名古屋' }
          ]
        }
      },
      {
        time: '16:00–16:30',
        category: 'shop',
        title: '順路快閃買鵜鶘史努比娃娃',
        location: '上前津搭名城線 2 站 → 久屋大通站（PEANUTS Cafe 名古屋）',
        mapQuery: 'PEANUTS Cafe 名古屋 久屋大通公園',
        desc: '位於 RAYARD Hisaya-odori Park 內（中區丸之內 3-18-15），免內用直接逛周邊區買限定鵜鶘史努比娃娃！買完搭櫻通線 5 分鐘直達回名古屋站，完美零繞路。',
        badge: '零繞路迴圈'
      },
      {
        time: '17:30–19:00',
        category: 'food',
        title: '晚餐：ひつまぶし備長 大名古屋大廈 3F',
        location: '大名古屋大廈 3F（飯店地下道可達）',
        mapQuery: 'ひつまぶし備長 大名古屋ビルヂング店',
        desc: '關西風炭烤鰻魚飯三吃，空間寬敞且可提前預約，從飯店走地下道即可到達不怕冷。',
        badge: '可預約',
        details: {
          note: '若備長客滿，名站周邊還有兩間優質鰻魚飯備案：',
          backups: [
            { name: '備案：稻生鰻魚飯（ESCA 地下街）', query: 'ひつまぶし稲生 エスカ店 名古屋' },
            { name: '備案：Maruya Honten（JR 名古屋站內）', query: 'まるや本店 JR名古屋駅店' }
          ]
        }
      }
    ]
  },
  {
    id: 'day4',
    dayLabel: 'Day 4',
    dateLabel: '2/2 (二)',
    theme: '必去重點！名古屋港水族館（平日場）',
    summary: '週二人潮少很多！上午北館看虎鯨海豚、下午南館看沙丁魚龍捲風，晚上彈性三選一。',
    items: [
      {
        time: '08:00–09:30',
        category: 'food',
        title: '早餐：高島屋 1F 麵包或驛釜棊子麵',
        location: '高島屋 1F / JR 名古屋站內（07:00 開門）',
        mapQuery: '驛釜きしめん 中央通り店 名古屋駅',
        desc: '在房內吃麵包或到車站吃碗熱呼呼的棊子麵，09:30 從容出門。'
      },
      {
        time: '10:00–14:30',
        category: 'spot',
        title: '名古屋港水族館',
        location: '地鐵名港線「名古屋港站」電梯出站走 5 分鐘',
        mapQuery: '名古屋港水族館',
        desc: '入館先拍四大表演時刻表！上午主攻北館（虎鯨、白鯨、3F 海豚表演務必加穿防風外套）；下午慢逛南館（沙丁魚龍捲風僅 5 分鐘必提早卡位、海龜、企鵝）。',
        badge: '3 歲以下免費',
        details: {
          note: '午餐可吃南館 2F Arribada / 3F TORTOISE 最省事，或蓋「再入館透明章」步行 3 分鐘至旁邊 JETTY 美食街。完整 mamaro 育兒室與電梯秘訣請見【資訊】分頁！',
          backups: [
            { name: '旁邊午餐：JETTY 美食街', query: 'JETTY ジェティ 名古屋港' }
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
        time: '17:30–18:45',
        category: 'food',
        title: '晚餐（彈性三選一：棊子麵／親子丼／丸八食堂）',
        location: 'ESCA 地下街 或 Lucent Tower B1F',
        mapQuery: 'きしめんよしだ エスカ店 名古屋',
        desc: '依當天想吃麵還是吃飯自由選：選項 A「吉田きし麵」清淡柴魚高湯；選項 B「鳥開總本家」滑嫩交趾雞親子丼（幼兒接受度超高）；選項 C「名古屋丸八食堂」一次吃到矢場味噌豬排＋鳥開親子丼＋鰻魚飯，美食街氛圍免排隊！',
        badge: '彈性三選一',
        details: {
          note: '三間都在名站地下通道直達範圍內，完全不用吹風！',
          backups: [
            { name: '選項 B：鳥開總本家（ESCA 親子丼）', query: '鳥開総本家 名駅エスカ店 名古屋' },
            { name: '選項 C：名古屋丸八食堂（Lucent Tower B1F）', query: '名古屋めし食堂 丸八 ルーセントタワー' }
          ]
        }
      }
    ]
  },
  {
    id: 'day5',
    dayLabel: 'Day 5',
    dateLabel: '2/3 (三)',
    theme: '則武之森 ＆ AEON MALL 放鬆日 ＋ 小雞布丁 ＋ 最後掃貨',
    summary: '不搭地鐵轉車！紅磚草皮放電、巨型書牆與龍貓瓷器，傍晚 20:00 前完成茅乃舍與伴手禮掃貨。',
    items: [
      {
        time: '10:00–14:30',
        category: 'spot',
        title: '則武之森 ＆ AEON MALL Nagoya Noritake Garden',
        location: '飯店步行 12 分鐘（或計程車 5 分鐘）',
        mapQuery: 'イオンモール Nagoya Noritake Garden 名古屋',
        desc: '【則武之森】免費歐風紅磚花園、煙囪大草皮讓 2 歲小孩安全跑跳，大人必逛 Noritake 瓷器店（有吉卜力聯名龍貓瓷器！），亦可付費 500 日圓參觀工藝中心。【AEON MALL】1F–2F TSUTAYA 鏡面大書牆（注意階梯禁拍）與 2F 寬敞童書繪本區；3F Namco 遊樂場（夾零食機與幼兒小車）＋ FOOD FOREST 美食街（低矮兒童座位區與觀景露台）；1F 212 KITCHEN STORE、3COINS+plus、Seria。',
        badge: '大人小孩雙滿足',
        details: {
          note: '彈性加碼：若小孩精神很好，步行 3 分鐘即達「TOYOTA 產業技術紀念館」（週三有開），看實際運轉的大型織布機與汽車！',
          backups: [
            { name: '則武之森（紅磚花園＆龍貓瓷器）', query: 'ノリタケの森 名古屋' },
            { name: 'TSUTAYA BOOKSTORE 則武新町', query: 'TSUTAYA BOOKSTORE 則武新町 名古屋' },
            { name: '彈性加碼：TOYOTA 產業技術紀念館', query: 'トヨタ産業技術記念館 名古屋' }
          ]
        }
      },
      {
        time: '15:00–16:00',
        category: 'shop',
        title: 'AEON STYLE 超市掃貨 → 推車午睡回名站',
        location: 'AEON MALL 1F 超市',
        mapQuery: 'イオンスタイル名古屋則武',
        desc: '買高 CP 值大盒草莓與愛知在地點心「鬼饅頭」，接著慢慢推車回名站，剛好接上小孩午睡時間。',
        badge: '大盒草莓'
      },
      {
        time: '16:00–17:30',
        category: 'shop',
        title: '小雞布丁下午茶 ＆ 高島屋最後掃貨',
        location: 'ぴよりんvillage / 高島屋 B2F–11F / Gate Tower 6F',
        mapQuery: 'ぴよりんvillage 名古屋駅',
        desc: '【下午茶】提前 2 週預約 1F 推車友善的「ぴよりんvillage」，或用官網「スマートぴよ約」預訂「ぴよりんshop」外帶 Piyorin 小雞布丁蛋糕回房吃。【最後掃貨】務必 20:00 打烊前買齊：高島屋 B1F 茅乃舍（今晚收進托運行李！）、地雷也天婦羅飯糰、大須外郎糕＆青蛙饅頭禮盒、B2F 精品草莓、5F–11F HANDS 廚具、Gate Tower 6F 中川政七商店。',
        badge: '⚠️ 20:00 打烊前',
        details: {
          note: 'Day 6 早上 09:15 就要去搭車，但高島屋 10:00 才開門！茅乃舍高湯包與玻璃瓶調味料務必今晚買完打包。',
          backups: [
            { name: 'ぴよりんshop（外帶店・廣小路口）', query: 'ぴよりんshop 名古屋駅' },
            { name: 'JR 名古屋高島屋（B2F–11F）', query: 'ジェイアール名古屋タカシマヤ' },
            { name: 'Gate Tower Mall（6F 中川政七商店）', query: 'タカシマヤ ゲートタワーモール 名古屋' }
          ]
        }
      },
      {
        time: '17:30–18:45',
        category: 'food',
        title: '晚餐：JR Gate Tower 12F–13F 餐廳街',
        location: '飯店同棟 12F–13F',
        mapQuery: 'JRゲートタワー レストラン街 名古屋',
        desc: '輕鬆挑選日式定食或回訪野らぼー讚岐烏龍麵，吃完直接搭電梯回房整理行李。'
      }
    ]
  },
  {
    id: 'day6',
    dayLabel: 'Day 6',
    dateLabel: '2/4 (四)',
    theme: '悠閒收尾、搭 μ-SKY 去機場',
    summary: '不排觀光行程，房內吃天婦羅飯糰與最後一盒草莓，認明 4 號月台藍色標示搭車。',
    items: [
      {
        time: '08:00–09:15',
        category: 'food',
        title: '房內早餐 ＆ 退房',
        location: 'Nagoya JR Gate Tower Hotel',
        mapQuery: 'Nagoya JR Gate Tower Hotel 名古屋',
        desc: '在房間悠閒享用麵包、前晚買的天婦羅飯糰與最後一盒草莓，從容整理退房。'
      },
      {
        time: '09:15–09:50',
        category: 'transit',
        title: '搭名鐵 μ-SKY 前往機場',
        location: '名鐵名古屋站「4 號月台」藍色標示 → 中部國際機場',
        mapQuery: '名鉄名古屋駅',
        desc: '建議提前線上預約 450 日圓 μ-ticket（免換票），當天刷 IC 卡進站，務必認明「4 號月台」與電子看板藍色標示，約 09:50 抵機場（起飛前 2 小時）。',
        badge: '4 號月台・藍色標示'
      },
      {
        time: '10:00–12:05',
        category: 'shop',
        title: '報到托運 ＆ 機場買蝦仙貝',
        location: '中部國際機場 第一航廈 4F「蝦仙貝之里」→ 候機',
        mapQuery: 'えびせんべいの里 セントレア店 中部国際空港',
        desc: '完成報到與行李托運後，至第一航廈 4F 採買「蝦仙貝之里」伴手禮，過海關候機，12:05 順利起飛。'
      }
    ]
  }
];

// ============================================================================
// 資料區塊 2：美食清單 (FOOD_DATA)
// ============================================================================
const FOOD_CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'bakery', label: '🥖 外帶麵包' },
  { id: 'udon', label: '🍜 親子烏龍麵' },
  { id: 'meat', label: '🥩 飛驒牛＆鰻魚飯' },
  { id: 'nagoya', label: '🍤 名古屋名物＆宵夜' },
  { id: 'osu', label: '🍡 大須小吃＆咖啡' },
  { id: 'strawberry', label: '🍓 買草莓' }
];

const FOOD_ITEMS = [
  // 外帶麵包
  {
    category: 'bakery',
    name: "BOUL'ANGE JR名古屋高島屋店",
    location: '高島屋 1F 北區（櫻通口旁）',
    hours: '07:30 起營業',
    desc: '可頌、丹麥麵包與軟質餐包水準極高，離飯店最近，適合當早餐與推車防餓備糧。',
    tag: '07:30 開門',
    mapQuery: "BOUL'ANGE ジェイアール名古屋タカシマヤ店"
  },
  {
    category: 'bakery',
    name: '梅森凱瑟（Maison Kayser）JR名古屋高島屋店',
    location: '高島屋 1F 北區',
    hours: '07:30 起營業',
    desc: '法式吐司與小圓麵包紮實香甜，切小塊給 2 歲小孩當推車點心非常方便。',
    tag: '07:30 開門',
    mapQuery: 'メゾンカイザー ジェイアール名古屋タカシマヤ店'
  },
  {
    category: 'bakery',
    name: 'Tsubame Bread & Milk 名駅店',
    location: '名站周邊',
    hours: '08:00 起營業',
    desc: '超人氣生吐司專賣店！必買「小倉紅豆吐司」與免烤就極度鬆軟的奶香生吐司。',
    tag: '生吐司＆小倉吐司',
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
    location: 'JR Gate Tower 12F（飯店同棟）',
    hours: '營業至 23:00',
    desc: '清澈甘甜的瀨戶內海小魚乾高湯，不死鹹，大人可搭配天婦羅，吃完秒搭電梯回房。',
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
    location: 'JR 名古屋站內中央通',
    hours: '07:00–22:00',
    desc: '點餐快速、翻桌率極高，最適合當彈性早餐或不想等太久的晚餐備案。',
    tag: '快速滑順',
    mapQuery: '驛釜きしめん 中央通り店 名古屋駅'
  },
  // 飛驒牛＆鰻魚飯
  {
    category: 'meat',
    name: '馬喰一代 名古屋WEST',
    location: '名站步行約 5 分鐘',
    hours: '建議提前線上預訂包廂',
    desc: '飛驒牛一頭家名店！獨立包廂寬敞免排隊，2 歲小孩坐得自在、大人安心吃肉。',
    tag: '獨立包廂',
    mapQuery: '飛騨牛一頭家 馬喰一代 名古屋WEST'
  },
  {
    category: 'meat',
    name: '馬喰一代 名古屋EAST',
    location: '名站周邊步行圈',
    hours: '建議提前線上預訂包廂',
    desc: '同為多包廂配置的飛驒牛名店，可與 WEST 視訂位狀況擇一預約。',
    tag: '包廂備案',
    mapQuery: '飛騨牛一頭家 馬喰一代 名古屋EAST'
  },
  {
    category: 'meat',
    name: 'ひつまぶし備長 大名古屋大廈店',
    location: '大名古屋大廈 3F（飯店地下道可達）',
    hours: '可預約・建議 17:30 前入座',
    desc: '關西風直接炭火烤製，外酥內嫩、空間舒適，走地下道免吹風。',
    tag: '可預約',
    mapQuery: 'ひつまぶし備長 大名古屋ビルヂング店'
  },
  {
    category: 'meat',
    name: '稻生鰻魚飯（ひつまぶし稲生）ESCA 店',
    location: 'ESCA 地下街',
    hours: '可預約・翻桌快',
    desc: '備有中英文菜單、離飯店近，不想排長隊的優質鰻魚飯選擇。',
    tag: '翻桌快',
    mapQuery: 'ひつまぶし稲生 エスカ店 名古屋'
  },
  {
    category: 'meat',
    name: 'Maruya Honten（まるや本店）名站店',
    location: 'JR 名古屋站內美食街',
    hours: '建議避開尖峰時段',
    desc: '車站內直結最省力，老字號炭烤鰻魚飯名店。',
    tag: '車站直結',
    mapQuery: 'まるや本店 JR名古屋駅店'
  },
  // 名古屋名物＆宵夜
  {
    category: 'nagoya',
    name: '矢場豬排（矢場とん）',
    location: 'ESCA 地下街 / 高島屋 B1F（外帶）',
    hours: '高島屋 B1F 營業至 20:00',
    desc: '招牌八丁味噌豬排！分食給小孩可請店家「醬汁另外放」，或直接在高島屋 B1F 外帶便當回房吃免排隊。',
    tag: '味噌豬排',
    mapQuery: '矢場とん 名古屋駅エスカ店'
  },
  {
    category: 'nagoya',
    name: '名古屋丸八食堂',
    location: 'Lucent Tower B1F（地下道直達）',
    hours: '美食街氛圍・免排長隊',
    desc: '一次集結矢場味噌豬排、鳥開親子丼與鰻魚飯！全家想吃不同東西時的神救援。',
    tag: '一次吃三家名店',
    mapQuery: '名古屋めし食堂 丸八 ルーセントタワー'
  },
  {
    category: 'nagoya',
    name: '鳥開總本家（ESCA 店）',
    location: 'ESCA 地下街',
    hours: '翻桌快・親子友善',
    desc: '名古屋交趾雞親子丼，蛋液滑嫩、雞肉軟彈，是 2 歲幼兒接受度最高的在地主食。',
    tag: '交趾雞親子丼',
    mapQuery: '鳥開総本家 名駅エスカ店 名古屋'
  },
  {
    category: 'nagoya',
    name: '風來坊手羽先（ESCA 店）',
    location: 'ESCA 地下街',
    hours: '適合晚間外帶回房',
    desc: '名古屋炸雞翅元祖之一，口味偏甘甜、胡椒味較溫和，外帶回飯店當宵夜超方便。',
    tag: '甜口手羽先',
    mapQuery: '風来坊 エスカ店 名古屋'
  },
  {
    category: 'nagoya',
    name: '世界的山將手羽先（名站周邊）',
    location: '名站周邊多家分店',
    hours: '適合晚間外帶回房',
    desc: '招牌白胡椒香氣濃厚、非常下酒，推薦 Day 2 吃完燒肉順路外帶一盒當大人宵夜。',
    tag: '重胡椒手羽先',
    mapQuery: '世界の山ちゃん 名駅 名古屋'
  },
  {
    category: 'nagoya',
    name: '地雷也 天婦羅飯糰',
    location: 'JR 名古屋高島屋 B1F',
    hours: '10:00–20:00',
    desc: '一口大小三角飯糰包進現炸蝦天婦羅，冷掉依然好吃！適合 Day 5 傍晚買來當隔天早餐或機場備糧。',
    tag: '冷掉也好吃',
    mapQuery: '地雷也 ジェイアール名古屋タカシマヤ'
  },
  {
    category: 'nagoya',
    name: 'KONPARU（コンパル）名站 Sunroad 店',
    location: '名站 Sunroad 地下街',
    hours: '08:00 起營業・可外帶',
    desc: '招牌「炸蝦三明治」夾三隻現炸大蝦與高麗菜絲，早上 8 點就能外帶回飯店當早餐！',
    tag: '可外帶炸蝦三明治',
    mapQuery: 'コンパル サンロード店 名古屋駅'
  },
  {
    category: 'nagoya',
    name: 'ぴよりんvillage / ぴよりんshop（小雞布丁蛋糕）',
    location: 'JR 名古屋站中央通（village）/ 廣小路口（shop）',
    hours: '外帶出爐：9 / 12 / 15 / 18 點',
    desc: '2026/6 新開幕的 village 1F 座位推車友善（可提前 2 週線上預約內用）；外帶 shop 可提前 4 天用官網「スマートぴよ約」預訂免排隊！',
    tag: '必預約小雞布丁',
    mapQuery: 'ぴよりんvillage 名古屋駅'
  },
  {
    category: 'nagoya',
    name: '大須ういろ ＆ 青柳總本家',
    location: '高島屋 B1F / ESCA 地下街',
    hours: '高島屋 10:00–20:00',
    desc: '軟 Q 米香的冰棒造型「外郎糕棒」與超可愛手工「青蛙饅頭」，大須試吃喜歡後可於 Day 5 在高島屋 B1F 掃禮盒。',
    tag: '經典和菓子',
    mapQuery: '大須ういろ ジェイアール名古屋タカシマヤ'
  },
  // 大須小吃＆咖啡
  {
    category: 'osu',
    name: 'KONPARU（コンパル）大須本店',
    location: '大須商店街',
    hours: '名古屋老字號喫茶店',
    desc: '現炸熱呼呼「炸蝦三明治（エビフライサンド）」本尊！逛街當下午茶分食最滿足。',
    tag: '炸蝦三明治',
    mapQuery: 'コンパル 大須本店 名古屋'
  },
  {
    category: 'osu',
    name: '天むす千壽 大須本店',
    location: '大須商店街',
    hours: '天婦羅飯糰元祖名店',
    desc: '現做一口蝦天婦羅飯糰，適合買一盒當大須散步或推車防餓點心。',
    tag: '天婦羅飯糰',
    mapQuery: '天むす千寿 大須 名古屋'
  },
  {
    category: 'osu',
    name: '新雀本店（炭火現烤糰子）',
    location: '大須商店街',
    hours: '約 13:00 開門（需站店旁吃）',
    desc: '超過 50 年老店，只賣醬油與黃豆粉兩種口味，炭火現烤熱呼呼軟糯銅板價。',
    tag: '冬季暖胃',
    mapQuery: '新雀本店 大須 名古屋'
  },
  {
    category: 'osu',
    name: '鯛福茶庵 八代目澤屋',
    location: '大須商店街',
    hours: '傳統薄皮鯛魚燒',
    desc: '傳承八代的薄皮鯛魚燒，外皮酥香、紅豆餡飽滿不甜膩。',
    tag: '薄皮鯛魚燒',
    mapQuery: '鯛福茶庵 八代目澤屋 大須 名古屋'
  },
  {
    category: 'osu',
    name: '妙香園 大須總店（現焙焙茶）',
    location: '大須商店街',
    hours: '百年日本茶老舖',
    desc: '門口就能聞到現炒厚實焙茶香，不苦澀，現場喝一杯＋買茶葉回家超療癒。',
    tag: '必買焙茶',
    mapQuery: '妙香園 本店 大須 名古屋'
  },
  {
    category: 'osu',
    name: '星巴克 名古屋大須萬松寺店',
    location: '大須商店街入口（萬松寺通）',
    hours: '1F 平面無階梯・推車友善',
    desc: '1F 空間寬敞，最適合當 15:00 小孩午睡時，大人停泊顧推車、輪流逛街的基地。',
    tag: '1F 推車基地',
    mapQuery: 'スターバックス コーヒー 名古屋大須万松寺店'
  },
  {
    category: 'osu',
    name: '客美多咖啡（Komeda）大須周邊分店',
    location: '大須商圈',
    hours: '14:00–16:00 離峰最舒適',
    desc: '可點招牌「小倉紅豆吐司」配熱咖啡，離峰時段推車好停放、氣氛安靜。',
    tag: '小倉吐司・推車基地',
    mapQuery: 'コメダ珈琲店 大須 名古屋'
  },
  {
    category: 'osu',
    name: "The Y's Cafe",
    location: '大須商圈內',
    hours: '1F 寬敞風格咖啡廳',
    desc: '對嬰兒推車與親子客群非常友善，比連鎖店更有旅遊度假感。',
    tag: '1F 親子友善',
    mapQuery: "The Y's Cafe 大須 名古屋"
  },
  // 買草莓
  {
    category: 'strawberry',
    name: 'JR 名古屋高島屋 B2F 生鮮蔬果區',
    location: '飯店正樓下 B2F',
    hours: '10:00–20:00',
    desc: '品質最頂級！1 月底–2 月初盛產季可買到 とちあいか、あまりん、あまおう 等精品草莓。',
    tag: '精品草莓',
    mapQuery: 'ジェイアール名古屋タカシマヤ'
  },
  {
    category: 'strawberry',
    name: '成城石井 名古屋站廣小路口店',
    location: '名古屋站廣小路口',
    hours: '營業至 22:00',
    desc: '晚間回飯店前最方便的補給點，草莓、牛奶、優格一次買齊。',
    tag: '晚間補貨',
    mapQuery: '成城石井 名古屋駅広小路口店'
  },
  {
    category: 'strawberry',
    name: 'AEON STYLE Nagoya Noritake（1F 超市）',
    location: 'AEON MALL 1F（Day 5 行程內）',
    hours: '大型超市・價格親民',
    desc: '高 CP 值大盒草莓份量選擇多，Day 5 逛完剛好買回飯店吃個過癮！',
    tag: '高 CP 值大盒',
    mapQuery: 'イオンスタイル名古屋則武'
  }
];

// ============================================================================
// 資料區塊 3：備案區 (PLAN_B_DATA) — 不逛百貨專區 ＋ 不排隊美食快速備案
// ============================================================================
const PLAN_B_DAYS = [
  { id: 'any', label: '不限' },
  { id: 'sat', label: '六 1/30' },
  { id: 'sun', label: '日 1/31' },
  { id: 'mon', label: '一 2/1' },
  { id: 'tue', label: '二 2/2' },
  { id: 'wed', label: '三 2/3' },
  { id: 'thu', label: '四 2/4' }
];

const PLAN_B_SCENARIOS = [
  { id: 'all', label: '全部備案' },
  { id: 'indoor', label: '🏠 雨天冷風室內' },
  { id: 'kids', label: '🚂 幼兒放電' },
  { id: 'adult', label: '🏯 大人文化散步' },
  { id: 'food_backup', label: '🍜 不排隊美食備案' }
];

const PLAN_B_SPOTS = [
  {
    id: 'pb1',
    type: 'spot',
    name: '磁浮鐵道館（リニア・鉄道館）',
    scenarios: ['indoor', 'kids'],
    closedDays: ['tue'],
    closedText: '週二休館（週一有開）',
    transit: '青波線直達 24 分至「金城埠頭站」',
    desc: '全室內暖氣充足！近距離看巨大新幹線與蒸氣火車，館內有學齡前幼兒專屬遊戲區安全放電，完全不用逛百貨。',
    mapQuery: 'リニア・鉄道館 名古屋'
  },
  {
    id: 'pb2',
    type: 'spot',
    name: 'TOYOTA 產業技術紀念館',
    scenarios: ['indoor', 'kids'],
    closedDays: ['mon'],
    closedText: '週一休館',
    transit: '離則武步行 3 分／名站搭計程車 5 分',
    desc: '全室內超近神點！現場運轉的大型織布機與造車機械手臂，2 歲小孩會看得目不轉睛，大人也超有收穫。',
    mapQuery: 'トヨタ産業技術記念館 名古屋'
  },
  {
    id: 'pb3',
    type: 'spot',
    name: '名古屋城 ＆ 本丸御殿',
    scenarios: ['adult'],
    closedDays: [],
    closedText: '全年無休（週一也開放）',
    transit: '地鐵名城線「名古屋城站」',
    desc: '想看古城又不想爬犬山城陡梯的最佳解！金碧輝煌的「本丸御殿」全室內暖氣，園區平緩好推車。',
    mapQuery: '名古屋城 本丸御殿'
  },
  {
    id: 'pb4',
    type: 'spot',
    name: '名古屋市科學館',
    scenarios: ['indoor'],
    closedDays: ['mon'],
    closedText: '週一休館',
    transit: '地鐵東山線 1 站至「伏見站」',
    desc: '離名站僅 1 站的全室內大型展館，擁有世界級巨型球體天文館與豐富光影互動展區，下雨寒流首選。',
    mapQuery: '名古屋市科学館'
  },
  {
    id: 'pb5',
    type: 'spot',
    name: '四間道老街（Shikemichi）',
    scenarios: ['adult'],
    closedDays: [],
    closedText: '全年無休（街道無休）',
    transit: '離名站步行約 10 分鐘',
    desc: '零百貨人潮！保留江戶時期白壁倉庫群的靜謐老街，超適合小孩在推車睡午覺時，大人安靜散步拍照喝咖啡。',
    mapQuery: '四間道 名古屋'
  },
  {
    id: 'pb6',
    type: 'spot',
    name: '德川園',
    scenarios: ['adult'],
    closedDays: ['mon'],
    closedText: '週一休館',
    transit: 'JR 大曾根站步行 10 分或觀光巴士',
    desc: '日式池泉迴游庭園，遠離逛街喧囂、冬天賞景配熱抹茶極具質感。',
    mapQuery: '徳川園 名古屋'
  },
  {
    id: 'pb7',
    type: 'spot',
    name: 'BorneLund 遊戲場（あそびのせかい）',
    scenarios: ['indoor', 'kids'],
    closedDays: [],
    closedText: '全年無休（10:00–17:00）',
    transit: '飯店同棟 Gate Tower Mall 7F！',
    desc: '最懶人幼兒放電急救站！突然下雨、寒流或小孩電力爆表時，直接搭電梯下樓 30 秒解決危機。',
    mapQuery: 'ボーネルンド あそびのせかい タカシマヤ ゲートタワーモール店'
  },
  {
    id: 'pb8',
    type: 'spot',
    name: 'TSUTAYA BOOKSTORE 則武新町',
    scenarios: ['indoor', 'adult'],
    closedDays: [],
    closedText: '全年無休',
    transit: '名站步行 12 分鐘或計程車 5 分',
    desc: '不用逛街的暖氣好去處！壯觀鏡面巨型書牆搭配 2F 寬敞童書繪本區與咖啡座位，輕鬆度過愜意午後。',
    mapQuery: 'TSUTAYA BOOKSTORE 則武新町 名古屋'
  }
];

const FOOD_BACKUP_CARDS = [
  {
    id: 'fb1',
    name: '名古屋丸八食堂（Lucent Tower B1F）',
    badge: '美食街免排隊',
    desc: '地下通道直達！一次吃到矢場味噌豬排＋鳥開親子丼＋鰻魚飯，全家不用遷就單一餐廳。',
    mapQuery: '名古屋めし食堂 丸八 ルーセントタワー'
  },
  {
    id: 'fb2',
    name: '鳥開總本家（ESCA 地下街）',
    badge: '翻桌快・幼兒愛',
    desc: '滑嫩名古屋交趾雞親子丼，出餐快、不辣不死鹹，2 歲小孩接受度最高。',
    mapQuery: '鳥開総本家 名駅エスカ店 名古屋'
  },
  {
    id: 'fb3',
    name: '矢場豬排 高島屋 B1F 外帶',
    badge: '零排隊帶回房',
    desc: '不想排內用長隊？直接到飯店正樓下高島屋 B1F 外帶豬排便當回房吹暖氣吃。',
    mapQuery: '矢場とん ジェイアール名古屋タカシマヤ'
  },
  {
    id: 'fb4',
    name: 'KONPARU 名站 Sunroad 店',
    badge: '08:00 可外帶',
    desc: '招牌現炸三隻大蝦三明治，早上 8 點起就能外帶回飯店當早餐或移動備糧。',
    mapQuery: 'コンパル サンロード店 名古屋駅'
  },
  {
    id: 'fb5',
    name: '驛釜棊子麵 中央通店',
    badge: '07:00–22:00',
    desc: 'JR 名古屋站內翻桌神速，清淡柴魚高湯寬扁麵，臨時餓肚子隨時可吃。',
    mapQuery: '驛釜きしめん 中央通り店 名古屋駅'
  },
  {
    id: 'fb6',
    name: '風來坊 ／ 世界的山將（手羽先外帶）',
    badge: '宵夜急救',
    desc: '小孩早睡沒關係，外帶一盒名古屋手羽先回房配飲料，大人一樣過癮。',
    mapQuery: '風来坊 エスカ店 名古屋'
  }
];

// ============================================================================
// 資料區塊 4：採買清單與樓層導覽 (SHOPPING_DATA)
// ============================================================================
const INITIAL_SHOPPING_ITEMS = [
  { id: 'shop-1', tag: '限定雜貨', title: '鵜鶘史努比娃娃', note: 'PEANUTS Cafe 名古屋（久屋大通公園・Day 3 順路買）', mapQuery: 'PEANUTS Cafe 名古屋 久屋大通公園' },
  { id: 'shop-2', tag: '日本茶', title: '妙香園 現焙焙茶（ほうじ茶）', note: '大須總店百年老舖，香氣厚實不苦澀', mapQuery: '妙香園 本店 大須 名古屋' },
  { id: 'shop-3', tag: '必買調味', title: '茅乃舍 高湯包 ＆ 醬油', note: '⚠️ 高島屋 B1F｜務必 Day 5 晚上 20:00 前買完打包進托運行李！', mapQuery: '茅乃舎 ジェイアール名古屋タカシマヤ店' },
  { id: 'shop-4', tag: '日本廚具', title: '柳宗理 / 富士琺瑯 / 燕三條廚具', note: 'HANDS 名古屋店（高島屋 5F–11F，可退稅；另有貝印、龜之子刷）', mapQuery: 'ハンズ名古屋店 ジェイアール名古屋タカシマヤ' },
  { id: 'shop-5', tag: '生活雜貨', title: '中川政七商店 蚊帳抹布', note: 'Gate Tower Mall 6F（飯店同棟）', mapQuery: '中川政七商店 タカシマヤ ゲートタワーモール' },
  { id: 'shop-6', tag: '伴手禮', title: '大須外郎糕棒 ＆ 青蛙饅頭', note: '大須試吃後可於 Day 5 在高島屋 B1F 掃禮盒', mapQuery: '大須ういろ 本店 名古屋' },
  { id: 'shop-7', tag: '點心備糧', title: '天婦羅飯糰（千壽 / 地雷也）', note: '大須千壽現吃／高島屋 B1F 地雷也買回當隔天早餐', mapQuery: '地雷也 ジェイアール名古屋タカシマヤ' },
  { id: 'shop-8', tag: '預約甜點', title: 'Piyorin 小雞布丁蛋糕', note: 'ぴよりんvillage（提前 2 週預約）或 shop（提前 4 天スマートぴよ約）', mapQuery: 'ぴよりんvillage 名古屋駅' },
  { id: 'shop-9', tag: '機場伴手禮', title: '蝦仙貝之里（えびせんべいの里）', note: 'Day 6 中部國際機場 第一航廈 4F', mapQuery: 'えびせんべいの里 セントレア店 中部国際空港' },
  { id: 'shop-10', tag: '生鮮水果', title: '當季草莓（とちあいか / あまりん / あまおう）', note: '高島屋 B2F 精品 / 成城石井 / AEON STYLE 1F 大盒', mapQuery: 'ジェイアール名古屋タカシマヤ' },
  { id: 'shop-11', tag: '聯名瓷器', title: 'Noritake 吉卜力龍貓瓷器', note: '則武之森 Noritake 瓷器商店（Day 5 行程內）', mapQuery: 'ノリタケの森 名古屋' }
];

const FLOOR_GUIDES = [
  {
    mall: 'JR 名古屋高島屋',
    sub: '飯店直結・由低樓層 B2F 往上逛',
    mapQuery: 'ジェイアール名古屋タカシマヤ',
    floors: [
      { floor: 'B2F', name: '生鮮蔬果區', desc: '當季精品草莓（とちあいか、あまりん、あまおう 等）' },
      { floor: 'B1F', name: '茅乃舍 / 地雷也 / 矢場豬排外帶 / 大須外郎糕 / 青柳總本家', desc: '⚠️ 20:00 打烊！茅乃舍與伴手禮務必 Day 5 晚上前買完', highlight: true },
      { floor: '1F', name: '北區麵包專區', desc: "BOUL'ANGE、梅森凱瑟（07:30 起營業）" },
      { floor: '5F–11F', name: 'HANDS 廚具雜貨（可退稅）', desc: '柳宗理、富士琺瑯、燕三條、貝印、龜之子刷一次掃齊' }
    ]
  },
  {
    mall: 'JR Gate Tower Mall（飯店同棟）',
    sub: '搭電梯直達・由低樓層往上',
    mapQuery: 'タカシマヤ ゲートタワーモール 名古屋',
    floors: [
      { floor: '6F', name: '中川政七商店', desc: '奈良蚊帳抹布、日本製居家與廚房小物' },
      { floor: '7F', name: 'BorneLund 遊戲場 ＆ 童裝', desc: '最懶人幼兒室內放電點（10:00–17:00）' },
      { floor: '12F–13F', name: '餐廳街', desc: '讃岐うどん 野らぼー（營業至 23:00）與多家親子餐廳' },
      { floor: '15F', name: 'JR Gate Tower Hotel 大廳', desc: '下榻飯店大廳，買重物隨時搭電梯回房放' }
    ]
  },
  {
    mall: 'AEON MALL Nagoya Noritake Garden',
    sub: 'Day 5 行程內・由低樓層往上',
    mapQuery: 'イオンモール Nagoya Noritake Garden 名古屋',
    floors: [
      { floor: '1F', name: 'AEON STYLE 超市 / 212 KITCHEN STORE / TSUTAYA 書牆下層', desc: '高 CP 值大盒草莓、高顏值廚具雜貨、鬼饅頭' },
      { floor: '2F', name: 'TSUTAYA 童書區 / 3COINS+plus / Seria', desc: '寬敞兒童繪本區（注意書牆階梯禁拍）與日系平價雜貨' },
      { floor: '3F', name: 'FOOD FOREST 美食街 / Namco 遊樂場 / 滿天 NAGOYA 天象儀', desc: '專屬低矮兒童座位區、觀景露台、夾零食機與幼兒小車' }
    ]
  }
];

// ============================================================================
// 資料區塊 5：資訊手風琴 (INFO_SECTIONS) — μ-SKY 置頂預設展開
// ============================================================================
const INFO_SECTIONS = [
  {
    id: 'musky',
    icon: '🚆',
    title: '名鐵 μ-SKY 搭乘全攻略與注意事項',
    highlight: true,
    items: [
      {
        label: '票價結構（兩張票概念）',
        text: '成人單程 1,430 日圓 ＝ 基本乘車券 980 日圓 ＋ 特別車票 μ-ticket 450 日圓；未滿 6 歲幼兒不佔位免費。全車指定席、每節車廂皆有專屬大型行李架，最快 28 分鐘直達名鐵名古屋站。'
      },
      {
        label: '去程買票（現場買最彈性）',
        text: '19:30 抵機場過海關時間難抓，出關後走空橋至 Access Plaza 名鐵售票機（有中文介面）買「單程票＋μ-ticket」，或直接刷 Suica / ICOCA 進站＋機台單買 450 日圓 μ-ticket。'
      },
      {
        label: '回程買票（線上預約免排隊）',
        text: '2/4 早上 09:15 時間固定，建議透過「名鐵特別車票無票服務（名鉄ネット予約）」非會員線上刷卡預訂 450 日圓 μ-ticket（免換票，查票出示手機畫面），當天刷 IC 卡付 980 日圓進站即可。'
      },
      {
        label: '推車動線：機場 → 飯店',
        text: '名鐵名古屋站月台較窄且班次密集，下車請找電梯上樓出「中央改札口」或「北改札口」，走連通道步行約 5–7 分鐘即達 JR Gate Tower Hotel（搭電梯上 15F 大廳）。'
      },
      {
        label: '防迷路重點：飯店 → 機場',
        text: '名鐵名古屋站同月台停靠多種列車！前往機場務必認明「4 號月台」與電子看板「藍色（μ-SKY）」標示，建議提早 10 分鐘抵達月台候車。'
      },
      {
        label: '沒搭到 μ-SKY 備案',
        text: '可改搭「名鐵特急」（約 37 分鐘）：1–2 車為指定席（同樣加買 450 日圓 μ-ticket），3–6 車為自由席（980 日圓，但無專屬行李架）。'
      }
    ]
  },
  {
    id: 'aquarium',
    icon: '🐬',
    title: '名古屋港水族館 2 歲幼兒實戰攻略',
    items: [
      { label: '冬季時間與門票', text: '冬季 09:30–17:00（最後入館 16:00，週一休）。3 歲以下免費；平日週二舒適不擁擠。' },
      { label: '入館先拍四大時刻表', text: '進北館大廳先拍海豚表演、虎鯨公開訓練、白鯨公開訓練、沙丁魚龍捲風（僅 5 分鐘務必提早卡位）。' },
      { label: '防風與電梯技巧', text: '北館 3F 海豚看台靠海風大，務必幫小孩加穿防風外套與帽子；散場電梯易塞車，建議晚 5 分鐘再移動。' },
      { label: '育兒室與再入館', text: '北館 2F 有 mamaro 獨立育兒室與泡奶熱水（館內無微波爐）。出館去旁邊 JETTY 吃午餐務必在出口蓋「再入館透明章」。' }
    ]
  },
  {
    id: 'basic',
    icon: '📋',
    title: '旅程基本條件與關鍵避雷',
    items: [
      { label: '日期與作息', text: '2027/1/30（六）19:30 抵 ～ 2/4（四）12:05 飛（10:00 抵機場）。每天 9:00–10:00 從容出門、15:00–16:30 推車午睡。' },
      { label: '週一休館潮避雷', text: '水族館、東山動物園、則武之森、TOYOTA 產業技術紀念館皆為「週一公休」，因此週一安排照常開放的熱田神宮＋大須商店街。' },
      { label: '名鐵百貨已歇業', text: '名鐵百貨本店已於 2026 年 2 月底結束營業，所有餐飲、麵包與採買動線已全數規劃在 JR 高島屋、Gate Tower、ESCA 與大名古屋大廈。' }
    ]
  },
  {
    id: 'weather',
    icon: '🧥',
    title: '1 月底～2 月初冬季氣溫與穿搭',
    items: [
      { label: '氣溫比較', text: '白天約 8–10°C、早晚 1–2°C，會比 2 月底的福岡再冷 3–5°C。' },
      { label: '伊吹颪防風穿搭', text: '屬於乾冷、晴天多、市區極少積雪（不需雪靴），但西北季風「伊吹颪」吹來體感偏冷。必備防風外套、毛帽、圍巾與「推車防風罩」；室內暖氣強採洋蔥式穿法最實用。' }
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

  // 美食區狀態
  const [foodFilter, setFoodFilter] = useState('all');

  // 備案區狀態
  const [planBDay, setPlanBDay] = useState('any');
  const [planBScenario, setPlanBScenario] = useState('all');

  // 採買清單狀態（localStorage）
  const [shoppingData, setShoppingData] = useState(() => {
    try {
      const saved = localStorage.getItem('nagoya_2027_shopping_v2');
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

  // 資訊手風琴狀態（μ-SKY 預設展開）
  const [openAccordions, setOpenAccordions] = useState({
    musky: true,
    aquarium: false,
    basic: false,
    weather: false
  });

  useEffect(() => {
    try {
      localStorage.setItem('nagoya_2027_shopping_v2', JSON.stringify(shoppingData));
    } catch {
      // 忽略寫入錯誤
    }
  }, [shoppingData]);

  const toggleCardDetail = (key) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // 採買操作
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
      tag: '自訂項目',
      title: trimmed,
      note: newItemNote.trim() || '自訂採買備忘',
      custom: true
    };
    setShoppingData((prev) => ({
      ...prev,
      items: [newItem, ...prev.items]
    }));
    setNewItemTitle('');
    setNewItemNote('');
  };

  const handleDeleteItem = (id) => {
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

  // 篩選資料
  const currentDayData = ITINERARY_DATA.find((d) => d.id === selectedDay) || ITINERARY_DATA[0];

  const filteredFoods =
    foodFilter === 'all'
      ? FOOD_ITEMS
      : FOOD_ITEMS.filter((item) => item.category === foodFilter);

  const showSpotBackups = planBScenario !== 'food_backup';
  const showFoodBackups = planBScenario === 'all' || planBScenario === 'food_backup';

  const filteredPlanBSpots = PLAN_B_SPOTS.filter((spot) =>
    planBScenario === 'all' ? true : spot.scenarios.includes(planBScenario)
  ).sort((a, b) => {
    if (planBDay === 'any') return 0;
    const aClosed = a.closedDays.includes(planBDay) ? 1 : 0;
    const bClosed = b.closedDays.includes(planBDay) ? 1 : 0;
    return aClosed - bClosed;
  });

  const totalShopCount = shoppingData.items.length;
  const doneShopCount = shoppingData.items.filter((i) => shoppingData.checked[i.id]).length;
  const shopPercent = totalShopCount > 0 ? Math.round((doneShopCount / totalShopCount) * 100) : 0;

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'transit':
        return <Train className="w-4 h-4 text-[#2C3E50]" />;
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
    <div className="min-h-screen bg-[#FDFBF7] text-[#5D4037] font-sans antialiased selection:bg-[#E07A5F]/20">
      <div className="max-w-md mx-auto min-h-screen bg-[#FDFBF7] sm:shadow-xl sm:border-x sm:border-[#EFE8DF] flex flex-col relative pb-24">
        {/* ================= 頂部固定標題列 (Header) ================= */}
        <header className="bg-white/95 backdrop-blur-md sticky top-0 z-30 border-b border-[#EFE8DF] px-4 pt-4 pb-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FDFBF7] border border-[#EFE8DF] text-[11px] font-medium text-[#8D6E63] mb-1">
                <Calendar className="w-3 h-3 text-[#E07A5F]" />
                <span>1/30（六）– 2/4（四）</span>
                <span className="text-[#EFE8DF]">|</span>
                <span>2大1小・不租車</span>
              </div>
              <h1 className="text-lg font-bold tracking-tight text-[#2C3E50]">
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
              {/* 橫向 Day 1 - Day 6 切換按鈕 */}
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
                          : 'bg-white text-[#5D4037] border-[#EFE8DF] hover:border-[#E07A5F]/50'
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

              {/* 慢旅作息條 */}
              <div className="bg-[#2C3E50]/5 border border-[#2C3E50]/10 rounded-xl px-3 py-2 text-[11px] text-[#2C3E50] font-medium flex items-center justify-between gap-2">
                <span>🕘 9:00–10:00 出門</span>
                <span>🍽️ 11:30–13:00 午餐</span>
                <span>😴 15:00–16:30 午睡</span>
              </div>

              {/* 當日主題橫幅 */}
              <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                <span className="inline-block px-2 py-0.5 rounded-md bg-[#E07A5F]/10 text-[#E07A5F] text-[11px] font-bold mb-1">
                  {currentDayData.dayLabel}・{currentDayData.dateLabel}
                </span>
                <h2 className="text-base font-bold text-[#2C3E50] leading-snug">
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
                      <div className="absolute left-2 top-4 w-5 h-5 rounded-full bg-[#FDFBF7] border-2 border-[#E07A5F]/60 flex items-center justify-center z-10">
                        <div className="w-2 h-2 rounded-full bg-[#E07A5F]" />
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="inline-flex items-center gap-1 text-xs font-bold text-[#E07A5F] bg-[#FDFBF7] px-2.5 py-0.5 rounded-lg border border-[#EFE8DF]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{item.time}</span>
                          </div>
                          {item.badge && (
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#6B8E67]/15 text-[#3F623B]">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-start gap-2">
                          <div className="mt-0.5 shrink-0">{getCategoryIcon(item.category)}</div>
                          <h3 className="text-sm font-bold text-[#2C3E50] leading-snug">
                            {item.title}
                          </h3>
                        </div>

                        <div className="mt-1.5 text-xs text-[#8D6E63] flex items-start gap-1.5 bg-[#FDFBF7] px-2.5 py-1.5 rounded-lg border border-[#EFE8DF]/70">
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#E07A5F]" />
                          <span>{item.location}</span>
                        </div>

                        <p className="mt-2.5 text-xs text-[#5D4037] leading-relaxed">
                          {item.desc}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <MapLinkButton query={item.mapQuery} />
                        </div>

                        {item.details && (
                          <div className="mt-3 pt-2.5 border-t border-[#EFE8DF]">
                            <button
                              onClick={() => toggleCardDetail(cardKey)}
                              className="flex items-center justify-between w-full text-xs font-semibold text-[#E07A5F] hover:text-[#c25f45] transition-colors py-1"
                            >
                              <span className="flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                備案 / 細節提醒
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
                                  <p className="text-xs text-[#5D4037] leading-relaxed">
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
                                        <span className="text-[11px] font-semibold text-[#2C3E50]">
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

          {/* ---------------- TAB 2: 美食 ---------------- */}
          {activeTab === 'food' && (
            <div className="space-y-4">
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
                {FOOD_CATEGORIES.map((cat) => {
                  const active = foodFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setFoodFilter(cat.id)}
                      className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-[#E07A5F] text-white border-[#E07A5F] shadow-xs'
                          : 'bg-white text-[#5D4037] border-[#EFE8DF] hover:border-[#E07A5F]/50'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {(foodFilter === 'all' || foodFilter === 'udon') && (
                <div className="bg-[#6B8E67]/10 border border-[#6B8E67]/30 rounded-2xl p-3.5 flex items-start gap-2.5">
                  <Baby className="w-5 h-5 text-[#3F623B] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#5D4037] leading-relaxed">
                    <span className="font-bold text-[#3F623B]">幼兒點餐小撇步：</span>
                    名古屋「味噌煮烏龍麵」通常偏鹹且麵硬，2 歲小孩建議優先點清甜高湯的
                    <strong>讚岐烏龍麵</strong>或滑嫩好咬的<strong>柴魚高湯棊子麵</strong>！
                  </p>
                </div>
              )}

              <div className="space-y-3">
                {filteredFoods.map((food, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#2C3E50] leading-snug">{food.name}</h3>
                      <span className="shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FDFBF7] text-[#E07A5F] border border-[#EFE8DF]">
                        {food.tag}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#8D6E63]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#E07A5F]" />
                        {food.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#6B8E67]" />
                        {food.hours}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#5D4037] leading-relaxed">{food.desc}</p>
                    <div className="mt-3 pt-2.5 border-t border-[#EFE8DF]/70">
                      <MapLinkButton query={food.mapQuery} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- TAB 3: 備案 ---------------- */}
          {activeTab === 'planb' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <Compass className="w-5 h-5 text-[#2C3E50]" />
                  <h2 className="text-base font-bold text-[#2C3E50]">
                    臨時改行程救星（不逛百貨＋免排隊美食）
                  </h2>
                </div>
                <p className="text-xs text-[#8D6E63] leading-relaxed">
                  點選當天星期幾，立即檢查 8 個非逛街景點是「營業中」還是「今日公休」，再也不怕臨時改行程只能逛百貨！
                </p>
              </div>

              {/* 星期幾營業檢查器（六～四） */}
              <div className="bg-white rounded-2xl p-3.5 border border-[#EFE8DF] shadow-xs space-y-2">
                <div className="text-[11px] font-bold text-[#2C3E50] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>星期幾營業檢查器：</span>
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
                            ? 'bg-[#2C3E50] text-white border-[#2C3E50]'
                            : 'bg-[#FDFBF7] text-[#5D4037] border-[#EFE8DF] hover:border-[#2C3E50]/40'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 情境篩選 */}
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
                {PLAN_B_SCENARIOS.map((sc) => {
                  const active = planBScenario === sc.id;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => setPlanBScenario(sc.id)}
                      className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-[#E07A5F] text-white border-[#E07A5F] shadow-xs'
                          : 'bg-white text-[#5D4037] border-[#EFE8DF] hover:border-[#E07A5F]/50'
                      }`}
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>

              {/* 非逛街景點備案 */}
              {showSpotBackups && (
                <div className="space-y-3">
                  {filteredPlanBSpots.map((spot) => {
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
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          {isClosedToday ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 border border-red-200">
                              <XCircle className="w-3.5 h-3.5" />
                              今日公休（{spot.closedText}）
                            </span>
                          ) : isOpenToday ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#6B8E67]/15 text-[#3F623B] border border-[#6B8E67]/30">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              營業中・{spot.closedText}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {spot.closedText}
                            </span>
                          )}
                        </div>

                        <h3 className="text-sm font-bold text-[#2C3E50]">{spot.name}</h3>
                        <div className="mt-1.5 text-xs text-[#8D6E63] flex items-start gap-1.5 bg-[#FDFBF7] px-2.5 py-1.5 rounded-lg border border-[#EFE8DF]/70">
                          <Train className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#2C3E50]" />
                          <span>{spot.transit}</span>
                        </div>
                        <p className="mt-2.5 text-xs text-[#5D4037] leading-relaxed">{spot.desc}</p>
                        <div className="mt-3 pt-2.5 border-t border-[#EFE8DF]/80">
                          <MapLinkButton query={spot.mapQuery} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 不排隊美食快速備案 */}
              {showFoodBackups && (
                <div className="space-y-3 pt-1">
                  <h3 className="text-sm font-bold text-[#2C3E50] px-1 flex items-center gap-1.5">
                    <Utensils className="w-4 h-4 text-[#E07A5F]" />
                    不排隊美食快速備案
                  </h3>
                  {FOOD_BACKUP_CARDS.map((fb) => (
                    <div
                      key={fb.id}
                      className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-[#2C3E50]">{fb.name}</h4>
                        <span className="shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#6B8E67]/15 text-[#3F623B]">
                          {fb.badge}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#5D4037] leading-relaxed">{fb.desc}</p>
                      <div className="mt-3 pt-2.5 border-t border-[#EFE8DF]/70">
                        <MapLinkButton query={fb.mapQuery} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ---------------- TAB 4: 採買 ---------------- */}
          {activeTab === 'shopping' && (
            <div className="space-y-5">
              {/* 進度條卡片 */}
              <div className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-sm font-bold text-[#2C3E50] flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-[#E07A5F] fill-[#E07A5F]/20" />
                      互動採買清單
                    </h2>
                    <p className="text-[11px] text-[#8D6E63] mt-0.5">
                      自動儲存於手機瀏覽器・可自由新增或刪除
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
                          className="px-2.5 py-1 rounded-lg bg-[#E07A5F] text-white font-semibold"
                        >
                          確定
                        </button>
                        <button
                          onClick={() => setShowResetConfirm(false)}
                          className="px-2.5 py-1 rounded-lg bg-[#FDFBF7] text-[#8D6E63] border border-[#EFE8DF]"
                        >
                          取消
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 新增自訂項目 */}
              <form
                onSubmit={handleAddCustomItem}
                className="bg-white rounded-2xl p-3.5 border border-[#EFE8DF] shadow-xs space-y-2"
              >
                <div className="text-xs font-bold text-[#2C3E50]">＋ 新增採買項目</div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newItemTitle}
                    onChange={(e) => setNewItemTitle(e.target.value)}
                    placeholder="品項名稱（例：合利他命、童裝）"
                    className="flex-1 text-xs px-3 py-2.5 rounded-xl bg-[#FDFBF7] border border-[#EFE8DF] text-[#5D4037] placeholder:text-[#8D6E63]/60 focus:outline-none focus:border-[#E07A5F]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 px-3.5 py-2.5 rounded-xl bg-[#E07A5F] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#c8664c] transition-colors"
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
                  className="w-full text-xs px-3 py-2 rounded-xl bg-[#FDFBF7] border border-[#EFE8DF] text-[#5D4037] placeholder:text-[#8D6E63]/60 focus:outline-none focus:border-[#E07A5F]"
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
                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.tag && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2C3E50]/8 text-[#2C3E50]">
                                {item.tag}
                              </span>
                            )}
                            <span
                              onClick={() => toggleCheckItem(item.id)}
                              className={`text-xs font-bold cursor-pointer ${
                                isChecked ? 'line-through text-[#8D6E63]' : 'text-[#2C3E50]'
                              }`}
                            >
                              {item.title}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#8D6E63] mt-1 leading-relaxed">
                            {item.note}
                          </div>
                          {item.mapQuery && (
                            <div className="mt-2">
                              <MapLinkButton query={item.mapQuery} label="Google 地圖" compact />
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1.5 text-[#8D6E63]/60 hover:text-red-500 transition-colors"
                          aria-label="刪除項目"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 商場樓層導覽（由低樓層往高樓層） */}
              <div className="space-y-3 pt-1">
                <h2 className="text-sm font-bold text-[#2C3E50] px-1 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#E07A5F]" />
                  商場樓層導覽（由低樓層往上）
                </h2>
                {FLOOR_GUIDES.map((guide, gIdx) => (
                  <div
                    key={gIdx}
                    className="bg-white rounded-2xl p-4 border border-[#EFE8DF] shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-sm font-bold text-[#2C3E50]">{guide.mall}</h3>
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
                            <div className="font-bold text-[#2C3E50]">{f.name}</div>
                            <div className="text-[11px] text-[#5D4037] mt-0.5 leading-relaxed">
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
                <h2 className="text-sm font-bold text-[#2C3E50]">交通攻略與行前重要提醒</h2>
                <button
                  onClick={toggleAllAccordions}
                  className="text-xs font-semibold text-[#E07A5F] bg-white px-3 py-1.5 rounded-full border border-[#EFE8DF] shadow-xs hover:border-[#E07A5F]/50 transition-colors"
                >
                  {allExpanded ? '全部收合' : '全部展開'}
                </button>
              </div>

              {INFO_SECTIONS.map((sec) => {
                const isOpen = !!openAccordions[sec.id];
                return (
                  <div
                    key={sec.id}
                    className={`bg-white rounded-2xl border shadow-xs overflow-hidden ${
                      sec.highlight ? 'border-[#2C3E50]/30' : 'border-[#EFE8DF]'
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(sec.id)}
                      className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-[#FDFBF7]/60 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{sec.icon}</span>
                        <span className="text-sm font-bold text-[#2C3E50]">{sec.title}</span>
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
                            <div className="text-[#5D4037]">{item.text}</div>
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
          <div className="max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-[#EFE8DF] px-1.5 py-2 flex items-center justify-around shadow-[0_-4px_20px_rgba(44,62,80,0.06)]">
            {[
              { id: 'itinerary', label: '行程', icon: Calendar },
              { id: 'food', label: '美食', icon: Utensils },
              { id: 'planb', label: '備案', icon: Compass },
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
                    isActive ? 'text-[#E07A5F] bg-[#FDFBF7]' : 'text-[#8D6E63] hover:text-[#2C3E50]'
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