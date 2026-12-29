// Guided intake. A new browser conversation has no contact details or transcript store.
(() => {
  if (!document.body || document.querySelector('sr-text-office') || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal || !Element.prototype.attachShadow) return;
  const owner = document.createElement('sr-text-office');
  const ui = owner.attachShadow({mode:'open'});
  const office = '(678) 744-7878';
  const sms = 'sms:+1' + office.replace(/\D/g, '');
  const pressIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-6 4z"/><path d="M6 9h12M6 13h8"/></svg>';
  ui.innerHTML = '<style>*{box-sizing:border-box} :host{font:16px/1.44 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Arial,sans-serif;--ink:#10234b;--blue:#17468e;--action:#c81c2c;color:var(--ink)}\n[hidden]{display:none!important}\nbutton,a{color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}\nbutton{border:0;background:transparent;padding:0}\nbutton:focus-visible,a:focus-visible{outline:3px solid #eaad3c;outline-offset:2px}\n#start,#sms,.dispatch{display:flex;justify-content:center;align-items:center;gap:9px;text-decoration:none;font-weight:700;color:#fff}\n#start{position:fixed;right:24px;bottom:22px;z-index:999;background:var(--ink);border:1px solid #ffffffaa;padding:14px 20px;border-radius:42px;box-shadow:0 6px 22px #06153445}\ndialog{margin:auto 24px auto auto;position:fixed;padding:0;border:0;border-radius:20px;background:white;color:var(--ink);max-width:none;width:min(392px,calc(100vw - 28px));box-shadow:0 25px 77px #07173559;max-height:min(780px,calc(100vh - 88px));max-height:min(780px,calc(100dvh - 88px));overflow:hidden}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:#0616345c}\nheader{display:flex;align-items:center;gap:12px;color:#fff;background:var(--ink);padding:18px 18px 18px 20px}\nheader img{width:48px;height:48px;border-radius:50%;object-fit:cover;background:white;border:2px solid white}\nh2{font-size:19px;letter-spacing:-.42px;line-height:1.27;margin:0 0 2px}\nsmall{color:#c6d6f2;font-size:13px}\n#close{margin-left:auto;color:white;font-size:28px;line-height:1;border-radius:50%;width:38px;height:38px;flex:none}\n#close:hover{background:#ffffff26}\nmain{background:#f7f8fb;padding:19px 20px;overscroll-behavior:contain;overflow:auto;min-height:104px}\np{margin:0}\n#thread p{max-width:95%;margin-bottom:10px;font-size:15px;padding:12px 14px;border-radius:15px 15px 15px 3px;background:#e5ebf5}\n#thread .choice{margin-left:auto;border-radius:15px 15px 3px 15px;background:var(--ink);color:white}\n#choices{display:grid;gap:7px}\n#choices button,.dispatch{text-align:left;padding:10px 13px;min-height:42px;background:white;border-radius:10px;border:1px solid #b9c6da;font-size:14px;color:var(--blue);font-weight:630;display:flex;align-items:center;justify-content:space-between;gap:7px}\n#choices button:after{content:\"\u203a\";font-size:22px;font-weight:400;line-height:.75}\n#choices button:hover{background:#e9f2ff;border-color:#3b5e92}\n#choices .dispatch{background:var(--action);border-color:var(--action);justify-content:center;color:white}\nfooter{padding:14px 20px 17px;border-top:1px solid #e3e8ee}\n#sms{background:var(--action);min-height:46px;border-radius:11px;font-size:16px}\n.desktop{display:flex;align-items:center;gap:14px;margin:11px 0}\n.desktop img{display:block;width:99px;height:99px;flex:none;border:1px solid #d6dfea;border-radius:7px}\n.desktop strong{font-size:14px}\n.desktop p{font-size:18px;font-weight:700;font-variant-numeric:tabular-nums}\n#copy,#back{color:var(--blue);text-decoration:underline;text-underline-offset:3px;font-weight:600;font-size:14px;padding:4px 0}\n#back{margin-top:6px}#feedback{font-size:13px;color:#156341;display:block}\n.foot{font-size:13px;line-height:1.4;color:#475977}\n@media (max-width:760px){\n  #start{right:13px;bottom:calc(82px + env(safe-area-inset-bottom,0px));font-size:14px;padding:11px 17px}\n  dialog{margin:auto auto max(12px,env(safe-area-inset-bottom));width:calc(100vw - 16px);border-radius:18px;max-height:calc(100dvh - 58px)}\n  header{padding:14px}header img{width:40px;height:40px} h2{font-size:17px}\n  main{padding:15px}\n  footer{padding:12px 15px 14px}\n  .desktop{justify-content:center;gap:6px;margin:9px 0}\n  .desktop img,.desktop strong{display:none}\n  .desktop div{display:flex;gap:14px;align-items:center}\n  .desktop p{font-size:15px}\n  .foot{text-align:center;font-size:12px}\n}\n@media (max-height:590px){header{padding:8px 14px}.desktop img,.foot{display:none} .desktop{margin:6px auto 0} .desktop strong{display:none}.desktop div{display:flex;gap:10px;align-items:center} footer{padding:9px 17px}main{padding:11px}}\n@media print{#start,dialog{display:none!important}}\n\n:host{isolation:isolate}body{margin:0}#start:focus-visible,#sms:focus-visible,.dispatch:focus-visible{outline:3px solid #ffbf4a;outline-offset:2px}#sms:hover{background:#a41828}#start:hover{background:#16356b}#start:focus{scroll-margin-bottom:164px}dialog{overflow-y:auto;overscroll-behavior:contain;}header,footer{flex-shrink:0}#copy,#back{min-height:30px}#start:disabled{display:none}\n@media(max-width:760px){#start{bottom:calc(82px + env(safe-area-inset-bottom,0px));min-height:44px}}@media(max-height:420px){header img,header small,.desktop,#feedback:empty{display:none}header{padding:4px 10px}#sms{min-height:38px}main{min-height:80px}footer{padding:5px 12px}#back{margin-top:2px}}:host{position:fixed;inset:auto 0 0;display:block;z-index:1001}#start{left:24px;right:auto}dialog[open]~#start{display:none}dialog[open] main{scrollbar-gutter:stable}#start[hidden]{display:none!important}@media(max-width:760px){#start{left:auto;right:13px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}</style>' +
    '<button id="start" aria-haspopup="dialog">'+pressIcon+'Text us</button>' +
    '<dialog aria-labelledby="office-title"><header><img alt="" src="/assets/images/2c5e1613966f.jpg"><div><h2 id="office-title">Text SepticRooter</h2><small>Rooter · Automated service guide</small></div><button id="close" aria-label="Close chat" autofocus>×</button></header>' +
    '<main><div id="thread" role="log" aria-live="polite" aria-label="Service conversation"></div><div id="choices"></div></main>' +
    '<footer><a id="sms">'+pressIcon+'Open Messages</a><div class="desktop"><img alt="Scan to open a new text to the office" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMyAzMyIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik00IDRoMXYxaC0xek01IDRoMXYxaC0xek02IDRoMXYxaC0xek03IDRoMXYxaC0xek04IDRoMXYxaC0xek05IDRoMXYxaC0xek0xMCA0aDF2MWgtMXpNMTIgNGgxdjFoLTF6TTE0IDRoMXYxaC0xek0xNiA0aDF2MWgtMXpNMTkgNGgxdjFoLTF6TTIwIDRoMXYxaC0xek0yMiA0aDF2MWgtMXpNMjMgNGgxdjFoLTF6TTI0IDRoMXYxaC0xek0yNSA0aDF2MWgtMXpNMjYgNGgxdjFoLTF6TTI3IDRoMXYxaC0xek0yOCA0aDF2MWgtMXpNNCA1aDF2MWgtMXpNMTAgNWgxdjFoLTF6TTEyIDVoMXYxaC0xek0xMyA1aDF2MWgtMXpNMTYgNWgxdjFoLTF6TTE4IDVoMXYxaC0xek0xOSA1aDF2MWgtMXpNMjIgNWgxdjFoLTF6TTI4IDVoMXYxaC0xek00IDZoMXYxaC0xek02IDZoMXYxaC0xek03IDZoMXYxaC0xek04IDZoMXYxaC0xek0xMCA2aDF2MWgtMXpNMTQgNmgxdjFoLTF6TTE3IDZoMXYxaC0xek0xOCA2aDF2MWgtMXpNMTkgNmgxdjFoLTF6TTIyIDZoMXYxaC0xek0yNCA2aDF2MWgtMXpNMjUgNmgxdjFoLTF6TTI2IDZoMXYxaC0xek0yOCA2aDF2MWgtMXpNNCA3aDF2MWgtMXpNNiA3aDF2MWgtMXpNNyA3aDF2MWgtMXpNOCA3aDF2MWgtMXpNMTAgN2gxdjFoLTF6TTEyIDdoMXYxaC0xek0xNSA3aDF2MWgtMXpNMjIgN2gxdjFoLTF6TTI0IDdoMXYxaC0xek0yNSA3aDF2MWgtMXpNMjYgN2gxdjFoLTF6TTI4IDdoMXYxaC0xek00IDhoMXYxaC0xek02IDhoMXYxaC0xek03IDhoMXYxaC0xek04IDhoMXYxaC0xek0xMCA4aDF2MWgtMXpNMTMgOGgxdjFoLTF6TTE1IDhoMXYxaC0xek0xNyA4aDF2MWgtMXpNMjIgOGgxdjFoLTF6TTI0IDhoMXYxaC0xek0yNSA4aDF2MWgtMXpNMjYgOGgxdjFoLTF6TTI4IDhoMXYxaC0xek00IDloMXYxaC0xek0xMCA5aDF2MWgtMXpNMTMgOWgxdjFoLTF6TTE2IDloMXYxaC0xek0xOCA5aDF2MWgtMXpNMjAgOWgxdjFoLTF6TTIyIDloMXYxaC0xek0yOCA5aDF2MWgtMXpNNCAxMGgxdjFoLTF6TTUgMTBoMXYxaC0xek02IDEwaDF2MWgtMXpNNyAxMGgxdjFoLTF6TTggMTBoMXYxaC0xek05IDEwaDF2MWgtMXpNMTAgMTBoMXYxaC0xek0xMiAxMGgxdjFoLTF6TTE0IDEwaDF2MWgtMXpNMTYgMTBoMXYxaC0xek0xOCAxMGgxdjFoLTF6TTIwIDEwaDF2MWgtMXpNMjIgMTBoMXYxaC0xek0yMyAxMGgxdjFoLTF6TTI0IDEwaDF2MWgtMXpNMjUgMTBoMXYxaC0xek0yNiAxMGgxdjFoLTF6TTI3IDEwaDF2MWgtMXpNMjggMTBoMXYxaC0xek0xMiAxMWgxdjFoLTF6TTEzIDExaDF2MWgtMXpNMTUgMTFoMXYxaC0xek0xNyAxMWgxdjFoLTF6TTE4IDExaDF2MWgtMXpNNCAxMmgxdjFoLTF6TTYgMTJoMXYxaC0xek03IDEyaDF2MWgtMXpNOSAxMmgxdjFoLTF6TTEwIDEyaDF2MWgtMXpNMTEgMTJoMXYxaC0xek0xMyAxMmgxdjFoLTF6TTE3IDEyaDF2MWgtMXpNMTggMTJoMXYxaC0xek0xOSAxMmgxdjFoLTF6TTIyIDEyaDF2MWgtMXpNMjUgMTJoMXYxaC0xek0yNyAxMmgxdjFoLTF6TTI4IDEyaDF2MWgtMXpNNCAxM2gxdjFoLTF6TTUgMTNoMXYxaC0xek02IDEzaDF2MWgtMXpNOCAxM2gxdjFoLTF6TTkgMTNoMXYxaC0xek0xMSAxM2gxdjFoLTF6TTEyIDEzaDF2MWgtMXpNMTQgMTNoMXYxaC0xek0yMSAxM2gxdjFoLTF6TTI1IDEzaDF2MWgtMXpNMjcgMTNoMXYxaC0xek00IDE0aDF2MWgtMXpNNyAxNGgxdjFoLTF6TTEwIDE0aDF2MWgtMXpNMTIgMTRoMXYxaC0xek0xNCAxNGgxdjFoLTF6TTE2IDE0aDF2MWgtMXpNMTggMTRoMXYxaC0xek0yMCAxNGgxdjFoLTF6TTI0IDE0aDF2MWgtMXpNMjUgMTRoMXYxaC0xek0yNiAxNGgxdjFoLTF6TTQgMTVoMXYxaC0xek01IDE1aDF2MWgtMXpNNiAxNWgxdjFoLTF6TTggMTVoMXYxaC0xek05IDE1aDF2MWgtMXpNMTQgMTVoMXYxaC0xek0xNSAxNWgxdjFoLTF6TTE2IDE1aDF2MWgtMXpNMTcgMTVoMXYxaC0xek0xOCAxNWgxdjFoLTF6TTE5IDE1aDF2MWgtMXpNMjEgMTVoMXYxaC0xek0yMiAxNWgxdjFoLTF6TTIzIDE1aDF2MWgtMXpNMjQgMTVoMXYxaC0xek0yNiAxNWgxdjFoLTF6TTI3IDE1aDF2MWgtMXpNNCAxNmgxdjFoLTF6TTYgMTZoMXYxaC0xek05IDE2aDF2MWgtMXpNMTAgMTZoMXYxaC0xek0xMSAxNmgxdjFoLTF6TTEzIDE2aDF2MWgtMXpNMTQgMTZoMXYxaC0xek0xOSAxNmgxdjFoLTF6TTIwIDE2aDF2MWgtMXpNMjIgMTZoMXYxaC0xek0yMyAxNmgxdjFoLTF6TTI0IDE2aDF2MWgtMXpNMjYgMTZoMXYxaC0xek0yNyAxNmgxdjFoLTF6TTYgMTdoMXYxaC0xek03IDE3aDF2MWgtMXpNOCAxN2gxdjFoLTF6TTkgMTdoMXYxaC0xek0xMiAxN2gxdjFoLTF6TTEzIDE3aDF2MWgtMXpNMTQgMTdoMXYxaC0xek0xNSAxN2gxdjFoLTF6TTE3IDE3aDF2MWgtMXpNMTkgMTdoMXYxaC0xek0yMiAxN2gxdjFoLTF6TTI0IDE3aDF2MWgtMXpNMjYgMTdoMXYxaC0xek0yNyAxN2gxdjFoLTF6TTI4IDE3aDF2MWgtMXpNNSAxOGgxdjFoLTF6TTYgMThoMXYxaC0xek04IDE4aDF2MWgtMXpNMTAgMThoMXYxaC0xek0xMSAxOGgxdjFoLTF6TTE0IDE4aDF2MWgtMXpNMTYgMThoMXYxaC0xek0xOCAxOGgxdjFoLTF6TTIwIDE4aDF2MWgtMXpNMjEgMThoMXYxaC0xek0yNCAxOGgxdjFoLTF6TTI3IDE4aDF2MWgtMXpNNCAxOWgxdjFoLTF6TTExIDE5aDF2MWgtMXpNMTYgMTloMXYxaC0xek0xNyAxOWgxdjFoLTF6TTE5IDE5aDF2MWgtMXpNMjIgMTloMXYxaC0xek0yMyAxOWgxdjFoLTF6TTI1IDE5aDF2MWgtMXpNMjcgMTloMXYxaC0xek02IDIwaDF2MWgtMXpNNyAyMGgxdjFoLTF6TTggMjBoMXYxaC0xek0xMCAyMGgxdjFoLTF6TTE0IDIwaDF2MWgtMXpNMTUgMjBoMXYxaC0xek0xOSAyMGgxdjFoLTF6TTIwIDIwaDF2MWgtMXpNMjEgMjBoMXYxaC0xek0yMiAyMGgxdjFoLTF6TTIzIDIwaDF2MWgtMXpNMjQgMjBoMXYxaC0xek0yNiAyMGgxdjFoLTF6TTI3IDIwaDF2MWgtMXpNMTIgMjFoMXYxaC0xek0xMyAyMWgxdjFoLTF6TTE2IDIxaDF2MWgtMXpNMTcgMjFoMXYxaC0xek0xOSAyMWgxdjFoLTF6TTIwIDIxaDF2MWgtMXpNMjQgMjFoMXYxaC0xek0yNyAyMWgxdjFoLTF6TTI4IDIxaDF2MWgtMXpNNCAyMmgxdjFoLTF6TTUgMjJoMXYxaC0xek02IDIyaDF2MWgtMXpNNyAyMmgxdjFoLTF6TTggMjJoMXYxaC0xek05IDIyaDF2MWgtMXpNMTAgMjJoMXYxaC0xek0xMiAyMmgxdjFoLTF6TTEzIDIyaDF2MWgtMXpNMTUgMjJoMXYxaC0xek0xNiAyMmgxdjFoLTF6TTIwIDIyaDF2MWgtMXpNMjIgMjJoMXYxaC0xek0yNCAyMmgxdjFoLTF6TTI2IDIyaDF2MWgtMXpNMjcgMjJoMXYxaC0xek0yOCAyMmgxdjFoLTF6TTQgMjNoMXYxaC0xek0xMCAyM2gxdjFoLTF6TTEyIDIzaDF2MWgtMXpNMTYgMjNoMXYxaC0xek0yMCAyM2gxdjFoLTF6TTI0IDIzaDF2MWgtMXpNMjcgMjNoMXYxaC0xek00IDI0aDF2MWgtMXpNNiAyNGgxdjFoLTF6TTcgMjRoMXYxaC0xek04IDI0aDF2MWgtMXpNMTAgMjRoMXYxaC0xek0xMyAyNGgxdjFoLTF6TTE0IDI0aDF2MWgtMXpNMTUgMjRoMXYxaC0xek0xNiAyNGgxdjFoLTF6TTE3IDI0aDF2MWgtMXpNMjAgMjRoMXYxaC0xek0yMSAyNGgxdjFoLTF6TTIyIDI0aDF2MWgtMXpNMjMgMjRoMXYxaC0xek0yNCAyNGgxdjFoLTF6TTI1IDI0aDF2MWgtMXpNNCAyNWgxdjFoLTF6TTYgMjVoMXYxaC0xek03IDI1aDF2MWgtMXpNOCAyNWgxdjFoLTF6TTEwIDI1aDF2MWgtMXpNMTIgMjVoMXYxaC0xek0xNiAyNWgxdjFoLTF6TTE3IDI1aDF2MWgtMXpNMTggMjVoMXYxaC0xek0yMCAyNWgxdjFoLTF6TTIyIDI1aDF2MWgtMXpNMjMgMjVoMXYxaC0xek0yNCAyNWgxdjFoLTF6TTI1IDI1aDF2MWgtMXpNMjcgMjVoMXYxaC0xek0yOCAyNWgxdjFoLTF6TTQgMjZoMXYxaC0xek02IDI2aDF2MWgtMXpNNyAyNmgxdjFoLTF6TTggMjZoMXYxaC0xek0xMCAyNmgxdjFoLTF6TTEyIDI2aDF2MWgtMXpNMTMgMjZoMXYxaC0xek0xNCAyNmgxdjFoLTF6TTE1IDI2aDF2MWgtMXpNMTYgMjZoMXYxaC0xek0xNyAyNmgxdjFoLTF6TTE5IDI2aDF2MWgtMXpNMjIgMjZoMXYxaC0xek0yNCAyNmgxdjFoLTF6TTI1IDI2aDF2MWgtMXpNMjcgMjZoMXYxaC0xek00IDI3aDF2MWgtMXpNMTAgMjdoMXYxaC0xek0xOSAyN2gxdjFoLTF6TTIxIDI3aDF2MWgtMXpNMjMgMjdoMXYxaC0xek0yNCAyN2gxdjFoLTF6TTI2IDI3aDF2MWgtMXpNNCAyOGgxdjFoLTF6TTUgMjhoMXYxaC0xek02IDI4aDF2MWgtMXpNNyAyOGgxdjFoLTF6TTggMjhoMXYxaC0xek05IDI4aDF2MWgtMXpNMTAgMjhoMXYxaC0xek0xMiAyOGgxdjFoLTF6TTEzIDI4aDF2MWgtMXpNMTQgMjhoMXYxaC0xek0xNiAyOGgxdjFoLTF6TTE4IDI4aDF2MWgtMXpNMTkgMjhoMXYxaC0xek0yMiAyOGgxdjFoLTF6TTIzIDI4aDF2MWgtMXpNMjYgMjhoMXYxaC0xek0yNyAyOGgxdjFoLTF6TTI4IDI4aDF2MWgtMXoiIGZpbGw9ImJsYWNrIi8+PC9zdmc+"><div><strong>Text the office</strong><p>'+office+'</p><button id="copy">Copy number</button></div></div>' +
    '<p class="foot">Send your text in Messages to reach the office. Your answers here stay on this page.</p><button id="back">Start over</button><span id="feedback" role="status"></span></footer></dialog>';
  const find = id=>ui.getElementById(id);
  const pane=find('thread'), actions=find('choices'), dialog=find('office-title').closest('dialog');
  find('sms').href=sms;
  find('sms').setAttribute('aria-label','Open Messages to text the SepticRooter office');
  // Use only the live tracked call link. Do not pass page context or customer details to SMS.
  function callOption() {
    const getCall = () => document.querySelector('.nav-call-btn[href^="tel:"]') ||
      document.querySelector('a[href^="tel:"]');
    const tel = getCall();
    if (!tel) return;
    const link = document.createElement('a');
    link.className='dispatch';
    link.textContent='Call dispatch now';
    link.href=tel.href;
    link.addEventListener('click',()=>{
      const active = getCall();
      if(active) link.href=active.href;
    });
    actions.append(link);
  }
  const paths = {
    begin:['Hi, I’m Rooter. What can I help you with?',[
      ['A backup or recurring problem','backup'],
      ['A repair or replacement quote','opinion'],
      ['A pump alarm','alarm'],
      ['An inspection or other service','visit']]],
    backup:['Is wastewater coming into the house now?',[
      ['Yes, it’s happening now','urgent'],
      ['It stopped or keeps coming back','again']]],
    again:['When you text, tell us which drains backed up, what was tried and how long it helped. Include your city so the office can check coverage.'],
    opinion:['What did the first contractor recommend?',[
      ['Replace the system or drain field','replace'],
      ['Repair a specific part','repair'],
      ['I’d like a diagnosis first','diagnose']]],
    replace:['For a second opinion, text the office which part you were told to replace, the symptoms you’ve noticed and your city. Keep names and addresses off any estimate photos.'],
    repair:['Tell the office what failed, what repair was proposed and your city. Ask for a review of the repair options.'],
    diagnose:['Text your city, what changed and when you first noticed it. The office can help arrange a diagnostic visit.'],
    alarm:['Is sewage backing up or overflowing right now?',[
      ['Yes or I’m unsure','urgent'],
      ['No, only the alarm','controls']]],
    controls:['Text your city, when the alarm started and any lights you can see safely. For immediate help, call dispatch.'],
    urgent:['Please call dispatch now for an active backup or overflow. Don’t wait for a text reply.'],
    visit:['Which service do you need?',[
      ['Homebuyer inspection','inspection'],
      ['Pumping or maintenance','maintenance'],
      ['Something else','other']]],
    inspection:['Text the property’s city, your inspection deadline and whether you need a written report. The office can check appointment times.'],
    maintenance:['Text your city and the service you need. Mention any alarms, backups or recent pumping when you contact the office.'],
    other:['Text the office your city and a short description of the problem. They can help you choose the right service.']
  };
  function bubble(text,role) {
    const msg=document.createElement('p');
    msg.className=role;
    msg.textContent=text;
    pane.append(msg);
  }
  function render(key,choice){
    const [reply,answers]=paths[key];
    if(choice)bubble(choice,'choice');
    bubble(reply,'answer');
    actions.replaceChildren();
    find('back').hidden=key==='begin';
    if(key==='urgent'||key==='controls')callOption();
    for(const [label,next]of answers||[]){
      const b=document.createElement('button');
      b.textContent=label;
      b.addEventListener('click',()=>render(next,label));
      actions.append(b);
    }
    find('feedback').textContent='';
    if(choice){
      (actions.firstElementChild||find('sms')).focus({preventScroll:true});
      ui.querySelector('main').scrollTop=pane.scrollHeight;
    }
  }
  function reset(){
    pane.replaceChildren();
    render('begin');
    ui.querySelector('main').scrollTop=0;
  }
  const launcher=find('start');
  launcher.onclick=()=>{reset();dialog.showModal();launcher.hidden=true;};
  find('back').onclick=()=>{reset();actions.firstElementChild.focus();};
  find('close').onclick=()=>dialog.close();
  
  dialog.addEventListener('close',()=>{launcher.hidden=false;reset();launcher.focus({preventScroll:true});});
  find('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(office);find('feedback').textContent='Number copied.'}
    catch{find('feedback').textContent='Select the number above to copy it.'}
  };
  function protectInputs(){
    const a=document.activeElement;
    launcher.hidden=!!(a&&a.matches('input,textarea,select,[contenteditable="true"]'));
  }
  document.addEventListener('focusin',protectInputs);
  document.addEventListener('focusout',()=>requestAnimationFrame(protectInputs));
  protectInputs();
  document.body.append(owner);
})();
