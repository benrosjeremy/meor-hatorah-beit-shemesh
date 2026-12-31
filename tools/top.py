# הפס העליון: זהה במבנה ובמיקום בכל השפות (תמיד מימין לשמאל), ובורר השפה נשאר באותו עמוד
LANGS=[('he','il','עברית','בחירת שפה'),('fr','fr','Français','Choisir la langue'),('en','gb','English','Choose language')]
def bar(page,cur):
    up='' if cur=='he' else '../'
    def url(l): return page if l==cur else up+('' if l=='he' else l+'/')+page
    def flag(c): return f'<img src="assets/img/flag-{c}.svg" alt="" width="18" height="12">'
    c=next(x for x in LANGS if x[0]==cur)
    a=''.join(f'<a href="{url(l)}" lang="{l}" hreflang="{l}" dir="auto"{" aria-current=\"true\"" if l==cur else ""}>{flag(f)}{t}</a>' for l,f,t,_ in LANGS)
    d=f'<details class="lang" dir="ltr"><summary aria-label="{c[3]}: {c[2]}">{flag(c[1])}<span lang="{cur}">{c[2]}</span></summary><div>{a}</div></details>'
    return f'<div class="top" dir="rtl"><div class="in"><span lang="he">בס״ד</span><span id="luach" dir="auto"></span>{d}</div></div>'
