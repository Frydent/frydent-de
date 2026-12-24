/* Saisonale Dekoration der Website.
   Schneekristalle im Hintergrund: 1.12. bis Ende Februar.
   Rentiergespann über dem Footer: 1.12. bis 6.1.
   Mütze auf dem Logo: ausgeschaltet (Schalter MUETZE).
   Test: ?saison=xmas | neujahr | winter | sommer

   Welche Seite welche Schneekristalle bekommt, steht in SEITEN.
   Eintrag: [Abschnitt (data-screen-label), Bild, Breite in px, Position, Zusatzklasse] */
(function(){
  var d=new Date(), m=d.getMonth()+1, t=d.getDate();
  var advent=(m===12)||(m===1&&t<=6), winter=(m===12||m===1||m===2);
  var q=(location.search.match(/[?&]saison=([a-z]+)/)||[])[1];
  if(q==='xmas'||q==='neujahr'){advent=true;winter=true;}
  if(q==='winter'){advent=false;winter=true;}
  if(q==='sommer'){advent=false;winter=false;}
  if(!advent&&!winter) return;
  var MUETZE=false; /* Mütze auf dem Logo: true = an, false = aus */

  var seite=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  var SEITEN={
    'index':[
      ['Seit 1925','schnee-1',300,'left:8%;top:62px',''],
      ['Praxis','schnee-2',360,'right:1.5%;bottom:24px','sd-nurdesk'],
      ['Kinder','schnee-1',300,'right:7%;top:10px',''],
      ['Bewertungen','schnee-3',280,'left:5%;top:18px','']
    ],
    'praxis-team':[
      ['Intro','schnee-1',230,'right:6%;top:-40px',''],
      ['Zahnärzte','schnee-3',300,'left:2%;top:40px','sd-nurdesk']
    ],
    'leistungen':[
      ['Intro','schnee-1',260,'right:6%;top:10px',''],
      ['Weitere Leistungen','schnee-3',300,'left:2%;top:30px','sd-nurdesk']
    ],
    'ihr-besuch':[
      ['Intro','schnee-1',260,'right:6%;top:20px',''],
      ['Was Sie mitbringen','schnee-3',240,'left:3%;top:6px','sd-nurdesk']
    ],
    'philosophie':[
      ['Intro','schnee-1',230,'right:6%;top:-40px',''],
      ['Zitat','schnee-3',280,'left:4%;top:20px','']
    ],
    'geschichte':[
      ['Schlusswort','schnee-3',280,'right:5%;top:30px','']
    ],
    'rundgang':[
      ['Intro','schnee-1',240,'right:6%;top:-20px',''],
      ['Kinderecke','schnee-3',280,'right:4%;top:30px','sd-nurdesk']
    ],
    'jobs':[
      ['Intro','schnee-1',280,'right:6%;top:40px',''],
      ['Warum FRYDENT','schnee-3',280,'left:2%;top:30px','sd-nurdesk']
    ],
    'news':[
      ['Intro','schnee-1',250,'right:6%;top:0',''],
      ['Aktuelles','schnee-3',230,'left:3%;top:0','sd-nurdesk']
    ],
    'aktuelles':[
      ['Intro','schnee-1',250,'right:6%;top:0',''],
      ['Praxisinfo','schnee-3',230,'left:3%;top:0','sd-nurdesk']
    ],
    'alltag-kiara':[ ['Artikelkopf','schnee-1',240,'right:5%;top:0',''] ],
    'alltag-praxisurlaub-september':[ ['Artikelkopf','schnee-1',240,'right:5%;top:0',''] ],
    'alltag-advent-2026':[ ['Artikelkopf','schnee-1',240,'right:5%;top:0',''] ]
  };

  var css=
  ".sd-muetze{position:absolute;left:-13px;top:-15px;width:38px;height:auto;transform:rotate(-12deg);pointer-events:none}"+
  ".sd-flocke{position:absolute;z-index:-1;pointer-events:none;opacity:.26;animation:sdDreh 140s linear infinite}"+
  "@keyframes sdDreh{to{transform:rotate(360deg)}}"+
  ".sd-flocke.sd-foto{z-index:1;width:66% !important;height:auto;right:-15%;top:-17%;opacity:.27;filter:brightness(1.22)}"+
  "@media(min-width:769px){.sd-flocke.sd-foto{display:none}}"+
  "@media(max-width:768px){.sd-flocke{width:130px !important;opacity:.2}.sd-flocke.sd-nurdesk{display:none}}"+
  ".sd-band{position:absolute;left:0;right:0;bottom:0;height:150px;pointer-events:none;overflow:hidden}"+
  ".sd-band>svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:64px}"+
  ".sd-zug{position:absolute;bottom:2px;left:11%;width:430px}.sd-zug img{display:block;width:100%;height:auto}"+
  "@media(max-width:768px){.sd-band{height:104px}.sd-zug{width:290px;left:24px}}"+
  "#sd-lasche img{animation:sdPuls 2.8s ease-in-out infinite}"+
  "@keyframes sdPuls{0%,100%{transform:scale(.92);filter:drop-shadow(0 0 2px rgba(255,214,110,.45))}50%{transform:scale(1.12);filter:drop-shadow(0 0 5px rgba(255,236,170,.95)) drop-shadow(0 0 12px rgba(255,205,80,.85))}}"+
  "#sd-lasche:hover{background:#8F1F24 !important}"+
  "@media(prefers-reduced-motion:reduce){.sd-flocke,#sd-lasche img{animation:none}}";
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  function bild(src,klasse){
    var f=document.createElement('img'); f.src='assets/'+src+'.webp'; f.alt=''; f.setAttribute('aria-hidden','true'); f.loading='lazy'; f.className=klasse; return f;
  }

  function schnee(){
    /* nur Startseite: zarter Verlauf hinter dem Hero und Kristall auf dem Foto */
    var s25=document.querySelector('[data-screen-label="Seit 1925"]');
    if(s25) s25.style.backgroundImage='linear-gradient(180deg,#E3EBF5 0,#F3F6FA 70px,#FFFFFF 190px)';
    var hero=document.querySelector('[data-screen-label="Hero"]');
    if(hero) hero.style.backgroundImage='linear-gradient(180deg,#F1EFE9 0,#EAEDF0 35%,#E3EBF5 100%)';
    var foto=document.getElementById('c-praxis');
    /* Handy: Kristall im Foto von Tatiana, an der Ecke beschnitten. Desktop: großer Kristall rechts im Abschnitt (siehe SEITEN). */
    if(foto&&foto.parentNode) foto.parentNode.appendChild(bild('schnee-2','sd-flocke sd-foto'));

    (SEITEN[seite]||[]).forEach(function(p){
      var sec=document.querySelector('[data-screen-label="'+p[0]+'"]'); if(!sec) return;
      sec.style.position='relative'; sec.style.isolation='isolate'; sec.style.overflow='hidden';
      var f=bild(p[1],'sd-flocke '+p[4]); f.style.cssText='width:'+p[2]+'px;height:auto;'+p[3];
      sec.appendChild(f);
    });
  }

  function gespann(){
    /* steht auf einem Schneerücken am unteren Rand des Abschnitts direkt vor dem Footer */
    if(!SEITEN[seite]) return;
    var fuss=document.querySelector('[data-screen-label="Footer"]'); if(!fuss) return;
    var sec=fuss.previousElementSibling; if(!sec||sec.tagName==='SCRIPT'||sec.tagName==='STYLE') return;
    sec.style.position='relative'; sec.style.overflow='hidden';
    var pb=parseFloat(getComputedStyle(sec).paddingBottom)||0;
    sec.style.paddingBottom=(pb+(window.innerWidth>768?112:76))+'px';
    var b=document.createElement('div'); b.className='sd-band'; b.setAttribute('aria-hidden','true');
    b.innerHTML='<svg viewBox="0 0 1200 64" preserveAspectRatio="none"><defs><linearGradient id="sdgf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F1EFE9"/></linearGradient></defs><path d="M0,64 L0,44 Q150,30 300,42 T600,40 T900,43 T1200,36 L1200,64 Z" fill="url(#sdgf)"/></svg><div class="sd-zug"><img src="assets/rentier-gespann.webp" alt=""></div>';
    sec.appendChild(b);
  }

  function muetze(){
    var logo=document.querySelector('header[data-screen-label="Nav"] > a img');
    if(!logo||!logo.parentNode) return;
    logo.parentNode.style.position='relative';
    var h=document.createElement('img'); h.src='assets/muetze.png'; h.alt=''; h.className='sd-muetze'; h.setAttribute('aria-hidden','true');
    logo.parentNode.appendChild(h);
  }

  /* Rote Lasche "Unsere Adventsüberraschung" unter den Schnellkontakt-Laschen, 1.12. bis 6.1. */
  function lasche(){
    var box=document.querySelector('[data-screen-label="Schnellkontakt"]');
    if(!box||seite==='alltag-advent-2026'||document.getElementById('sd-lasche')) return;
    var a=document.createElement('a'); a.id='sd-lasche'; a.href='alltag-advent-2026.html';
    /* bis 26.12. Advent, danach bis 6.1. ein Text, der nach Weihnachten noch passt */
    var txt=(q!=='neujahr'&&((m===12&&t<=26)||q==='xmas'))?'Unsere Adventsüberraschung':'Für gemütliche Winterabende';
    a.setAttribute('aria-label',txt);
    a.style.cssText="display:flex;align-items:center;gap:12px;padding:15px 30px 15px 15px;border-radius:16px 0 0 16px;font-size:15.5px;font-weight:600;font-family:'Quicksand',sans-serif;white-space:nowrap;transform:translateX(calc(100% - 62px));transition:transform .25s ease,background .25s ease;box-shadow:0 4px 14px rgba(30,45,77,.22);text-decoration:none;background:#A5262B";
    a.style.setProperty('color','#F0D27A','important');
    a.innerHTML='<img src="assets/stern-gold.webp" alt="" width="34" height="34" style="flex:none;display:block"><span></span>';
    a.querySelector('span').textContent=txt;
    box.appendChild(a);
  }

  function start(){
    if(winter) schnee();
    if(advent) gespann();
    if(advent) lasche();
    if(advent&&MUETZE) muetze();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
