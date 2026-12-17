import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const f = readdirSync('/input')[0];
let s = readFileSync('/input/' + f, 'latin1');
if (s.includes('_')) s = s.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (s.includes('@')) {
  const loc = new Uint8Array(256), dom = new Uint8Array(256), alp = new Uint8Array(256);
  for (let c = 48; c <= 57; c++) loc[c] = dom[c] = 1;
  for (let c = 65; c <= 90; c++) loc[c] = dom[c] = alp[c] = 1;
  for (let c = 97; c <= 122; c++) loc[c] = dom[c] = alp[c] = 1;
  for (const c of [46, 95, 37, 43, 45]) loc[c] = 1;
  dom[46] = dom[45] = 1;
  const n = s.length, parts = [];
  let pos = 0, at = s.indexOf('@');
  while (at !== -1) {
    let L = at;
    while (L > pos && loc[s.charCodeAt(L - 1)]) L--;
    let end = -1;
    if (L < at) {
      let R = at + 1;
      while (R < n && dom[s.charCodeAt(R)]) R++;
      for (let p = R - 1; p > at + 1; p--) {
        if (s.charCodeAt(p) === 46) {
          let q = p + 1;
          while (q < n && alp[s.charCodeAt(q)]) q++;
          if (q - p >= 3) { end = q; break; }
        }
      }
    }
    if (end === -1) { at = s.indexOf('@', at + 1); continue; }
    parts.push(s.slice(pos, L), '[EMAIL]');
    pos = end;
    at = s.indexOf('@', pos);
  }
  if (parts.length) { parts.push(s.slice(pos)); s = parts.join(''); }
}
s = s.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync('/output/' + f.replace(/\.in$/, '.out'), s, 'latin1');
