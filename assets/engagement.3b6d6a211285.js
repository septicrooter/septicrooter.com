// GA4-only page milestones. The Google tag owns session timing and attribution.
// No identifiers, storage, extra page views, conversion calls or manual time values.
(function () {
  'use strict';
  var id = 'G-4GMWVQ7MDF';
  function permitted() {
    return typeof window.gtag === 'function' && !window['ga-disable-' + id] &&
      !window.srMeasurementHold && !navigator.webdriver &&
      navigator.globalPrivacyControl !== true && navigator.doNotTrack !== '1';
  }
  if (window.__srFocusInstalled || !permitted() ||
      !['https://www.septicrooter.com', 'https://septicrooter.com'].includes(location.origin)) return;
  var canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) return;
  var page = new URL(canonical.href);
  if (page.origin !== 'https://www.septicrooter.com' || page.search || page.hash ||
      page.username || page.password || !/^\/[a-z0-9/-]*$/.test(page.pathname)) return;
  window.__srFocusInstalled = true;
  function send(name) {
    if (!permitted()) return;
    try {
      window.gtag('event', name, {
        send_to: id, page_location: location.origin + page.pathname, page_referrer: ''
      });
    } catch (_) { /* Analytics failures must never interrupt intake. */ }
  }

  // Record the presence of the pilot's fixed campaign tags, never their raw values.
  function pilotPage() {
    var q = new URLSearchParams(location.search);
    return q.get('gad_campaignid') === '24681406721' ||
      (q.get('utm_source') === 'google' && q.get('utm_medium') === 'cpc' &&
       q.get('utm_campaign') === 'atl_diagnosis_14d');
  }

  var marks = [5, 15, 30, 60, 120, 300];
  var elapsed = 0, start = null, next = 0, timer = null, opened = false;
  function pause() {
    clearTimeout(timer);
    if (start === null) return;
    elapsed += Math.max(0, performance.now() - start);
    start = null;
  }
  function resume() {
    if (document.visibilityState !== 'visible' || !document.hasFocus() ||
        document.prerendering || !permitted()) {
      pause();
      return;
    }
    if (!opened) {
      opened = true;
      var nav = performance.getEntriesByType('navigation')[0];
      if ((!nav || nav.type === 'navigate') && pilotPage()) send('sr_pilot_arrival');
    }
    if (start !== null || next === marks.length) return;
    start = performance.now();
    timer = setTimeout(check, Math.max(0, marks[next] * 1000 - elapsed));
  }
  function check() {
    if (start === null) return;
    if (document.visibilityState !== 'visible' || !document.hasFocus() || !permitted()) {
      // No reliable pause boundary. Discard this interval instead of counting hidden time.
      start = null;
      return;
    }
    pause();
    while (next < marks.length && elapsed >= marks[next] * 1000) {
      send('sr_focus_' + marks[next++] + 's');
    }
    resume();
  }
  window.addEventListener('blur', pause);
  window.addEventListener('focus', resume);
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', resume);
  document.addEventListener('visibilitychange', resume);
  document.addEventListener('prerenderingchange', resume);
  resume();
})();
