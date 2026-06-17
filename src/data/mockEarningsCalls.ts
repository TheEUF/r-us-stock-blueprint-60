import { EarningsCall } from "@/types/earningsCall";

export const mockEarningsCalls: EarningsCall[] = [
  {
    id: "1",
    symbol: "NVDA",
    companyName: "NVIDIA Corporation",
    date: "2025-12-15",
    quarter: "Q3",
    year: 2024,
    country: "US",
    industry: "半導體",
    summary: {
      oneLine: "NVIDIA Q3財報超預期，AI晶片需求強勁，Data Center營收年增279%",
      keyPoints: [
        "Data Center營收達141億美元，年增279%",
        "遊戲業務營收28億美元，年增81%",
        "毛利率提升至74.0%，創歷史新高",
        "下一代Blackwell架構將於2024年Q4量產"
      ],
      opportunities: [
        "AI運算需求持續爆發性成長",
        "雲端服務商加速AI基礎設施投資",
        "自動駕駛和機器人市場快速擴張"
      ],
      risks: [
        "美國對中國出口管制可能影響營收",
        "競爭對手AMD和Intel加速追趕",
        "供應鏈瓶頸可能限制產能擴張"
      ]
    },
    financialMetrics: {
      revenue: 18120,
      revenueYoY: 205.5,
      revenueQoQ: 33.8,
      grossMargin: 74.0,
      operatingMargin: 62.1,
      eps: 0.68
    },
    transcript: `CEO Jensen Huang: 感謝大家參加NVIDIA的Q3財報電話會議。本季度我們再次交出了令人驚艷的成績單，營收達到181.2億美元，年增206%，季增34%。這個成長主要來自於AI運算需求的爆發性增長。

Data Center業務表現尤其突出，營收達到141億美元，年增279%。我們的H100和A100 GPU在全球主要雲端服務商和企業客戶中獲得了廣泛採用。Meta、Microsoft、Google、Amazon等科技巨頭都在大規模部署我們的AI基礎設施。

遊戲業務也展現強勁復甦，營收28億美元，年增81%。RTX 40系列顯卡持續熱銷，特別是RTX 4090和4080在高階市場表現優異。

展望未來，我們對下一代Blackwell架構充滿信心。Blackwell將提供比Hopper高5倍的AI訓練性能，預計將於2024年Q4開始量產。我們已經收到來自全球主要客戶的大量訂單。

CFO Colette Kress: 從財務角度來看，本季度毛利率達到74.0%，創下歷史新高。這主要得益於產品組合的優化和規模經濟效應。營業利潤率也提升至62.1%，顯示我們卓越的營運效率。

我們持續加大研發投入，本季度研發費用達到22億美元，佔營收的12%。這些投資將確保我們在AI運算領域的技術領先地位。

現金流方面，營運現金流達到108億美元，自由現金流為95億美元。我們的資產負債表非常健康，現金及約當現金達到260億美元。

Q&A環節:

分析師: 請問中國市場的出口管制對你們的影響如何？

Jensen: 我們正在積極與美國政府溝通，同時也在開發符合出口管制要求的特殊版本產品。雖然會有一定影響，但我們在其他地區的強勁需求足以彌補。

分析師: Blackwell的產能規劃如何？

Colette: 我們已經與台積電密切合作，確保充足的產能。預計2025年Blackwell將成為我們的主力產品，產能將逐季提升。

分析師: 如何看待AMD和Intel的競爭？

Jensen: 我們歡迎競爭，這會推動整個產業進步。但NVIDIA在AI運算領域有深厚的軟硬體整合優勢，CUDA生態系統是我們的護城河。我們會繼續保持創新領先。`,
    stockPrice: 0, // Will be updated by API
    priceChange: 0,
    priceChangePercent: 0
  },
  {
    id: "2",
    symbol: "TSLA",
    companyName: "Tesla, Inc.",
    date: "2025-12-10",
    quarter: "Q3",
    year: 2024,
    country: "US",
    industry: "汽車製造",
    summary: {
      oneLine: "Tesla Q3交付量創新高，Cybertruck開始量產，能源業務營收年增148%",
      keyPoints: [
        "Q3交付量達43.5萬輛，創單季新高",
        "汽車業務毛利率回升至17.9%",
        "能源業務營收年增148%，達23.7億美元",
        "FSD訂閱用戶突破50萬"
      ],
      opportunities: [
        "Cybertruck產能爬坡將帶動營收成長",
        "平價車型Model 2預計2025年推出",
        "能源儲存業務快速擴張"
      ],
      risks: [
        "價格戰持續壓縮利潤空間",
        "中國市場競爭加劇",
        "FSD技術進展不如預期"
      ]
    },
    financialMetrics: {
      revenue: 25182,
      revenueYoY: 8.1,
      revenueQoQ: 6.5,
      grossMargin: 17.9,
      operatingMargin: 7.6,
      eps: 0.72
    },
    transcript: `CEO Elon Musk: 大家好，Q3是Tesla歷史上又一個里程碑季度。我們交付了43.5萬輛車，創下單季新高。Cybertruck已經開始量產，目前產能正在快速爬坡。

我對我們的製造效率感到非常自豪。我們在柏林和德州的超級工廠都實現了盈利，這在汽車產業是非常罕見的成就。

能源業務表現尤其亮眼，營收達到23.7億美元，年增148%。我們的Megapack儲能系統在全球獲得大量訂單，這將成為Tesla未來重要的成長引擎。

關於FSD，我們已經有超過50萬付費訂閱用戶。最新的V12版本使用端到端神經網絡，性能有顯著提升。我相信2024年我們將實現真正的自動駕駛。

CFO Vaibhav Taneja: 財務方面，汽車業務毛利率回升至17.9%，主要得益於成本控制和產品組合優化。營業利潤率為7.6%，雖然仍面臨價格壓力，但我們通過提升效率來維持盈利能力。

自由現金流達到22億美元，現金及約當現金總額為261億美元。我們的財務狀況非常穩健。

Q&A環節:

分析師: Cybertruck的訂單和產能情況如何？

Elon: 我們有超過200萬個預訂單。目前產能約每週1000輛，預計年底前提升至每週2500輛。Cybertruck將在2024年成為美國最暢銷的電動皮卡。

分析師: 如何應對中國市場的激烈競爭？

Elon: 中國市場確實競爭激烈，但Tesla有品牌和技術優勢。我們會繼續推出更具競爭力的產品，同時提升本地化生產效率。

分析師: Model 2的進展如何？

Elon: 我們正在開發一款售價約25000美元的平價車型，預計2025年下半年推出。這將大幅擴大我們的目標市場。`,
    stockPrice: 0,
    priceChange: 0,
    priceChangePercent: 0
  },
  {
    id: "3",
    symbol: "MSFT",
    companyName: "Microsoft Corporation",
    date: "2025-12-12",
    quarter: "Q1",
    year: 2025,
    country: "US",
    industry: "軟體服務",
    summary: {
      oneLine: "Microsoft Q1雲端業務強勁成長，Azure營收年增29%，AI服務貢獻顯著",
      keyPoints: [
        "Azure和雲端服務營收年增29%",
        "Office 365商業版營收年增15%",
        "LinkedIn營收年增10%",
        "AI服務為Azure貢獻3個百分點成長"
      ],
      opportunities: [
        "企業AI應用需求快速增長",
        "Microsoft 365 Copilot訂閱持續增加",
        "遊戲業務受惠於動視暴雪併購"
      ],
      risks: [
        "雲端市場競爭加劇",
        "AI基礎設施投資拖累利潤率",
        "監管機構對大型併購案的審查"
      ]
    },
    financialMetrics: {
      revenue: 56517,
      revenueYoY: 13.1,
      revenueQoQ: 2.3,
      grossMargin: 69.8,
      operatingMargin: 47.2,
      eps: 2.99
    },
    transcript: `CEO Satya Nadella: 感謝各位參加Microsoft的Q1財報電話會議。本季度我們的營收達到565億美元，年增13%，這是一個非常穩健的成長。

我們的雲端業務繼續保持強勁勢頭，Azure營收年增29%。特別值得一提的是，AI服務為Azure貢獻了3個百分點的成長。我們的Azure OpenAI服務已經被超過18000家企業採用。

Microsoft 365 Copilot正在改變人們的工作方式。我們看到企業客戶對AI助手的需求非常旺盛，付費訂閱數持續增長。

遊戲業務方面，動視暴雪的併購整合進展順利。我們現在擁有業界最強大的遊戲內容組合，這將推動Xbox和Game Pass的長期成長。

CFO Amy Hood: 從財務角度看，毛利率達到69.8%，營業利潤率為47.2%。雖然我們在AI基礎設施上進行了大量投資，但仍然保持了健康的利潤水平。

營運現金流達到302億美元，自由現金流為240億美元。我們持續以股票回購和股息的方式回饋股東。

Q&A環節:

分析師: AI服務的貨幣化進展如何？

Satya: 我們看到企業客戶願意為AI服務付費。Copilot的定價為每月30美元，採用率正在穩步提升。Azure OpenAI服務也帶來可觀的營收。

分析師: 雲端業務的競爭態勢如何？

Amy: 雲端市場仍在快速成長，我們專注於提供差異化的AI和混合雲解決方案。我們的市場份額保持穩定。

分析師: 動視暴雪併購的協同效應如何？

Satya: 整合進展非常順利。我們正在將動視的遊戲帶到Game Pass，這將大幅提升訂閱價值。長期來看，這筆併購將為股東創造巨大價值。`,
    stockPrice: 0,
    priceChange: 0,
    priceChangePercent: 0
  },
  {
    id: "4",
    symbol: "AAPL",
    companyName: "Apple Inc.",
    date: "2025-12-08",
    quarter: "Q4",
    year: 2024,
    country: "US",
    industry: "消費電子",
    summary: {
      oneLine: "Apple Q4營收創新高，iPhone 15系列熱銷，服務業務營收年增16%",
      keyPoints: [
        "iPhone營收年增3%，達到438億美元",
        "服務業務營收年增16%，達到225億美元",
        "Mac營收年增-34%，受去年高基期影響",
        "大中華區營收年增-2.5%"
      ],
      opportunities: [
        "iPhone 15 Pro系列需求強勁",
        "Apple Vision Pro將於2024年初上市",
        "服務業務持續高速成長"
      ],
      risks: [
        "中國市場面臨華為等本土品牌競爭",
        "Mac和iPad銷售疲軟",
        "監管機構對App Store的反壟斷審查"
      ]
    },
    financialMetrics: {
      revenue: 89498,
      revenueYoY: -0.7,
      revenueQoQ: 11.2,
      grossMargin: 45.2,
      operatingMargin: 29.8,
      eps: 1.46
    },
    transcript: `CEO Tim Cook: 大家好，Q4是Apple又一個創紀錄的季度。雖然總營收略微下降0.7%，但這主要是因為去年同期Mac銷售特別強勁的高基期效應。

iPhone 15系列的表現超出我們的預期，特別是Pro和Pro Max型號。鈦金屬設計和A17 Pro晶片獲得了消費者的高度認可。

服務業務繼續是我們的亮點，營收達到225億美元，年增16%。App Store、Apple Music、iCloud和Apple Care都實現了強勁成長。我們的服務訂閱用戶已經超過10億。

我對Apple Vision Pro的前景感到非常興奮。這是我們多年研發的成果，將在2024年初上市。這將開啟空間運算的新時代。

CFO Luca Maestri: 毛利率為45.2%，營業利潤率為29.8%。我們持續優化產品組合和供應鏈，保持健康的利潤水平。

營運現金流達到1108億美元，自由現金流為999億美元。我們向股東返還了247億美元，包括股息和股票回購。

Q&A環節:

分析師: 中國市場的情況如何？

Tim: 大中華區營收下降2.5%，主要是因為宏觀經濟環境的挑戰。但我們對中國市場的長期前景仍然充滿信心，會繼續投資。

分析師: Vision Pro的定價和銷量預期？

Tim: Vision Pro定價為3499美元，這是一款高階產品。我們專注於提供最佳的用戶體驗，而不是追求短期銷量。

分析師: Mac和iPad的復甦時間？

Luca: 我們預計Mac和iPad將在2024年恢復成長，特別是隨著新產品的推出和企業需求的回暖。`,
    stockPrice: 0,
    priceChange: 0,
    priceChangePercent: 0
  },
  {
    id: "5",
    symbol: "AMZN",
    companyName: "Amazon.com, Inc.",
    date: "2025-12-14",
    quarter: "Q3",
    year: 2024,
    country: "US",
    industry: "電子商務",
    summary: {
      oneLine: "Amazon Q3營收超預期，AWS營收年增12%，廣告業務營收年增26%",
      keyPoints: [
        "AWS營收年增12%，達到231億美元",
        "廣告業務營收年增26%，達到121億美元",
        "北美零售營業利潤率提升至5.9%",
        "Prime會員數持續成長"
      ],
      opportunities: [
        "AWS的AI和機器學習服務需求強勁",
        "廣告業務持續高速成長",
        "物流網絡效率提升帶動利潤率改善"
      ],
      risks: [
        "電商市場競爭加劇",
        "AWS面臨微軟和Google的競爭",
        "監管機構對市場主導地位的審查"
      ]
    },
    financialMetrics: {
      revenue: 143083,
      revenueYoY: 13.0,
      revenueQoQ: 7.8,
      grossMargin: 48.1,
      operatingMargin: 11.0,
      eps: 0.94
    },
    transcript: `CEO Andy Jassy: 感謝大家參加Amazon的Q3財報電話會議。本季度營收達到1431億美元，年增13%，超出市場預期。

AWS繼續保持穩健成長，營收年增12%。我們看到企業客戶對雲端服務的需求持續強勁，特別是AI和機器學習相關服務。我們的Bedrock和SageMaker服務獲得了廣泛採用。

廣告業務表現尤其亮眼，營收年增26%。我們的廣告產品組合不斷豐富，包括贊助商品、品牌廣告和影音廣告。

零售業務方面，我們持續優化物流網絡，北美零售營業利潤率提升至5.9%。Prime會員數持續成長，會員的購買頻率和金額都在增加。

CFO Brian Olsavsky: 營業利潤達到157億美元，營業利潤率為11.0%。這是我們多年來持續優化營運效率的成果。

自由現金流達到214億美元，較去年同期大幅改善。我們的資本支出主要用於AWS基礎設施和物流網絡擴建。

Q&A環節:

分析師: AWS的成長率是否會重新加速？

Andy: 我們看到企業客戶正在加速雲端遷移，特別是AI工作負載。我們對AWS的長期成長前景非常樂觀。

分析師: 廣告業務的成長動能如何？

Brian: 廣告業務仍處於早期階段，滲透率還有很大提升空間。我們會繼續投資廣告技術和產品創新。

分析師: 如何看待零售業務的競爭？

Andy: 我們專注於提供最佳的客戶體驗，包括選品、價格和配送速度。我們的規模優勢和Prime生態系統是我們的護城河。`,
    stockPrice: 0,
    priceChange: 0,
    priceChangePercent: 0
  },
  {
    id: "6",
    symbol: "META",
    companyName: "Meta Platforms, Inc.",
    date: "2025-12-11",
    quarter: "Q3",
    year: 2024,
    country: "US",
    industry: "社群媒體",
    summary: {
      oneLine: "Meta Q3營收年增23%，廣告業務強勁復甦，Reality Labs虧損收窄",
      keyPoints: [
        "廣告營收年增24%，達到338億美元",
        "日活躍用戶達到21.1億，年增5%",
        "Reality Labs營收年增26%",
        "營業利潤率提升至40.8%"
      ],
      opportunities: [
        "AI推薦算法提升廣告效果",
        "Reels短影音快速成長",
        "元宇宙業務開始商業化"
      ],
      risks: [
        "監管機構對數據隱私的審查",
        "TikTok等競爭對手搶佔用戶時間",
        "Reality Labs持續虧損"
      ]
    },
    financialMetrics: {
      revenue: 34146,
      revenueYoY: 23.2,
      revenueQoQ: 6.7,
      grossMargin: 81.7,
      operatingMargin: 40.8,
      eps: 4.39
    },
    transcript: `CEO Mark Zuckerberg: 大家好，Q3是Meta非常強勁的一個季度。營收達到341億美元，年增23%，這是我們近年來最好的成長表現。

我們的AI推薦算法持續優化，提升了內容的相關性和用戶參與度。這直接帶動了廣告效果的改善，廣告主願意投入更多預算。

Reels短影音業務成長迅速，日觀看量已經超過2000億次。我們正在加速Reels的商業化，廣告營收貢獻持續提升。

Reality Labs方面，雖然仍在虧損，但營收年增26%，顯示元宇宙業務正在逐步商業化。Quest 3的銷售超出預期。

CFO Susan Li: 營業利潤達到139億美元，營業利潤率為40.8%。我們在保持高成長的同時，也實現了利潤率的大幅提升。

自由現金流達到157億美元，現金及約當現金總額為653億美元。我們的財務狀況非常健康。

Q&A環節:

分析師: AI如何提升廣告效果？

Mark: 我們的AI系統可以更精準地預測用戶興趣，提升廣告的點擊率和轉化率。這讓廣告主獲得更好的投資回報。

分析師: Reels的商業化進展如何？

Susan: Reels的廣告營收正在快速成長，我們預計2024年將成為重要的營收來源。

分析師: Reality Labs何時能實現盈利？

Mark: Reality Labs是長期投資，我們專注於提供最佳的VR/AR體驗。隨著用戶基數擴大，商業化機會將逐步顯現。`,
    stockPrice: 0,
    priceChange: 0,
    priceChangePercent: 0
  },
  {
    id: "7",
    symbol: "AMD",
    companyName: "Advanced Micro Devices, Inc.",
    date: "2025-12-13",
    quarter: "Q3",
    year: 2024,
    country: "US",
    industry: "半導體",
    summary: {
      oneLine: "AMD Q3營收年增18%，資料中心營收創新高，MI300系列需求強勁",
      keyPoints: [
        "資料中心營收達35億美元，年增122%",
        "客戶端營收達19億美元，年增29%",
        "遊戲業務營收年減69%，受半客製化需求下滑影響",
        "毛利率提升至54%"
      ],
      opportunities: [
        "MI300系列AI加速器需求持續成長",
        "Ryzen 9000系列處理器上市",
        "收購ZT Systems強化AI系統能力"
      ],
      risks: [
        "遊戲機市場需求疲軟",
        "嵌入式業務庫存調整持續",
        "AI晶片市場競爭激烈"
      ]
    },
    financialMetrics: {
      revenue: 6819,
      revenueYoY: 17.6,
      revenueQoQ: 17.0,
      grossMargin: 54.0,
      operatingMargin: 25.0,
      eps: 0.92
    },
    transcript: `CEO Lisa Su: 大家好，Q3是AMD表現強勁的一個季度。營收達到68億美元，年增18%，毛利率提升至54%。

資料中心業務表現最為亮眼，營收達到35億美元，年增122%。這主要得益於Instinct MI300系列AI加速器的強勁需求，以及EPYC伺服器處理器的持續成長。我們看到雲端服務商和企業客戶都在加速部署AMD的AI解決方案。

客戶端業務也表現出色，營收年增29%。Ryzen 9000系列處理器獲得了市場的高度評價，我們在PC市場的份額持續提升。

雖然遊戲業務和嵌入式業務面臨短期挑戰，但我們對長期前景充滿信心。我們正在積極轉型為AI運算領導者。

CFO Jean Hu: 我們在Q3實現了強勁的獲利成長。營業利潤率達到25%，每股盈餘為0.92美元。我們持續嚴格控制營運費用，同時加大對AI和資料中心的研發投入。

Q&A環節:

分析師: MI300的銷售預期如何？

Lisa: 我們對MI300的銷售非常滿意。我們預計2024年資料中心GPU營收將超過50億美元。客戶對MI300的性能和性價比給予了高度評價。

分析師: 收購ZT Systems的戰略意義？

Lisa: ZT Systems將顯著增強我們的AI系統設計和部署能力。這將幫助我們更快地為超大規模資料中心客戶提供客製化的AI基礎設施。

分析師: 遊戲業務何時能復甦？

Jean: 遊戲業務目前受到遊戲機週期末期的影響。我們預計短期內仍將面臨壓力，但長期來看，隨著新一代遊戲機的推出，業務將會回升。`,
    stockPrice: 0,
    priceChange: 0,
    priceChangePercent: 0
  }
];
