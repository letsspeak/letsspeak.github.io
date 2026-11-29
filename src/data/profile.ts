// サイト全体で共有する基本情報。数字はここだけを直せば全ページに反映される。
// 根拠のない数字は載せない方針（職務経歴書と一致させる）。

// システム開発の開始年月（2009年8月、ゲームのデバッグ業務 PL から）
export const CAREER_START = { year: 2009, month: 8 }

// 年齢の計算用。生年月日は公開しない。
// 1985 年生まれ。誕生日は年の後半で、2026-11-29 の時点で 41 歳（本人に確認）。
// 誕生月は確認できていないので、仮に 11 月から 1 つ増やしている。
// 本当の誕生月がこれより早い年は、誕生月から 10 月までのあいだ 1 歳若く出る。
const AGE_BIRTH_YEAR = 1985
const AGE_UP_FROM_MONTH = 11

export const careerYears = (now: Date = new Date()): number => {
  const years = now.getFullYear() - CAREER_START.year
  return now.getMonth() + 1 >= CAREER_START.month ? years : years - 1
}

export const age = (now: Date = new Date()): number => {
  const years = now.getFullYear() - AGE_BIRTH_YEAR
  return now.getMonth() + 1 >= AGE_UP_FROM_MONTH ? years : years - 1
}

export const profile = {
  name: '大宮 将嗣',
  nameKana: 'オオミヤ マサツグ',
  handle: 'letsspeak',
  github: 'https://github.com/letsspeak',
  blog: 'https://blog.lsklab.com',
  x: 'https://x.com/letsspeak',
  employment: 'フリーランス（個人事業主）',
  employmentNote: '2017年10月から断続的に、2019年3月以降は継続',
  specialties: 'フルスタック開発（iOS／Android／Web／バックエンド／DB／インフラ）、UI/UX、データ分析基盤（Looker）、AI活用開発（Claude Code）',
  education: '北海道大学工学部 中退',
  environment: 'macOS／iPhone／Vim',
}

// 個人開発（公開済みのもの）。links は公開されているページだけを載せる
export interface PersonalProject {
  year: string
  title: string
  detail: string
  inProgress?: boolean
  links?: { label: string; url: string }[]
}

// 2026年11月に公開したもの。トップの「最近の活動」にも出す
export const GOMOKU_URL = 'https://gomoku.lsklab.com/'
export const LIFELOOPOPS_URL = 'https://lifeloopops.github.io/ja.html'

export const personalProjects: PersonalProject[] = [
  { year: '2016年', title: 'iOS向け ポケモンGO 個体値スキャナーアプリ', detail: 'App Store で公開' },
  { year: '2019年', title: 'Swift + React + Redux の SSR サイト', detail: 'CircleCI → AWS ECS への自動デプロイを構築' },
  { year: '2020年', title: 'Next.js + redux-observable の商品紹介サイト', detail: '' },
  { year: '2021年', title: 'AWS CDK + Lambda の自動投稿 BOT', detail: '感染者数を毎日ツイートする BOT' },
  {
    year: '2026年11月',
    title: 'LifeLoopOps',
    detail: '常時稼働のエージェントが生活の中で拾ったものを起点に、開発と運用をひと続きの輪として回すやり方を提唱。2026年11月時点では取り決めの段階',
    links: [
      { label: '紹介ページ', url: LIFELOOPOPS_URL },
      { label: 'ブログ記事', url: 'https://blog.lsklab.com/posts/2026-11/2026-11-29-lifeloopops' },
    ],
  },
  {
    year: '2026年11月',
    title: '無限五目並べ',
    detail: '無限に広がる盤面で AI と対戦する五目並べ。サーバーもログインもない静的な Web アプリ',
    links: [
      { label: '遊ぶ', url: GOMOKU_URL },
      { label: 'ブログ記事', url: 'https://blog.lsklab.com/posts/2026-11/2026-11-29-infinite-gomoku-release' },
    ],
  },
  { year: '2026年10〜11月', title: 'LLM API + RAG + エージェントの自習プロダクト', detail: 'Next.js + TypeScript + Claude API。2026年11月に公開予定', inProgress: true },
]
