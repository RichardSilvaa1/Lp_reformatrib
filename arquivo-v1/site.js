'use strict';
(() => {
  const one = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  // Permite abrir o HTML diretamente no computador para revisar o site.
  const offline = location.protocol === 'file:';
  if (offline) {
    const root = new URL('.', document.currentScript.src);
    all('a[href^="/"]').forEach(link => {
      const [path, hash] = link.getAttribute('href').slice(1).split('#');
      link.href = new URL(path + 'index.html' + (hash ? '#' + hash : ''), root);
    });
  }
  const config = window.CONFIG || {};
  const system = config.sistema?.trim().replace(/\/+$/, '');
  const contact = config.email ? 'mailto:' + config.email : config.whatsapp ? 'https://wa.me/' + config.whatsapp.replace(/\D/g, '') : '';
  if (contact) all('[data-contact]').forEach(a => {
    a.hidden = false;
    a.href = contact;
    a.textContent = config.email || config.whatsapp;
  });

  const toggle = one('.toggle');
  function menu(open) {
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.onclick = () => menu(toggle.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) menu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      menu(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('header')) menu(false);
  });

  let utm = [...new URLSearchParams(location.search)].filter(([k]) => /^utm_/i.test(k));
  try {
    if (utm.length) sessionStorage.setItem('utm', JSON.stringify(utm));
    else utm = JSON.parse(sessionStorage.getItem('utm') || '[]');
  } catch { /* A navegação também funciona com o armazenamento bloqueado. */ }
  for (const a of all('[data-create], [data-login]')) {
    const register = a.hasAttribute('data-create');
    const url = new URL((system || '') + (register ? '/criar-conta' : '/entrar'), offline ? location.href : location.origin);
    if (register) for (const [key,value] of utm) url.searchParams.append(key,value);
    a.href = system ? url.href : '#aviso';
    if (!system) a.onclick = e => {
      e.preventDefault();
      one('#aviso-titulo').textContent = register ? 'Cadastro indisponível' : 'Acesso indisponível';
      one('#aviso p').textContent = 'O acesso ao sistema ainda não está disponível nesta página. Você pode usar a calculadora grátis sem cadastro.';
      one('#aviso').showModal();
    };
  }

  if (!one('#calculadora')) return;
  const samples = [
    ['tenis', [72,75,18,21,120,126,30,30]],
    ['camiseta', [30,31,8,9,50,52,12,12]],
    ['mochila', [95,98,25,30,160,168,40,40]]
  ];
  const money = new Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'});
  one('#product').onchange = e => {
    const product = e.target;
    const [image, values] = samples[product.selectedIndex];
    one('#item-name').textContent = product.value;
    one('#thumb').src = './' + image + '.svg';
    all('.preview tbody td').forEach((cell,j) => cell.textContent = money.format(values[j]));
    one('#diff').textContent = '+' + ((values[5]/values[4]-1)*100).toFixed(2).replace('.',',') + '%';
  };

  const fields = all('.fields input');
  const outputs = all('.result output');
  function parse(field) {
    const raw = field.value.trim();
    if (/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(raw)) return Number(raw.replaceAll('.','').replace(',','.'));
    if (!/^\d+([,.]\d{1,2})?$/.test(raw)) return NaN;
    return Number(raw.replace(',','.'));
  }
  function calculate() {
    const [cost,tax,margin] = fields.map(parse);
    const invalidCost = !Number.isFinite(cost) || cost <= 0 || cost > 999999999.99;
    const invalidPercent = !Number.isFinite(tax + margin);
    const tooHigh = tax + margin >= 100;
    const error = invalidCost ? 'Informe o custo entre R$ 0,01 e R$ 999.999.999,99, com até duas casas decimais.'
      : invalidPercent ? 'Digite percentuais válidos, sem sinal, com até duas casas decimais.'
      : tooHigh ? 'A soma dos impostos, taxas e margem precisa ser menor que 100%.' : '';
    fields.forEach((field,i) => field.setAttribute('aria-invalid', i === 0 ? invalidCost : !Number.isFinite(parse(field)) || tooHigh));
    one('#erro').textContent = error;
    const price = cost / (1 - (tax + margin) / 100);
    const totals = [price, price * tax / 100, price * margin / 100];
    outputs.forEach((o,i) => o.textContent = error ? '—' : money.format(totals[i]));
  }
  fields.forEach(f => f.addEventListener('input',calculate));
  calculate();

  const tabs = all('[role=tab]');
  tabs.forEach((tab,i) => {
    tab.onclick = () => {
      tabs.forEach(t => {
        t.setAttribute('aria-selected',t === tab);
        t.tabIndex = t === tab ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
      });
    };
    tab.onkeydown = e => {
      const next = {ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
      if (next !== undefined) {
        e.preventDefault();
        tabs[next].focus();
        tabs[next].click();
      }
    };
  });
  function showDefinition() {
    if (location.hash === '#cbs-ibs') one('#cbs-ibs').open = true;
  }
  window.addEventListener('hashchange', showDefinition);
  showDefinition();
})();
