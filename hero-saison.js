/* Saisonaler Hero der Startseite.
   1.12. bis 26.12.  Weihnachtskarte
   27.12. bis 6.1.   Neujahrskarte
   7.1. bis Ende Februar  Winter
   sonst: nichts, der normale Hero bleibt.
   Test: ?saison=xmas | neujahr | winter | sommer */
(function(){
  var d=new Date(), m=d.getMonth()+1, t=d.getDate(), s='';
  if(m===12&&t<=26) s='xmas';
  else if((m===12&&t>=27)||(m===1&&t<=6)) s='neujahr';
  else if(m===1||m===2) s='winter';
  var q=(location.search.match(/[?&]saison=([a-z]+)/)||[])[1];
  if(q==='xmas'||q==='neujahr'||q==='winter') s=q;
  if(q==='sommer') s='';
  if(!s) return;
  var img=document.getElementById('c-hero'), txt=document.querySelector('.hero-txt');
  if(!img||!txt) return;
  var h1=txt.querySelector('h1'), sign=txt.querySelector('.hero-sign'), btns=txt.querySelector('.hero-btns');
  if(!h1||!sign||!btns) return;
  var karte=(s!=='winter');
  var root=document.documentElement;
  root.classList.add('sh-on'); root.classList.add(karte?'sh-karte':'sh-winter');

  var css=
  "@font-face{font-family:'Dancing Script';src:url('assets/fonts/DancingScript-400.woff2') format('woff2');font-weight:400;font-style:normal;font-display:swap}"+
  ".sh-ov,.sh-ms,.sh-mob{display:none}"+
  ".sh-flocke{display:inline-block !important;width:56px !important;height:56px !important;max-width:none !important;vertical-align:-8px;margin-left:12px;animation:shDreh 60s linear infinite}@keyframes shDreh{to{transform:rotate(360deg)}}@media(max-width:768px){.sh-flocke{width:34px !important;height:34px !important;vertical-align:-5px;margin-left:8px}}@media(prefers-reduced-motion:reduce){.sh-flocke{animation:none}}"+
  ".sh-ov{position:absolute;inset:0;border-radius:18px;pointer-events:none}"+
  "@keyframes shStern{0%,100%{filter:saturate(.88) drop-shadow(0 0 3px rgba(242,207,78,.3))}50%{filter:saturate(.88) drop-shadow(0 0 9px rgba(255,222,130,.6))}}"+
  "@keyframes shSternM{0%,100%{filter:drop-shadow(0 0 3px rgba(255,255,255,.9)) drop-shadow(0 0 4px rgba(242,190,60,.5))}50%{filter:drop-shadow(0 0 4px #fff) drop-shadow(0 0 14px rgba(255,205,80,1))}}"+
  /* Desktop */
  "@media(min-width:769px){"+
    ".sh-on #c-hero{object-position:50% 20% !important}"+
    ".sh-on .sh-ov{display:block}"+
    ".sh-karte .sh-ov{background:linear-gradient(90deg,rgba(26,39,68,.80) 0%,rgba(26,39,68,.66) 30%,rgba(26,39,68,.30) 46%,rgba(26,39,68,0) 60%)}"+
    ".sh-karte .hero-kicker{color:#E2C26A !important}"+
    ".sh-on .hero-kicker{font-size:17px !important;letter-spacing:2.6px !important}"+
    ".sh-karte .hero-txt h1{color:#fff !important;margin-top:clamp(44px,7.5vh,80px) !important;text-shadow:0 1px 6px rgba(10,20,40,.35)}"+
    ".sh-karte .hero-btns{display:none !important}"+
    ".sh-karte .hero-sign{margin-top:clamp(48px,7.5vh,78px) !important}"+
    ".sh-karte .hero-sign span{color:#fff !important}"+
    ".sh-karte .hero-sign span+span{color:rgba(255,255,255,.92) !important}"+
    ".sh-karte #hero-sign-nikolina{font-family:'Quicksand',sans-serif !important;font-size:21px !important;font-weight:600 !important;letter-spacing:1.4px !important;line-height:1.2 !important;color:#E2C26A !important;transform:none !important;margin-top:clamp(52px,7.5vh,78px) !important}"+
    ".sh-stern{display:inline-block !important;width:64px !important;height:64px !important;max-width:none !important;vertical-align:-8px;margin-left:12px;opacity:.94;animation:shStern 3.2s ease-in-out infinite}"+
    ".sh-winter .sh-ov{background:linear-gradient(90deg,rgba(244,247,251,.92) 0%,rgba(244,247,251,.82) 28%,rgba(244,247,251,.45) 44%,rgba(244,247,251,0) 58%)}"+
    ".sh-winter .hero-kicker{color:#9C6A08 !important;font-weight:700 !important}"+
    ".sh-winter .hero-txt h1{color:#14408F !important;margin-top:clamp(8px,3vh,32px) !important}"+
    ".sh-winter .hero-btns{margin-top:clamp(14px,3.6vh,36px) !important}"+
    ".sh-winter .hero-sign{margin-top:clamp(36px,7vh,70px) !important}"+
    ".sh-winter #hero-sign-nikolina{color:#9C6A08 !important}"+
  "}"+
  /* Handy */
  "@media(max-width:768px){"+
    ".sh-on #c-hero{object-position:79% 50% !important}"+
    ".sh-hoch{height:clamp(520px,142vw,640px) !important}"+
    ".sh-on .hero-kicker{display:none !important}"+
    ".sh-stern{display:none}"+
    ".sh-winter .sh-ov{display:block;background:radial-gradient(ellipse 95% 62% at 0% 100%,rgba(255,255,255,.62) 0%,rgba(255,255,255,.42) 38%,rgba(255,255,255,.16) 68%,rgba(255,255,255,0) 100%)}"+
    ".sh-winter .hero-txt{padding-bottom:0 !important;justify-content:flex-start !important}"+
    ".sh-winter .hero-txt h1{margin-top:auto !important;font-size:32px !important;font-weight:600 !important;color:#123A85 !important;text-shadow:0 0 6px #fff,0 0 12px #fff,0 0 20px rgba(255,255,255,.9),0 1px 2px #fff !important}"+
    ".sh-winter .hero-btns{margin-top:6px !important;margin-bottom:22px !important;transform:none !important}"+
    ".sh-winter .hero-btns .hbtn-light,.sh-winter .hero-sign{display:none !important}"+
    ".sh-karte .sh-ov{display:block;background:radial-gradient(ellipse 95% 62% at 0% 100%,rgba(255,255,255,.62) 0%,rgba(255,255,255,.42) 38%,rgba(255,255,255,.16) 68%,rgba(255,255,255,0) 100%)}"+
    ".sh-karte .hero-btns,.sh-karte .hero-sign{display:none !important}"+
    ".sh-karte .hero-txt{padding-bottom:34px !important;justify-content:flex-start !important}"+
    ".sh-karte .sh-ms{display:block;margin-top:auto;margin-bottom:0;width:50px !important;height:50px !important;max-width:none !important;animation:shSternM 3.2s ease-in-out infinite}"+
    ".sh-karte .hero-txt h1{margin-top:0 !important;font-size:36px !important;font-weight:600 !important;color:#123A85 !important;text-shadow:0 0 6px #fff,0 0 12px #fff,0 0 20px rgba(255,255,255,.9),0 1px 2px #fff !important}"+
    ".sh-karte .sh-mob{display:block;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:700;line-height:1.35;color:#16223F;max-width:235px;text-shadow:0 0 6px #fff,0 0 12px #fff,0 0 18px #fff}"+
  "}"+
  "@media(max-width:380px){.sh-karte .hero-txt h1{font-size:33px !important}.sh-winter .hero-txt h1{font-size:31px !important}}"+
  "@media(prefers-reduced-motion:reduce){.sh-stern,.sh-ms{animation:none !important}}";
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  img.removeAttribute('loading');
  img.src='assets/img-c-hero-winter.webp';
  img.alt='Lachende Mitarbeiterin der Praxis FRYDENT im Schnee, im Hintergrund die verschneiten Dächer von Bonndorf';

  if(img.parentNode&&img.parentNode.classList) img.parentNode.classList.add('sh-hoch');
  var ov=document.createElement('div'); ov.className='sh-ov'; ov.setAttribute('aria-hidden','true');
  txt.parentNode.insertBefore(ov,txt);

  function stern(cls){
    return '<img class="'+cls+'" src="assets/stern-gold.webp" alt="" aria-hidden="true">';
  }

  if(!karte){ h1.innerHTML='<span style="white-space:nowrap">Frostige Tage.<img class="sh-flocke" src="assets/schnee-1.webp" alt="" aria-hidden="true"></span><br>Warmes Lächeln.'; return; }

  var jahr=(m===12)?d.getFullYear()+1:d.getFullYear();
  var T=(s==='xmas')?{
    h:'Frohe<br>Weihnachten!',
    z:'Wir wünschen Ihnen besinnliche Feiertage und ein gesundes neues Jahr.',
    k:'Besinnliche Feiertage wünscht Ihr FRYDENT Team.'
  }:{
    h:'Ein gutes<br>neues Jahr!',
    z:'Wir wünschen Ihnen Gesundheit, Glück und Zuversicht für '+jahr+'.',
    k:'Ein gesundes '+jahr+' wünscht Ihr FRYDENT Team.'
  };
  h1.innerHTML=T.h+stern('sh-stern');
  h1.insertAdjacentHTML('beforebegin',stern('sh-ms'));
  var sp=sign.querySelectorAll('span');
  if(sp.length>=3){ sp[0].textContent='Herzlichen Dank für Ihr Vertrauen.'; sp[1].textContent=T.z; sp[2].textContent='Ihr FRYDENT Team'; }
  var mob=document.createElement('span'); mob.className='sh-mob'; mob.textContent=T.k;
  btns.parentNode.insertBefore(mob,btns);
})();
