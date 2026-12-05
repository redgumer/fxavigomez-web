/* fxavigomez.es · home page behaviour. Translations live in assets/i18n.js. */
    const tr=window.I18N;

    document.documentElement.classList.remove('no-js');
    let currentLang='es';
    const t=k=>(tr[currentLang]&&tr[currentLang][k])||tr.es[k]||'';

    /* Language */
    const nodes=document.querySelectorAll('[data-i18n]'),ariaNodes=document.querySelectorAll('[data-i18n-aria]'),langButtons=document.querySelectorAll('[data-lang]');
    const status=document.getElementById('formStatus');
    function setLang(lang){
      if(!tr[lang])lang='es';
      currentLang=lang;
      document.documentElement.lang=lang;
      nodes.forEach(n=>{const k=n.dataset.i18n;if(!k){if(n===status)n.textContent='';return}const v=t(k);if(v)n.textContent=v});
      ariaNodes.forEach(n=>{const v=t(n.dataset.i18nAria);if(v)n.setAttribute('aria-label',v)});
      /* Pages that exist in English: point to them when the page is in English */
      document.querySelectorAll('[data-href-en]').forEach(a=>{if(!a.dataset.hrefEs)a.dataset.hrefEs=a.getAttribute('href');a.setAttribute('href',lang==='en'?a.dataset.hrefEn:a.dataset.hrefEs)});
      langButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
      updateMenuLabel();
      document.querySelectorAll('#contactForm [aria-invalid="true"]').forEach(validateField);
      try{localStorage.setItem('fxavi-lang',lang)}catch(e){}
    }
    langButtons.forEach(b=>b.addEventListener('click',()=>{setLang(b.dataset.lang);closeMenu()}));

    /* Mobile menu */
    const menuBtn=document.querySelector('.menu-btn'),menuLabel=menuBtn.querySelector('.visually-hidden'),panel=document.getElementById('menuPanel');
    const mobileQuery=window.matchMedia('(max-width: 900px)');
    function updateMenuLabel(){const open=document.body.classList.contains('menu-open');menuLabel.textContent=t(open?'menuClose':'menuOpen')}
    function syncPanel(){panel.inert=mobileQuery.matches&&!document.body.classList.contains('menu-open')}
    function openMenu(){document.body.classList.add('menu-open');menuBtn.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';syncPanel();updateMenuLabel();const first=panel.querySelector('a');if(first)first.focus({preventScroll:true})}
    function closeMenu(){if(!document.body.classList.contains('menu-open'))return;document.body.classList.remove('menu-open');menuBtn.setAttribute('aria-expanded','false');document.body.style.overflow='';syncPanel();updateMenuLabel()}
    menuBtn.addEventListener('click',()=>document.body.classList.contains('menu-open')?(closeMenu(),menuBtn.focus()):openMenu());
    panel.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',closeMenu));
    mobileQuery.addEventListener('change',()=>{if(!mobileQuery.matches)closeMenu();syncPanel()});
    syncPanel();

    setLang((()=>{try{return localStorage.getItem('fxavi-lang')}catch(e){return null}})()||'es');

    /* Current section in navigation */
    /* Every section maps to the menu entry it belongs to; the hero to none. The diving chapter is part of "Sobre mí". */
    const navLinks=[...document.querySelectorAll('.nav a')];
    const navFor={proyectos:'#proyectos','sobre-mi':'#sobre-mi',ssi:'#sobre-mi',tecnologia:'#tecnologia',contacto:'#contacto'};
    function setCurrent(href){navLinks.forEach(a=>{if(a.getAttribute('href')===href)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
    if('IntersectionObserver' in window){
      /* One observer and a thin band across the middle of the screen: whichever section crosses it is the current one */
      const navObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{if(entry.isIntersecting)setCurrent(navFor[entry.target.id]||null)});
      },{rootMargin:'-45% 0px -50% 0px'});
      ['inicio',...Object.keys(navFor)].forEach(id=>{const s=document.getElementById(id);if(s)navObserver.observe(s)});

      /* Scroll reveals, once per element */
      const revealObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}});
      },{rootMargin:'0px 0px -10% 0px'});
      document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
    }else{
      document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));
    }

    /* Diving chapter background: the diver descends as the chapter scrolls past.
       The video only loads when the chapter is near, and stays a still frame with
       reduced motion or data saver. */
    const diving=document.getElementById('ssi'),diveVideo=diving&&diving.querySelector('.dive-bg video');
    const saveData=navigator.connection&&navigator.connection.saveData;
    if(diveVideo&&'IntersectionObserver' in window&&!saveData&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      let target=0,current=0,ticking=false,listening=false;
      const progress=()=>{const r=diving.getBoundingClientRect(),run=r.height-window.innerHeight;return run>0?Math.min(1,Math.max(0,-r.top/run)):0};
      function step(){
        if(!diveVideo.duration){ticking=false;return}
        if(diveVideo.seeking){requestAnimationFrame(step);return}
        current+=(target-current)*.25;
        if(Math.abs(target-current)<.001)current=target;
        diveVideo.currentTime=current*(diveVideo.duration-.05);
        if(current!==target)requestAnimationFrame(step);else ticking=false;
      }
      const onScroll=()=>{target=progress();if(!ticking){ticking=true;requestAnimationFrame(step)}};
      diveVideo.addEventListener('loadedmetadata',onScroll);
      new IntersectionObserver(([entry])=>{
        if(entry.isIntersecting){
          if(!diveVideo.dataset.loading){
            /* Downloaded whole and played from memory: Cloudflare Pages ignores byte ranges, and without them the browser cannot seek */
            diveVideo.dataset.loading='1';
            fetch(diveVideo.dataset.src).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()})
              .then(b=>{diveVideo.src=URL.createObjectURL(b)})
              .catch(err=>{console.warn('Diving video not loaded',err)});
          }
          if(!listening){listening=true;window.addEventListener('scroll',onScroll,{passive:true});onScroll()}
        }else if(listening){listening=false;window.removeEventListener('scroll',onScroll)}
      },{rootMargin:'100% 0px'}).observe(diving);
    }

    /* Lightbox */
    const lb=document.getElementById('lightbox'),lbImg=lb.querySelector('img'),lbClose=lb.querySelector('button');
    document.querySelectorAll('.photo button').forEach(btn=>btn.addEventListener('click',()=>{
      const img=btn.querySelector('img');
      lbImg.src=btn.dataset.full;lbImg.alt=img?img.alt:'';
      lb.showModal();
    }));
    lbClose.addEventListener('click',()=>lb.close());
    lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
    lb.addEventListener('close',()=>{lbImg.removeAttribute('src')});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

    /* Contact form */
    let turnstileToken='';
    const form=document.getElementById('contactForm'),submit=document.getElementById('submitBtn');
    function setStatus(key,state){status.textContent=key?t(key):'';if(state)status.dataset.state=state;else delete status.dataset.state;status.dataset.i18n=key||''}
    window.onTurnstileSuccess=tok=>{turnstileToken=tok;submit.disabled=false;if(!status.dataset.state)setStatus('')};
    window.onTurnstileExpired=()=>{turnstileToken='';submit.disabled=true;setStatus('formExpired')};
    window.onTurnstileError=code=>{turnstileToken='';submit.disabled=true;setStatus('formTsError','error');console.error('Turnstile error:',code)};

    function loadTurnstile(){
      if(document.querySelector('script[data-turnstile-loader]'))return;
      const s=document.createElement('script');
      s.src='https://challenges.cloudflare.com/turnstile/v0/api.js';
      s.async=true;s.defer=true;s.dataset.turnstileLoader='true';
      document.head.appendChild(s);
    }
    if('IntersectionObserver' in window){
      const turnstileObserver=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting)){loadTurnstile();turnstileObserver.disconnect()}
      },{rootMargin:'500px 0px'});
      turnstileObserver.observe(form);
    }else{loadTurnstile()}

    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function validateField(field){
      const err=document.getElementById(field.id+'-error');
      let key='';
      if(!field.value.trim())key='errRequired';
      else if(field.type==='email'&&!emailPattern.test(field.value.trim()))key='errEmail';
      field.setAttribute('aria-invalid',key?'true':'false');
      if(err)err.textContent=key?t(key):'';
      return !key;
    }
    const fields=[...form.querySelectorAll('input[required],textarea[required]')];
    fields.forEach(f=>{
      f.addEventListener('blur',()=>{if(f.value)validateField(f)});
      f.addEventListener('input',()=>{if(f.getAttribute('aria-invalid')==='true')validateField(f)});
    });

    form.addEventListener('submit',async e=>{
      e.preventDefault();
      const invalid=fields.filter(f=>!validateField(f));
      if(invalid.length){setStatus('errFix','error');invalid[0].focus();return}
      if(!turnstileToken){setStatus('formVerify');return}
      submit.disabled=true;
      setStatus('formSending');
      const f=new FormData(form);
      let ok=false;
      try{
        const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.get('name'),email:f.get('email'),subject:f.get('subject'),message:f.get('message'),turnstileToken})});
        ok=r.ok;
        if(!ok)console.error('Contact request failed:',r.status);
      }catch(err){console.error('Contact request error:',err)}
      if(ok){form.reset();fields.forEach(x=>x.removeAttribute('aria-invalid'));setStatus('formOk','ok')}
      else setStatus('formFail','error');
      turnstileToken='';
      try{window.turnstile?.reset?.()}catch(err){console.warn('Turnstile reset skipped',err)}
    });
