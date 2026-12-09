/* Saisonale Dekoration.
   Mütze auf dem Logo: 1.12. bis 6.1.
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

  var css=
  ".sd-muetze{position:absolute;left:-13px;top:-15px;width:38px;height:auto;transform:rotate(-12deg);pointer-events:none}"+
  ".sd-flocke{position:absolute;z-index:-1;pointer-events:none;opacity:.2;animation:sdDreh 140s linear infinite}"+
  "@keyframes sdDreh{to{transform:rotate(360deg)}}"+
  "@media(max-width:768px){.sd-flocke{width:96px !important;opacity:.16}.sd-flocke.sd-nurdesk{display:none}}"+
  "@media(prefers-reduced-motion:reduce){.sd-flocke{animation:none}}";
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  function start(){
    if(advent){
      var logo=document.querySelector('header[data-screen-label="Nav"] > a img');
      if(logo&&logo.parentNode){
        logo.parentNode.style.position='relative';
        var h=document.createElement('img'); h.src='assets/muetze.png'; h.alt=''; h.className='sd-muetze'; h.setAttribute('aria-hidden','true');
        logo.parentNode.appendChild(h);
      }
    }
    if(winter){
      var plan=[
        ['Seit 1925','schnee-1',230,'left:3%;top:40px',''],
        ['Seit 1925','schnee-2',160,'right:5%;bottom:30px','sd-nurdesk'],
        ['Bewertungen','schnee-3',200,'left:6%;top:30px',''],
        ['Bewertungen','schnee-1',140,'right:8%;bottom:20px','sd-nurdesk']
      ];
      plan.forEach(function(p){
        var sec=document.querySelector('[data-screen-label="'+p[0]+'"]'); if(!sec) return;
        sec.style.position='relative'; sec.style.isolation='isolate'; sec.style.overflow='hidden';
        var f=document.createElement('img'); f.src='assets/'+p[1]+'.webp'; f.alt=''; f.setAttribute('aria-hidden','true'); f.loading='lazy';
        f.className='sd-flocke '+p[4]; f.style.cssText='width:'+p[2]+'px;height:auto;'+p[3];
        sec.appendChild(f);
      });
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
