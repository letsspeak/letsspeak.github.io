// 英語の文面。キーは日本語の原文（画面に出している文字列そのもの）。
// 日本語を直したら、同じキーをここでも直す。キーが見つからないときは日本語のまま表示される。
// 数字・技術・年数は日本語側（profile.ts / projects.ts）が正。ここで数字を足したり変えたりしない。
// {name} の形は、表示のときに値へ置き換える。
export const en: Record<string, string> = {
  // ---- ナビゲーション、フッター ----
  'ホーム': 'Home',
  'プロフィール': 'Profile',
  'スキル': 'Skills',
  'プロジェクト': 'Projects',
  'お問い合わせ': 'Contact',
  'メニューを閉じる': 'Close menu',
  'メニューを開く': 'Open menu',
  'お問い合わせセクションへ移動': 'Go to the contact section',
  'お問い合わせはこちら': 'Contact me',
  '技術ブログ': 'Tech blog (Japanese)',
  'このサイトは Google アナリティクスでアクセスを計測しています。': 'This site uses Google Analytics to measure traffic.',
  'アクセス解析について': 'About analytics',

  // ---- ホーム ----
  '大宮 将嗣': 'Masatsugu Omiya',
  'AI 機能を備えた': 'A full-stack engineer',
  'ユーザー向けプロダクト': 'building user-facing products',
  'を作る': 'with AI features',
  'フルスタックエンジニア': '',
  'iOS／Web／バックエンドを横断して {years} 年。Claude Code を日常的に設計・実装・テスト・レビューに組み込み、データ分析基盤から生成AI を使った業務支援ツールまで手がけています。':
    '{years} years across iOS, web and backend. I use Claude Code every day for design, implementation, testing and review, and my work ranges from data analytics platforms to internal tools built on generative AI.',
  'プロジェクト一覧': 'Projects',
  '設計・実装からリリース、PM／PMO まで': 'From design and implementation to release, plus PM / PMO',
  '最近の活動': 'Recent activity',
  '進行中': 'In progress',
  '完了': 'Completed',
  '{period}（{role}）': '{period} ({role})',
  '無限五目並べ': 'Infinite Gomoku',
  '公開': 'Released',
  '無限に広がる盤面で AI と対戦する五目並べ。三三・四四・長連の禁じ手あり。登録なしで、すぐ遊べます。':
    'Gomoku against an AI on a board that extends without limit. Forbidden moves (double three, double four, overline) are supported. No sign-up; play right away. (The game is in Japanese.)',
  '2026年11月（個人開発）': 'Nov 2026 (personal project)',
  '提唱': 'Proposed',
  'Life-in-the-Loop で回す開発と運用。常時稼働のエージェントが生活の中で拾ったものを起点に、開発と運用をひと続きの輪として回すやり方。':
    'Development and operations run with life in the loop: an always-on agent picks things up in everyday life, and development and operations turn from there as one continuous loop.',
  '2026年11月（紹介ページを公開。取り決めの段階）': 'Nov 2026 (introduction page published; still at the stage of agreed conventions)',
  'LLM API／RAG／エージェントの自習プロダクト': 'Self-study product: LLM API / RAG / agents',
  '開発中': 'In development',
  'Next.js + TypeScript + Claude API。2026年11月に成果物を公開予定。': 'Next.js + TypeScript + Claude API. Release planned for November 2026.',
  '2026年10月 - （個人開発）': 'Oct 2026 - (personal project)',
  'プロジェクト一覧を見る →': 'See all projects →',

  // ---- プロフィール ----
  '自己紹介': 'About me',
  '基盤技術を押さえたうえで課題を論理的に分析し、多角的な視点から解決策を導くことを得意とする、フルスタックエンジニアの{name}です。':
    "I'm {name}, a full-stack engineer. My strength is analyzing problems logically on a solid grasp of the underlying technology, and working out solutions from several angles.",
  'ゲーム・スマホアプリ・行政サービス・流通・保険・金融の各領域で{years}年、iOS／Android／Web／バックエンド／DB／インフラを横断して、設計・実装からリリース、PM／PMO まで担当してきました。':
    'Over {years} years in games, mobile apps, public-sector services, logistics, insurance and finance, I have worked across iOS, Android, web, backend, databases and infrastructure, from design and implementation through release, and as PM / PMO.',
  '現在は金融機関向けの分析基盤と生成AI を用いた業務支援ツールを手がけ、Claude Code を設計・実装・テスト・レビューに日常的に組み込んでいます。次は AI 機能を備えたユーザー向けプロダクトを作る側に移りたいと考えており、LLM API／RAG／エージェントは自習プロダクト（Next.js + TypeScript）で実装中です（2026年11月に公開予定）。':
    'I currently work on an analytics platform and generative-AI internal tools for a financial institution, using Claude Code daily for design, implementation, testing and review. Next, I want to move to building user-facing products with AI features. I am implementing LLM API / RAG / agents in a self-study product (Next.js + TypeScript), with release planned for November 2026.',
  '経歴概要': 'Career summary',
  '2019年3月 - 現在': 'Mar 2019 - Present',
  '（2017年10月から断続的に活動）': '(intermittently since Oct 2017)',
  'フリーランスエンジニア': 'Freelance engineer',
  'iOS アプリ開発、Laravel／Vue での Web 開発、PM／PMO、データ分析基盤の構築まで担当。2025年2月からは AI 利用を前提とした開発環境の構築と、Claude Code を組み込んだ開発プロセスの整備を実践しています。':
    'iOS app development, web development with Laravel / Vue, PM / PMO, and building data analytics platforms. Since February 2025 I have been setting up development environments designed around AI and establishing development processes that incorporate Claude Code.',
  '2009年8月 - 2019年1月': 'Aug 2009 - Jan 2019',
  'ソフトウェアエンジニア・チームリーダー': 'Software engineer / team leader',
  '正社員ほか': 'Full-time and other employment',
  'ゲームのデバッグチーム PL（最大 50 名）から始まり、iOS ゲーム開発、テスト自動化、Java／Spring での Web 開発、行政向けサービスの運用保守などを経験。':
    'Started as project leader of a game debugging team (up to 50 people), then iOS game development, test automation, web development with Java / Spring, and operation and maintenance of public-sector services.',
  '個人開発': 'Personal projects',
  '基本情報': 'Basic information',
  '氏名': 'Name',
  '{name}（{kana}）／ {handle}': 'Masatsugu Omiya ({name}) / {handle}',
  '年齢': 'Age',
  '{age}歳': '{age}',
  '活動形態': 'Status',
  'フリーランス（個人事業主）': 'Freelance (sole proprietor)',
  '経験': 'Experience',
  'システム開発 2009年8月〜（{years}年）、参画案件 18 件。PM／PMO／PL／TL 経験あり':
    'Software development since Aug 2009 ({years} years), 18 projects. Experience as PM / PMO / PL / TL',
  '専門分野': 'Specialties',
  'フルスタック開発（iOS／Android／Web／バックエンド／DB／インフラ）、UI/UX、データ分析基盤（Looker）、AI活用開発（Claude Code）':
    'Full-stack development (iOS / Android / web / backend / DB / infrastructure), UI/UX, data analytics platforms (Looker), AI-assisted development (Claude Code)',
  '学歴': 'Education',
  '北海道大学工学部 中退': 'Hokkaido University, School of Engineering (left before graduating)',
  '開発環境': 'Environment',
  'macOS／iPhone／Vim': 'macOS / iPhone / Vim',
  '強み': 'Strengths',
  '論理的な課題分析': 'Logical problem analysis',
  '基盤技術を押さえたうえで課題を論理的に分析し、多角的な視点からソリューションを導きます。':
    'I analyze problems logically on a solid grasp of the underlying technology and work out solutions from several angles.',
  'AI を組み込んだ開発プロセス': 'AI built into the development process',
  'Claude Code を設計・実装・テスト・レビューに日常的に使用。AI 前提の開発環境をゼロから構築した実績があります。':
    'I use Claude Code daily for design, implementation, testing and review, and have built an AI-first development environment from scratch.',
  'フルスタック': 'Full stack',
  'iOS／Android／Web／バックエンド／DB／インフラを横断し、設計からリリースまで一人で通せます。':
    'Across iOS, Android, web, backend, databases and infrastructure, I can take a product from design to release on my own.',
  'データ分析基盤': 'Data analytics platforms',
  'Looker／LookML／BigQuery による分析基盤と KPI ダッシュボードの設計・実装。':
    'Design and implementation of analytics platforms and KPI dashboards with Looker / LookML / BigQuery.',
  'マネジメント': 'Management',
  'PM／PMO／PL／TL として、多国籍チームや最大 50 名規模のチームを推進してきました。':
    'As PM / PMO / PL / TL, I have led multinational teams and teams of up to 50 people.',
  '多業界': 'Many industries',
  'ゲーム、行政、流通、保険、金融、人材、エンタメなど幅広い業種での開発経験。':
    'Development experience across games, public sector, logistics, insurance, finance, staffing, entertainment and more.',
  'リンク': 'Links',
  '技術ブログ: blog.lsklab.com': 'Tech blog (Japanese): blog.lsklab.com',

  // 個人開発の一覧（profile.ts）
  '2016年': '2016',
  '2019年': '2019',
  '2020年': '2020',
  '2021年': '2021',
  '2026年11月': 'Nov 2026',
  '2026年10〜11月': 'Oct-Nov 2026',
  'iOS向け ポケモンGO 個体値スキャナーアプリ': 'IV scanner app for Pokémon GO (iOS)',
  'App Store で公開': 'released on the App Store',
  'Swift + React + Redux の SSR サイト': 'SSR site with Swift + React + Redux',
  'CircleCI → AWS ECS への自動デプロイを構築': 'automated deployment from CircleCI to AWS ECS',
  'Next.js + redux-observable の商品紹介サイト': 'Product showcase site with Next.js + redux-observable',
  'AWS CDK + Lambda の自動投稿 BOT': 'Auto-posting bot with AWS CDK + Lambda',
  '感染者数を毎日ツイートする BOT': 'a bot that tweeted daily infection counts',
  '常時稼働のエージェントが生活の中で拾ったものを起点に、開発と運用をひと続きの輪として回すやり方を提唱。2026年11月時点では取り決めの段階':
    'a proposed way of running development and operations as one continuous loop, starting from what an always-on agent picks up in everyday life. As of November 2026 it is at the stage of agreed conventions',
  '紹介ページ': 'Intro page (JA)',
  'ブログ記事': 'Blog post (JA)',
  '無限に広がる盤面で AI と対戦する五目並べ。サーバーもログインもない静的な Web アプリ':
    'gomoku against an AI on a board that extends without limit; a static web app with no server and no login',
  '遊ぶ': 'Play',
  'LLM API + RAG + エージェントの自習プロダクト': 'Self-study product: LLM API + RAG + agents',
  'Next.js + TypeScript + Claude API。2026年11月に公開予定': 'Next.js + TypeScript + Claude API; release planned for November 2026',
  '{title}（{detail}）': '{title} ({detail})',

  // ---- スキル ----
  'スキル一覧': 'Skills',
  '年数は職務経歴書と同じ値です。各スキルの下に、実際に使用した案件を示しています。':
    'Years match my résumé. Under each skill are the projects where I actually used it.',
  '経験レベル {level} / 5': 'Experience level {level} of 5',
  '1年未満': '< 1 yr',
  '1年未満〜': '< 1 yr and up',
  '1年': '1 yr',
  '1〜2年': '1-2 yrs',
  '2〜3年': '2-3 yrs',
  '3年': '3 yrs',
  '3〜4年': '3-4 yrs',
  '5年': '5 yrs',
  '5年以上': '5+ yrs',
  '5〜9年': '5-9 yrs',
  '7年': '7 yrs',
  '10年以上': '10+ yrs',
  '自習中': 'Self-study',
  'モバイル開発': 'Mobile development',
  'Web フロントエンド': 'Web frontend',
  'バックエンド': 'Backend',
  'データ・インフラ': 'Data and infrastructure',
  'AI 活用': 'Working with AI',
  'iOS（UIKit）': 'iOS (UIKit)',
  'Looker／LookML': 'Looker / LookML',
  '生成AI 活用（業務支援ツール構築）': 'Generative AI (building internal tools)',
  'LLM API／RAG／エージェント': 'LLM API / RAG / agents',
  '店頭タブレット': 'In-store tablet app',
  'ファンサイト': 'Fan site app',
  '勤怠管理アプリ': 'Attendance app',
  'ソーシャルゲーム開発': 'Social game development',
  'スマホゲーム共同開発': 'Mobile game co-development',
  'テスト自動化': 'Test automation',
  '流通システム': 'Logistics system',
  'タスク・人材管理': 'Task and HR management',
  '保険加入者登録サイト': 'Insurance registration site',
  '個人開発（SSR サイト）': 'Personal project (SSR site)',
  '社内システム保守': 'Internal system maintenance',
  '就活支援サイト': 'Job-hunting support site',
  '予約システム': 'Reservation system',
  '金融機関向け業務自動化': 'Automation for a financial institution',
  '金融機関向け分析基盤 ほか': 'Analytics platform for a financial institution, and others',
  'ソーシャルゲーム運用': 'Social game operations',
  '金融機関向け分析基盤': 'Analytics platform for a financial institution',
  '個人開発（ECS, CDK, Lambda）': 'Personal projects (ECS, CDK, Lambda)',
  '金融機関向け分析基盤（BigQuery）': 'Analytics platform for a financial institution (BigQuery)',
  '各案件の開発環境': 'Development environments on client projects',
  '全案件': 'All projects',
  '金融機関向け業務支援': 'Internal tools for a financial institution',
  '勤怠管理アプリ（AI 前提の開発環境）': 'Attendance app (AI-first development environment)',
  '自習プロダクト（2026年11月公開予定）': 'Self-study product (release planned for Nov 2026)',
  '技術スタック': 'Tech stack',
  '職務経歴書に記載している使用経験のある技術の一覧です。': 'Technologies I have used, as listed in my résumé.',
  '言語': 'Languages',
  'フレームワーク': 'Frameworks',
  'ソフトウェア': 'Software',
  'クラウド': 'Cloud',
  '{years}年': '{years} yrs',
  'システム開発（2009年8月〜）': 'Software development (since Aug 2009)',
  '{n}件': '{n}',
  '参画案件': 'Projects',
  '実務で使用した主要技術': 'Core technologies used professionally',

  // ---- プロジェクト（画面の文言） ----
  '{n} 件': '{n} projects',
  '職務経歴書と同じ内容を新しい順に掲載しています。所属・取引先は業種のみ記載しています。':
    'Listed newest first, with the same content as my résumé. Employers and clients are shown by industry only.',
  '期間: {period}（{months}ヶ月）': 'Period: {period} ({months} mo)',
  '役割: {role}': 'Role: {role}',
  ' ／ 規模: {n}名': ' / Team: {n}',
  '業種: {industry} ／ {employment}': 'Industry: {industry} / {employment}',
  '{industry} ／ {employment}': '{industry} / {employment}',
  '詳細を見る →': 'View details →',
  'プロジェクト一覧に戻る': 'Back to projects',
  '担当内容': 'Responsibilities',
  'プロジェクト詳細': 'Project details',
  '期間': 'Period',
  '{period}（{months}ヶ月）': '{period} ({months} mo)',
  '役割': 'Role',
  'チーム規模': 'Team size',
  '{n}名': '{n} people',
  '業種・契約形態': 'Industry / employment',
  '使用技術': 'Technologies',
  'プロジェクトへの取り組み方針': 'How I approach projects',
  'AI を前提にした開発': 'AI-first development',
  'Claude Code を設計・実装・テスト・レビューに組み込み、開発環境もその前提で構築します。':
    'I build Claude Code into design, implementation, testing and review, and set up the development environment on that basis.',
  '技術選択': 'Technology selection',
  'プロジェクトの要件に最適な技術スタックを調査・選定し、根拠をドキュメントに残します。':
    'I research and select the tech stack that best fits the requirements, and document the reasoning.',
  '協調性': 'Collaboration',
  '多国籍チームや大人数のチームでも、タスク管理と技術支援で全体を前に進めます。':
    'In multinational or large teams, I keep the whole project moving through task management and technical support.',
  '一貫した担当': 'End-to-end involvement',
  '要件定義・設計から実装、リリース、運用保守まで通して関わります。':
    'I stay involved from requirements and design through implementation, release, and operation and maintenance.',
  '生成AI': 'Generative AI',
  '正社員': 'Full-time',
  '契約社員': 'Contract employee',
  'アルバイト': 'Part-time',
  'フリーランス': 'Freelance',

  // 業種
  '金融': 'Finance',
  '人材（派遣）': 'Staffing (temporary staffing)',
  'Web サービス（自社開発）': 'Web service (in-house product)',
  '保険': 'Insurance',
  'エンターテインメント': 'Entertainment',
  '金融・コンサルティング': 'Finance / consulting',
  'モビリティ': 'Mobility',
  'IT（SIer）': 'IT (systems integrator)',
  'ゲーム': 'Games',
  '流通・物流': 'Distribution / logistics',
  '行政・観光': 'Public sector / tourism',
  '人材': 'Staffing',
  'ロボティクス': 'Robotics',
  'ゲーム・動画配信': 'Games / video streaming',

  // ---- プロジェクト（projects.ts の中身） ----
  '金融機関向け マーケティング施策分析基盤の開発・AI 業務支援': 'Marketing analytics platform and AI-assisted internal tools for a financial institution',
  'Looker／LookML による分析基盤の設計・実装、Python 自動化、生成AI 業務支援ツールの構築、UI/UX 改善提案':
    'Design and implementation of an analytics platform with Looker / LookML, Python automation, internal tools built on generative AI, and UI/UX improvement proposals',
  'マーケティング施策に関する分析基盤の設計・実装（Looker／LookML／BigQuery）': 'Designed and implemented an analytics platform for marketing campaigns (Looker / LookML / BigQuery)',
  '分析基盤の機能拡張と、外部ツール連携部分の技術設計・コードレビュー': 'Extended the analytics platform; technical design and code review for integrations with external tools',
  '配信対象者抽出や条件判定を行うバッチ処理の設計・実装': 'Designed and implemented batch jobs for audience extraction and condition evaluation',
  'Python による業務自動化ツールの設計・実装・テスト': 'Designed, implemented and tested business automation tools in Python',
  '生成AI を用いた社内業務支援ツールの構築（ドキュメント生成、コード生成支援、ナレッジ検索）': 'Built internal tools using generative AI (document generation, code generation support, knowledge search)',
  '既存業務システムの UI/UX 改善提案（HTML プロトタイプ・資料の作成）': 'Proposed UI/UX improvements for existing business systems (HTML prototypes and documents)',
  'Claude Code を設計・実装・テスト・レビューに組み込んだ AI 活用開発プロセスの整備': 'Established an AI-assisted development process with Claude Code built into design, implementation, testing and review',

  '外国人労働者の登録・勤怠管理アプリ開発': 'Registration and attendance app for foreign workers',
  'PM として受託開発案件の立ち上げから参画。AI 利用を前提とした開発環境をゼロから構築し、NFC 読み取りロジックを実装':
    'Joined a contract development project from its start as PM. Built an AI-first development environment from scratch and implemented NFC reading logic',
  '受託開発案件のスタートから参画し、PM として提案書の作成など営業支援を担当': 'Joined the contract development project from the start; as PM, supported sales, including writing proposals',
  'AI 利用を想定した開発環境をゼロベースから構築': 'Built a development environment designed for AI use from scratch',
  'バックエンド、フロントエンド、ネイティブアプリのベースを作成': 'Created the foundations of the backend, frontend and native apps',
  'NFC 読み取りについて仕様をもとにロジックを作成': 'Wrote the NFC reading logic from the specification',
  '外国人を含むプロジェクトメンバーのタスク管理、技術支援': 'Task management and technical support for project members, including non-Japanese members',

  'タスク・人材管理サービス開発': 'Task and HR management service',
  '自社開発案件に初期から参画し、PMO として海外メンバーの多い体制で要件定義・設計を支援':
    'Joined an in-house product from its early stage; as PMO, supported requirements and design in a team with many overseas members',
  '自社開発案件に初期から参画し、PMO としてプロジェクト運用を支援': 'Joined the in-house product from its early stage and supported project operations as PMO',
  '海外メンバーが多い状況での要件定義、設計業務の支援': 'Supported requirements definition and design in a team with many overseas members',
  '開発メンバーの技術支援': 'Technical support for developers',

  '新規保険加入者登録用 Web サイト開発': 'Registration website for new insurance policyholders',
  '受託開発案件に途中参画し、PMO としてプロジェクト運用とセキュリティ診断を支援。Java 研修講師も担当':
    'Joined a contract development project midway; as PMO, supported project operations and security assessment. Also taught Java training',
  '保険会社からの受託開発案件に途中参画し、PMO としてプロジェクト運用を支援': 'Joined a contract development project for an insurance company midway and supported project operations as PMO',
  'セキュリティ診断に関する技術的支援': 'Technical support for security assessment',
  'Java 研修講師': 'Java training instructor',

  '新規ファンサイト iOS アプリ開発': 'iOS app for a new fan site',
  '新規デビュー予定アーティストのファンサイトアプリ。チャット UI などゼロベースで構築された UI の iOS 実装':
    'Fan site app for an artist about to debut. iOS implementation of a UI designed from scratch, including a chat UI',
  '新規デビュー予定アーティストのファンサイトアプリの開発': 'Developed the fan site app for an artist about to debut',
  'チャット UI など、ゼロベースで構築された UI の iOS 向け実装': 'Implemented for iOS a UI designed from scratch, including a chat UI',

  '店頭利用タブレットアプリケーションの開発': 'In-store tablet application',
  '店頭で利用される iOS タブレットアプリの開発と、マルチタスク対応にともなう UI 刷新': 'Development of an iOS tablet app used in stores, and a UI overhaul for multitasking support',
  '店頭で利用されている iOS タブレットアプリケーションの開発': 'Developed an iOS tablet application used in stores',
  'マルチタスク対応にともなう UI 刷新': 'Overhauled the UI for multitasking support',

  'MaaS システムの開発': 'MaaS system',
  'マスターデータ投入ツールの開発と、エンドユーザー向け iOS アプリの開発・リリース': 'Developed a master data loading tool, and developed and released the end-user iOS app',
  'MaaS システムのマスターデータ投入ツールの開発': 'Developed the master data loading tool for the MaaS system',
  'エンドユーザー向け iOS 版アプリの開発、リリース': 'Developed and released the end-user iOS app',

  '新規プロジェクト立ち上げに向けた技術調査・選定': 'Technology research and selection for a new project',
  'OS／言語／フレームワーク／ミドルウェア／クラウド／データ基盤／CI・CD を横断的に調査・選定しドキュメント化':
    'Researched, selected and documented technologies across OS, languages, frameworks, middleware, cloud, data platforms and CI/CD',
  '新規プロジェクトの立ち上げに向けて、利用技術（OS／言語／フレームワーク／ミドルウェア／クラウド環境／データ基盤／CI・CD 環境）のメリット・デメリットを調査・選定':
    'For the launch of a new project, researched the pros and cons of candidate technologies (OS, languages, frameworks, middleware, cloud, data platforms, CI/CD) and selected them',
  '選定結果のドキュメント作成': 'Documented the selection results',

  '社内向けシステムの保守開発': 'Maintenance and development of internal systems',
  '既存の社内向けシステムの保守・移行調査と、新規社内向けシステムの開発': 'Maintenance and migration research for existing internal systems, and development of a new internal system',
  '既存の社内向けシステム（Java）の保守および移行にともなう仕様調査': 'Maintained an existing internal system (Java) and researched its specifications for migration',
  '新規社内向けシステムの開発（PHP）': 'Developed a new internal system (PHP)',
  '社内向け CMS の保守・更新対応': 'Maintained and updated an internal CMS',

  'ソーシャルゲームの運用': 'Social game operations',
  '25 名体制でのソーシャルゲーム運用': 'Operated a social game in a team of 25',

  '流通関連システム開発': 'Logistics-related systems',
  'ドライバーアプリと基盤サービスの開発・運用保守、DB 設計': 'Development, operation and maintenance of a driver app and platform services; database design',
  'ドライバーアプリの開発、運用保守': 'Developed, operated and maintained the driver app',
  '基盤サービスの開発、運用保守': 'Developed, operated and maintained platform services',
  'DB 設計': 'Database design',

  '予約システムの開発': 'Reservation systems',
  '行政向けサービスの運用保守、クルーズ予約システムと PDF 自動翻訳システムの開発':
    'Operation and maintenance of a public-sector service; development of a cruise reservation system and an automatic PDF translation system',
  '行政向けサービスの運用保守': 'Operated and maintained a public-sector service',
  'クルーズ予約システムの開発': 'Developed a cruise reservation system',
  'PDF の自動翻訳システムの開発': 'Developed an automatic PDF translation system',

  '就活支援サイト開発': 'Job-hunting support site',
  '就活支援 Web サイトの開発と DB 設計': 'Development of a job-hunting support website, and database design',
  '就活支援サイトの開発': 'Developed the job-hunting support site',

  '展示用ロボットコントロール': 'Control of exhibition robots',
  'ショッピングモール展示用ロボットのスケジュール制御アプリケーション開発': 'Developed a schedule control application for robots exhibited in a shopping mall',
  'ショッピングモール展示用ロボットのコントロール': 'Control of robots exhibited in a shopping mall',
  'スケジュール制御アプリケーションの開発': 'Developed the schedule control application',

  'スマホアプリのテスト自動化': 'Test automation for mobile apps',
  'iOS／Android アプリのテスト自動化基盤の構築と、簡易 DSL の言語内処理': 'Built a test automation platform for iOS / Android apps, and the internal processing of a simple DSL',
  'テスト自動化業務のプログラミング': 'Programming for test automation',
  '簡単な DSL の言語内処理': 'Internal processing of a simple DSL',

  'スマホ向けゲームの共同開発': 'Co-development of a mobile game',
  'クライアントチームリーダーとしてスマホゲームの共同開発を推進': 'Led the client-side team in the co-development of a mobile game',
  'クライアント側プログラミング': 'Client-side programming',
  'クライアントチームリーダー': 'Client-side team leader',
  'サーバー側開発ツールの調整': 'Coordination of server-side development tools',

  'iOS 向けソーシャルゲーム開発': 'Social game for iOS',
  '企画からクライアント側プログラミング、スケジュール調整まで担当': 'Handled planning, client-side programming and schedule coordination',
  '企画、プログラミング': 'Planning and programming',
  'クライアント、スケジュールの調整': 'Coordination with the client and of the schedule',

  'ゲームのデバッグ業務': 'Game debugging',
  '最大 50 名のデバッグチームを PL として管理。スケジュール管理とクライアントマネジメント':
    'Managed a debugging team of up to 50 as project leader; schedule management and client management',
  'デバッグ作業、成果物の精査、チェック項目の選定': 'Debugging, reviewing deliverables, and selecting check items',
  'リーダー業務、スケジュール管理、クライアントマネジメント': 'Team leadership, schedule management, and client management',
  '最大 50 名のチーム管理': 'Managed a team of up to 50',

  // ---- お問い合わせ ----
  'お気軽にお声がけください': 'Feel free to get in touch',
  'プロジェクトのご相談、技術的なお問い合わせ、協業のご提案など、どのような内容でもお気軽にご連絡ください。':
    'Project inquiries, technical questions, proposals to work together: please contact me about anything.',
  'AI 機能を備えたプロダクト開発、Web・モバイルアプリ開発、データ分析基盤、プロジェクト管理について、技術的な実現可能性や最適なアプローチをご相談いただけます。':
    'I can discuss technical feasibility and the best approach for products with AI features, web and mobile app development, data analytics platforms, and project management.',
  '対応可能な案件': 'Work I can take on',
  'AI 機能を備えたプロダクトの開発': 'Products with AI features',
  'LLM API／RAG／エージェントは自習中。2026年11月に成果物を提示予定': 'Studying LLM API / RAG / agents on my own; I plan to show the result in November 2026',
  'Web アプリケーション開発': 'Web application development',
  'Vue／React、TypeScript、Laravel': 'Vue / React, TypeScript, Laravel',
  'モバイルアプリ開発': 'Mobile app development',
  'iOS（Swift／UIKit）、Android（Kotlin）': 'iOS (Swift / UIKit), Android (Kotlin)',
  'データ分析基盤の構築': 'Building data analytics platforms',
  'Looker／LookML／BigQuery': 'Looker / LookML / BigQuery',
  'プロジェクト管理・技術支援': 'Project management and technical support',
  'PM／PMO、開発メンバーの技術支援、研修講師': 'PM / PMO, technical support for developers, training instructor',
  'お問い合わせフォーム': 'Contact form',
  '下記フォームよりご連絡ください。通常 2〜3 営業日以内にご返信いたします。':
    'Please use the form below (the form itself is in Japanese; you can write in English). I usually reply within 2-3 business days.',
  '読み込んでいます…': 'Loading…',
  'フォームが表示されない場合はこちら': 'Open the form in a new tab if it does not appear',
  '現在、お問い合わせフォームを準備中です。': 'The contact form is being prepared.',
  'お急ぎの場合は、GitHub または X のDMにてご連絡ください。': 'If it is urgent, please contact me by direct message on GitHub or X.',
  '準備中': 'Coming soon',
  '対応時間': 'Hours',
  '平日: 9:00 - 18:00': 'Weekdays: 9:00 - 18:00 (JST)',
  '土日祝: 要相談': 'Weekends and holidays: by arrangement',
  '※ お急ぎの場合はその旨をフォームにご記載ください': 'If it is urgent, please say so in the form',
}

// ページのタイトルと説明（src/index.html の日本語に対応）
export const enMeta = {
  title: 'Masatsugu Omiya (letsspeak) | lskLab - Full-stack engineer portfolio',
}
