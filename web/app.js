const M = window.MODEL;
const STOP = new Set(M.stop);
const INDEX = new Map(M.vocab.map((w, i) => [w, i]));
const LOOK = {sadness:['😢','#6c9ce8'], anger:['😠','#ef6f6c'], love:['🥰','#ee8fc0'],
  surprise:['😲','#f2a65a'], fear:['😨','#a78bda'], joy:['😄','#f4cf4e']};
const $ = id => document.getElementById(id);

// Same cleaning steps as the notebook
function tokens(text) {
  return text.toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/\S+|www\.\S+/g, '')
    .replace(/[!-\/:-@\[-`{-~]/g, '')
    .replace(/\p{Nd}+/gu, '')
    .replace(/\b(can)(not)\b|\b(gim|lem)(me)\b|\b(gon|wan)(na)\b|\b(got)(ta)\b/g,
      (...m) => m.slice(1, 9).filter(Boolean).join(' '))
    .split(/\s+/)
    .filter(w => w && !STOP.has(w) && /^[\x00-\x7F]+$/.test(w))
    .flatMap(w => w.match(/\w{2,}/g) || []);
}

function predict(text, name) {
  const {bias, w} = M.models[name];
  const known = tokens(text).filter(t => INDEX.has(t));
  const score = [...bias];
  known.forEach(t => w[INDEX.get(t)].forEach((v, k) => score[k] += v));
  const top = Math.max(...score);
  const exp = score.map(s => Math.exp(s - top));
  const sum = exp.reduce((a, b) => a + b, 0);
  return {known, best: score.indexOf(top), probs: exp.map(e => e / sum)};
}

function show() {
  const text = $('text').value.trim();
  if (!text) return $('text').focus();
  const name = $('model').value;
  const {known, best, probs} = predict(text, name);
  $('result').hidden = false;
  $('bars').innerHTML = '';
  $('words').innerHTML = '';
  if (!known.length) {
    $('result').style.removeProperty('--mood');
    $('verdict').textContent = 'No known words. Try a longer English sentence.';
    return;
  }
  const label = M.labels[best];
  const [face, color] = LOOK[label];
  $('result').style.setProperty('--mood', color);
  $('verdict').textContent = `${face} ${label}`;
  M.labels.map((l, k) => [l, probs[k]]).sort((a, b) => b[1] - a[1]).forEach(([l, p]) => {
    $('bars').insertAdjacentHTML('beforeend',
      `<div class="bar"><span>${l}</span><div class="track"><div class="fill" style="width:${p * 100}%;background:${LOOK[l][1]}"></div></div><span>${(p * 100).toFixed(1)}%</span></div>`);
  });
  $('words').append('Words that pushed toward this result: ');
  const {w} = M.models[name];
  [...new Set(known)].forEach(t => {
    const row = w[INDEX.get(t)];
    const push = row[best] - row.reduce((a, b) => a + b, 0) / row.length;
    const el = document.createElement(push > 0 ? 'mark' : 'span');
    el.textContent = t + ' ';
    if (push > 0) el.style.background = color;
    $('words').append(el);
  });
  const li = document.createElement('li');
  li.textContent = `${face} ${text}`;
  $('history').prepend(li);
  if ($('history').children.length > 5) $('history').lastChild.remove();
  $('historyBox').hidden = false;
}

['i feel so happy and excited', 'i am feeling grouchy', 'i feel scared to be alone',
 'i feel loved and caring', 'i feel so hopeless', 'i am amazed and surprised'].forEach(s => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = s;
  b.onclick = () => { $('text').value = s; show(); };
  $('examples').append(b);
});
$('go').onclick = show;
$('model').onchange = () => $('text').value.trim() && show();
$('text').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); show(); } };
$('theme').onclick = () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : '';
  $('theme').textContent = dark ? 'Light mode' : 'Dark mode';
};
