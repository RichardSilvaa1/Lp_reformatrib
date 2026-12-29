export function startMeasurement() {
  const {ga4, pixel} = window.CONFIG || {};
  const google = /^G-[A-Z0-9]+$/.test(ga4);
  const meta = /^\d+$/.test(pixel);
  const enabled = google || meta;
  const panel = document.querySelector('#cookies');
  const button = document.querySelector('footer [data-cookies]');
  const key = 'consentimento-v1-' + (google ? 'google' : '') + (meta ? 'meta' : '');
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  let active = false;

  function load(src) {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.append(s);
  }
  function start() {
    if (active || !enabled || choice !== 'sim') return;
    active = true;
    if (google) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', ga4);
      load('https://www.googletagmanager.com/gtag/js?id=' + ga4);
    }
    if (meta) {
      const queue = function (...args) {
        if (queue.callMethod) queue.callMethod(...args);
        else queue.queue.push(args);
      };
      window.fbq = window._fbq = queue;
      queue.push = queue;
      queue.loaded = true;
      queue.version = '2.0';
      queue.queue = [];
      queue('init',pixel);
      queue('track','PageView');
      load('https://connect.facebook.net/pt_BR/fbevents.js');
    }
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-create]');
    if (!active || !link) return;
    const details = {posicao:link.dataset.create};
    if (google) window.gtag('event','clique_criar_conta',details);
    if (meta) window.fbq('trackCustom','CliqueCriarConta',details);
  });
  function choose(value) {
    const revoke = active && value === 'nao';
    choice = value;
    try { localStorage.setItem(key,choice); } catch {}
    panel.hidden = true;
    if (revoke) {
      active = false;
      if (google) window['ga-disable-' + ga4] = true;
      if (meta) window.fbq('consent','revoke');
      location.reload();
    } else start();
  }
  document.querySelector('#optional').textContent = enabled
    ? 'Com sua permissão, usamos ' + [google && 'Google Analytics',meta && 'Pixel da Meta'].filter(Boolean).join(' e ') + ' para medir visitas e cliques nos botões de teste e escolha de plano.'
    : 'A medição opcional está desativada. A calculadora funciona sem cookies de análise.';
  document.querySelector('#reject').hidden = document.querySelector('#accept').hidden = !enabled;
  document.querySelector('#dismiss').hidden = enabled;
  document.querySelector('#dismiss').onclick = () => {panel.hidden = true;button.focus();};
  document.querySelector('#reject').onclick = () => choose('nao');
  document.querySelector('#accept').onclick = () => choose('sim');
  document.querySelectorAll('[data-cookies]').forEach(btn=>btn.onclick = () => {
    panel.hidden = false;
    panel.querySelector('button:not([hidden])').focus();
  });
  panel.addEventListener('keydown',e => {
    if (e.key === 'Escape') { panel.hidden = true; button.focus(); }
  });
  panel.hidden = !enabled || !!choice;
  start();
}
