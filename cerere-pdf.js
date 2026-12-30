// Completează documentul asociației „Cerere de împrumut ONLINE” (documente/Cerere-Model.pdf)
// cu datele din formular. Totul se face în browser; nu se trimite nimic în altă parte.
// CNP-ul, datele actului de identitate, data contractului, semnăturile și datele de lângă ele rămân goale: se completează la asociație.
(() => {
const M = {"N":341,"I":338,"img":"fzImg0","sx":76815,"size":344,"root":"1 0 R","id":"[<C3ABC3B94FC3B21DC2BBC3BE1FC3970D><40FA4DB6DFC2FE2E97167F95905200EF>]","H":841.9000244140625,"gl":" !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~¡¢£¤¥¦§¨©ª«¬®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõö÷øùúûüýþÿĀāĂăĄąĆćĊċČčĎďĐđĒēĔĕĖėĘęĚěĞğĠġĢģĦħĨĩĪīĬĭĮįİıĲĳĶķĹĺĻļĽľĿŀŁłŃńŅņŇňŊŋŌōŎŏŐőŒœŔŕŖŗŘřŚśŞşŠšŢţŤťŨũŪūŬŭŮůŰűŲųŴŵŶŷŸŹźŻżŽžȘșȚț–—‘’“”„","gid":[139,144,170,150,183,198,173,171,157,158,149,186,141,153,140,151,121,122,123,124,125,126,127,128,129,130,142,143,192,190,191,146,172,1,10,11,13,15,20,21,22,23,28,29,30,31,32,34,42,44,45,46,47,48,53,54,55,56,58,161,152,162,196,156,215,59,67,68,70,72,77,78,79,80,86,87,88,89,90,92,100,102,103,104,106,107,112,113,114,115,118,159,179,160,194,145,181,184,182,185,180,175,214,176,119,168,195,177,217,178,193,136,137,216,197,174,148,218,135,120,169,133,132,134,147,6,2,4,8,5,7,9,12,19,16,17,18,27,24,25,26,14,33,38,35,36,40,37,188,39,52,49,50,51,57,43,105,63,60,61,65,62,64,66,69,76,73,74,75,85,82,83,84,71,91,96,93,94,98,95,189,97,111,108,109,110,116,101,117,220,297,3,296,221,298,223,300,225,302,224,301,227,304,228,305,234,310,231,307,233,309,235,311,232,308,237,313,239,315,238,314,240,316,247,322,245,320,243,319,246,321,244,81,242,323,250,326,252,328,254,330,253,329,255,331,256,332,258,334,260,336,259,335,261,337,265,341,263,339,264,340,41,99,267,343,269,345,268,344,271,347,273,349,272,348,277,353,276,352,285,361,282,358,280,356,284,360,281,357,283,359,287,363,289,365,290,292,367,294,369,293,368,274,350,278,354,154,155,166,167,164,165,163],"lat":[256,268,314,821,587,822,748,171,383,383,490,559,202,552,215,403,690,328,577,594,621,614,630,535,616,630,218,243,559,559,559,528,1018,678,614,724,694,571,542,764,691,246,514,606,537,855,703,777,591,777,606,587,572,665,680,984,624,597,552,333,403,333,639,681,220,557,635,583,636,579,350,570,588,250,252,527,237,907,587,599,635,636,382,511,405,587,539,781,520,571,468,441,246,441,559,268,583,609,541,617,246,596,316,791,487,471,559,506,387,349,559,340,338,220,597,608,215,240,214,467,471,747,785,847,528,678,678,678,678,678,678,922,724,571,571,571,571,246,246,246,246,712,703,777,777,777,777,777,559,777,665,665,665,665,597,591,676,557,557,557,557,557,557,924,583,579,579,579,579,237,237,237,237,625,587,599,599,599,599,599,559,596,587,587,587,587,571,635,571,678,557,678,557,678,557,724,583,724,583,724,583,694,725,712,678,571,579,571,579,571,579,571,579,571,579,764,570,764,570,764,570,756,630,246,237,246,237,246,237,246,237,246,237,721,469,606,527,537,237,537,237,537,326,537,389,562,265,703,587,703,587,703,587,703,585,777,599,777,599,777,599,1109,978,606,382,606,382,606,382,587,511,587,511,587,511,572,405,572,405,665,587,665,587,665,587,665,587,665,587,665,587,984,781,597,571,597,552,468,552,468,552,468,587,511,572,405,677,887,224,224,394,394,381]};
const CAMP = {"1":[129.3,268.8,205.4],"2":[396.3,532.0,205.4],"3":[55.0,196.8,223.5],"4":[213.3,241.0,223.5],"5":[255.3,282.3,223.5],"6":[297.3,316.0,223.5],"7":[331.0,358.0,223.5],"8":[393.3,483.3,223.5],"9":[70.0,155.5,241.6],"10":[226.0,343.0,241.6],"11":[380.5,487.8,241.6],"12":[55.0,131.5,259.7],"13":[158.5,247.0,259.7],"20":[326.5,451.0,295.9],"21":[55.8,208.0,314.0],"22":[266.5,348.3,314.0],"23":[366.3,560.5,314.0],"24":[234.3,295.8,332.1],"25":[303.3,508.8,332.1],"26":[68.5,97.8,350.2],"40":[157.0,323.5,470.0],"41":[82.8,190.8,635.5],"42":[124.0,285.3,669.0],"43":[109.0,173.5,685.1],"44":[183.3,427.0,685.1],"45":[507.3,538.0,685.1],"47":[82.0,167.5,785.3]}; // câmp: [stânga, dreapta, linia de scris]
const BIFE = [[232.8,385.5],[232.8,403.5],[232.8,420.0],[232.0,438.0],[388.0,385.5],[387.3,404.3],[387.3,421.5],[388.0,438.8],[545.5,384.8],[546.3,403.5],[546.3,420.8]]; // în ordinea opțiunilor din „Destinația împrumutului”

const U = ['', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
const Z = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
function sute(n, fem) { // sub o mie
  const p = [], s = Math.floor(n / 100), r = n % 100;
  if (s) p.push(s === 1 ? 'o sută' : (s === 2 ? 'două' : U[s]) + ' sute');
  const u = k => fem && k === 1 ? 'una' : fem && k === 2 ? 'două' : fem && k === 12 ? 'douăsprezece' : U[k];
  if (r && r < 20) p.push(u(r));
  else if (r) p.push(Z[Math.floor(r / 10)] + (r % 10 ? ' și ' + u(r % 10) : ''));
  return p.join(' ');
}
function inLitere(n) {
  if (!Number.isInteger(n) || n < 1 || n > 999999) return '';
  const m = Math.floor(n / 1000), r = n % 1000, p = [];
  if (m === 1) p.push('o mie');
  else if (m) p.push(sute(m, true) + (m % 100 === 0 || m % 100 > 19 ? ' de mii' : ' mii'));
  if (r) p.push(sute(r, false));
  return p.join(' ') + (n === 1 ? ' leu' : n % 100 === 0 || n % 100 > 19 ? ' de lei' : ' lei');
}

const curat = v => String(v == null ? '' : v).normalize('NFC').replace(/ş/g, 'ș').replace(/ţ/g, 'ț').replace(/Ş/g, 'Ș').replace(/Ţ/g, 'Ț').replace(/\s+/g, ' ').trim();
const poz = c => { let i = M.gl.indexOf(c); if (i < 0) i = M.gl.indexOf(c.normalize('NFD')[0]); return i < 0 ? M.gl.indexOf('?') : i; };
function scrie([st, dr, y], text, mijloc) {
  text = curat(text); if (!text) return '';
  const g = [...text].map(poz), lat = g.reduce((s, i) => s + M.lat[i], 0) / 1000, loc = dr - st - 4;
  let mar = Math.min(9.5, Math.max(6.5, loc / lat)), str = Math.min(100, loc / (lat * mar) * 100);
  const x = mijloc ? st + 2 + (loc - lat * mar * str / 100) / 2 : st + 2;
  return `BT /CarF ${mar.toFixed(2)} Tf ${str.toFixed(1)} Tz 1 0 0 1 ${x.toFixed(2)} ${(M.H - y + 1.2).toFixed(2)} Tm <${g.map(i => M.gid[i].toString(16).padStart(4, '0')).join('')}> Tj ET\n`;
}

window.cererePdf = async form => {
  const v = n => form.elements[n] ? form.elements[n].value : '';
  const r = await fetch('documente/Cerere-Model.pdf?v=1798659303'); if (!r.ok) throw new Error('modelul lipsește');
  const model = new Uint8Array(await r.arrayBuffer());
  if (model.length !== 83846) throw new Error('model diferit');
  const nume = v('Nume și prenume'), suma = parseInt(v('Suma solicitată (lei)'), 10), sumaT = new Intl.NumberFormat('ro-RO', { useGrouping: 'always' }).format(suma);
  const loc = curat(v('Locul nașterii')), virg = loc.lastIndexOf(','), rate = v('Număr de rate');
  const T = { 1: nume, 2: v('Localitatea'), 3: v('Strada'), 4: v('Nr.'), 5: v('Bl.'), 6: v('Sc.'), 7: v('Ap.'), 8: v('Județul'), 9: v('Data nașterii'),
    10: virg > 0 ? loc.slice(0, virg) : loc, 11: virg > 0 ? loc.slice(virg + 1).replace(/^\s*(jud\.|jude[țt]ul)\s*/i, '') : '', 12: v('Prenumele tatălui'), 13: v('Prenumele mamei'),
    20: v('Angajat la'), 21: v('Funcția'), 22: v('Angajat din data de'), 23: v('Telefon'), 24: sumaT + ' lei', 25: inLitere(suma), 26: rate,
    40: nume, 42: nume, 43: sumaT + ' lei', 44: inLitere(suma), 45: rate };
  let s = 'q 0.06 0.13 0.26 rg\n';
  for (const n in T) s += scrie(CAMP[n], T[n], [4, 5, 6, 7, 26, 45].includes(+n));
  const b = BIFE[form.elements['Destinația'].selectedIndex - 1];
  if (b) { const x = b[0], y = M.H - b[1]; s += `0.06 0.13 0.26 RG 1.6 w 1 J ${x - 4} ${(y - 4).toFixed(2)} m ${x + 4} ${(y + 4).toFixed(2)} l S ${x - 4} ${(y + 4).toFixed(2)} m ${x + 4} ${(y - 4).toFixed(2)} l S\n`; }
  s += 'Q\n';

  // se adaugă la sfârșitul modelului doar textul (actualizare incrementală PDF)
  const tx = new TextEncoder(), obiect = tx.encode(`\n${M.N} 0 obj\n<</Length ${s.length}>>\nstream\n${s}\nendstream\nendobj\n`), xref = model.length + obiect.length;
  const final = `xref\n${M.N} 1\n${String(model.length + 1).padStart(10, '0')} 00000 n \ntrailer\n<</Size ${M.size}/Root ${M.root}/Prev ${M.sx}/ID${M.id}>>\nstartxref\n${xref}\n%%EOF\n`;
  return new File([model, obiect, final], 'Cerere-imprumut-' + (curat(nume).replace(/ /g, '-') || 'online') + '.pdf', { type: 'application/pdf' });
};
window.cererePdf.inLitere = inLitere;
})();
