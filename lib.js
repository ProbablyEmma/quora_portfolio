const NOTES_MARK = "<!-- ═══ AUTHOR'S NOTES ═══ -->";
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function parse(raw) {
  raw = raw.replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/), fm = m ? m[1] : '', meta = {};
  for (const line of fm.split('\n')) {
    const f = line.match(/^([\w-]+):\s*(.*)$/); if (!f) continue;
    const unq = s => s.trim().replace(/^(["'])(.*)\1$/, '$2');
    const v = f[2].trim();
    meta[f[1]] = /^\[.*\]$/.test(v) ? v.slice(1, -1).split(',').map(unq).filter(Boolean) : unq(v);
  }
  const rest = m ? raw.slice(m[0].length) : raw;
  const parts = rest.split(/<!--(?:(?!-->)[\s\S])*?AUTHOR'S NOTES(?:(?!-->)[\s\S])*?-->/);
  return { fm, meta, body: parts[0].trim(), notes: (parts[1] || '').trim() };
}
const build = (fm, body, notes) => `---\n${fm.trim()}\n---\n\n${body.trim()}\n\n${NOTES_MARK}\n${notes.trim()}\n`;
function setField(fm, key, val) {
  const line = `${key}: ${String(val).replace(/\n/g, ' ')}`, re = new RegExp(`^${key}:.*$`, 'm');
  return re.test(fm) ? fm.replace(re, () => line) : fm + '\n' + line;
}
// base: folder for relative images; urls: preview blobs used by the editor
function renderMd(md, base, urls = {}) {
  const t = document.createElement('template');
  t.innerHTML = marked.parse(md || '');
  t.content.querySelectorAll('img').forEach(i => {
    const s = i.getAttribute('src');
    if (!/^(https?:|data:|\/)/.test(s)) i.setAttribute('src', urls[decodeURI(s).replace(/^\.\//, '')] || base + s);
  });
  return t.innerHTML;
}
