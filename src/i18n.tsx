import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { en, enMeta } from './data/en'

// 日英の切り替え。
// 日本語が正で、英語は src/data/en.ts の辞書（キーは日本語の原文）から引く。
// 初期値は URL の ?lang=en、次に前回の選択（localStorage）、どちらもなければ日本語。
// 英語のときは URL に ?lang=en を付けるので、英語版をそのまま共有できる。

export type Lang = 'ja' | 'en'
type Vars = Record<string, string | number>

const STORAGE_KEY = 'lang'
const isLang = (value: string | null): value is Lang => value === 'ja' || value === 'en'

const detectLang = (): Lang => {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // localStorage が使えない環境では日本語から始める
  }
  return 'ja'
}

const fill = (text: string, vars?: Vars): string =>
  vars ? text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match)) : text

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// 「2025年8月 - 現在」→「Aug 2025 - Present」
const periodToEn = (period: string): string =>
  period.replace(/(\d{4})年(\d{1,2})月/g, (_, year: string, month: string) => `${MONTHS[Number(month) - 1]} ${year}`).replace('現在', 'Present')

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** 日本語の原文を渡すと、いまの言語の文面を返す。{name} は vars で置き換える */
  t: (ja: string, vars?: Vars) => string
  /** projects.ts の period を、いまの言語の書き方にする */
  period: (period: string) => string
}

const LangContext = createContext<LangContextValue | null>(null)

const JA_TITLE = document.title

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(detectLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // 保存できなくても切り替えはできる
    }
    const url = new URL(window.location.href)
    if (next === 'en') url.searchParams.set('lang', 'en')
    else url.searchParams.delete('lang')
    window.history.replaceState(window.history.state, '', url)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = lang === 'en' ? enMeta.title : JA_TITLE
  }, [lang])

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (ja, vars) => fill(lang === 'en' && Object.prototype.hasOwnProperty.call(en, ja) ? en[ja] : ja, vars),
      period: (period) => (lang === 'en' ? periodToEn(period) : period),
    }),
    [lang, setLang]
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = (): LangContextValue => {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang は LangProvider の中で使う')
  return value
}
