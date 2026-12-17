// City search filter (locations page)
(function(){
  function gaEvent(name, params){
    if(!window.gtag)return;
    gtag('event',name,params||{});
  }

  var input=document.getElementById('citysearch');
  if(input){
    var cards=Array.prototype.slice.call(document.querySelectorAll('.city-card'));
    var none=document.getElementById('noResults');
    input.addEventListener('input',function(){
      var q=input.value.trim().toLowerCase();var shown=0;
      cards.forEach(function(c){
        var match=c.getAttribute('data-city').indexOf(q)>-1;
        c.classList.toggle('hidden',!match);if(match)shown++;
      });
      if(none)none.style.display=shown?'none':'block';
    });
  }
  // Web3Forms contact form
  var form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',async function(e){
      e.preventDefault();
      var btn=document.getElementById('submitBtn');
      var ok=document.getElementById('formSuccess');
      var err=document.getElementById('formError');
      var honey=form.querySelector('[name="_honey"]');
      if(honey&&honey.value)return;
      if(btn.disabled)return;
      btn.disabled=true;btn.textContent='Sending…';
      if(ok)ok.style.display='none';if(err)err.style.display='none';
      try{
        var res=await fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(form)});
        var data=await res.json();
        if(data.success){
          gaEvent('generate_lead',{
            event_category:'lead',
            event_label:'contact_form',
            form_id:form.id||'contactForm'
          });
          if(window.gtag)gtag('event','conversion',{'send_to':'AW-11519801571/UVN2COOv14McEOPxiPUq'});
          if(ok){ok.style.display='block';ok.scrollIntoView({behavior:'smooth',block:'nearest'});}
          form.reset();btn.textContent="✓ Sent — We'll Be In Touch!";
        }else{throw new Error('failed');}
      }catch(_){
        gaEvent('form_submit_error',{
          event_category:'lead',
          event_label:'contact_form',
          form_id:form.id||'contactForm'
        });
        if(err)err.style.display='block';
        btn.disabled=false;btn.textContent='Send My Request →';
      }
    });
  }

  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a)return;
    var href=a.getAttribute('href')||'';
    if(href.indexOf('tel:')===0){
      gaEvent('phone_click',{
        event_category:'lead',
        event_label:'business_phone'
      });
    }else if(href.indexOf('mailto:')===0){
      gaEvent('email_click',{
        event_category:'lead',
        event_label:'business_email'
      });
    }
  });
})();

// Both navigation disclosures use the same click, keyboard and hover behavior.
(function () {
  const nav = document.getElementById('primaryNav');
  const toggle = document.getElementById('navToggle');
  if (!nav || !toggle) return;
  const wide = window.matchMedia('(min-width: 1041px)');
  const menus = Array.from(nav.querySelectorAll('.navitem')).map(item => {
    const panel = item.querySelector('.dropdown');
    const button = item.querySelector('button');
    panel.id = item.id + '-links';
    button.setAttribute('aria-controls', panel.id);
    button.removeAttribute('aria-haspopup');
    return {item, button, panel, pinned:false, timer:0};
  });
  function set(m, open, pinned=false) {
    clearTimeout(m.timer);
    m.pinned = open && pinned;
    m.item.classList.toggle('open', open);
    m.button.setAttribute('aria-expanded', String(open));
  }
  function show(m,pin) {
    menus.forEach(other => { if (other !== m) set(other,false); });
    set(m,true,pin);
  }
  function closeNav() {
    menus.forEach(m => set(m,false));
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
  }
  nav.classList.add('disclosures-ready');
  toggle.addEventListener('click', () => {
    if (nav.classList.contains('open')) closeNav();
    else { nav.classList.add('open'); toggle.setAttribute('aria-expanded','true'); }
  });
  menus.forEach(m => {
    m.item.addEventListener('pointerenter', e => {
      if (!wide.matches || e.pointerType !== 'mouse') return;
      show(m,m.pinned);
    });
    m.item.addEventListener('pointerleave', e => {
      if (!wide.matches || e.pointerType !== 'mouse' || m.pinned) return;
      clearTimeout(m.timer);
      m.timer = setTimeout(() => {
        if (!m.panel.contains(document.activeElement)) set(m,false);
      },320);
    });
    m.button.addEventListener('click', () => {
      if (m.pinned) set(m,false); else show(m,true);
    });
    m.button.addEventListener('keydown', e => {
      if (!['ArrowDown','ArrowUp'].includes(e.key)) return;
      e.preventDefault(); show(m,true);
      const links = m.panel.querySelectorAll('a');
      links[e.key==='ArrowDown'?0:links.length-1].focus();
    });
    m.item.addEventListener('focusout', e => {
      if (e.relatedTarget && !m.item.contains(e.relatedTarget)) set(m,false);
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const m = menus.find(x=>x.item.classList.contains('open'));
    if (m) { set(m,false); m.button.focus(); }
    else if (nav.classList.contains('open')) { closeNav(); toggle.focus(); }
  });
  document.addEventListener('click', e => {
    if (toggle.contains(e.target)) return;
    if (!nav.contains(e.target)) closeNav();
    else menus.forEach(m=>{ if (!m.item.contains(e.target)) set(m,false); });
  });
  nav.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a || !a.hash || a.pathname!==location.pathname)return;
    closeNav();
    const target=document.getElementById(a.hash.slice(1));
    if(target){target.tabIndex=-1;target.focus({preventScroll:true});}
  });
  document.addEventListener('focusin',e=>{
    if(nav.classList.contains('open')&&!nav.contains(e.target)&&e.target!==toggle)closeNav();
  });
  wide.addEventListener('change',closeNav);
})();

// Native links remain usable without filtering. No user search text leaves this page.
;(function () {
 const nav=document.getElementById('primaryNav'),toggle=document.getElementById('navToggle');
 if (!nav || !toggle) return;
 const box=document.getElementById('field-search');
 if(box){
  const find=box.closest('.fl-find'), reset=find.querySelector('button'), output=find.querySelector('output');
  const terms=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const topics=Array.from(document.querySelectorAll('.fl-topic'),node=>({
    node,links:document.querySelector('.fl-contents a[href="#'+node.id+'"] span'),
    cards:Array.from(node.querySelectorAll('.fl-card'),card=>({card,text:terms([card.innerText,card.querySelector('img').alt,card.dataset.topics||''].join(' '))}))
  }));
  function filter(){
   const words=terms(box.value).split(' ').filter(Boolean);
   let total=0;
   topics.forEach(({node,links,cards})=>{
    let count=0;
    cards.forEach(({card,text})=>{
      card.hidden=!words.every(w=>text.includes(w));
      if(!card.hidden)count++;
    });
    node.hidden=!count;
    links.textContent=count;
    links.closest('li').hidden=!count;
    total+=count;
   });
   output.textContent=total?total+(total===1?' case':' cases')+(words.length?' found':' to explore'):'No cases found. Try a shorter search or clear the filter.';
   const heading=document.querySelector('.fl-contents h2');
   if(heading)heading.hidden=!total;
  }
  box.addEventListener('input',filter);
  reset.addEventListener('click',()=>{box.value='';filter();box.focus()});
  window.addEventListener('hashchange',()=>{if(topics.some(t=>t.node.hidden&&'#'+t.node.id===location.hash)){box.value='';filter();document.getElementById(location.hash.slice(1)).scrollIntoView()}});
  find.hidden=false;filter();
 }
 const id='G-4GMWVQ7MDF';
 if(navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window['ga-disable-'+id]||navigator.webdriver||!['www.septicrooter.com','septicrooter.com'].includes(location.hostname))return;
 const canonical=document.querySelector('link[rel="canonical"]')?.href;
 if(!canonical)return;
 document.addEventListener('click',e=>{
  const a=e.target.closest('#primaryNav a,.sr-topics a,.sr-guides a,.fl-contents a,.sr-paths a,.sr-examples a');
  if(!a||e.defaultPrevented||typeof window.gtag!=='function')return;
  const path=a.getAttribute('href');
  if(!/^(?:\/[a-z0-9/-]*|)(?:#[a-z-]+)?$/.test(path))return;
  const name=a.classList.contains('request-service')?'request_service_click':nav.contains(a)?'main_menu_click':'resource_link_click';
  window.gtag('event',name,{send_to:id,page_location:canonical,page_referrer:'',destination_path:path});
 });
})();
