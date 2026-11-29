import React from 'react'
import { projects } from '../../data/projects'
import { careerYears, GOMOKU_URL, LIFELOOPOPS_URL } from '../../data/profile'
import { useLang } from '../../i18n'

const Home: React.FC = () => {
  const { t, period } = useLang()
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' })
    }
  }

  const years = careerYears()
  const recent = projects.slice(0, 3)

  return (
    <section id="home" className="min-h-screen bg-gray-50 flex items-center -mt-16 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative bg-white overflow-hidden rounded-lg shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
              <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                <div className="sm:text-center lg:text-left">
                  <p className="text-sm font-semibold tracking-wide mb-4">
                    <span className="text-gray-700">{t('大宮 将嗣')}</span>
                    <a href="https://github.com/letsspeak" target="_blank" rel="noopener noreferrer" className="ml-2 text-primary-600 hover:text-primary-500">@letsspeak</a>
                  </p>
                  <h1 className="text-[1.75rem] tracking-normal font-extrabold text-gray-900 sm:text-4xl lg:text-[2.6rem] leading-[1.35] space-y-1">
                    <span className="block">{t('AI 機能を備えた')}</span>
                    <span className="block" style={{
                      background: 'linear-gradient(90deg, #2563eb 0%, #1d4ed8 30%, #7c3aed 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      // グラデーションは文字の箱の内側だけに塗られる。g や p の下に出る部分が切れないよう、下に余白を足して同じだけ詰める
                      paddingBottom: '0.2em',
                      marginBottom: '-0.2em',
                    }}>{t('ユーザー向けプロダクト')}</span>
                    <span className="block">
                      {t('を作る')}<span className="inline-block whitespace-nowrap">{t('フルスタックエンジニア')}</span>
                    </span>
                  </h1>
                  <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                    {t('iOS／Web／バックエンドを横断して {years} 年。Claude Code を日常的に設計・実装・テスト・レビューに組み込み、データ分析基盤から生成AI を使った業務支援ツールまで手がけています。', { years })}
                  </p>
                  <div id="hero-cta" className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                    <div className="rounded-md shadow">
                      <button
                        onClick={() => scrollToSection('projects')}
                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10"
                      >
                        {t('プロジェクト一覧')}
                      </button>
                    </div>
                    <div className="mt-3 sm:mt-0 sm:ml-3">
                      <button
                        onClick={() => scrollToSection('contact')}
                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-primary-100 hover:bg-primary-200 md:py-4 md:text-lg md:px-10"
                      >
                        {t('お問い合わせ')}
                      </button>
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </div>
          <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
            <div className="h-56 w-full bg-gradient-to-r from-primary-400 to-primary-600 sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center">
              <div className="text-white text-center px-6">
                <p className="text-xl font-semibold">iOS / Web / Backend / Data / AI</p>
                <p className="text-sm mt-2 opacity-90">{t('設計・実装からリリース、PM／PMO まで')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="mt-12">
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg leading-6 font-medium text-gray-900 mb-4">{t('最近の活動')}</h2>
              <div className="space-y-4">
                {recent.map((project) => (
                  <div key={project.id} className="border-l-4 border-primary-500 pl-4">
                    <h3 className="text-sm font-medium text-gray-900">
                      {t(project.title)}
                      {project.status === 'in-progress' && (
                        <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full">{t('進行中')}</span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-500">{t(project.description)}</p>
                    <p className="text-xs text-gray-400 mt-1">{t('{period}（{role}）', { period: period(project.period), role: project.role })}</p>
                  </div>
                ))}
                <div className="border-l-4 border-emerald-500 pl-4">
                  <h3 className="text-sm font-medium text-gray-900">
                    <a href={GOMOKU_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 underline decoration-gray-300 underline-offset-2">{t('無限五目並べ')}</a>
                    <span className="ml-2 bg-emerald-100 text-emerald-800 text-xs font-medium px-2 py-0.5 rounded-full">{t('公開')}</span>
                  </h3>
                  <p className="text-sm text-gray-500">{t('無限に広がる盤面で AI と対戦する五目並べ。三三・四四・長連の禁じ手あり。登録なしで、すぐ遊べます。')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('2026年11月（個人開発）')}</p>
                </div>
                <div className="border-l-4 border-emerald-500 pl-4">
                  <h3 className="text-sm font-medium text-gray-900">
                    <a href={LIFELOOPOPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 underline decoration-gray-300 underline-offset-2">LifeLoopOps</a>
                    <span className="ml-2 bg-emerald-100 text-emerald-800 text-xs font-medium px-2 py-0.5 rounded-full">{t('提唱')}</span>
                  </h3>
                  <p className="text-sm text-gray-500">{t('Life-in-the-Loop で回す開発と運用。常時稼働のエージェントが生活の中で拾ったものを起点に、開発と運用をひと続きの輪として回すやり方。')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('2026年11月（紹介ページを公開。取り決めの段階）')}</p>
                </div>
                <div className="border-l-4 border-purple-400 pl-4">
                  <h3 className="text-sm font-medium text-gray-900">
                    {t('LLM API／RAG／エージェントの自習プロダクト')}
                    <span className="ml-2 bg-purple-100 text-purple-800 text-xs font-medium px-2 py-0.5 rounded-full">{t('開発中')}</span>
                  </h3>
                  <p className="text-sm text-gray-500">{t('Next.js + TypeScript + Claude API。2026年11月に成果物を公開予定。')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('2026年10月 - （個人開発）')}</p>
                </div>
              </div>
              <div className="mt-6">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="text-primary-600 hover:text-primary-500 text-sm font-medium"
                >
                  {t('プロジェクト一覧を見る →')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
