/* Saisonale Dekoration.
   Mütze auf dem Logo: 1.12. bis 6.1. (derzeit ausgeschaltet, Schalter MUETZE)
   Schneekristalle im Hintergrund: 1.12. bis Ende Februar.
   Test: ?saison=xmas | neujahr | winter | sommer */
(function(){
  var d=new Date(), m=d.getMonth()+1, t=d.getDate();
  var advent=(m===12)||(m===1&&t<=6), winter=(m===12||m===1||m===2);
  var q=(location.search.match(/[?&]saison=([a-z]+)/)||[])[1];
  if(q==='xmas'||q==='neujahr'){advent=true;winter=true;}
  if(q==='winter'){advent=false;winter=true;}
  if(q==='sommer'){advent=false;winter=false;}
  if(!advent&&!winter) return;
  var MUETZE=false; /* Mütze auf dem Logo: true = an, false = aus */

  var css=
  ".sd-muetze{position:absolute;left:-13px;top:-15px;width:38px;height:auto;transform:rotate(-12deg);pointer-events:none}"+
  ".sd-flocke{position:absolute;z-index:-1;pointer-events:none;opacity:.26;animation:sdDreh 140s linear infinite}"+
  "@keyframes sdDreh{to{transform:rotate(360deg)}}"+
  ".sd-halb{--g:270px;width:var(--g);height:auto;right:22%;top:calc(var(--g) / -2 - 28px);z-index:0}"+
  "@media(max-width:768px){.sd-flocke{width:130px !important;opacity:.2}.sd-flocke.sd-nurdesk{display:none}.sd-halb{--g:130px;right:8%}}"+
  ".sd-band{position:absolute;left:0;right:0;height:118px;pointer-events:none;overflow:hidden}"+
  ".sd-zug.sd-bild{width:340px;bottom:2px;left:13%;animation:none}.sd-zug.sd-bild img{display:block;width:100%;height:auto}"+
  ".sd-band>svg.sd-huegel{position:absolute;inset:0;width:100%;height:100%}"+
  ".sd-zug{position:absolute;bottom:5px;left:0;width:230px;animation:sdZug 42s linear -5s infinite}.sd-zug svg{display:block;width:100%;height:auto;overflow:visible}"+
  "@keyframes sdZug{0%{transform:translateX(-260px)}100%{transform:translateX(100vw)}}"+
  ".sd-leg1{animation:sdLeg 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:top}.sd-leg2{animation:sdLeg 1.2s ease-in-out infinite reverse;transform-box:fill-box;transform-origin:top}.sd-rein{animation:sdRein 1.2s ease-in-out infinite}"+
  "@keyframes sdLeg{0%,100%{transform:rotate(12deg)}50%{transform:rotate(-12deg)}}@keyframes sdRein{0%,100%{transform:translateY(0)}50%{transform:translateY(-.8px)}}"+
  "@media(max-width:768px){.sd-band{height:84px}.sd-zug{width:170px;animation-duration:22s;animation-delay:-5s}.sd-zug.sd-bild{width:236px;left:34px}}"+
  "@media(prefers-reduced-motion:reduce){.sd-flocke,.sd-leg1,.sd-leg2,.sd-rein{animation:none}.sd-zug{animation:none;transform:translateX(24px)}.sd-zug.sd-bild{transform:none}}";
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  function start(){
    if(advent&&MUETZE){
      var logo=document.querySelector('header[data-screen-label="Nav"] > a img');
      if(logo&&logo.parentNode){
        logo.parentNode.style.position='relative';
        var h=document.createElement('img'); h.src='assets/muetze.png'; h.alt=''; h.className='sd-muetze'; h.setAttribute('aria-hidden','true');
        logo.parentNode.appendChild(h);
      }
    }
    if(winter){
      var s25=document.querySelector('[data-screen-label="Seit 1925"]');
      if(s25) s25.style.backgroundImage='linear-gradient(180deg,#E3EBF5 0,#F3F6FA 70px,#FFFFFF 190px)';
      var hero=document.querySelector('[data-screen-label="Hero"]');
      if(hero) hero.style.backgroundImage='linear-gradient(180deg,#F1EFE9 0,#EAEDF0 35%,#E3EBF5 100%)';
      var plan=[
        ['Seit 1925','schnee-1',240,'left:10%;top:84px',''],
        ['Praxis','schnee-2',360,'right:1.5%;bottom:24px',''],
        ['Bewertungen','schnee-3',280,'left:5%;top:18px','']
      ];
      var kind=document.querySelector('[data-screen-label="Kinder"]');
      if(kind&&kind.parentNode){
        var wrap=kind.parentNode;
        var halb=function(){ var f=document.createElement('img'); f.src='assets/schnee-1.webp'; f.alt=''; f.setAttribute('aria-hidden','true'); f.className='sd-flocke sd-halb'; return f; };
        var anker=document.createElement('div'); anker.setAttribute('aria-hidden','true'); anker.style.cssText='position:relative;height:0;z-index:1;pointer-events:none'; anker.appendChild(halb());
        wrap.insertBefore(anker,kind);
      }
      plan.forEach(function(p){
        var sec=document.querySelector('[data-screen-label="'+p[0]+'"]'); if(!sec) return;
        sec.style.position='relative'; sec.style.isolation='isolate'; sec.style.overflow='hidden';
        var f=document.createElement('img'); f.src='assets/'+p[1]+'.webp'; f.alt=''; f.setAttribute('aria-hidden','true'); f.loading='lazy';
        f.className='sd-flocke '+p[4]; f.style.cssText='width:'+p[2]+'px;height:auto;'+p[3];
        sec.appendChild(f);
      });
    }
  }
  var ZUG='<svg viewBox="268 98 164 37" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g><path d="M309.1,127.0 Q317.0,130 321.4,126.0" fill="none" stroke="#9E2A22" stroke-width=".7"/><path d="M351.1,127.0 Q359.0,130 363.4,126.0" fill="none" stroke="#9E2A22" stroke-width=".7"/><path d="M393.1,127.0 Q402,126 409,121" fill="none" stroke="#9E2A22" stroke-width=".7"/><g transform="translate(292,127) scale(0.9)"><path d="M-16,4 L14,4 Q19,4 19,0" fill="none" stroke="#9E2A22" stroke-width="1.4" stroke-linecap="round"/><line x1="-10" y1="4" x2="-10" y2="0" stroke="#9E2A22" stroke-width="1.2"/><line x1="8" y1="4" x2="8" y2="0" stroke="#9E2A22" stroke-width="1.2"/><rect x="-14" y="-3" width="25" height="4" rx="1.2" fill="#C8352B"/><rect x="-10" y="-9" width="8" height="6" rx=".8" fill="#F3DC8E"/><rect x="-6.6" y="-9" width="1" height="6" fill="#C8352B"/><rect x="-1" y="-11" width="9" height="8" rx=".8" fill="#FFFFFF" stroke="#C9D6E8" stroke-width=".4"/><rect x="3" y="-11" width="1.1" height="8" fill="#C8352B"/><rect x="-1" y="-7.6" width="9" height="1.1" fill="#C8352B"/></g><g transform="translate(334,127) scale(0.9)"><path d="M-16,4 L14,4 Q19,4 19,0" fill="none" stroke="#9E2A22" stroke-width="1.4" stroke-linecap="round"/><line x1="-10" y1="4" x2="-10" y2="0" stroke="#9E2A22" stroke-width="1.2"/><line x1="8" y1="4" x2="8" y2="0" stroke="#9E2A22" stroke-width="1.2"/><rect x="-14" y="-3" width="25" height="4" rx="1.2" fill="#C8352B"/><polygon points="0,-20 -6,-10 6,-10" fill="#1d3a2a"/><polygon points="0,-15 -8,-3 8,-3" fill="#163021"/><circle cx="-3" cy="-8" r="1.2" fill="#C8352B"/><circle cx="3" cy="-12" r="1.1" fill="#F3DC8E"/><circle cx="2" cy="-5" r="1.1" fill="#C8352B"/><path d="M0,-23 L.9,-20.8 L3.2,-20.6 L1.4,-19.2 L2,-17 L0,-18.3 L-2,-17 L-1.4,-19.2 L-3.2,-20.6 L-.9,-20.8Z" fill="#F3DC8E"/></g><g transform="translate(376,127) scale(0.9)"><path d="M-16,4 L14,4 Q19,4 19,0" fill="none" stroke="#9E2A22" stroke-width="1.4" stroke-linecap="round"/><line x1="-10" y1="4" x2="-10" y2="0" stroke="#9E2A22" stroke-width="1.2"/><line x1="8" y1="4" x2="8" y2="0" stroke="#9E2A22" stroke-width="1.2"/><rect x="-14" y="-3" width="25" height="4" rx="1.2" fill="#C8352B"/><rect x="-9" y="-12" width="10" height="9" rx="1" fill="#C8352B" stroke="#9E2A22" stroke-width=".4"/><rect x="-4.6" y="-12" width="1.2" height="9" fill="#F3DC8E"/><rect x="-9" y="-8.2" width="10" height="1.2" fill="#F3DC8E"/><path d="M-4,-12 Q-7,-16 -8.5,-13 Q-6.5,-12 -4,-12 Q-1,-16 0.5,-13 Q-1.5,-12 -4,-12" fill="none" stroke="#F3DC8E" stroke-width=".9"/><rect x="2" y="-8" width="7" height="5" rx=".8" fill="#2C4170"/><rect x="5" y="-8" width="1" height="5" fill="#C8352B"/></g><g transform="translate(420,123)"><g class="sd-rein"><line x1="-7" y1="0" x2="-8.5" y2="8" stroke="#6b4430" stroke-width="1.6" stroke-linecap="round" class="sd-leg1"/><line x1="-3" y1="0" x2="-2" y2="8" stroke="#6b4430" stroke-width="1.6" stroke-linecap="round" class="sd-leg2"/><line x1="4" y1="0" x2="3" y2="8" stroke="#6b4430" stroke-width="1.6" stroke-linecap="round" class="sd-leg2"/><line x1="8" y1="0" x2="9.5" y2="8" stroke="#6b4430" stroke-width="1.6" stroke-linecap="round" class="sd-leg1"/><ellipse cx="0" cy="-2" rx="11" ry="5" fill="#8a5a3c"/><path d="M-11,-4 Q-14,-6 -12,-1Z" fill="#F4EDE2"/><path d="M7,-5 L11,-13 L15,-12 L11,-3Z" fill="#8a5a3c"/><ellipse cx="15" cy="-14" rx="4.6" ry="3.1" fill="#8a5a3c"/><ellipse cx="18.6" cy="-13" rx="2.6" ry="2" fill="#8a5a3c"/><circle cx="20.8" cy="-13.2" r="1.5" fill="#C8352B"/><circle cx="15.6" cy="-15.2" r=".7" fill="#1E2D4D"/><path d="M12,-16 L10,-18.5" stroke="#6b4430" stroke-width="1.6" stroke-linecap="round"/><path d="M13,-17 L11,-23 M11.7,-20.5 L8.6,-22.5 M12.4,-22 L13.6,-25.5" stroke="#5a3a26" stroke-width=".9" stroke-linecap="round" fill="none"/><path d="M15,-17 L16,-23.5 M15.6,-21 L18.6,-23.2 M15.8,-22.6 L14.8,-26" stroke="#5a3a26" stroke-width=".9" stroke-linecap="round" fill="none"/><path d="M9,-7 Q11,-4 13,-8" fill="none" stroke="#C8352B" stroke-width="1.3"/><circle cx="11" cy="-4.6" r="1" fill="#F3DC8E"/></g></g></g></svg>';
  function band(label,wo,fuell){
    var sec=document.querySelector('[data-screen-label="'+label+'"]'); if(!sec) return;
    sec.style.position='relative'; sec.style.overflow='hidden';
    var b=document.createElement('div'); b.className='sd-band'; b.setAttribute('aria-hidden','true'); b.style[wo]='0';
    if(wo==='bottom'){ var pb=parseFloat(getComputedStyle(sec).paddingBottom)||0; sec.style.paddingBottom=(pb+84)+'px'; }
    if(wo==='top'){ var pt=parseFloat(getComputedStyle(sec).paddingTop)||0; sec.style.paddingTop=(pt+30)+'px'; }
    b.innerHTML='<svg class="sd-huegel" viewBox="0 0 1200 64" preserveAspectRatio="none"><defs><linearGradient id="sdg'+label.length+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+fuell[0]+'"/><stop offset="1" stop-color="'+fuell[1]+'"/></linearGradient></defs><path d="M0,64 L0,44 Q150,30 300,42 T600,40 T900,43 T1200,36 L1200,64 Z" fill="url(#sdg'+label.length+')"/></svg><div class="sd-zug sd-bild"><img src="assets/rentier-gespann.webp" alt=""></div>';
    sec.appendChild(b);
  }
  function rentier(){
    /* Rentier mit Schlitten: unter dem Hero und über dem Footer (1.12. bis 6.1.) */
    /* unter dem Hero kein Rentier mehr, dort nur der zarte Verlauf (siehe start) */
    band('Kontakt','bottom',['#FFFFFF','#F1EFE9']);
  }
  if(advent){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',rentier); else rentier(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
