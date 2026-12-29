// City search filter (locations page)
(function(){
  var measurementId='G-4GMWVQ7MDF';
  function analyticsAllowed(){
    return navigator.globalPrivacyControl!==true&&navigator.doNotTrack!=='1'&&!window['ga-disable-'+measurementId]&&!navigator.webdriver&&['www.septicrooter.com','septicrooter.com'].includes(location.hostname)&&typeof window.gtag==='function';
  }
  function pageType(){
    var p=location.pathname;
    if(p.indexOf('/field-library/')===0)return p==='/field-library/'?'field_library_hub':'field_library_case';
    if(p.indexOf('/homeowner-guide/')===0)return p==='/homeowner-guide/'?'guide_hub':'homeowner_guide';
    if(/^\/(?:septic-[^/]+|drain-field-repair)\/$/.test(p))return 'service';
    if(p==='/'||p==='')return 'home';
    if(p.indexOf('/locations/')===0)return 'location_hub';
    if(/-septic-(?:repair|replacement|pumping|pump-alarm|tank-service)\/$/.test(p))return 'location_service';
    return 'other';
  }
  function ctaLocation(node){
    if(!node)return 'unknown';
    if(node.dataset&&node.dataset.ctaLocation)return node.dataset.ctaLocation;
    if(node.closest('.mobile-action-bar'))return 'mobile_sticky';
    if(node.closest('header,.top-bar'))return 'header';
    if(node.closest('.inline-call-cta,.inline-cta'))return 'inline';
    if(node.closest('.footer-cta,footer'))return 'footer';
    if(node.closest('.hero,.cs-hero,.chero,.fl-hero'))return 'hero';
    if(node.closest('nav'))return 'navigation';
    return 'body';
  }
  function gaEvent(name,params){
    try {
    if (!analyticsAllowed() || window.srMeasurementHold === true) return;
    var canonical = document.querySelector('link[rel="canonical"]');
    var clean = canonical && new URL(canonical.href);
    if (!clean || clean.protocol !== 'https:' || !/^\/[a-z0-9/-]*$/.test(clean.pathname)) return;
    if (clean.hostname !== location.hostname || clean.port || clean.username || clean.password) return;

    var values=params||{};
    values.send_to=measurementId;
    values.page_type=pageType();
    values.page_location=clean.origin+clean.pathname;
    values.page_referrer='';
    gtag('event',name,values);
    } catch (_) { /* Measurement may never change delivery. */ }
  }

  // Mobile action treatment: visible only at small breakpoints, usable without JavaScript analytics.
  if(!document.querySelector('.mobile-action-bar')){
    var mobileBar=document.createElement('div');
    mobileBar.className='mobile-action-bar';
    mobileBar.setAttribute('role','region');
    mobileBar.setAttribute('aria-label','Quick service actions');
    var requestPath=location.pathname==='/'?'#request-service':'/#request-service';
    mobileBar.innerHTML='<a class="mobile-action-call" data-cta-location="mobile_sticky" href="tel:6787447878"><span aria-hidden="true">☎</span> Call 678-744-7878</a><a class="mobile-action-request" data-cta-location="mobile_sticky" href="'+requestPath+'">Request service</a>';
    document.body.appendChild(mobileBar);
    if(window.matchMedia('(max-width: 760px)').matches){
      gaEvent('mobile_action_bar_view',{event_category:'engagement',experiment_id:'mobile_call_bar_v1'});
    }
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
    var formStarted=false;
    var receiptSeen=false;
    form.addEventListener('focusin',function(e){
      if(formStarted||!e.target.matches('input,select,textarea'))return;
      formStarted=true;
      gaEvent('form_start',{event_category:'lead_funnel',form_id:form.id||'contactForm',form_location:'request_service'});
    });
    form.addEventListener('submit',async function(e){
      e.preventDefault();
      var btn=document.getElementById('submitBtn');
      var ok=document.getElementById('formSuccess');
      var err=document.getElementById('formError');
      var honey=form.querySelector('[name="_honey"]');
      if(honey&&honey.value)return;
      if(receiptSeen || btn.disabled)return;
      gaEvent('form_submit_attempt',{event_category:'lead_funnel',form_id:form.id||'contactForm',form_location:'request_service',});
      btn.disabled=true;btn.textContent='Sending…';
      if(ok)ok.style.display='none';if(err)err.style.display='none';
      try{
        var res=await fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(form)});
        var data=null;
        try{data=await res.json();}catch(_json){
          var invalid=new Error('invalid_response');invalid.code='invalid_response';invalid.status=res.status;throw invalid;
        }
        if(res.ok && data && data.success === true){
          receiptSeen=true;
          gaEvent('generate_lead',{
            event_category:'lead',
            event_label:'confirmed_contact_form',
            lead_type:'service_request',
            form_id:form.id||'contactForm',
            form_location:'request_service',
          });
          try {
            if(analyticsAllowed() && window.srMeasurementHold!==true && typeof window.gtag==='function'){
              var canonical = document.querySelector('link[rel="canonical"]');
              var u = canonical && new URL(canonical.href);
              if (u && u.origin===location.origin && /^\/[a-z0-9/-]*$/.test(u.pathname)) {
                window.gtag('event','conversion',{send_to:'AW-11519801571/UVN2COOv14McEOPxiPUq',page_location:u.origin+u.pathname,page_referrer:''});
              }
            }
          } catch (_) { /* Provider accepted. Preserve confirmation even when tags fail. */ }
          if(ok){ok.style.display='block';try{ok.scrollIntoView({behavior:'smooth',block:'nearest'});}catch(_){}}
          form.reset();btn.textContent="✓ Sent — We'll Be In Touch!";
        }else{
          var rejected=new Error('provider_rejected');rejected.code='provider_rejected';rejected.status=res.status;throw rejected;
        }
      }catch(error){
        var errorType=['provider_rejected','invalid_response'].includes(error&&error.code)?error.code:(error&&error.name==='TypeError'?'network_error':'unknown_error');
        gaEvent('form_submit_error',{
          event_category:'lead_funnel',
          event_label:'contact_form',
          form_id:form.id||'contactForm',
          form_location:'request_service',
          error_type:errorType,
          http_status:error&&Number.isInteger(error.status)&&error.status>=100&&error.status<600?String(error.status):'none'
        });
        if(err)err.style.display='block';
        btn.disabled=false;btn.textContent='Send My Request →';
      }
    });
    // Enable only after the submit handler has been registered.
    var controls=document.getElementById('safeFields');
    var notice=document.getElementById('scriptHint');
    if (controls) {
      controls.disabled=false;
      if(notice)notice.hidden=true;
    }
  }

  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a)return;
    var href=a.getAttribute('href')||'';
    if(href.indexOf('tel:')===0){
      gaEvent('phone_click',{
        event_category:'lead',
        event_label:'business_phone',
        cta_location:ctaLocation(a),
        cta_variant:a.closest('.mobile-action-bar')?'mobile_call_bar_v1':'standard'
      });
    }else if(href.indexOf('mailto:')===0){
      gaEvent('email_click',{
        event_category:'lead',
        event_label:'business_email',
        cta_location:ctaLocation(a)
      });
    }else if(a.matches('.request-service,.mobile-action-request,[href="/#request-service"],[href="#request-service"]')){
      gaEvent('request_service_click',{event_category:'lead_funnel',cta_location:ctaLocation(a),destination_path:href});
    }else if(/^\/(?:septic-(?:tank-service|repair|replacement|inspections|pump-alarm|pumping)|drain-field-repair)\/$/.test(href)){
      gaEvent('service_cta_click',{event_category:'lead_funnel',cta_location:ctaLocation(a),destination_path:href});
    }else if(/^\/field-library\/[^/]+\/$/.test(href)){
      gaEvent('field_library_case_click',{event_category:'content',cta_location:ctaLocation(a),destination_path:href});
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
  if(a.classList.contains('request-service'))return;
  const name=nav.contains(a)?'main_menu_click':'resource_link_click';
  window.gtag('event',name,{send_to:id,page_location:canonical,page_referrer:'',destination_path:path});
 });
})();
