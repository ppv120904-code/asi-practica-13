const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const statusMessage = $('[role="status"]');

function icon(id) {
  return `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
}

// Las evidencias son texto, incluso si un prompt incluye código.
for (const block of all('[data-text]')) {
  const text = textos[block.dataset.text];
  if (block.classList.contains('transcript')) {
    block.textContent = text;
    continue;
  }
  block.innerHTML = `<div class="row"><span></span><button>${icon('copy')}Copiar</button></div><pre></pre>`;
  block.querySelector('span').textContent = block.dataset.label || 'Prompt original';
  const pre = block.querySelector('pre');
  pre.textContent = text;
  const button = block.querySelector('button');
  let timer;
  button.addEventListener('click', async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(pre);
      copied = document.execCommand('copy');
      if (copied) selection.removeAllRanges();
    }
    const label = copied ? 'Copiado' : 'Texto seleccionado · Ctrl/Cmd + C';
    statusMessage.textContent = label;
    button.textContent = label;
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.innerHTML = icon('copy') + 'Copiar';
      statusMessage.textContent = '';
    }, 2500);
  });
}

for (const link of all('.resources a, main a[href^="https"]')) {
  const pdf = link.getAttribute('href').endsWith('.pdf');
  link.insertAdjacentHTML('beforeend', icon(pdf ? 'file' : 'link'));
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}

const dialog = $('dialog');
$('.index').onclick = () => dialog.showModal();
$('.close').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('a')) dialog.close();
});

function filter(model) {
  for (const button of all('[data-filter]')) {
    button.setAttribute('aria-pressed', button.dataset.filter === model);
  }
  for (const card of all('[data-model]')) {
    const hide = model !== 'todos' && card.dataset.model !== model;
    card.hidden = hide;
    $(card.hash).hidden = hide;
  }
  updateProgress();
}
for (const button of all('[data-filter]')) {
  button.onclick = () => filter(button.dataset.filter);
}

// Al seguir un enlace del índice o del historial, mostrar el apartado aunque esté filtrado.
function reveal(hash) {
  const section = document.getElementById(hash.slice(1));
  if (section?.hidden) {
    filter('todos');
    section.scrollIntoView();
  }
}
dialog.querySelectorAll('a').forEach(a => a.onclick = () => reveal(a.hash));
window.addEventListener('hashchange', () => reveal(location.hash));

// La tabla es la única fuente de datos para todos los gráficos.
const metric = $('#metric');
function renderChart() {
  const col = Number(metric.value);
  const max = col === 6 ? 90 : col === 5 ? 20 : 5;
  const chart = $('.chart');
  chart.replaceChildren();
  for (const row of all('tbody tr')) {
    const value = Number(row.cells[col].textContent);
    const label = Number.isNaN(value) ? 'Sin indicar' : value + (col === 6 ? ' min' : ' / ' + max);
    const bar = document.createElement('div');
    bar.innerHTML = `<span>${row.cells[0].textContent}</span><div><i></i></div><b>${label}</b>`;
    bar.querySelector('i').style.width = (value || 0) / max * 100 + '%';
    chart.append(bar);
  }
}
metric.onchange = renderChart;
renderChart();

const menu = all('header nav a');
const progress = $('#progreso');
const topButton = $('.top');
function updateProgress() {
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (range > 0 ? scrollY / range : 0) + ')';
  topButton.hidden = scrollY < 600;
  const active = menu.filter(link => $(link.hash).getBoundingClientRect().top <= 130).pop();
  for (const link of menu) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateProgress, {passive: true});
new ResizeObserver(updateProgress).observe(document.body);
