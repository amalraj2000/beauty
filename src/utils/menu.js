import { CONTACT, SERVICES, SITE } from '../data/siteData'

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Opens a printable service menu — choose "Save as PDF" in the print dialog. */
export function printMenu(lang = 'en') {
  const ml = lang === 'ml'
  const pick = (s, k) => (ml && s.ml?.[k]) || s[k]
  const group = (cat, title) => `
    <h2>${esc(title)}</h2>
    <table>${SERVICES.filter((s) => s.cat === cat)
      .map((s) => `<tr><td><strong>${esc(pick(s, 'name'))}</strong><br><span>${esc(pick(s, 'desc'))}</span></td><td class="p">${esc(pick(s, 'price'))}</td></tr>`)
      .join('')}</table>`
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(SITE.name)} — ${ml ? 'സേവന മെനു' : 'Service Menu'}</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Jost:wght@400;500&family=Noto+Sans+Malayalam:wght@400;600&family=Noto+Serif+Malayalam:wght@600&display=swap" rel="stylesheet">
<style>
  body{font-family:${ml ? "'Noto Sans Malayalam'," : ''}Jost,sans-serif;color:#0f2a1a;margin:0;padding:32px 40px;max-width:800px;margin-inline:auto}
  header{text-align:center;border-bottom:2px solid #2f6b43;padding-bottom:16px;margin-bottom:8px}
  header img{width:80px;height:80px;border-radius:50%}
  h1{font-family:${ml ? "'Noto Serif Malayalam'," : ''}'Cormorant Garamond',serif;font-size:34px;margin:8px 0 2px}
  h2{font-family:${ml ? "'Noto Serif Malayalam'," : ''}'Cormorant Garamond',serif;color:#2f6b43;font-size:24px;margin:24px 0 6px}
  table{width:100%;border-collapse:collapse}
  td{padding:9px 0;border-bottom:1px solid #cfe8d2;vertical-align:top;font-size:14px}
  td span{color:#3a5545;font-size:12.5px}
  td.p{text-align:right;color:#2f6b43;white-space:nowrap;padding-left:16px;font-weight:500}
  footer{margin-top:28px;text-align:center;font-size:12.5px;color:#3a5545;line-height:1.7}
  @media print{body{padding:0}}
</style></head><body>
<header><img src="${location.origin}/logo-mark.png" alt=""><h1>${esc(SITE.name)}</h1><div>${ml ? 'സേവന മെനു' : 'Service Menu'} · ${ml ? 'വനിതകൾ & കുട്ടികൾ' : 'Ladies &amp; Kids'}</div></header>
${group('ladies', ml ? 'വനിതകൾ' : 'Ladies')}
${group('kids', ml ? 'കുട്ടികൾ' : 'Kids')}
<footer>${ml ? 'വിലകൾക്കും ബ്രൈഡൽ പാക്കേജുകൾക്കും ബന്ധപ്പെടുക' : 'For prices and bridal packages, please contact us'}<br>
${esc(CONTACT.phone)} · ${esc(ml ? CONTACT.hoursMl : CONTACT.hours)}<br>${esc(ml ? CONTACT.addressMl : CONTACT.address)}</footer>
</body></html>`
  const w = window.open('', '_blank')
  if (!w) return false
  w.document.open()
  w.document.write(html)
  w.document.close()
  const go = () => setTimeout(() => w.print(), 700)
  if (w.document.readyState === 'complete') go()
  else w.addEventListener('load', go)
  return true
}
