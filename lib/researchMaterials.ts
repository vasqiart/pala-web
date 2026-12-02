export const RESEARCH_CATEGORIES = [
  "ALL",
  "FINANCIALS",
  "TECHNOLOGY",
  "STRATEGY",
  "KARP",
] as const;

export type ResearchCategory = Exclude<
  (typeof RESEARCH_CATEGORIES)[number],
  "ALL"
>;

export type ResearchImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ResearchMaterial = {
  slug: string;
  date: string;
  displayDate: string;
  title: string;
  summary: string;
  categories: ResearchCategory[];
  images: ResearchImage[];
};

export const RESEARCH_MATERIALS: ResearchMaterial[] = [
  {
    "slug": "2026-12-02-sustainment-contested-logistics",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "サプライチェーンをキルチェーンにつなぐ",
    "summary": "継戦支援・兵站をデータでつなぐPalantirのソリューション",
    "categories": [
      "TECHNOLOGY",
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-sustainment-contested-logistics/01.jpg",
        "width": 1179,
        "height": 1457,
        "alt": "継戦支援・兵站ソリューションの全体像"
      },
      {
        "src": "/research/2026-12-02-sustainment-contested-logistics/02.jpg",
        "width": 1179,
        "height": 1465,
        "alt": "継戦能力を支える4つの役割"
      },
      {
        "src": "/research/2026-12-02-sustainment-contested-logistics/03.jpg",
        "width": 1179,
        "height": 1459,
        "alt": "既存システムをつなぐ技術的アプローチ"
      },
      {
        "src": "/research/2026-12-02-sustainment-contested-logistics/04.jpg",
        "width": 1179,
        "height": 1454,
        "alt": "実績ある防衛向けプラットフォーム"
      }
    ]
  },
  {
    "slug": "2026-12-02-ai-sovereignty-alpha-risks",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "AI主権とは？外部AIのリスクと確認事項",
    "summary": "2026年7月27日のPalantir Blogを4枚で整理",
    "categories": [
      "TECHNOLOGY",
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-ai-sovereignty-alpha-risks/01.jpg",
        "width": 1179,
        "height": 1459,
        "alt": "AI主権と自社の強みを守る考え方"
      },
      {
        "src": "/research/2026-12-02-ai-sovereignty-alpha-risks/02.jpg",
        "width": 1179,
        "height": 1460,
        "alt": "外部AIを利用するときの4つのリスク"
      },
      {
        "src": "/research/2026-12-02-ai-sovereignty-alpha-risks/03.jpg",
        "width": 1179,
        "height": 1457,
        "alt": "Zero Data Retentionでも確認が必要な点"
      },
      {
        "src": "/research/2026-12-02-ai-sovereignty-alpha-risks/04.jpg",
        "width": 1179,
        "height": 1457,
        "alt": "AI主権を守るための基本チェック"
      }
    ]
  },
  {
    "slug": "2026-12-02-stock-history-record-high",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "史上最高値更新とPalantirの歩み",
    "summary": "2026年10月9日の終値209.05ドルまでの歴史を振り返る",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-stock-history-record-high/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "2026年10月9日の史上最高値更新"
      },
      {
        "src": "/research/2026-12-02-stock-history-record-high/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "創業からNYSE上場までの歩み"
      },
      {
        "src": "/research/2026-12-02-stock-history-record-high/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "株価下落からAIPと黒字化による転換へ"
      },
      {
        "src": "/research/2026-12-02-stock-history-record-high/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "指数採用と業績成長による再評価"
      }
    ]
  },
  {
    "slug": "2026-12-02-ondas-regna-ai",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "OndasがRegna AI設立を発表",
    "summary": "ソブリンAIを動かす運用基盤としてのPalantirの役割",
    "categories": [
      "STRATEGY",
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-ondas-regna-ai/01.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "OndasによるRegna AI設立の発表"
      },
      {
        "src": "/research/2026-12-02-ondas-regna-ai/02.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "Regna AIのソブリンAI構想"
      },
      {
        "src": "/research/2026-12-02-ondas-regna-ai/03.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "Palantirが担うAIP・Foundry・ApolloとFDE"
      },
      {
        "src": "/research/2026-12-02-ondas-regna-ai/04.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "投資家が見る導入実績と顧客拡大の論点"
      }
    ]
  },
  {
    "slug": "2026-12-02-mopac-settlement",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "PalantirとMOPACが和解",
    "summary": "ロンドン警視庁向け契約をめぐる訴訟と調達上の論点",
    "categories": [
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-mopac-settlement/01.jpg",
        "width": 1179,
        "height": 1459,
        "alt": "MOPACとの和解とUOA契約の概要"
      },
      {
        "src": "/research/2026-12-02-mopac-settlement/02.jpg",
        "width": 1179,
        "height": 1457,
        "alt": "共同声明が説明する調達上の争点"
      },
      {
        "src": "/research/2026-12-02-mopac-settlement/03.jpg",
        "width": 1179,
        "height": 1462,
        "alt": "和解後の入札と再調達の扱い"
      },
      {
        "src": "/research/2026-12-02-mopac-settlement/04.jpg",
        "width": 1179,
        "height": 1459,
        "alt": "和解が将来の受注機会に持つ意味"
      }
    ]
  },
  {
    "slug": "2026-12-02-customers-bank-ai-onboarding",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "Customers Bank × Palantir、口座開設を再設計",
    "summary": "FoundryとAIPで銀行の顧客体験をAIネイティブへ",
    "categories": [
      "STRATEGY",
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-customers-bank-ai-onboarding/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "Customers Bankとの銀行AIネイティブ化の協業"
      },
      {
        "src": "/research/2026-12-02-customers-bank-ai-onboarding/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "口座開設体験を強化する背景"
      },
      {
        "src": "/research/2026-12-02-customers-bank-ai-onboarding/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "AIと自動化を組み込む口座開設の仕組み"
      },
      {
        "src": "/research/2026-12-02-customers-bank-ai-onboarding/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "銀行業務の再設計で目指す姿"
      }
    ]
  },
  {
    "slug": "2026-12-02-marine-corps-maven-expansion",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "米海兵隊、Mavenを全組織へ拡大",
    "summary": "共通基盤化とODINによる日常業務への定着を整理",
    "categories": [
      "TECHNOLOGY",
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-marine-corps-maven-expansion/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "米海兵隊におけるMavenの利用範囲拡大"
      },
      {
        "src": "/research/2026-12-02-marine-corps-maven-expansion/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "Maven Smart Systemの機能と役割"
      },
      {
        "src": "/research/2026-12-02-marine-corps-maven-expansion/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "ODINによる日常の運用報告業務への活用"
      },
      {
        "src": "/research/2026-12-02-marine-corps-maven-expansion/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "標準基盤化の意味と誤解しやすい点"
      }
    ]
  },
  {
    "slug": "2026-12-02-sovereign-ai-customer-results",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "PalantirがソブリンAIの導入成果を公開",
    "summary": "防衛・建設・医療で進む業務専用AIの事例",
    "categories": [
      "TECHNOLOGY",
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-sovereign-ai-customer-results/01.jpg",
        "width": 1179,
        "height": 1465,
        "alt": "2026年10月21日発表のソブリンAI導入成果"
      },
      {
        "src": "/research/2026-12-02-sovereign-ai-customer-results/02.jpg",
        "width": 1179,
        "height": 1460,
        "alt": "L3Harrisの統合基盤と専用AIの成果"
      },
      {
        "src": "/research/2026-12-02-sovereign-ai-customer-results/03.jpg",
        "width": 1179,
        "height": 1459,
        "alt": "McCarthyの建設ノウハウを使うAI"
      },
      {
        "src": "/research/2026-12-02-sovereign-ai-customer-results/04.jpg",
        "width": 1179,
        "height": 1466,
        "alt": "Tampa General HospitalのAI管理モデル改善"
      }
    ]
  },
  {
    "slug": "2026-12-02-q3-2026-earnings-preview",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "Palantir Q3 2026決算プレビュー",
    "summary": "発表前に示された日程、前期実績、会社見通しと注目点",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-q3-2026-earnings-preview/01.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "Q3 2026決算発表の日程と焦点"
      },
      {
        "src": "/research/2026-12-02-q3-2026-earnings-preview/02.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "Q2 2026の主要な実績"
      },
      {
        "src": "/research/2026-12-02-q3-2026-earnings-preview/03.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "発表前のQ3 2026会社ガイダンス"
      },
      {
        "src": "/research/2026-12-02-q3-2026-earnings-preview/04.jpg",
        "width": 1600,
        "height": 2000,
        "alt": "決算で確認すべき3つのポイント"
      }
    ]
  },
  {
    "slug": "2026-12-02-rosenblatt-rbc-price-targets",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "目標株価が真っ二つ、RosenblattとRBCの見方",
    "summary": "10月27〜28日のアナリスト評価と論点を比較",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-rosenblatt-rbc-price-targets/01.jpg",
        "width": 1179,
        "height": 1462,
        "alt": "RosenblattとRBCの目標株価の比較"
      },
      {
        "src": "/research/2026-12-02-rosenblatt-rbc-price-targets/02.jpg",
        "width": 1179,
        "height": 1454,
        "alt": "Rosenblattの強気シナリオ"
      },
      {
        "src": "/research/2026-12-02-rosenblatt-rbc-price-targets/03.jpg",
        "width": 1179,
        "height": 1452,
        "alt": "RBC Capitalの慎重な見通し"
      },
      {
        "src": "/research/2026-12-02-rosenblatt-rbc-price-targets/04.jpg",
        "width": 1179,
        "height": 1454,
        "alt": "成長の持続性と株価評価をめぐる論点"
      }
    ]
  },
  {
    "slug": "2026-12-02-class-f-voting-rights",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "PalantirのClass Fとは？",
    "summary": "創業者の議決権を支える仕組みと株式保有との違い",
    "categories": [
      "FINANCIALS",
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-class-f-voting-rights/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "Class A・B・Fの違いと可変議決権"
      },
      {
        "src": "/research/2026-12-02-class-f-voting-rights/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "Class Fの持株比率と議決権の比較"
      },
      {
        "src": "/research/2026-12-02-class-f-voting-rights/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "Founder Voting Trustと創業者の意思決定"
      },
      {
        "src": "/research/2026-12-02-class-f-voting-rights/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "Ownership ThresholdとClass Fの役割"
      }
    ]
  },
  {
    "slug": "2026-12-02-thiel-share-purchase-plan",
    "date": "2026-12-02",
    "displayDate": "2026.12.02",
    "title": "Thiel関連会社が最大400万株の購入計画",
    "summary": "条件付きの取引計画と、取得実績を確認するための視点",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-12-02-thiel-share-purchase-plan/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "Thiel関連会社の最大400万株の購入計画"
      },
      {
        "src": "/research/2026-12-02-thiel-share-purchase-plan/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "Rule 10b5-1に基づく条件付き取引計画"
      },
      {
        "src": "/research/2026-12-02-thiel-share-purchase-plan/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "計画と取得実績を区別して確認するポイント"
      }
    ]
  },
  {
    "slug": "2026-11-02-q3-2026-results-highlights",
    "date": "2026-11-02",
    "displayDate": "2026.11.02",
    "title": "売上ほぼ2倍、Palantir Q3 2026決算ハイライト",
    "summary": "売上成長、米国事業、顧客拡大と利益・キャッシュ創出力",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-11-02-q3-2026-results-highlights/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "Q3 2026の売上高と米国事業の成長"
      },
      {
        "src": "/research/2026-11-02-q3-2026-results-highlights/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "米国民間企業向け売上高と政府向け売上高"
      },
      {
        "src": "/research/2026-11-02-q3-2026-results-highlights/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "既存顧客の売上継続率と大型契約"
      },
      {
        "src": "/research/2026-11-02-q3-2026-results-highlights/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "利益率・フリーキャッシュフローとRule of 40"
      }
    ]
  },
  {
    "slug": "2026-11-02-q3-2026-liabilities-cash",
    "date": "2026-11-02",
    "displayDate": "2026.11.02",
    "title": "負債があっても、借金はゼロ",
    "summary": "Q3 2026の契約負債と、それを支える資金の厚み",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-11-02-q3-2026-liabilities-cash/01.jpg",
        "width": 1179,
        "height": 1463,
        "alt": "2026年9月30日時点の借入残高と総負債"
      },
      {
        "src": "/research/2026-11-02-q3-2026-liabilities-cash/02.jpg",
        "width": 1179,
        "height": 1463,
        "alt": "顧客契約に伴う負債とその他の内訳"
      },
      {
        "src": "/research/2026-11-02-q3-2026-liabilities-cash/03.jpg",
        "width": 1179,
        "height": 1463,
        "alt": "契約負債がサービス提供に応じて解消する仕組み"
      },
      {
        "src": "/research/2026-11-02-q3-2026-liabilities-cash/04.jpg",
        "width": 1179,
        "height": 1463,
        "alt": "総負債を上回る資金と未使用融資枠"
      }
    ]
  },
  {
    "slug": "2026-10-12-q3-2026-earnings-date",
    "date": "2026-10-12",
    "displayDate": "2026.10.12",
    "title": "Palantir、Q3 2026決算日を発表",
    "summary": "11月2日の決算発表と説明会の予定を整理した告知資料",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-10-12-q3-2026-earnings-date/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "2026年第3四半期の決算発表日と説明会の案内"
      }
    ]
  },
  {
    "slug": "2026-10-09-map-tile-internationalization",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "地図タイルの国際化技術",
    "summary": "ユーザーの言語に合わせて地図上の文字情報を切り替える特許出願",
    "categories": [
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-map-tile-internationalization/01.jpg",
        "width": 1179,
        "height": 1460,
        "alt": "地図タイルの国際化技術と多言語対応の仕組み"
      }
    ]
  },
  {
    "slug": "2026-10-09-cloud-resource-management",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "クラウドリソース管理システム",
    "summary": "クラウド上のデータバケットを安全に作成・管理する特許出願",
    "categories": [
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-cloud-resource-management/01.jpg",
        "width": 1179,
        "height": 1462,
        "alt": "クラウドリソース管理システムの仕組みと特徴"
      }
    ]
  },
  {
    "slug": "2026-10-09-palantir-platforms-overview",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "Palantir主要製品まとめ",
    "summary": "Foundry・AIP・Gotham・Apolloの役割を4枚で整理",
    "categories": [
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-palantir-platforms-overview/01.jpg",
        "width": 1179,
        "height": 1453,
        "alt": "Foundry：データと業務をつなぐ基盤"
      },
      {
        "src": "/research/2026-10-09-palantir-platforms-overview/02.jpg",
        "width": 1179,
        "height": 1462,
        "alt": "AIP：AIを現実の業務に参加させる"
      },
      {
        "src": "/research/2026-10-09-palantir-platforms-overview/03.jpg",
        "width": 1179,
        "height": 1457,
        "alt": "Gotham：防衛・安全保障の意思決定OS"
      },
      {
        "src": "/research/2026-10-09-palantir-platforms-overview/04.jpg",
        "width": 1179,
        "height": 1452,
        "alt": "Apollo：どこでも安全に動かし続ける"
      }
    ]
  },
  {
    "slug": "2026-10-09-palantir-introduction",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "Palantirとは？",
    "summary": "会社の成り立ち、創業者、主要プラットフォームを知る入門資料",
    "categories": [
      "STRATEGY",
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-palantir-introduction/01.jpg",
        "width": 1179,
        "height": 1459,
        "alt": "Palantirの概要と名前の由来"
      },
      {
        "src": "/research/2026-10-09-palantir-introduction/02.jpg",
        "width": 1179,
        "height": 1453,
        "alt": "Peter ThielとAlex Karpの経歴"
      },
      {
        "src": "/research/2026-10-09-palantir-introduction/03.jpg",
        "width": 1179,
        "height": 1463,
        "alt": "Palantirは何をしている会社か"
      },
      {
        "src": "/research/2026-10-09-palantir-introduction/04.jpg",
        "width": 1179,
        "height": 1468,
        "alt": "Ontologyを中核とする主要4プラットフォーム"
      }
    ]
  },
  {
    "slug": "2026-10-09-goldman-sachs-buy-upgrade",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "Goldman Sachsが$PLTRを格上げ",
    "summary": "NeutralからBuyへ、目標株価230ドルと成長ドライバーを整理",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-goldman-sachs-buy-upgrade/01.jpg",
        "width": 1179,
        "height": 1457,
        "alt": "Goldman SachsによるBuyへの格上げと目標株価"
      },
      {
        "src": "/research/2026-10-09-goldman-sachs-buy-upgrade/02.jpg",
        "width": 1179,
        "height": 1459,
        "alt": "格上げの背景にある市場規模の拡大"
      },
      {
        "src": "/research/2026-10-09-goldman-sachs-buy-upgrade/03.jpg",
        "width": 1179,
        "height": 1462,
        "alt": "Goldman Sachsが見た成長ドライバー"
      },
      {
        "src": "/research/2026-10-09-goldman-sachs-buy-upgrade/04.jpg",
        "width": 1179,
        "height": 1460,
        "alt": "2027年に向けた評価と投資家の論点"
      }
    ]
  },
  {
    "slug": "2026-10-09-ontology-explained",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "Ontologyとは何か",
    "summary": "現実世界をモデル化し、データ・判断・行動をつなぐ仕組み",
    "categories": [
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-ontology-explained/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "Ontologyが組織の現実世界を表現する仕組み"
      },
      {
        "src": "/research/2026-10-09-ontology-explained/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "Object・Property・Linkの基本要素"
      },
      {
        "src": "/research/2026-10-09-ontology-explained/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "意思決定を表すData・Logic・Actions・Security"
      },
      {
        "src": "/research/2026-10-09-ontology-explained/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "AI時代にOntologyが重要になる理由"
      }
    ]
  },
  {
    "slug": "2026-10-09-chipotle-foundry-food-safety",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "Chipotle × Palantir、何が分かった？",
    "summary": "Foundryによる食品安全リスク管理の試験運用",
    "categories": [
      "TECHNOLOGY",
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-chipotle-foundry-food-safety/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "ChipotleによるFoundryの食品安全リスク管理の試験運用"
      }
    ]
  },
  {
    "slug": "2026-10-09-gartner-fde-warning",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "GartnerがFDEに警鐘",
    "summary": "Agentic AIの予測と、PalantirのFDEを読み解く視点",
    "categories": [
      "TECHNOLOGY",
      "STRATEGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-gartner-fde-warning/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "GartnerのFDEとAgentic AIに関する予測"
      },
      {
        "src": "/research/2026-10-09-gartner-fde-warning/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "PalantirのFDEを製品化と自走化から読み解く"
      }
    ]
  },
  {
    "slug": "2026-10-09-armada-sovereign-ai",
    "date": "2026-10-09",
    "displayDate": "2026.10.09",
    "title": "PalantirとArmadaが主権型AIで提携",
    "summary": "AIのソフトウェアからインフラまで、自ら管理する基盤へ",
    "categories": [
      "STRATEGY",
      "TECHNOLOGY"
    ],
    "images": [
      {
        "src": "/research/2026-10-09-armada-sovereign-ai/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "PalantirとArmadaの主権型AI提携"
      },
      {
        "src": "/research/2026-10-09-armada-sovereign-ai/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "主権型AIのモデル・データ・インフラ管理"
      },
      {
        "src": "/research/2026-10-09-armada-sovereign-ai/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "PalantirとArmadaが担うソフトウェアと設備"
      },
      {
        "src": "/research/2026-10-09-armada-sovereign-ai/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "導入の迅速化と拠点分散の利点"
      }
    ]
  },
  {
    slug: "2026-09-10-nvidia-palantir-sovereign-intelligence",
    date: "2026-09-10",
    displayDate: "2026.09.10",
    title: "NVIDIA × Palantir、Sovereign Intelligenceを発表",
    summary: "重要サプライチェーン向けAI基盤を共同展開",
    categories: ["TECHNOLOGY", "STRATEGY"],
    images: [
      {
        src: "/research/2026-09-10-nvidia-palantir-sovereign-intelligence/01.jpg",
        width: 1179,
        height: 1452,
        alt: "NVIDIAとPalantirがSovereign Intelligenceを発表",
      },
      {
        src: "/research/2026-09-10-nvidia-palantir-sovereign-intelligence/02.jpg",
        width: 1179,
        height: 1456,
        alt: "NVIDIAとPalantirの提携の仕組み",
      },
      {
        src: "/research/2026-09-10-nvidia-palantir-sovereign-intelligence/03.jpg",
        width: 1179,
        height: 1449,
        alt: "NVIDIAの実オペレーションにPalantirを導入する重要性",
      },
      {
        src: "/research/2026-09-10-nvidia-palantir-sovereign-intelligence/04.jpg",
        width: 1179,
        height: 1453,
        alt: "NVIDIAとPalantirの仕組みを他産業へ展開",
      },
    ],
  },
  {
    slug: "2026-09-08-palantir-nebius-partnership",
    date: "2026-09-08",
    displayDate: "2026.09.08",
    title: "Palantir × Nebiusが提携",
    summary: "企業が自分で管理できるAIを、より使いやすく",
    categories: ["STRATEGY", "TECHNOLOGY"],
    images: [
      {
        src: "/research/2026-09-08-palantir-nebius-partnership/01.jpg",
        width: 1179,
        height: 1453,
        alt: "PalantirとNebiusがSovereign AIインフラで提携",
      },
    ],
  },
  {
    slug: "2026-09-03-pwc-palantir-partnership",
    date: "2026-09-03",
    displayDate: "2026.09.03",
    title: "AIを、実験から“本番の業務”へ。",
    summary: "PwC × Palantir、企業AIを支える戦略的提携を拡大",
    categories: ["STRATEGY", "TECHNOLOGY"],
    images: [
      {
        src: "/research/2026-09-03-pwc-palantir-partnership/01.jpg",
        width: 1179,
        height: 1449,
        alt: "PwCとPalantirが企業AIを支える戦略的提携を拡大",
      },
    ],
  },
  {
    slug: "2026-08-21-security-forge",
    date: "2026-08-21",
    displayDate: "2026.08.21",
    title: "AIの速度でソフトウェアを守る",
    summary: "Security Forgeとは？",
    categories: ["TECHNOLOGY"],
    images: [
      {
        src: "/research/2026-08-21-security-forge/01.jpg",
        width: 1179,
        height: 1754,
        alt: "AIの速度でソフトウェアを守る",
      },
      {
        src: "/research/2026-08-21-security-forge/02.jpg",
        width: 1179,
        height: 1754,
        alt: "Security Forgeとは？",
      },
    ],
  },
  {
    slug: "2026-08-19-sovereignty-bootcamp",
    date: "2026-08-19",
    displayDate: "2026.08.19",
    title: "30日足らずで2回目のSovereignty Bootcampを開催",
    summary: "AI主権への需要が加速",
    categories: ["STRATEGY"],
    images: [
      {
        src: "/research/2026-08-19-sovereignty-bootcamp/01.jpg",
        width: 1179,
        height: 1757,
        alt: "30日足らずで2回目のSovereignty Bootcampを開催",
      },
    ],
  },
  {
    slug: "2026-08-03-q2-2026-financial-strength",
    date: "2026-08-03",
    displayDate: "2026.08.03",
    title: "$PLTR Q2 2026 財務の強さ",
    summary: "手元資金、Debtゼロ、本業の現金創出力",
    categories: ["FINANCIALS"],
    images: [
      {
        src: "/research/2026-08-03-q2-2026-financial-strength/01.png",
        width: 1122,
        height: 1402,
        alt: "PLTR Q2 2026の財務の強さ",
      },
      {
        src: "/research/2026-08-03-q2-2026-financial-strength/02.png",
        width: 1122,
        height: 1402,
        alt: "Palantirの財務基盤の強さ",
      },
      {
        src: "/research/2026-08-03-q2-2026-financial-strength/03.png",
        width: 1122,
        height: 1402,
        alt: "Palantirの本業の現金創出力",
      },
      {
        src: "/research/2026-08-03-q2-2026-financial-strength/04.png",
        width: 1122,
        height: 1402,
        alt: "Palantirの財務指標が示す成長力と守りの強さ",
      },
    ],
  },
  {
    slug: "2026-08-03-q2-2026-cash-flow",
    date: "2026-08-03",
    displayDate: "2026.08.03",
    title: "圧倒的なキャッシュ創出力と盤石な財務基盤",
    summary: "Q2 2026 決算ハイライト",
    categories: ["FINANCIALS"],
    images: [
      {
        src: "/research/2026-08-03-q2-2026-cash-flow/01.jpg",
        width: 1179,
        height: 1760,
        alt: "Q2 2026 圧倒的なキャッシュ創出力と盤石な財務基盤",
      },
    ],
  },
  {
    "slug": "2026-08-03-q2-2026-liabilities-cash",
    "date": "2026-08-03",
    "displayDate": "2026.08.03",
    "title": "負債と借金を一言で言うと？Q2 2026",
    "summary": "借入金ゼロ、契約負債と手元資金の内訳を整理",
    "categories": [
      "FINANCIALS"
    ],
    "images": [
      {
        "src": "/research/2026-08-03-q2-2026-liabilities-cash/01.png",
        "width": 1122,
        "height": 1402,
        "alt": "Q2 2026の借入金・総負債・現金の概要"
      },
      {
        "src": "/research/2026-08-03-q2-2026-liabilities-cash/02.png",
        "width": 1122,
        "height": 1402,
        "alt": "契約負債を中心とする負債の内訳"
      },
      {
        "src": "/research/2026-08-03-q2-2026-liabilities-cash/03.png",
        "width": 1122,
        "height": 1402,
        "alt": "現金・有価証券と財務安全性"
      },
      {
        "src": "/research/2026-08-03-q2-2026-liabilities-cash/04.png",
        "width": 1122,
        "height": 1402,
        "alt": "売上・利益・キャッシュ創出力の同時成長"
      }
    ]
  },
  {
    slug: "2026-07-29-quarterly-net-income",
    date: "2026-07-29",
    displayDate: "2026.07.29",
    title: "四半期純利益（損失）の推移",
    summary: "上場した四半期からQ1 2026まで",
    categories: ["FINANCIALS"],
    images: [
      {
        src: "/research/2026-07-29-quarterly-net-income/01.jpg",
        width: 1179,
        height: 655,
        alt: "Palantir 四半期純利益と損失の推移",
      },
    ],
  },
  {
    slug: "2026-07-24-analyst-price-targets",
    date: "2026-07-24",
    displayDate: "2026.07.24",
    title: "アナリスト目標株価",
    summary: "2026年6月から7月の公表分",
    categories: ["FINANCIALS"],
    images: [
      {
        src: "/research/2026-07-24-analyst-price-targets/01.jpg",
        width: 1179,
        height: 1761,
        alt: "Palantir アナリスト目標株価",
      },
    ],
  },
  {
    slug: "2026-07-16-quarterly-revenue",
    date: "2026-07-16",
    displayDate: "2026.07.16",
    title: "四半期売上高の推移",
    summary: "上場した四半期からQ1 2026まで",
    categories: ["FINANCIALS"],
    images: [
      {
        src: "/research/2026-07-16-quarterly-revenue/01.jpg",
        width: 2048,
        height: 1167,
        alt: "Palantir 四半期売上高の推移",
      },
    ],
  },
  {
    slug: "2026-07-12-partnerships",
    date: "2026-07-12",
    displayDate: "2026.07.12",
    title: "Palantir Partnerships 14件",
    summary: "新規・戦略的協業と既存提携の拡大",
    categories: ["STRATEGY"],
    images: [
      {
        src: "/research/2026-07-12-partnerships/01.jpg",
        width: 946,
        height: 1663,
        alt: "Palantir Partnerships 14件",
      },
    ],
  },
  {
    slug: "2026-07-01-karp-data-protection",
    date: "2026-07-01",
    displayDate: "2026.07.01",
    title: "AI時代のデータ保護と欧州の技術競争力",
    summary: "Alex Karpの発言を4枚で読み解く",
    categories: ["KARP", "TECHNOLOGY"],
    images: [
      {
        src: "/research/2026-07-01-karp-data-protection/01.jpg",
        width: 1672,
        height: 941,
        alt: "Karpの発言の核心",
      },
      {
        src: "/research/2026-07-01-karp-data-protection/02.jpg",
        width: 1672,
        height: 941,
        alt: "なぜアプリケーション層が重要なのか",
      },
      {
        src: "/research/2026-07-01-karp-data-protection/03.jpg",
        width: 1672,
        height: 941,
        alt: "Karpが本当に伝えたいこと",
      },
      {
        src: "/research/2026-07-01-karp-data-protection/04.jpg",
        width: 1672,
        height: 941,
        alt: "Karpの発言をどう受け止めるべきか",
      },
    ],
  },
  {
    slug: "2026-06-29-sovereign-ai-os",
    date: "2026-06-29",
    displayDate: "2026.06.29",
    title: "なぜ今、Sovereign AI OSなのか？",
    summary: "主権を守りながらAIを動かす仕組み",
    categories: ["TECHNOLOGY", "STRATEGY"],
    images: [
      {
        src: "/research/2026-06-29-sovereign-ai-os/01.jpg",
        width: 1179,
        height: 635,
        alt: "なぜ今、Sovereign AI OSなのか",
      },
      {
        src: "/research/2026-06-29-sovereign-ai-os/02.jpg",
        width: 1179,
        height: 635,
        alt: "Sovereign AI OSとは",
      },
      {
        src: "/research/2026-06-29-sovereign-ai-os/03.jpg",
        width: 1179,
        height: 635,
        alt: "PalantirとNVIDIAは何を担うのか",
      },
      {
        src: "/research/2026-06-29-sovereign-ai-os/04.jpg",
        width: 1179,
        height: 635,
        alt: "Sovereign AI OSで何がうれしいのか",
      },
    ],
  },
  {
    slug: "2026-05-04-revenue-and-sbc",
    date: "2026-05-04",
    displayDate: "2026.05.04",
    title: "売上は5.1倍、SBC比率は75.1%から12.3%へ",
    summary: "株式報酬の推移",
    categories: ["FINANCIALS"],
    images: [
      {
        src: "/research/2026-05-04-revenue-and-sbc/01.jpg",
        width: 1600,
        height: 900,
        alt: "売上と株式報酬比率の推移",
      },
    ],
  },
  {
    slug: "2026-05-04-q1-2026-highlights",
    date: "2026-05-04",
    displayDate: "2026.05.04",
    title: "Palantir Q1 2026",
    summary: "Q1決算で見る6つの重要指標",
    categories: ["FINANCIALS"],
    images: [
      {
        src: "/research/2026-05-04-q1-2026-highlights/01.jpg",
        width: 1004,
        height: 1567,
        alt: "Palantir Q1 2026の6つの重要指標",
      },
    ],
  },
  {
    slug: "2025-09-03-titan-system",
    date: "2025-09-03",
    displayDate: "2025.09.03",
    title: "米陸軍に最新AI地上局TITANシステム8基を納入へ",
    summary: "次世代の深層センシング能力を支える",
    categories: ["TECHNOLOGY", "STRATEGY"],
    images: [
      {
        src: "/research/2025-09-03-titan-system/01.jpg",
        width: 1179,
        height: 1751,
        alt: "米陸軍にTITANシステム8基を納入へ",
      },
    ],
  },
];
