# בונה את fr/ ו־en/ מתוך עמודי העברית. נכשל אם נשאר טקסט עברי בלי תרגום.
import sys,re,json,os
R=sys.argv[1]; S=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,S)
from tr import T
HE=json.load(open(S+'/he.json'))
rows=[l.split('|') for l in T.split('\n') if l.strip()]; assert len(rows)==len(HE)
D={lg:{h:r[i].replace('~ ',' ').replace(' ~',' ') for h,r in zip(HE,rows)} for i,lg in enumerate(['fr','en'])}
D['fr'].update({'בחירה בעמוד התשלום':'Choisir sur la page de paiement','לתרומה בנדרים פלוס':'Donner via Nedarim Plus','התשלום מתבצע בעמוד המאובטח של נדרים פלוס. היעד והסכום שבחרתם עוברים לשם.':'Le paiement s’effectue sur la page sécurisée de Nedarim Plus (en anglais). La destination et le montant choisis y sont transmis.'})
D['en'].update({'בחירה בעמוד התשלום':'Choose on the payment page','לתרומה בנדרים פלוס':'Donate via Nedarim Plus','התשלום מתבצע בעמוד המאובטח של נדרים פלוס. היעד והסכום שבחרתם עוברים לשם.':'Payment is made on the secure Nedarim Plus page. Your chosen designation and amount are passed on to it.'})
T2={'העברה בנקאית ותרומות מחו״ל': ('Virement bancaire et dons de l’étranger', 'Bank transfer and donations from abroad'), 'על שם העמותה:': ('Au nom de l’association :', 'In the name of the association:'), 'תורמים מצרפת': ('Donateurs de France', 'Donors in France'), 'תרומה באתר Allodons': ('Donner sur Allodons', 'Donate on Allodons'), 'יש לציין שהתרומה מיועדת למוסדות הרב אשר אביטן בבית שמש. קבלה (Cerfa) נשלחת ישירות.': ('À noter que ce don est destiné aux institutions du Rav Asher Abitan de Beit Shemesh. Un reçu Cerfa vous sera directement délivré.', 'Please note that the donation is for the institutions of Rav Asher Avitan of Beit Shemesh. A French tax receipt (Cerfa) is sent directly.'), 'תורמים מארצות הברית': ('Donateurs des États-Unis', 'Donors in the United States'), 'יש לציין שהתרומה מיועדת למוסדות הרב אשר אביטן בבית שמש.': ('À noter que ce don est destiné aux institutions du Rav Asher Abitan de Beit Shemesh.', 'Please note that the donation is for the institutions of Rabbi Asher Avitan of Beit Shemesh.')}
for k,(f,e) in T2.items(): D['fr'][k]=f; D['en'][k]=e
D['fr']['הבקשה נפתחת כהודעת דוא״ל למזכירות, ואינה נשמרת באתר. אפשר גם להתקשר.']='La demande s’ouvre comme un e-mail au secrétariat et n’est pas conservée sur le site. Vous pouvez aussi téléphoner.'
D['en']['הבקשה נפתחת כהודעת דוא״ל למזכירות, ואינה נשמרת באתר. אפשר גם להתקשר.']='The application opens as an email to the office and is not stored on the site. You can also call.'
for _l in open(S+'/tr_yp.txt').read().split('\n'):
    _h,_f,_e=_l.split('|'); D['fr'][_h]=_f; D['en'][_h]=_e
PAGES=['index','yeshiva','beit-knesset','kollel','donate','contact','register','gallery','meor-hatorah']
import top
for lg in ['fr','en']:
    os.makedirs(f'{R}/{lg}',exist_ok=True)
    for p in PAGES:
        h=open(f'{R}/{p}.html').read()
        h=re.sub(r'<!-- טיוטה.*?-->','<!-- Draft: remove the next line once the site is approved -->',h)
        h=re.sub(r'<div class="top".*?</div></div>(?=\s*<header>)',lambda m:top.bar(p+'.html',lg),h,flags=re.S)
        h=h.replace('<html lang="he" dir="rtl">',f'<html lang="{lg}" dir="ltr" data-base="../">')
        def text(t):
            k=t.strip()
            if not re.search('[א-ת]',k): return t
            v=D[lg][k]; a=t[:len(t)-len(t.lstrip())]; b=t[len(t.rstrip()):]
            return a+v+b
        head,sep,rest=h.partition('<div class="top"'); bar,sep2,rest=rest.partition('<header>')
        def tr(s):
            s=re.sub(r'((?:alt|aria-label|content|placeholder)=")([^"]*)"',lambda m:m[1]+text(m[2]).replace('"','&quot;')+'"',s)
            return re.sub(r'>([^<>]+)<',lambda m:'>'+text(m[1])+'<',s)
        h=tr(head)+sep+bar+sep2+tr(rest)
        h=re.sub(r'((?:src|href)=")assets/',r'\1../assets/',h)
        h2=re.sub(r' value="[^"]*"','',h)
        left=[x for x in re.findall(r'[^<>"]*[א-ת][^<>"]*',re.sub(r'<div class="top".*?</div></div>','',h2,flags=re.S)) if x.strip() and not x.startswith('http')]
        assert not left,(lg,p,left[:5])
        open(f'{R}/{lg}/{p}.html','w').write(h)
# הכתובת הישנה של העמוד בצרפתית
open(f'{R}/fr.html','w').write('<!DOCTYPE html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=fr/index.html"><title>Institutions Névé Asher</title></head><body><a href="fr/index.html">Institutions Névé Asher</a></body></html>\n')
print('fr, en ok')
