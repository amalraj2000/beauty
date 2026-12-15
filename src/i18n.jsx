import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)

const read = () => {
  try {
    return localStorage.getItem('lang') === 'ml' ? 'ml' : 'en'
  } catch {
    return 'en'
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(read)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  /** t('English', 'മലയാളം') */
  const t = useCallback((en, ml) => (lang === 'ml' && ml ? ml : en), [lang])
  /** loc(item, 'name') → item.ml.name when Malayalam is active */
  const loc = useCallback((o, k) => (lang === 'ml' && o.ml?.[k]) || o[k], [lang])

  return <Ctx.Provider value={{ lang, setLang, t, loc }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(Ctx)
