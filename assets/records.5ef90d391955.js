(() => {
  const $ = id => document.getElementById(id);
  const root = $('records'), box = $('lookup'), show = $('expand'), count = $('count');
  const rows = Array.from(root.querySelectorAll('details.county'));
  const base = document.querySelector('link[rel="canonical"]').href;
  const names = new Set(rows.map(d => d.id));
  const limit = 8;
  let expanded = false;
  const normalized = () => box.value.trim().toLowerCase().replace(/\s+county$/, '').replace(/\s+/g,'');
  const matches = () => rows.filter(d => d.id.includes(normalized()));
  function track(event, county, action) {
    const id = 'G-4GMWVQ7MDF';
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || navigator.webdriver ||
        window['ga-disable-'+id] || window.srMeasurementHold || !window.gtag || location.origin !== new URL(base).origin) return;
    try {
      window.gtag('event', event, {send_to:id, page_location:base, page_referrer:'',
        county:names.has(county) ? county : 'other', records_action:action});
    } catch {}
  }
  function filter() {
    const result = matches(), searching = !!normalized();
    rows.forEach((row,i) => {
      row.hidden = !result.includes(row) || (!searching && !expanded && i >= limit);
      if (row.hidden) row.open = false;
    });
    show.hidden = searching || rows.length <= limit;
    show.textContent = expanded ? 'Show fewer counties' : 'Show all '+rows.length+' counties';
    show.setAttribute('aria-expanded', String(expanded));
    $('clear').hidden = !box.value;
    $('empty').hidden = !!result.length;
    count.textContent = searching ? result.length+(result.length === 1 ? ' match' : ' matches') :
      (expanded ? 'All '+rows.length : Math.min(limit,rows.length)+' of '+rows.length);
    $('announcer').textContent = result.length ? count.textContent : 'No match. Use the Georgia directory below.';
  }
  function open(row) {
    if (!row) return;
    if (row.hidden) { box.value = ''; expanded = true; filter(); }
    rows.forEach(other=>{if (other !== row) other.open=false;});
    row.open = true;
    row.querySelector('summary').focus({preventScroll:true});
    row.scrollIntoView({block:'start',behavior:'instant'});
  }
  function pick(row) {
    if (location.hash !== '#'+row.id) history.pushState(null,'','#'+row.id);
    open(row);
  }
  function fromHash() {
    const key = location.hash.slice(1);
    if (names.has(key)) open($(key));
  }
  function reset() {
    box.value=''; expanded=false; rows.forEach(d=>d.open=false);
    if(names.has(location.hash.slice(1))) history.replaceState(null,'',location.pathname+location.search);
    filter(); box.focus();
  }
  function find() {
    const found = matches();
    const exact = found.find(d=>d.id===normalized());
    if (exact || found.length === 1) pick(exact || found[0]);
    else if (!found.length) { $('empty').focus(); $('empty').scrollIntoView({block:'center'}); }
    else {expanded=true; filter(); $('directory').focus(); $('directory').scrollIntoView();}
  }
  box.addEventListener('input', filter);
  box.addEventListener('keydown', e => {
    if (e.key==='Enter') { e.preventDefault(); find(); }
    if (e.key==='Escape') reset();
  });
  $('find').addEventListener('click',find);
  $('clear').addEventListener('click',reset);
  show.addEventListener('click', () => {
    expanded=!expanded; filter();
    (expanded ? rows[limit].querySelector('summary') : $('directory')).focus();
  });
  for (const row of rows) {
    row.addEventListener('toggle', () => {
      if (row.open) track('records_county_select',row.id,'view');
    });
    row.querySelector('summary').addEventListener('click', e => {
      if (row.open && location.hash==='#'+row.id) history.replaceState(null,'',location.pathname+location.search);
      if (!row.open && !e.defaultPrevented) history.replaceState(null,'','#'+row.id);
    });
  }
  window.addEventListener('hashchange',fromHash);
  async function copy(text,button,action,county) {
    const name=button.textContent;
    try {
      await navigator.clipboard.writeText(text);
      track('records_copy',county,action);
      button.textContent='Copied ✓';
      $('announcer').textContent='Copied to clipboard';
      setTimeout(()=>button.textContent=name,2100);
    } catch {
      if (action==='template') {
        $('letter').focus(); $('letter').select();
        $('copyhelp').hidden=false;
      } else window.prompt('Copy this link',text);
    }
  }
  root.addEventListener('click', e => {
    const a=e.target.closest('a'), b=e.target.closest('button');
    if (a && names.has(a.hash.slice(1)) && a.pathname===location.pathname &&
        !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented) {
      e.preventDefault(); pick($(a.hash.slice(1)));
    }
    if (a?.dataset.official) {
      // County contact actions must never count as calls or emails to the business.
      if (['tel:','mailto:'].includes(a.protocol)) e.stopPropagation();
      track('records_official_click',a.closest('.county')?.id || a.dataset.county,a.dataset.official);
    }
    if (a?.dataset.next) track('records_next_step',null,a.dataset.next);
    if (b?.matches('.share')) {
      const county=b.closest('.county')?.id;
      copy(base+(county ? '#'+county : ''),b,county?'county_link':'guide_link',county);
    }
  });
  $('copy').addEventListener('click',e=>copy($('letter').value,e.currentTarget,'template'));
  $('print').addEventListener('click',()=>{track('records_print',null,'checklist'); window.print();});
  root.querySelectorAll('[data-js],.share').forEach(b=>b.hidden=false);
  filter(); fromHash();
})();

// Ordinary links point to full maps. The dialog also keeps the clicked detail handy.
(() => {
  const viewer = document.getElementById('record-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const viewport = viewer.querySelector('.viewer-body');
  const zoom = document.getElementById('record-zoom');
  const toggle = document.getElementById('record-detail');
  const title = document.getElementById('record-title');
  let full, detail, showingDetail, drag;
  function size(large, x = .5, y = .5) {
    viewport.classList.toggle('magnified',large);
    zoom.textContent = large ? 'Fit image' : 'Zoom in';
    viewport.scrollLeft = large ? viewport.scrollWidth * x - viewport.clientWidth / 2 : 0;
    viewport.scrollTop = large ? viewport.scrollHeight * y - viewport.clientHeight / 2 : 0;
  }
  function show(isDetail) {
    showingDetail = isDetail;
    const record = isDetail ? detail : full;
    title.textContent = record.title;
    toggle.textContent = isDetail ? full.label : 'Detail';
    toggle.setAttribute('aria-label', isDetail ? 'Show '+full.label.toLowerCase() : 'Show detail for '+detail.title);
    const image = new Image(record.width,record.height);
    image.alt = record.alt;
    image.addEventListener('error',()=>{
      if (!viewport.contains(image)) return;
      const retry = document.createElement('a');
      retry.href = record.url; retry.textContent = 'Open '+record.title+' directly';
      viewport.replaceChildren(retry);
      zoom.disabled = true;
    });
    image.src = record.url;
    viewport.replaceChildren(image);
    zoom.disabled = false;
    drag = null;
    size(false);
  }
  for (const link of document.querySelectorAll('#examples .record-image, #examples .record-heading')) {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click',event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const example = link.closest('figure');
      const data = example.dataset;
      const thumb = link.matches('.record-image') ? link : example.querySelector('.record-image');
      const source = thumb.querySelector('img');
      full = { url:link.getAttribute('href'), title:data.title, alt:data.alt,
        width:+data.width, height:+data.height, label:data.full };
      detail = { url:source.getAttribute('src'), title:thumb.querySelector('.image-line span').textContent,
        alt:source.alt, width:+source.getAttribute('width'), height:+source.getAttribute('height') };
      show(false);
      viewer.showModal();
    });
  }
  toggle.addEventListener('click',()=>show(!showingDetail));
  zoom.addEventListener('click',()=>size(!viewport.classList.contains('magnified')));
  // Use native touch scrolling on phones and drag-to-pan with a mouse.
  viewport.addEventListener('pointerdown',event=>{
    if (event.pointerType!=='mouse' || event.button!==0 || event.target.tagName!=='IMG' ||
        !viewport.classList.contains('magnified')) return;
    event.preventDefault();
    drag = {x:event.clientX, y:event.clientY, left:viewport.scrollLeft, top:viewport.scrollTop, moved:false};
    event.target.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointermove',event=>{
    if (!drag || !event.buttons) return;
    const dx=event.clientX-drag.x, dy=event.clientY-drag.y;
    if (Math.abs(dx)+Math.abs(dy)>4) drag.moved=true;
    if (drag.moved) viewport.scrollTo(drag.left-dx,drag.top-dy);
  });
  viewport.addEventListener('pointercancel',()=>{drag=null;});
  viewport.addEventListener('click',event=>{
    const moved=drag?.moved;
    drag=null;
    if (moved || event.target.tagName!=='IMG') return;
    const box=event.target.getBoundingClientRect();
    size(!viewport.classList.contains('magnified'), (event.clientX-box.left)/box.width, (event.clientY-box.top)/box.height);
  });
  document.getElementById('record-close').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',event=>{ if(event.target===viewer) viewer.close(); });
  viewer.addEventListener('close',()=>{ if (!viewer.open) viewport.replaceChildren(); });
})();

// These two example values stay on the device. No submission or analytics.
(() => {
  const listing = document.getElementById('listed-bedrooms');
  const approval = document.getElementById('approved-bedrooms');
  const result = document.getElementById('bedroom-result');
  const valid = value => /^[1-9][0-9]?$/.test(value);
  function message(title,body,tone='neutral') {
    const bold = document.createElement('strong');
    bold.textContent = title;
    result.dataset.tone = tone;
    result.replaceChildren(bold,' '+body);
  }
  function compare() {
    const a=listing.value.trim(), b=approval.value.trim();
    if (!a || !b) return message('Missing a count?', 'Use the sample request to ask the county how many bedrooms the current system is approved to serve.');
    if (!valid(a) || !valid(b)) return message('Use whole bedroom counts.', 'If your records show only tank gallons or daily flow, ask the county to confirm the bedroom count.');
    const difference=Number(a)-Number(b);
    if (difference>0) {
      message(difference+' more bedroom'+(difference===1?'':'s')+' than approved.',
        'Ask county Environmental Health for any later expansion approval before your due diligence deadline.','warning');
    } else {
      message(difference===0?'The two counts match.':'The listing is below the approved count.',
        'Confirm that you have the latest approval. A septic inspection can tell you about the system’s current condition.');
    }
  }
  for (const field of [listing,approval]) {
    field.disabled=false;
    field.addEventListener('focus',()=>field.select());
    field.addEventListener('input',compare);
  }
  document.getElementById('compare-help').textContent='Edit the numbers. Leave unknown counts blank.';
  compare();
})();
