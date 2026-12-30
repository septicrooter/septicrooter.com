(() => {
  const canonical=document.querySelector('link[rel=canonical]').href;
  const topic=document.body.dataset.topic;
  const id='G-4GMWVQ7MDF';
  const allowed=new Set(['guide','section','case','records','service','training','source','print','engaged','filter']);
  function measure(action) {
    if (!allowed.has(action) || !['Hub','Soils','Engineering','Permitting','Real estate','Performance'].includes(topic) ||
        location.origin!=='https://www.septicrooter.com' || canonical!==location.origin+location.pathname ||
        !/^\/resources\/technical\/(?:[a-z0-9-]+\/)?$/.test(location.pathname) ||
        navigator.globalPrivacyControl || navigator.webdriver || navigator.doNotTrack==='1' ||
        window.srMeasurementHold || window['ga-disable-'+id] || typeof window.gtag!=='function') return;
    window.gtag('event','technical_'+action,{send_to:id,page_location:canonical,page_referrer:'',technical_topic:topic});
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('[data-action]');
    if(link) measure(link.dataset.action);
  });
  const query=document.querySelector('#query');
  if(query){
    const cards=[...document.querySelectorAll('.guidecard')];
    const buttons=[...document.querySelectorAll('.filters button')];
    const reset=document.querySelector('.reset');
    const result=document.querySelector('#result');
    let category='All topics';
    const norm=s=>s.toLowerCase().replace(/level\s+iii\b/g,'level 3').replace(/level\s+iv\b/g,'level 4').replace(/[^a-z0-9]+/g,' ').trim();
    function show(){
      const words=norm(query.value).split(' ').filter(w=>w!=='level');
      let n=0;
      for (const card of cards) {
        const hay=norm([card.dataset.terms,card.innerText||card.textContent,card.dataset.category].join(' '));
        const ok=(category==='All topics'||card.dataset.category===category)&&words.every(w=>hay.includes(w));
        card.hidden=!ok;
        if(ok)n++;
      }
      const filtered=!!query.value||category!=='All topics';
      reset.hidden=!filtered;
      result.textContent=!filtered?'':n?n+(n===1?' guide':' guides')+' found':'No matching guides. Clear your filters or try another term.';
    }
    function select(b){
      category=b.textContent;
      buttons.forEach(i=>i.setAttribute('aria-pressed',String(i===b)));
      show();
    }
    query.addEventListener('input',show);
    buttons.forEach(b=>b.addEventListener('click',()=>{select(b);measure('filter')}));
    reset.addEventListener('click',()=>{query.value='';select(buttons[0]);query.focus()});
    document.querySelector('.filters').hidden=false;
    document.querySelector('.find').hidden=false;
    show();
  }
  const printButton=document.querySelector('.printme');
  if(printButton){
    printButton.hidden=false;
    printButton.addEventListener('click',()=>{measure('print');window.print()});
  }
  let seconds=0;
  const timer=setInterval(()=>{
    if(document.visibilityState==='visible') seconds++;
    if(seconds>=30){clearInterval(timer);measure('engaged')}
  },1000);
})();
