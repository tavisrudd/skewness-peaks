'use strict';
const PUBLIC=false;
const byId = id => document.getElementById(id);
let lo = .5, hi = 1;
for (let i = 0; i < 50; i++) {
  const x = (lo + hi) / 2;
  if (-Math.log1p(-x) < 2*x) lo = x;
  else hi = x;
}
const t = (lo + hi) / 2;
const c2 = 1 / (18*t*(1-t));
const A = Math.exp(-1 + 15*c2*((1-t)**2 - 1)) / Math.sqrt(2*t - 1);
const offset = byId('offset');
function update(){
  const h = Number(offset.value);
  const odds = A * Math.exp(2*t*h);
  const low = 100/(1 + odds);
  byId('lower').style.width = low + '%';
  byId('value').textContent = h.toFixed(1);
  byId('odds').textContent = odds.toPrecision(4);
  byId('masses').replaceChildren(...[low,100-low].map(x=>{
    const span = document.createElement('span');
    span.textContent = x.toFixed(3) + '%';
    return span;
  }));
}
byId('factor').textContent = Math.exp(2*t).toFixed(3);
offset.addEventListener('input', update);
update();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-cor:shift';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
