/* Horizon Studio side menu (burger).
   Opens from the reading-start side: right in Arabic, left in English.
   The language button always sits on the opposite side.
   To add a game: add one line to GAMES below (and a card in games.html / press-kits.html). */
(function(){
  const GAMES=[
    {ar:'قفزة التوليب',en:'Tulip Hop',img:'img/tulip-hop-village.webp',press:{ar:'press-ar.html',en:'press.html'}}
  ];
  const SOCIAL=[
    ['itch.io','https://horizon-studio-sa.itch.io','M7 7h10a5 5 0 0 1 4.9 6l-.8 4a2.5 2.5 0 0 1-4.3 1.2L14.6 16H9.4l-2.2 2.2A2.5 2.5 0 0 1 2.9 17l-.8-4A5 5 0 0 1 7 7zm0 3v1.5H5.5v1.5H7v1.5h1.5V13H10v-1.5H8.5V10zm8.5.3a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm2.5 2.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z'],
    ['X','https://x.com/horizonstudiosa','M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.7-5.9 6.7H1.4l7.7-8.8L1 2.5h6.8l4.7 6.1zm-1.2 17h1.8L6.6 4.3H4.7z'],
    ['TikTok','https://www.tiktok.com/@horizonstudiosa','M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.1a6.3 6.3 0 1 0 5.5 6.3V8.6a7.8 7.8 0 0 0 4.4 1.4V6.6c-2.4 0-4.4-2-4.4-4.6z']
  ];
  const T={
    menu:['القائمة','Menu'],close:['إغلاق','Close'],home:['الرئيسية','Home'],about:['من نحن','About us'],
    games:['ألعابنا','Our games'],press:['الملفات الصحفية','Press kits'],platforms:['منصاتنا','Our platforms'],
    contact:['تواصل معنا','Contact us'],studio:['استوديو هورايزن','Horizon Studio']
  };
  const css=`
.hs-burger{position:fixed;top:14px;inset-inline-start:14px;z-index:30;width:44px;height:44px;display:grid;place-items:center;border:1px solid #ffffff40;border-radius:12px;background:#160B0Dcc;color:#fff;cursor:pointer;backdrop-filter:blur(6px);transition:background .2s,border-color .2s}
.top .hs-burger{position:static;width:40px;height:40px;flex:none}
.hs-burger:hover,.hs-burger:focus-visible{background:#8E2436;border-color:#8E2436;outline:none}
.hs-burger span,.hs-burger span::before,.hs-burger span::after{display:block;width:20px;height:2px;border-radius:2px;background:currentColor;position:relative}
.hs-burger span::before,.hs-burger span::after{content:"";position:absolute;inset-inline-start:0}
.hs-burger span::before{top:-6px}.hs-burger span::after{top:6px}
.hs-start{display:flex;align-items:center;gap:12px}
.hs-shade{position:fixed;inset:0;z-index:40;background:#0009;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}
.hs-drawer{position:fixed;top:0;bottom:0;inset-inline-start:0;z-index:50;width:min(320px,86vw);background:#160B0D;color:#fff;display:flex;flex-direction:column;padding:16px 14px 20px;overflow-y:auto;box-shadow:0 0 40px #0008;transform:translateX(100%);visibility:hidden;transition:transform .3s cubic-bezier(.2,.7,.2,1),visibility .3s;font-family:Cairo,system-ui,sans-serif}
html[dir=ltr] .hs-drawer{transform:translateX(-100%);font-family:Sora,system-ui,sans-serif}
html.hs-open .hs-drawer{transform:none;visibility:visible}
.hs-open .hs-shade{opacity:1;visibility:visible}
.hs-open{overflow:hidden}
.hs-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 4px 14px;border-bottom:1px solid #ffffff18;margin-bottom:10px}
.hs-brand{display:flex;align-items:center;gap:10px;font-weight:700;color:#fff;text-decoration:none}
.hs-brand svg{width:34px;height:34px}
.hs-x{width:40px;height:40px;border:0;border-radius:10px;background:#ffffff10;color:#fff;font-size:22px;line-height:1;cursor:pointer}
.hs-x:hover,.hs-x:focus-visible{background:#8E2436;outline:none}
.hs-drawer nav{display:flex;flex-direction:column;gap:2px}
.hs-link{display:flex;align-items:center;gap:12px;min-height:48px;padding:0 12px;border-radius:10px;color:#f5eee8;font-weight:700;font-size:16px;text-decoration:none;transition:background .2s,color .2s}
.hs-link:hover,.hs-link:focus-visible{background:#ffffff10;color:#E0647C;outline:none}
.hs-link.on{background:#8E243640;color:#fff}
.hs-link i{font-style:normal;width:22px;text-align:center}
.hs-link b{margin-inline-start:auto;font-weight:400;opacity:.5}
.hs-sub{color:#cdb7b5;font-size:13px;font-weight:700;margin:14px 12px 8px}
.hs-soc{display:flex;flex-wrap:wrap;gap:6px;padding:0 8px}
.hs-soc a{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border-radius:10px;background:#ffffff0c;color:#fff;font:600 14px Sora,sans-serif;text-decoration:none}
.hs-soc a:hover,.hs-soc a:focus-visible{background:#8E2436;outline:none}
.hs-soc svg{width:18px;height:18px;fill:currentColor}
.hs-foot{margin-top:auto;padding:18px 12px 0;color:#8f7876;font:13px Sora,sans-serif}
@media(prefers-reduced-motion:reduce){.hs-drawer,.hs-shade{transition:none}}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  const logo='<svg viewBox="0 0 200 200" aria-hidden="true"><polygon points="100,100 100,4 183.14,52" fill="#B8405A" fill-opacity=".30"/><polygon points="100,100 183.14,52 183.14,148" fill="#B8405A" fill-opacity=".20"/><polygon points="100,100 183.14,148 100,196" fill="#B8405A" fill-opacity=".12"/><polygon points="100,100 100,196 16.86,148" fill="#B8405A" fill-opacity=".18"/><polygon points="100,100 16.86,148 16.86,52" fill="#B8405A" fill-opacity=".26"/><polygon points="100,100 16.86,52 100,4" fill="#B8405A" fill-opacity=".36"/><polygon points="58,52 84,52 71,100" fill="#E0647C"/><polygon points="58,52 58,148 71,100" fill="#B8405A"/><polygon points="84,52 84,148 71,100" fill="#7A1C2E"/><polygon points="58,148 84,148 71,100" fill="#9A2C44"/><polygon points="116,52 142,52 129,100" fill="#E0647C"/><polygon points="116,52 116,148 129,100" fill="#B8405A"/><polygon points="142,52 142,148 129,100" fill="#7A1C2E"/><polygon points="116,148 142,148 129,100" fill="#9A2C44"/><polygon points="84,88 116,88 100,100" fill="#E0647C"/><polygon points="84,88 84,112 100,100" fill="#B8405A"/><polygon points="116,88 116,112 100,100" fill="#7A1C2E"/><polygon points="84,112 116,112 100,100" fill="#9A2C44"/></svg>';

  const page=(location.pathname.split('/').pop()||'index.html');
  const burger=document.createElement('button');
  burger.type='button';burger.className='hs-burger';burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-controls','hs-drawer');
  burger.innerHTML='<span></span>';
  const top=document.querySelector('nav.top');
  if(top){ // press pages: put it at the start of the top bar, brand beside it
    const first=top.firstElementChild,wrap=document.createElement('div');wrap.className='hs-start';
    top.insertBefore(wrap,first);wrap.appendChild(burger);wrap.appendChild(first);
  } else document.body.appendChild(burger);
  const shade=document.createElement('div');shade.className='hs-shade';
  const drawer=document.createElement('aside');drawer.className='hs-drawer';drawer.id='hs-drawer';
  document.body.append(shade,drawer);

  const L=()=>document.documentElement.lang==='en'?1:0;
  const render=()=>{
    const i=L(),t=k=>T[k][i];
    burger.setAttribute('aria-label',t('menu'));
    const link=(href,icon,key,on)=>`<a class="hs-link${on?' on':''}" href="${href}"><i>${icon}</i>${t(key)}</a>`;
    drawer.setAttribute('aria-label',t('menu'));
    drawer.innerHTML=`<div class="hs-head"><a class="hs-brand" href="index.html">${logo}${t('studio')}</a><button type="button" class="hs-x" aria-label="${t('close')}">✕</button></div>
<nav>
${link('index.html#top','🏠','home',page==='index.html')}
${link('index.html#about','ℹ️','about')}
${link('games.html','🎮','games',page==='games.html')}
${link('press-kits.html','📰','press',page==='press-kits.html'||page.startsWith('press'))}
${link('index.html#contact','✉️','contact')}
</nav>
<p class="hs-sub">🌐 ${t('platforms')}</p>
<div class="hs-soc">${SOCIAL.map(([n,u,p])=>`<a href="${u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="${p}"/></svg>${n}</a>`).join('')}</div>
<div class="hs-foot">© 2026 Horizon Studio</div>`;
    drawer.querySelector('.hs-x').addEventListener('click',close);
    drawer.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',close));
  };
  function open(){document.documentElement.classList.add('hs-open');burger.setAttribute('aria-expanded','true');drawer.querySelector('.hs-x').focus()}
  function close(){document.documentElement.classList.remove('hs-open');burger.setAttribute('aria-expanded','false')}
  burger.addEventListener('click',open);shade.addEventListener('click',close);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  // press pages switch language by link: remember the choice for the other pages
  if(top){try{localStorage.setItem('hs-lang',L()?'en':'ar')}catch(e){}}
  const sw=document.querySelector('nav.top .sw');
  if(sw)sw.addEventListener('click',()=>{try{localStorage.setItem('hs-lang',L()?'ar':'en')}catch(e){}});
  window.HS_GAMES=GAMES;
})();
