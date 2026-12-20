/* WeGaming Math Library v2: pick your place first.
   California keeps the original library. New Mexico, Texas, Florida, Vancouver (BC) and
   Gujarat (English medium) get their own grade notebooks built from their published standards.
   Loaded after the Math Library app; reuses its problem engine, tutor, quizzes and tests. */
(function(){
"use strict";
const CA = GRADES.slice();
const BY = {}; CA.forEach(g => g.concepts.forEach(c => { BY[c.id] = c; }));
/* the California generators look up other topics through GRADES, so run every generator with the California list in place */
function withCA(fn){ if (GRADES[0] === CA[0]) return fn(); const saved = GRADES.slice(); GRADES.length = 0; CA.forEach(g => GRADES.push(g)); try { return fn(); } finally { GRADES.length = 0; saved.forEach(g => GRADES.push(g)); } }
function safe(gen){ return function(r){ return withCA(() => gen.call(this, r)); }; }
function useGen(ids){ return function(r){ const c = BY[r.pick(ids)]; return c.gen.call(c, r); }; }
function mix(...gens){ return function(r){ return r.pick(gens).call(this, r); }; }
function T(key, title, std, icon, how, src){ return { key, title, std, icon, how, gen: Array.isArray(src) ? useGen(src) : src }; }
function MC(r, q, correct, wrongs, extra){ return Object.assign({ kind:"mc", q, ans:String(correct), choices:mcChoices(r, correct, r.shuffle(wrongs)) }, extra || {}); }
const pick = (r, a) => r.pick(a);
const NM = () => NAMES;

/* ---------- extra pictures ---------- */
const XV = {};
XV.dice = n => { const P = {1:[[50,50]],2:[[28,28],[72,72]],3:[[25,25],[50,50],[75,75]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]};
  const one = k => `<rect x="4" y="4" width="92" height="92" rx="16" fill="#fff" stroke="${C.ink}" stroke-width="4"/>` + P[k].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${C.ink}"/>`).join("");
  if (n <= 6) return V.wrap(100, 100, one(n), 120);
  const a = Math.min(6, n - 1), b = n - a; return V.wrap(210, 100, one(a) + `<g transform="translate(110 0)">${one(b)}</g>`, 230); };
XV.bills = list => { let s = "", x = 6; list.forEach(v => { const col = {1:"#A9C9A4",5:"#B7C8A8",10:"#C9C2A0",20:"#A8C6B5",50:"#C4B4C9",100:"#B3C7D6"}[v];
  s += `<rect x="${x}" y="10" width="110" height="56" rx="6" fill="${col}" stroke="${C.ink}" stroke-width="3"/><circle cx="${x+55}" cy="38" r="15" fill="none" stroke="${C.ink}" stroke-width="2"/><text x="${x+12}" y="30" font-size="16" font-weight="800" fill="${C.ink}">$${v}</text><text x="${x+98}" y="60" text-anchor="end" font-size="16" font-weight="800" fill="${C.ink}">$${v}</text>`; x += 118; });
  return V.wrap(x, 76, s, Math.min(560, x)); };
XV.cadCoins = list => { const info = {5:["#C7CCD2",26,"5¢"],10:["#D9DDE3",21,"10¢"],25:["#C9CED6",30,"25¢"],100:["#E8C547",32,"$1"],200:["#E6E7EA",35,"$2"]}; let s = "", x = 8;
  list.forEach(v => { const [col, rr, l] = info[v]; if (v === 200) s += `<circle cx="${x+rr}" cy="44" r="${rr}" fill="#E6E7EA" stroke="${C.ink}" stroke-width="3"/><circle cx="${x+rr}" cy="44" r="${rr-11}" fill="#E8C547" stroke="${C.ink}" stroke-width="1.5"/>`;
    else if (v === 100) s += `<polygon points="${Array.from({length:11},(_,i)=>{const a=i/11*2*Math.PI-Math.PI/2;return (x+rr+rr*Math.cos(a)).toFixed(1)+","+(44+rr*Math.sin(a)).toFixed(1)}).join(" ")}" fill="${col}" stroke="${C.ink}" stroke-width="3"/>`;
    else s += `<circle cx="${x+rr}" cy="44" r="${rr}" fill="${col}" stroke="${C.ink}" stroke-width="3"/>`;
    s += `<text x="${x+rr}" y="50" text-anchor="middle" font-size="${rr>26?17:14}" font-weight="800" fill="${C.ink}">${l}</text>`; x += 2*rr + 10; });
  return V.wrap(x, 88, s, Math.min(540, x)); };
XV.rupees = list => { let s = "", x = 6; list.forEach(v => { if (v >= 10 && v !== 10.5) { const col = {10:"#D7B98E",20:"#E9D27A",50:"#9FD3D8",100:"#C7B7E2",200:"#F2C17A",500:"#C9CBC0"}[v] || "#ddd";
      s += `<rect x="${x}" y="12" width="104" height="52" rx="6" fill="${col}" stroke="${C.ink}" stroke-width="3"/><text x="${x+52}" y="45" text-anchor="middle" font-size="20" font-weight="800" fill="${C.ink}">₹${v}</text>`; x += 112; }
    else { const rr = v === 1 ? 22 : v === 2 ? 24 : 26; s += `<circle cx="${x+rr}" cy="38" r="${rr}" fill="${v===10.5?"#E8C547":"#D2D5DA"}" stroke="${C.ink}" stroke-width="3"/><text x="${x+rr}" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="${C.ink}">₹${v===10.5?10:v}</text>`; x += 2*rr + 10; } });
  return V.wrap(x, 76, s, Math.min(560, x)); };
XV.thermo = (t, lo, hi, unit) => { const H = 220, y = v => 20 + (hi - v) / (hi - lo) * (H - 40); let s = `<rect x="60" y="14" width="26" height="${H-20}" rx="13" fill="#fff" stroke="${C.ink}" stroke-width="3"/><circle cx="73" cy="${H}" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/><rect x="66" y="${y(t)}" width="14" height="${H-y(t)}" fill="${C.red}"/>`;
  for (let v = lo; v <= hi; v += 2) { const big = v % 10 === 0; s += `<line x1="${big?90:90}" y1="${y(v)}" x2="${big?110:100}" y2="${y(v)}" stroke="${C.ink}" stroke-width="${big?2.5:1.5}"/>`; if (big) s += `<text x="114" y="${y(v)+6}" font-size="16" font-weight="800" fill="${C.ink}">${v}°${unit}</text>`; }
  return V.wrap(180, H + 30, s, 170); };
XV.ruler = (len, unit) => { const k = unit === "cm" ? 36 : 54, n = unit === "cm" ? 12 : 8; let s = `<rect x="10" y="60" width="${n*k+20}" height="46" fill="#F7E08A" stroke="${C.ink}" stroke-width="2"/>`;
  for (let i = 0; i <= n; i++) { s += `<line x1="${20+i*k}" y1="60" x2="${20+i*k}" y2="84" stroke="${C.ink}" stroke-width="2"/><text x="${20+i*k}" y="101" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">${i}</text>`; if (i < n) s += `<line x1="${20+i*k+k/2}" y1="60" x2="${20+i*k+k/2}" y2="74" stroke="${C.ink}" stroke-width="1.5"/>`; }
  s += `<rect x="20" y="22" width="${len*k}" height="26" rx="13" fill="${C.blue}" stroke="${C.ink}" stroke-width="3"/>`; return V.wrap(n*k+40, 112, s, Math.min(520, n*k+40)); };
XV.shapeT = (pts, col) => `<polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="${col}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
const SHAPES_M = [[[0,0],[3,0],[3,1],[1,1],[1,2],[2,2],[2,3],[1,3],[1,5],[0,5]],[[0,0],[1,0],[1,4],[3,4],[3,5],[0,5]],[[0,0],[3,0],[3,1],[1,1],[1,5],[0,5]],[[1,0],[2,0],[2,3],[3,3],[3,4],[0,4],[0,3],[1,3]],[[0,0],[2,0],[2,2],[4,2],[4,3],[0,3]],[[0,0],[3,2],[0,4]]];
XV.motion = (kind, si, v) => { const k = 22, p = SHAPES_M[si || 0].map(q => [q[0]*k, q[1]*k]); let b; v = v || 0;
  if (kind === "slide") b = p.map(q => [q[0] + 130 + v*8, q[1] + 10 - v*4]);
  else if (kind === "flip") b = v % 2 ? p.map(q => [q[0] + 160, 110 - q[1]]) : p.map(q => [230 - q[0], q[1]]);
  else b = v % 2 ? p.map(q => [270 - q[0], 120 - q[1]]) : p.map(q => [150 + 110 - q[1], q[0] + 10]);
  const shift = a => a.map(q => [q[0] + 20, q[1] + 20]);
  return V.wrap(300, 160, XV.shapeT(shift(p), "#FFD7E0") + `<path d="M120 80 h40" stroke="${C.ink}" stroke-width="3" marker-end="none"/><path d="M160 80 l-10 -7 v14z" fill="${C.ink}"/>` + XV.shapeT(shift(b), "#B8E0FF"), 320); };
XV.lineGraph = (labels, vals, yl) => { const W = 60 + labels.length * 60, max = Math.ceil(Math.max(...vals) / 10) * 10 || 10, y = v => 170 - v / max * 150; let s = "";
  for (let v = 0; v <= max; v += max / 5) s += `<line x1="40" y1="${y(v)}" x2="${W-10}" y2="${y(v)}" stroke="#D3DDEB"/><text x="34" y="${y(v)+5}" text-anchor="end" font-size="12" fill="${C.ink}">${v}</text>`;
  s += `<polyline points="${vals.map((v,i) => `${70+i*60},${y(v)}`).join(" ")}" fill="none" stroke="${C.blue}" stroke-width="4"/>` + vals.map((v,i) => `<circle cx="${70+i*60}" cy="${y(v)}" r="6" fill="${C.red}" stroke="${C.ink}" stroke-width="2"/><text x="${70+i*60}" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="${C.ink}">${labels[i]}</text>`).join("");
  return V.wrap(W, 200, s, Math.min(520, W)) + (yl ? `<div class="cap">${yl}</div>` : ""); };
XV.stemLeaf = data => { const st = {}; data.slice().sort((a,b) => a - b).forEach(v => { const k = Math.floor(v / 10); (st[k] = st[k] || []).push(v % 10); });
  const ks = Object.keys(st).map(Number); const lo = Math.min(...ks), hi = Math.max(...ks); let rows = "";
  for (let k = lo; k <= hi; k++) rows += `<tr><td style="text-align:right;padding:2px 10px;border-right:3px solid ${C.ink};font-weight:800">${k}</td><td style="padding:2px 10px;letter-spacing:6px">${(st[k] || []).join(" ")}</td></tr>`;
  return `<table style="font:700 20px/1.3 var(--f);margin:auto"><tr><th style="padding:2px 10px;font-size:14px">Stem</th><th style="padding:2px 10px;font-size:14px">Leaf</th></tr>${rows}</table><div class="cap">Key: 3 | 4 means 34</div>`; };
XV.dotList = data => `<div class="cap" style="font-size:22px;letter-spacing:1px">${data.join(", ")}</div>`;
XV.table = (head, rows) => `<table style="border-collapse:collapse;margin:auto;font:700 18px/1.3 system-ui">${[head].concat(rows).map((r,i) => `<tr>${r.map(c => `<td style="border:2px solid ${C.ink};padding:6px 12px;background:${i?"#fff":"#EAF1FB"}">${c}</td>`).join("")}</tr>`).join("")}</table>`;
XV.reflex = deg => { const cx = 110, cy = 90, r = 75, a = deg * Math.PI / 180; return V.wrap(220, 180, `<line x1="${cx}" y1="${cy}" x2="${cx+r}" y2="${cy}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx+r*Math.cos(a)}" y2="${cy-r*Math.sin(a)}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/><path d="M${cx+32} ${cy} A32 32 0 ${deg>180?1:0} 0 ${cx+32*Math.cos(a)} ${cy-32*Math.sin(a)}" fill="none" stroke="${C.red}" stroke-width="3"/>`, 200); };
XV.scatter = pts => { const u = 26; let s = `<line x1="30" y1="10" x2="30" y2="${10+10*u}" stroke="${C.ink}" stroke-width="2"/><line x1="30" y1="${10+10*u}" x2="${30+10*u}" y2="${10+10*u}" stroke="${C.ink}" stroke-width="2"/>`;
  for (let i = 0; i <= 10; i += 2) s += `<text x="${30+i*u}" y="${28+10*u}" text-anchor="middle" font-size="12" fill="${C.ink}">${i}</text><text x="24" y="${14+(10-i)*u}" text-anchor="end" font-size="12" fill="${C.ink}">${i}</text>`;
  pts.forEach(p => { s += `<circle cx="${30+p[0]*u}" cy="${10+(10-p[1])*u}" r="6" fill="${C.purple}" stroke="${C.ink}" stroke-width="2"/>`; }); return V.wrap(40 + 10*u, 40 + 10*u, s, 320); };

/* ---------- money ---------- */
const X = {};
X.coinsUS = (max, set) => function(r){ set = set || [1,5,10,25]; const n = r.int(2,6); const list = []; for (let i = 0; i < n; i++) list.push(r.pick(set)); list.sort((a,b) => b - a); const tot = list.reduce((a,b) => a + b, 0);
  if (tot > max) return X.coinsUS(max, set)(r);
  if (r.chance(.25)) { const v = r.pick(set), nm = {1:"penny",5:"nickel",10:"dime",25:"quarter"}[v]; return MC(r, `How much is one ${nm} worth?`, v + "¢", [1,5,10,25,50].filter(x => x !== v).map(x => x + "¢"), { vis:V.coins([v]), explain:`Each coin has its own value. A ${nm} is worth ${v} cents.`, hint:`Penny 1¢, nickel 5¢, dime 10¢, quarter 25¢.`, steps:[S(`Look at the coin: it's a ${nm}.`), S(`A ${nm} is worth ${v}¢.`)] }); }
  return { q:`How much money is this?`, vis:V.coins(list), ans:String(tot), unit:"¢", explain:`Add up the value of every coin to find the total.`, hint:`Start with the biggest coin, then count on: ${list.map(v => v + "¢").join(", ")}.`, steps:[S(`Start with the biggest coins and count on.`), S(list.map(v => v + "¢").join(" + ") + ` = ${tot}¢`), S(`The coins are worth ${tot}¢.`)] }; };
X.billsUS = max => function(r){ const bills = [], coins = []; const nb = r.int(1,3); for (let i = 0; i < nb; i++) bills.push(r.pick([1,5,10,20].filter(v => v <= max / 2))); const nc = r.int(0,4); for (let i = 0; i < nc; i++) coins.push(r.pick([1,5,10,25]));
  bills.sort((a,b) => b - a); coins.sort((a,b) => b - a); const d = bills.reduce((a,b) => a + b, 0), c = coins.reduce((a,b) => a + b, 0); const tot = d + c / 100;
  return { q:`How much money is this in all? Write it in dollars.`, vis:XV.bills(bills) + (coins.length ? V.coins(coins) : ""), ans:tot.toFixed(2).replace(/\.00$/, ""), unit:"$", explain:`Count the bills first, then the coins, and put them together.`, hint:`Bills: $${d}. Coins: ${c}¢.`, steps:[S(`Bills: ${bills.map(v => "$" + v).join(" + ")} = $${d}.`), S(`Coins: ${c}¢ = $${(c/100).toFixed(2)}.`), S(`Together: $${tot.toFixed(2)}.`)] }; };
X.cadCoins = (max, set) => function(r){ set = set || [5,10,25,100,200]; const n = r.int(2,5); const list = []; for (let i = 0; i < n; i++) list.push(r.pick(set)); list.sort((a,b) => b - a); const tot = list.reduce((a,b) => a + b, 0);
  if (tot > max) return X.cadCoins(max, set)(r);
  if (r.chance(.25)) { const v = r.pick(set), nm = {5:"nickel",10:"dime",25:"quarter",100:"loonie",200:"toonie"}[v]; return MC(r, `How much is a ${nm} worth?`, v >= 100 ? "$" + v/100 : v + "¢", ["5¢","10¢","25¢","$1","$2"].filter(x => x !== (v >= 100 ? "$" + v/100 : v + "¢")), { vis:XV.cadCoins([v]), explain:`Canadian coins: nickel 5¢, dime 10¢, quarter 25¢, loonie $1, toonie $2.`, hint:`The loonie has a loon on it and is worth one dollar. The toonie is worth two loonies.`, steps:[S(`This coin is a ${nm}.`), S(`It is worth ${v >= 100 ? "$" + v/100 : v + "¢"}.`)] }); }
  const asD = tot >= 100;
  return { q:`How much money is this?${asD ? " Write it in dollars." : ""}`, vis:XV.cadCoins(list), ans:asD ? (tot/100).toFixed(2).replace(/\.00$/, "") : String(tot), unit:asD ? "$" : "¢", explain:`Canada has no pennies. Add the coins, starting with the biggest.`, hint:`${list.map(v => v >= 100 ? "$" + v/100 : v + "¢").join(", ")}`, steps:[S(`Biggest first: ${list.map(v => v >= 100 ? "$" + v/100 : v + "¢").join(" + ")}.`), S(`Total: ${asD ? "$" + (tot/100).toFixed(2) : tot + "¢"}.`)] }; };
X.cadChange = max => function(r){ const cost = r.int(2, max * 0.9 | 0) + r.pick([0,.25,.5,.75,.1,.35]); const paid = [5,10,20,50,100].find(v => v > cost) || 100; const ch = +(paid - cost).toFixed(2);
  return { q:`A snack bar in Vancouver charges $${cost.toFixed(2)}. You pay with a $${paid} bill. How much change do you get?`, ans:ch.toFixed(2).replace(/\.00$/, ""), unit:"$", explain:`Change is the money you get back: what you paid minus the cost.`, hint:`Count up from $${cost.toFixed(2)} to $${paid}.`, steps:[S(`Change = paid − cost.`), S(`$${paid} − $${cost.toFixed(2)} = $${ch.toFixed(2)}.`), S(`Check by counting up from $${cost.toFixed(2)} to $${paid}.`)] }; };
X.rupees = level => function(r){ const k = r.int(0, level >= 4 ? 3 : 2);
  if (k === 0) { const notes = []; const n = r.int(2, level >= 3 ? 5 : 4); const set = level <= 1 ? [1,2,5,10] : level <= 3 ? [1,2,5,10,20,50,100] : [5,10,20,50,100,200,500]; for (let i = 0; i < n; i++) notes.push(r.pick(set)); notes.sort((a,b) => b - a); const t = notes.reduce((a,b) => a + b, 0);
    return { q:`How many rupees is this?`, vis:XV.rupees(notes), ans:String(t), unit:"rupees", explain:`Add the value of each note and coin.`, hint:`Start with the biggest note: ${notes.map(v => "₹" + v).join(" + ")}.`, steps:[S(notes.map(v => "₹" + v).join(" + ") + ` = ₹${t}`)] }; }
  if (k === 1) { const rs = r.int(1, level <= 3 ? 9 : 50), p = r.pick([25,50,75,10,20,60]); const tot = rs * 100 + p;
    if (r.chance(.5)) return { q:`₹${rs} and ${p} paise is how many paise?`, ans:String(tot), unit:"paise", explain:`1 rupee = 100 paise.`, hint:`${rs} rupees = ${rs} × 100 paise.`, steps:[S(`1 rupee = 100 paise, so ₹${rs} = ${rs*100} paise.`), S(`${rs*100} + ${p} = ${tot} paise.`)] };
    return { q:`Write ${tot} paise in rupees using a decimal point.`, ans:(tot/100).toFixed(2), unit:"rupees", explain:`100 paise make 1 rupee. The paise go after the decimal point.`, hint:`${tot} paise = ₹${rs} and ${p} paise.`, steps:[S(`${tot} paise = ${rs} rupees and ${p} paise.`), S(`Write it as ₹${(tot/100).toFixed(2)}.`)] }; }
  if (k === 2) { const items = [["pencil",r.int(3,9)],["eraser",r.int(2,6)],["notebook",r.int(15,45)],["mango",r.int(10,30)],["kite",r.int(12,40)],["glass of chaas",r.int(10,20)]]; const a = r.pick(items), b = r.pick(items.filter(x => x !== a)); const tot = a[1] + b[1]; const paid = [20,50,100].find(v => v > tot) || 100;
    return { q:`At a shop in Ahmedabad ${/^[aeiou]/.test(a[0])?"an":"a"} ${a[0]} costs ₹${a[1]} and ${/^[aeiou]/.test(b[0])?"an":"a"} ${b[0]} costs ₹${b[1]}. You give ₹${paid}. How much change do you get?`, ans:String(paid - tot), unit:"rupees", explain:`First find the total cost, then take it away from the money you gave.`, hint:`Total = ₹${a[1]} + ₹${b[1]}.`, steps:[S(`Total cost: ₹${a[1]} + ₹${b[1]} = ₹${tot}.`), S(`Change: ₹${paid} − ₹${tot} = ₹${paid - tot}.`)] }; }
  const per = r.int(12, 60), n = r.int(3, 12); return { q:`One kilogram of tomatoes costs ₹${per}. How much do ${n} kilograms cost?`, ans:String(per * n), unit:"rupees", explain:`Same price for each kilogram, so multiply.`, hint:`${n} × ₹${per}.`, steps:[S(`${n} × ${per} = ${per*n}.`), S(`${n} kg cost ₹${per*n}.`)] }; };

/* ---------- money sense banks (financial literacy) ---------- */
function bank(list){ return function(r){ const it = r.pick(list); if (typeof it === "function") return it(r); const [q, a, w, why] = it; return MC(r, q, a, w, { explain:why, hint:why.split(". ")[0] + ".", steps:[S(why), S(`The answer is: ${a}.`)] }); }; }
const FIN = {
 tx1: [
  ["Money you earn by working is called…", "income", ["a want","a gift","a loan"], "Income is money people earn for doing a job"],
  ["Which one is a NEED?", "food", ["a toy robot","a video game","candy"], "Needs are things we must have to live, like food, water, clothes and a home"],
  ["Which one is a WANT?", "a new skateboard", ["water","a warm coat","healthy food"], "Wants are nice to have but we can live without them"],
  ["Maya puts her money in her piggy bank to use later. She is…", "saving", ["spending","borrowing","giving"], "Saving means keeping money to use later"],
  ["Leo buys a snack with his money. He is…", "spending", ["saving","earning","lending"], "Spending means using money to buy something"],
  ["Giving money to help people or animals in need is called…", "charitable giving", ["borrowing","spending on wants","saving"], "Charitable giving means sharing money to help others"],
  ["How do people usually get money to buy goods and services?", "by earning income from a job", ["by wishing for it","from a money tree","by saving nothing"], "People work to earn income, then use it to buy goods and services"],
  ["Which one is a NEED?", "a place to live", ["a trampoline","a toy train","stickers"], "A home keeps us safe, so it is a need"],
  ["Which one is a WANT?", "a new video game", ["clean water","medicine when sick","shoes that fit"], "A video game is fun but we can live without it"],
  ["A dentist fixes teeth. The money the dentist earns is…", "income", ["a gift","savings","a need"], "Money earned from a job is income"],
  ["Goods are things you can touch. Which is a GOOD?", "a loaf of bread", ["a haircut","a bus ride","a doctor visit"], "Bread is a good; haircuts and rides are services"],
  ["A haircut is a…", "service", ["good","want","saving"], "A service is work someone does for you"],
  r => { const e = r.int(3,9), s = r.int(1, e - 1); return { q:`Ben earns $${e} for helping with chores. He spends $${s} on a snack. How much does he have left to save?`, ans:String(e - s), unit:"$", explain:`Money earned minus money spent is what's left to save.`, hint:`$${e} − $${s}.`, steps:[S(`$${e} − $${s} = $${e-s}.`), S(`He can save $${e-s}.`)] }; },
  r => { const a = r.int(2,6), n = r.int(2,5); return { q:`Mia saves $${a} each week for ${n} weeks. How much has she saved?`, ans:String(a*n), unit:"$", explain:`Saving a little each week adds up.`, hint:`Count by ${a}s ${n} times.`, steps:[S(`${Array.from({length:n},(_,i)=>a*(i+1)).join(", ")}.`), S(`She saved $${a*n}.`)] }; },
  r => { const t = r.int(6,10), g = r.int(1,3); return { q:`Zoe has $${t}. She gives $${g} to help the animal shelter. How much does she have now?`, ans:String(t - g), unit:"$", explain:`Giving to charity takes some money away to help others.`, hint:`$${t} − $${g}.`, steps:[S(`$${t} − $${g} = $${t-g}.`)] }; }],
 tx2: [
  r => { const w = r.int(2,6), n = r.int(3,8); return { q:`Ava saves $${w} every week. How much has she saved after ${n} weeks?`, ans:String(w*n), unit:"$", explain:`Saving the same amount each week makes the money grow.`, hint:`Add $${w} again and again, ${n} times.`, steps:[S(`${n} weeks × $${w} = $${w*n}.`)] }; },
  r => { const parts = [["wood",r.int(2,6)],["paint",r.int(1,5)],["nails",r.int(1,3)],["string",r.int(1,3)]]; const u = r.shuffle(parts).slice(0,3); const t = u.reduce((a,b) => a + b[1], 0); return { q:`To build a birdhouse, Sam needs ${u.map(p => `${p[0]} ($${p[1]})`).join(", ")}. What does it cost to make one birdhouse?`, ans:String(t), unit:"$", explain:`The cost to produce something is the total of what you need to make it.`, hint:`Add the cost of each part.`, steps:[S(u.map(p => "$" + p[1]).join(" + ") + ` = $${t}.`)] }; },
  ["Putting money INTO a bank account is a…", "deposit", ["withdrawal","loan","purchase"], "A deposit adds money to your account"],
  ["Taking money OUT of a bank account is a…", "withdrawal", ["deposit","saving","producer"], "A withdrawal takes money out of your account"],
  ["Saving is a choice you can make instead of…", "spending", ["earning","working","counting"], "Saving is an alternative to spending"],
  ["Which is RESPONSIBLE borrowing?", "borrowing a book and returning it on time", ["borrowing a toy and keeping it","borrowing money with no plan to pay it back","losing what you borrowed"], "Responsible borrowers pay back or return things as promised"],
  ["A baker who makes bread to sell is a…", "producer", ["consumer","borrower","lender"], "Producers make goods or give services; consumers buy and use them"],
  ["You buy a sandwich and eat it. You are a…", "consumer", ["producer","lender","bank"], "A consumer buys and uses goods and services"],
  ["Before lending your bike to a friend, what should you think about?", "the benefits and the costs, like whether it comes back safe", ["nothing at all","only the color of the bike","how fast it goes"], "Good lending decisions weigh benefits and costs"]],
 tx3: [
  ["Lily earns more money because she trained as a nurse. Her skills are called…", "human capital", ["a credit card","scarcity","a want"], "Human capital is the knowledge and skills people use to earn income"],
  ["When something is scarce (there isn't much of it), its cost usually…", "goes up", ["goes down","stays at zero","disappears"], "When resources are scarce, prices usually rise"],
  ["Credit is used when…", "you want something now and promise to pay later, usually with interest", ["you have extra money","you give money away","you save every week"], "With credit, a borrower must pay the lender back, usually with interest"],
  ["Why might a family make a savings plan for college?", "to have money ready when it's time for college", ["so they can spend it all today","because college is free for everyone","to borrow more"], "A savings plan helps you reach a big goal like college"],
  ["Buying a jacket you planned for is planned spending. Buying candy you just saw at the store is…", "unplanned spending", ["saving","charitable giving","income"], "Unplanned spending can leave less money for things you planned"],
  r => { const inc = r.int(20,60), sp = r.int(5, inc - 10), give = r.int(1, 5); return { q:`Kai earns $${inc}. He spends $${sp} and gives $${give} to charity. He saves the rest. How much does he save?`, ans:String(inc - sp - give), unit:"$", explain:`Income can be spent, given, or saved.`, hint:`Start with $${inc}, take away spending and giving.`, steps:[S(`$${inc} − $${sp} − $${give} = $${inc-sp-give}.`)] }; }],
 tx4: [
  r => { const n = r.int(10,40), p = r.int(1,4), c = r.int(8, n*p - 5); return { q:`Rosa sells ${n} cups of lemonade for $${p} each. Supplies cost $${c}. What is her profit?`, ans:String(n*p - c), unit:"$", explain:`Profit = money earned (revenue) − costs.`, hint:`Revenue: ${n} × $${p}.`, steps:[S(`Revenue: ${n} × $${p} = $${n*p}.`), S(`Profit: $${n*p} − $${c} = $${n*p-c}.`)] }; },
  ["Rent that is the same every month is a…", "fixed expense", ["variable expense","profit","savings account"], "Fixed expenses stay the same each time; variable expenses change"],
  ["The electric bill is $40 one month and $65 the next. It is a…", "variable expense", ["fixed expense","deposit","profit"], "Variable expenses change from month to month"],
  ["What is one advantage of a savings account at a bank?", "your money is kept safe and can earn interest", ["you can never take money out","it always loses money","it costs nothing to borrow"], "Banks keep money safe and savings accounts can earn interest"],
  ["A piggy bank is easy to use, but one disadvantage is…", "it doesn't earn interest and can be lost", ["it is a bank loan","it pays you every week","it's a fixed expense"], "Savings options have advantages and disadvantages"],
  r => { const a = r.pick([10,20,40]); const sp = a * .5, sv = a * .3, sh = a * .2; return { q:`Eli gets a $${a} weekly allowance. He spends half, saves 3 tenths for college, and shares the rest. How much does he share?`, ans:String(sh), unit:"$", explain:`An allowance can be split into spending, saving and sharing.`, hint:`Spend $${sp}, save $${sv}.`, steps:[S(`Spend: $${sp}. Save: $${sv}.`), S(`Share: $${a} − $${sp} − $${sv} = $${sh}.`)] }; },
  ["What do financial institutions like banks do?", "keep money safe, lend money, and let people borrow", ["only print money","sell groceries","make toys"], "Banks keep money safe and handle borrowing and lending"]],
 tx5: [
  ["Tax taken from your paycheck for programs like Social Security is…", "payroll tax", ["sales tax","property tax","a gift"], "Payroll tax is taken out of earnings"],
  ["Tax added when you buy something at a store is…", "sales tax", ["income tax","property tax","payroll tax"], "Sales tax is added to the price of things you buy"],
  ["Tax paid each year on a house or land is…", "property tax", ["sales tax","payroll tax","a credit card fee"], "Property tax is based on the value of property you own"],
  ["Tax paid on the money you earn is…", "income tax", ["sales tax","property tax","interest"], "Income tax is charged on earnings"],
  r => { const g = r.int(30,90) * 10, t = r.int(5, 20) * 5; return { q:`Theo's gross income is $${g}. Taxes and other deductions are $${t}. What is his net income?`, ans:String(g - t), unit:"$", explain:`Gross income is before deductions; net income is what you take home.`, hint:`Net = gross − deductions.`, steps:[S(`$${g} − $${t} = $${g-t}.`)] }; },
  ["Which payment takes money straight from your bank account?", "a debit card", ["a credit card","a coupon","a gift card from a friend"], "Debit cards use your own money from your account"],
  ["One disadvantage of a credit card is…", "you may pay interest if you don't pay it back on time", ["it can't be used in stores","it is always free money","it never needs to be paid back"], "Credit cards are borrowed money"],
  r => { const inc = r.int(40,90) * 10; const ex = [r.int(10,30)*10, r.int(5,15)*10, r.int(3,10)*10]; const t = ex.reduce((a,b) => a + b, 0); const diff = inc - t; return { q:`A family budget has income $${inc}. Expenses are rent $${ex[0]}, food $${ex[1]}, and fun $${ex[2]}. How much is left over? (Negative means they spend too much.)`, ans:String(diff), keys:"-", unit:"$", explain:`Balance a budget by comparing income to expenses.`, hint:`Add the expenses, then subtract from income.`, steps:[S(`Expenses: $${t}.`), S(`$${inc} − $${t} = $${diff}.`), S(diff < 0 ? `They spend more than they earn, so they must cut expenses or earn more.` : `The budget is balanced with $${diff} left.`)] }; },
  ["If expenses are more than income, a family could…", "cut back on wants and spend less", ["spend even more","ignore the budget","stop tracking money"], "To balance a budget, reduce expenses or increase income"],
  ["Why keep financial records like receipts and a spending log?", "to know where your money goes and plan better", ["to make taxes go away","to get free money","it isn't useful"], "Records help you track and plan your money"]],
 tx6: [
  r => { let bal = r.int(10,40) * 10; const start = bal; const rows = []; for (let i = 0; i < 3; i++) { const dep = r.chance(.5); const v = r.int(2,12) * 5; if (!dep && v > bal) { rows.push(["Deposit", v]); bal += v; } else { rows.push([dep ? "Deposit" : "Withdrawal", v]); bal += dep ? v : -v; } }
   return { q:`Balance the check register. What is the final balance?`, vis:XV.table(["Item","Amount"], [["Start", "$" + start]].concat(rows.map(x => [x[0], (x[0] === "Deposit" ? "+ $" : "− $") + x[1]]))), ans:String(bal), unit:"$", explain:`Deposits add money; withdrawals take it away.`, hint:`Go row by row from $${start}.`, steps:rows.map(x => S(`${x[0]}: ${x[0] === "Deposit" ? "+" : "−"} $${x[1]}`)).concat([S(`Final balance: $${bal}.`)]) }; },
  ["A debit card uses money you have. A credit card…", "borrows money you must pay back", ["is free money","takes money from savings automatically","can't be used online"], "Credit cards are loans; debit cards draw on your account"],
  ["Why is a positive credit history important?", "lenders trust you more and you can borrow at better rates", ["it lets you skip paying bills","it gives you free money","it lowers your taxes to zero"], "A good credit history shows you pay back what you borrow"],
  ["A credit report shows…", "your history of borrowing and paying bills", ["your school grades","your favorite foods","how tall you are"], "Credit reports list borrowing and payment history; most items stay about 7 years"],
  ["Which of these is NOT a way to pay for college?", "a credit report", ["scholarships","grants","work-study"], "Ways to pay for college: savings, grants, scholarships, student loans, work-study"],
  r => { const a = r.int(35,45) * 1000, b = r.int(60,90) * 1000, y = 40; return { q:`Job A pays $${comma(a)} a year. Job B needs more training and pays $${comma(b)} a year. Over ${y} years, how much more does Job B earn?`, ans:String((b - a) * y), unit:"$", explain:`Lifetime income = yearly salary × years worked.`, hint:`Difference per year × ${y}.`, steps:[S(`$${comma(b)} − $${comma(a)} = $${comma(b-a)} per year.`), S(`$${comma(b-a)} × ${y} = $${comma((b-a)*y)}.`)] }; },
  ["When comparing checking accounts at two banks, you should look at…", "monthly fees, ATM fees and features", ["the color of the bank","the bank's logo only","nothing, they're all the same"], "Compare features and costs of accounts"]],
 bc: [
  ["Which is a NEED?", "a warm winter coat", ["a new video game","a toy car","candy"], "Needs are things we must have; wants are extra"],
  ["Spending means…", "using money to buy something", ["keeping money for later","giving money away","earning money"], "Spending uses money; saving keeps it for later"],
  r => { const cost = r.int(40,150), w = r.pick([5,10,15,20]); const weeks = Math.ceil(cost / w); return { q:`A bicycle costs $${cost}. You save $${w} of your allowance each week. How many weeks until you can buy it?`, ans:String(weeks), unit:"weeks", explain:`Divide the cost by the amount saved each week, and round up to a whole week.`, hint:`$${cost} ÷ $${w}.`, steps:[S(`$${cost} ÷ $${w} = ${(cost/w).toFixed(2).replace(/\.00$/,"")}.`), S(`You need ${weeks} whole weeks.`)] }; },
  r => { const p = r.int(4,20) * 5, pc = r.pick([10,20,25,50]); return { q:`A jacket costs $${p}. It is ${pc}% off. What is the sale price?`, ans:String(p - p*pc/100), unit:"$", explain:`A discount takes a percent off the price.`, hint:`${pc}% of $${p} is the amount taken off.`, steps:[S(`${pc}% of $${p} = $${p*pc/100}.`), S(`$${p} − $${p*pc/100} = $${p - p*pc/100}.`)] }; },
  r => { const a = r.pick([[2,3.5],[3,4.95],[5,7.5],[4,5.2]]), b = r.pick([[6,8.4],[10,12],[8,10.4]]); const ua = a[1]/a[0], ub = b[1]/b[0]; const best = ua < ub ? `${a[0]} for $${a[1].toFixed(2)}` : `${b[0]} for $${b[1].toFixed(2)}`, other = ua < ub ? `${b[0]} for $${b[1].toFixed(2)}` : `${a[0]} for $${a[1].toFixed(2)}`;
    return MC(r, `Which is the better buy for granola bars: ${a[0]} for $${a[1].toFixed(2)} or ${b[0]} for $${b[1].toFixed(2)}?`, best, [other], { explain:`Compare the price for ONE bar (the unit price).`, hint:`Divide price by number of bars.`, steps:[S(`${a[0]} for $${a[1].toFixed(2)}: $${ua.toFixed(2)} each.`), S(`${b[0]} for $${b[1].toFixed(2)}: $${ub.toFixed(2)} each.`), S(`Better buy: ${best}.`)] }); }]
};

/* ---------- number sense ---------- */
X.subitize = function(r){ const n = r.int(1, 10); const vis = n <= 6 && r.chance(.6) ? XV.dice(n) : V.tenFrame(n, 0);
  return { q:`How many dots? Try to see it without counting one by one!`, vis, ans:String(n), explain:`Dot patterns like dice and ten-frames let you see a number fast.`, hint:n > 5 ? `A full row of a ten-frame is 5.` : `Look for the pattern you know.`, steps:[S(n > 5 ? `5 and ${n-5} more makes ${n}.` : `This pattern shows ${n}.`)] }; };
X.bigPV = (max, indian) => function(r){ const digits = String(max).length; let n = r.int(Math.pow(10, digits - 2), max - 1); const s = String(n); const pos = r.int(0, s.length - 1); const d = +s[pos]; const placeV = Math.pow(10, s.length - 1 - pos);
  if (d === 0) return X.bigPV(max, indian)(r);
  const names = indian ? {1:"ones",10:"tens",100:"hundreds",1000:"thousands",10000:"ten thousands",100000:"lakhs",1000000:"ten lakhs",10000000:"crores"} : {1:"ones",10:"tens",100:"hundreds",1000:"thousands",10000:"ten thousands",100000:"hundred thousands",1000000:"millions",10000000:"ten millions",100000000:"hundred millions"};
  const fmt = indian ? x => x.toLocaleString("en-IN") : comma;
  if (r.chance(.5)) return { q:`What is the value of the digit <b>${d}</b> in ${fmt(n)}?`, ans:String(d * placeV), explain:`A digit's value depends on its place.`, hint:`The ${d} is in the ${names[placeV]} place.`, steps:[S(`The ${d} is in the ${names[placeV]} place.`), S(`${d} × ${fmt(placeV)} = ${fmt(d*placeV)}.`)] };
  const parts = expand(n); const miss = r.int(0, parts.length - 1);
  return { q:`${fmt(n)} = ${parts.map((p,i) => i === miss ? "□" : fmt(p)).join(" + ")}`, ans:String(parts[miss]), explain:`Expanded form writes a number as the sum of each digit's value.`, hint:`Which place is missing?`, steps:[S(`${fmt(n)} = ${parts.map(fmt).join(" + ")}.`), S(`The missing part is ${fmt(parts[miss])}.`)] }; };
X.cmpBig = max => function(r){ let a = r.int(max/10, max), b = r.chance(.3) ? a : r.int(max/10, max); if (r.chance(.4)) { b = a + r.pick([-1,1]) * Math.pow(10, r.int(0, String(a).length - 2)); }
  const sign = a > b ? ">" : a < b ? "<" : "="; return { kind:"mc", q:`${comma(a)} ○ ${comma(b)}`, ans:sign, choices:["<", "=", ">"], explain:`Compare from the biggest place to the smallest.`, hint:`Line up the places and find the first digit that is different.`, steps:[S(`Compare place by place from the left.`), S(`${comma(a)} ${sign} ${comma(b)}.`)] }; };
X.roundTen = (max, places) => function(r){ const n = r.int(11, max); const p = r.pick(places); const rd = Math.round(n / p) * p;
  return { q:`Round ${comma(n)} to the nearest ${comma(p)}.`, ans:String(rd), vis:p <= 100 && max <= 1000 ? V.numberLine(Math.floor(n/p)*p, Math.floor(n/p)*p + p, { step:p/10, every:5, points:[{v:n,label:String(n)}] }) : "", explain:`Find the two ${comma(p)}s the number is between and see which is closer.`, hint:`Look at the digit to the right of the ${comma(p)}s place: 5 or more rounds up.`, steps:[S(`${comma(n)} is between ${comma(Math.floor(n/p)*p)} and ${comma(Math.floor(n/p)*p + p)}.`), S(`It is closer to ${comma(rd)}.`)] }; };
X.tenthMore = function(r){ const n = r.int(10, 990) / 100; const step = r.pick([0.1, 0.01]); const up = r.chance(.5); const v = +(n + (up ? step : -step)).toFixed(2);
  return { q:`What is ${step === .1 ? "one tenth" : "one hundredth"} ${up ? "more" : "less"} than ${n.toFixed(2)}?`, ans:String(v), explain:`One tenth is 0.1; one hundredth is 0.01.`, hint:`Change the ${step === .1 ? "tenths" : "hundredths"} digit by 1.`, steps:[S(`${n.toFixed(2)} ${up ? "+" : "−"} ${step} = ${v.toFixed(2)}.`)] }; };
X.byTenth = function(r){ const n = r.int(1, 999) / 10; const f = r.pick([0.1, 0.01]); const mul = r.chance(.5); const v = mul ? n * f : n / f; const vs = String(+v.toFixed(4));
  return { q:`${n} ${mul ? "×" : "÷"} ${f} = □`, ans:vs, explain:mul ? `Multiplying by ${f} makes a number ${f === .1 ? "10" : "100"} times smaller.` : `Dividing by ${f} makes a number ${f === .1 ? "10" : "100"} times bigger.`, hint:`Move the decimal point ${f === .1 ? "1 place" : "2 places"} to the ${mul ? "left" : "right"}.`, steps:[S(`Move the decimal ${f === .1 ? 1 : 2} place${f === .1 ? "" : "s"} ${mul ? "left" : "right"}.`), S(`${n} ${mul ? "×" : "÷"} ${f} = ${vs}.`)] }; };
X.indian = function(r){ const k = r.int(0, 3);
  if (k === 0) { const n = r.int(100000, 9999999); const ind = n.toLocaleString("en-IN"), intl = comma(n); return MC(r, `How is ${n} written with commas in the Indian system?`, ind, [intl, String(n).replace(/(\d)(?=(\d{2})+$)/g, "$1,"), String(n).replace(/(\d)(?=(\d{4})+$)/g, "$1,")], { explain:`Indian system: first comma after 3 digits from the right, then every 2 digits (thousands, lakhs, crores).`, hint:`Mark ones-tens-hundreds, then groups of 2.`, steps:[S(`Group from the right: 3 digits, then 2, then 2.`), S(`${ind}`)] }); }
  if (k === 1) { const q = r.pick([["How many thousands make 1 lakh?","100"],["How many lakhs make 1 crore?","100"],["1 million = how many lakhs?","10"],["1 crore = how many millions?","10"],["How many hundreds make 1 lakh?","1000"]]); return { q:q[0], ans:q[1], explain:`1 lakh = 100,000 = 100 thousand. 1 crore = 100 lakh = 10 million.`, hint:`1 lakh = 1,00,000.`, steps:[S(`1 lakh = 1,00,000 and 1 crore = 1,00,00,000.`), S(`Answer: ${q[1]}.`)] }; }
  if (k === 2) { const L = r.int(1, 99), T = r.int(0, 99), H = r.int(0, 9); const n = L * 100000 + T * 1000 + H * 100; return MC(r, `Which number is "${L} lakh ${T ? T + " thousand " : ""}${H ? H + " hundred" : ""}"?`, n.toLocaleString("en-IN"), [(L*10000 + T*1000 + H*100).toLocaleString("en-IN"), (L*100000 + T*100 + H*10).toLocaleString("en-IN"), (L*1000000 + T*1000 + H*100).toLocaleString("en-IN")], { explain:`Lakh is the 6-digit place (1,00,000).`, hint:`${L} lakh = ${(L*100000).toLocaleString("en-IN")}.`, steps:[S(`${L} lakh = ${(L*100000).toLocaleString("en-IN")}.`), S(`Total: ${n.toLocaleString("en-IN")}.`)] }); }
  const a = r.int(10, 99) * 1000 + r.int(0, 999), b = r.int(10, 99) * 1000 + r.int(0, 999); const est = Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000;
  return { q:`Estimate ${a.toLocaleString("en-IN")} + ${b.toLocaleString("en-IN")} by rounding each number to the nearest thousand.`, ans:String(est), explain:`Round first, then add the easy numbers.`, hint:`${a} ≈ ${Math.round(a/1000)*1000}.`, steps:[S(`${a} ≈ ${Math.round(a/1000)*1000} and ${b} ≈ ${Math.round(b/1000)*1000}.`), S(`Estimate: ${est.toLocaleString("en-IN")}.`)] }; };
const ROM = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
function roman(n){ let s = ""; for (const [v, l] of ROM) while (n >= v) { s += l; n -= v; } return s; }
X.roman = function(r){ const n = r.int(1, 120); const rn = roman(n);
  if (r.chance(.5)) return { q:`What number is the Roman numeral <b>${rn}</b>?`, ans:String(n), explain:`I = 1, V = 5, X = 10, L = 50, C = 100. A smaller numeral before a bigger one is subtracted.`, hint:`Read left to right; IV = 4, IX = 9, XL = 40, XC = 90.`, steps:[S(`${rn} = ${n}.`)] };
  return MC(r, `Write ${n} in Roman numerals.`, rn, [roman(n + 1), roman(Math.max(1, n - 1)), rn.replace("IV","IIII").replace("IX","VIIII") === rn ? roman(n + 10) : rn.replace("IV","IIII").replace("IX","VIIII")], { explain:`Build it from tens and ones.`, hint:`Use X for tens, V for 5, I for ones.`, steps:[S(`${n} = ${rn}.`)] }); };
X.wholeNum = function(r){ const k = r.int(0, 3); const n = r.int(100, 99999);
  if (k === 0) return { q:`What is the successor of ${comma(n)}?`, ans:String(n + 1), explain:`The successor is the number just after it (add 1).`, hint:`${comma(n)} + 1.`, steps:[S(`${comma(n)} + 1 = ${comma(n+1)}.`)] };
  if (k === 1) return { q:`What is the predecessor of ${comma(n)}?`, ans:String(n - 1), explain:`The predecessor is the number just before it (subtract 1).`, hint:`${comma(n)} − 1.`, steps:[S(`${comma(n)} − 1 = ${comma(n-1)}.`)] };
  if (k === 2) { const a = r.int(2, 99), b = r.int(2, 99); return MC(r, `${a} + ${b} = ${b} + ${a} shows which property?`, "commutative", ["associative","distributive","identity"], { explain:`Changing the order of addends doesn't change the sum: that's the commutative property.`, hint:`Order changed, answer same.`, steps:[S(`Same numbers, different order: commutative.`)] }); }
  const a = r.int(2, 30), b = r.int(2, 9), c = r.int(2, 9); return { q:`Use the distributive property: ${a} × ${b * 10 + c} = ${a} × ${b*10} + ${a} × ${c} = □`, ans:String(a * (b*10 + c)), explain:`Split the bigger number into tens and ones, multiply each, then add.`, hint:`${a} × ${b*10} = ${a*b*10}.`, steps:[S(`${a} × ${b*10} = ${a*b*10}.`), S(`${a} × ${c} = ${a*c}.`), S(`${a*b*10} + ${a*c} = ${a*(b*10+c)}.`)] }; };
X.divisible = function(r){ const d = r.pick([2,3,4,5,6,9,10]); let n = r.int(100, 9999); if (r.chance(.5)) n = n - n % d; const yes = n % d === 0;
  const rule = {2:"the last digit is even",3:"the digit sum is divisible by 3",4:"the last two digits make a number divisible by 4",5:"it ends in 0 or 5",6:"it's divisible by both 2 and 3",9:"the digit sum is divisible by 9",10:"it ends in 0"}[d];
  const ds = String(n).split("").reduce((a,b) => a + +b, 0);
  return MC(r, `Is ${comma(n)} divisible by ${d}?`, yes ? "Yes" : "No", [yes ? "No" : "Yes"], { explain:`A number is divisible by ${d} when ${rule}.`, hint:d === 3 || d === 9 ? `Add the digits: ${ds}.` : `Check the rule for ${d}.`, steps:[S(`Rule for ${d}: ${rule}.`), S(d === 3 || d === 9 ? `Digit sum = ${ds}. ${ds % d === 0 ? "It works" : "It doesn't work"}.` : `${comma(n)} ÷ ${d} ${yes ? "has no remainder" : "leaves a remainder"}.`), S(yes ? "Yes, it is divisible." : "No, it is not divisible.")] }); };
X.intOps = function(r){ const op = r.pick(["+","−","×","÷"]); let a = r.int(-15, 15), b = r.int(-12, 12); if (b === 0) b = -3; let v;
  if (op === "+") v = a + b; else if (op === "−") v = a - b; else if (op === "×") v = a * b; else { v = r.int(-9, 9) || 4; a = v * b; }
  const f = x => x < 0 ? `(−${-x})` : String(x);
  const rule = op === "×" || op === "÷" ? `Same signs give a positive answer; different signs give a negative answer.` : op === "+" ? `Same signs: add and keep the sign. Different signs: subtract and keep the sign of the bigger absolute value.` : `Subtracting is adding the opposite.`;
  return { q:`${f(a)} ${op} ${f(b)} = □`, ans:String(v), keys:"-", explain:rule, hint:op === "−" ? `Rewrite as ${f(a)} + ${f(-b)}.` : rule, steps:[S(op === "−" ? `${f(a)} − ${f(b)} = ${f(a)} + ${f(-b)}.` : rule), S(`${f(a)} ${op} ${f(b)} = ${v}.`)] }; };
X.mixedImp = function(r){ const d = r.int(2, 9), w = r.int(1, 6), n = r.int(1, d - 1); const imp = w * d + n;
  if (r.chance(.5)) return { q:`Write ${fr(imp, d)} as a mixed number.`, ans:`${w} ${n}/${d}`, keys:" /", explain:`Divide the numerator by the denominator. The whole number is how many wholes; the remainder is the new numerator.`, hint:`${imp} ÷ ${d} = ${w} R ${n}.`, steps:[S(`${imp} ÷ ${d} = ${w} remainder ${n}.`), S(`So ${fr(imp,d)} = ${mixed(w,n,d)}.`)] };
  return { q:`Write ${mixed(w, n, d)} as an improper fraction.`, ans:`${imp}/${d}`, keys:"/", explain:`Multiply the whole number by the denominator, then add the numerator.`, hint:`${w} × ${d} + ${n}.`, steps:[S(`${w} × ${d} = ${w*d}.`), S(`${w*d} + ${n} = ${imp}.`), S(`So ${mixed(w,n,d)} = ${fr(imp,d)}.`)] }; };
X.fracShade = dens => function(r){ const d = r.pick(dens), n = r.int(1, d); const vis = r.chance(.5) ? V.fracCircle(n, d) : V.fracBar(n, d);
  if (d <= 4 && r.chance(.4)) { const nm = {2:"halves",3:"thirds",4:"fourths"}[d]; return MC(r, `This shape is cut into equal parts. What are the parts called?`, nm, ["halves","thirds","fourths","eighths"].filter(x => x !== nm), { vis:V.fracBar(0, d), explain:`The number of equal parts names the fraction.`, hint:`Count the equal parts.`, steps:[S(`There are ${d} equal parts, so they are ${nm}.`)] }); }
  return { q:`What fraction of the shape is shaded?`, vis, ans:`${n}/${d}`, keys:"/", explain:`The bottom number (denominator) counts all equal parts. The top number (numerator) counts shaded parts.`, hint:`Count the shaded parts, then all the parts.`, steps:[S(`${n} parts shaded out of ${d} equal parts.`), S(`The fraction is ${fr(n,d)}.`)] }; };
X.fracBeyond = function(r){ const d = r.pick([2,3,4,6,8]), n = r.int(d + 1, 3 * d);
  if (r.chance(.5)) return { q:`How many ${ordWord(d)}s are in ${fr(n, d)}?`, ans:String(n), explain:`${fr(n,d)} means ${n} copies of ${fr(1,d)}.`, hint:`Look at the numerator.`, steps:[S(`${fr(n,d)} = ${n} × ${fr(1,d)}.`)] };
  return { q:`${n} copies of ${fr(1, d)} make what fraction?`, vis:V.fracBars(Array.from({length:Math.ceil(n/d)}, (_,i) => [Math.min(d, n - i*d), d])), ans:`${n}/${d}`, keys:"/", explain:`Count the unit fractions: ${n} of them.`, hint:`Numerator = how many copies; denominator = ${d}.`, steps:[S(`${n} × ${fr(1,d)} = ${fr(n,d)}.`), S(n >= d ? `That's more than one whole!` : `Less than one whole.`)] }; };
X.equalNot = function(r){ const a = r.int(1, 10), b = r.int(1, 10); const t = r.chance(.5) ? a + b : a + b + r.pick([-2,-1,1,2]); const eq = t === a + b;
  return { kind:"mc", q:`${a} + ${b} ○ ${t}`, ans:eq ? "=" : "≠", choices:["=", "≠"], explain:`= means both sides are the same amount. ≠ means they are not equal.`, hint:`${a} + ${b} = ${a+b}. Is that ${t}?`, steps:[S(`${a} + ${b} = ${a+b}.`), S(eq ? `${a+b} is the same as ${t}, so use =.` : `${a+b} is not ${t}, so use ≠.`)] }; };
X.changeQty = function(r){ const a = r.int(2, 15), b = r.int(a + 1, 20); return { q:`You build ${a} with blocks. How many more blocks make ${b}?`, vis:V.cubesRow(Math.min(a, 15)), ans:String(b - a), explain:`Change in quantity: from ${a} to ${b} is how many more?`, hint:`Count up from ${a} to ${b}.`, steps:[S(`${a} + □ = ${b}.`), S(`Count on: ${b - a} more.`)] }; };

/* ---------- measurement & time ---------- */
X.metricLen = function(r){ const k = r.int(0, 2);
  if (k === 0) { const n = r.int(2, 11); return { q:`How long is the bar? Measure in centimetres.`, vis:XV.ruler(n, "cm"), ans:String(n), unit:"cm", explain:`Line up the end of the object with 0 and read where it ends.`, hint:`The bar starts at 0.`, steps:[S(`It starts at 0 and ends at ${n}.`), S(`${n} cm long.`)] }; }
  if (k === 1) { const it = r.pick([["a pencil","cm"],["a hallway","m"],["a paper clip","cm"],["a school bus","m"],["your hand","cm"],["a soccer field","m"],["a crayon","cm"],["a swimming pool","m"]]); return MC(r, `Would you measure ${it[0]} in centimetres or metres?`, it[1] === "cm" ? "centimetres" : "metres", [it[1] === "cm" ? "metres" : "centimetres"], { explain:`Small things are measured in centimetres. Big things and distances use metres (1 m = 100 cm).`, hint:`Is it smaller than your arm?`, steps:[S(`${it[0]} is ${it[1] === "cm" ? "small" : "big"}, so use ${it[1] === "cm" ? "centimetres" : "metres"}.`)] }); }
  const m = r.int(1, 9), c = r.int(0, 99); return { q:`${m} m ${c} cm = how many centimetres?`, ans:String(m * 100 + c), unit:"cm", explain:`1 metre = 100 centimetres.`, hint:`${m} m = ${m*100} cm.`, steps:[S(`${m} m = ${m*100} cm.`), S(`${m*100} + ${c} = ${m*100+c} cm.`)] }; };
X.metricConv = level => function(r){ const P = [["m","cm",100],["km","m",1000],["kg","g",1000],["L","mL",1000],["cm","mm",10]]; const p = r.pick(level >= 2 ? P : P.slice(0, 1).concat([P[2], P[3]])); const big = r.int(2, 12);
  if (r.chance(.6)) return { q:`${big} ${p[0]} = □ ${p[1]}`, ans:String(big * p[2]), unit:p[1], explain:`1 ${p[0]} = ${p[2]} ${p[1]}. Bigger unit → more of the smaller unit, so multiply.`, hint:`${big} × ${p[2]}.`, steps:[S(`1 ${p[0]} = ${comma(p[2])} ${p[1]}.`), S(`${big} × ${comma(p[2])} = ${comma(big*p[2])} ${p[1]}.`)] };
  const v = big * p[2]; return { q:`${comma(v)} ${p[1]} = □ ${p[0]}`, ans:String(big), unit:p[0], explain:`Smaller unit → fewer of the bigger unit, so divide by ${p[2]}.`, hint:`${comma(v)} ÷ ${comma(p[2])}.`, steps:[S(`${comma(v)} ÷ ${comma(p[2])} = ${big}.`)] }; };
X.capacity = function(r){ const mug = r.pick([100, 200, 250, 500]), jug = r.pick([1, 2]) * 1000; const k = r.int(0, 1);
  if (k === 0) return { q:`A jug holds ${jug / 1000} litre${jug > 1000 ? "s" : ""}. A mug holds ${mug} mL. How many mugs fill the jug?`, ans:String(jug / mug), explain:`1 litre = 1000 mL. Divide the jug by the mug.`, hint:`${jug} mL ÷ ${mug} mL.`, steps:[S(`${jug/1000} L = ${jug} mL.`), S(`${jug} ÷ ${mug} = ${jug/mug} mugs.`)] };
  const it = r.pick([["a bathtub","more than 1 litre"],["a spoon","less than 1 litre"],["a bucket","more than 1 litre"],["a small cup","less than 1 litre"],["a water tank","more than 1 litre"],["an eye-dropper","less than 1 litre"]]);
  return MC(r, `Does ${it[0]} hold more or less than 1 litre?`, it[1], [it[1].startsWith("more") ? "less than 1 litre" : "more than 1 litre"], { explain:`A big water bottle holds about 1 litre.`, hint:`Compare it with a 1-litre bottle.`, steps:[S(`${it[0]} holds ${it[1]}.`)] }); };
X.weight = function(r){ const k = r.int(0, 2);
  if (k === 0) { const a = r.pick([["an elephant","a cat"],["a watermelon","a grape"],["a car","a bicycle"],["a dictionary","a feather"],["a pumpkin","a lemon"]]); const flip = r.chance(.5); return MC(r, `Which is heavier: ${flip ? a[1] : a[0]} or ${flip ? a[0] : a[1]}?`, a[0], [a[1]], { explain:`Heavier things push a balance scale down.`, hint:`Imagine lifting each one.`, steps:[S(`${a[0]} is heavier than ${a[1]}.`)] }); }
  if (k === 1) { const it = r.pick([["a bag of rice","kg"],["an apple","g"],["a baby","kg"],["a coin","g"],["a dog","kg"],["a pencil","g"]]); return MC(r, `Would you weigh ${it[0]} in grams or kilograms?`, it[1] === "g" ? "grams" : "kilograms", [it[1] === "g" ? "kilograms" : "grams"], { explain:`1 kilogram = 1000 grams. Light things use grams, heavy things use kilograms.`, hint:`Is it heavier than a 1 kg bag of sugar?`, steps:[S(`Use ${it[1] === "g" ? "grams" : "kilograms"}.`)] }); }
  const a = r.int(1, 5) * 250, b = r.int(1, 6) * 250; return { q:`Mira buys ${a} g of dal and ${b} g of sugar. How many grams is that altogether?`, ans:String(a + b), unit:"g", explain:`Add the masses.`, hint:`${a} + ${b}.`, steps:[S(`${a} + ${b} = ${a+b} g.`), S(a + b >= 1000 ? `That's ${(a+b)/1000} kg.` : `Less than 1 kg.`)] }; };
X.temp = function(r){ const unit = r.pick(["F","C"]); const lo = unit === "F" ? 20 : -10, hi = unit === "F" ? 100 : 40; const t = r.int(lo/2, hi/2) * 2;
  return { q:`What temperature does the thermometer show?`, vis:XV.thermo(t, lo, hi, unit), ans:String(t), unit:"°", keys:t < 0 ? "-" : "", explain:`Read the number where the red liquid stops. Each small mark is 2 degrees.`, hint:`Find the nearest labeled line, then count by 2s.`, steps:[S(`The red stops at ${t}.`), S(`It is ${t}°${unit}.`)] }; };
X.calendar = function(r){ const D = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], M = ["January","February","March","April","May","June","July","August","September","October","November","December"], ML = [31,28,31,30,31,30,31,31,30,31,30,31]; const k = r.int(0, 3);
  if (k === 0) { const d = r.int(0, 6), n = r.int(1, 10); return MC(r, `Today is ${D[d]}. What day will it be in ${n} day${n > 1 ? "s" : ""}?`, D[(d + n) % 7], D.filter(x => x !== D[(d+n)%7]).slice(0, 5), { explain:`There are 7 days in a week; after Saturday comes Sunday again.`, hint:`Count forward ${n} days.`, steps:[S(`Count on ${n} from ${D[d]}.`), S(`It will be ${D[(d+n)%7]}.`)] }); }
  if (k === 1) { const m = r.int(0, 11); return { q:`How many days are in ${M[m]}${m === 1 ? " (not a leap year)" : ""}?`, ans:String(ML[m]), explain:`Months have 28 to 31 days.`, hint:`"30 days have September, April, June and November…"`, steps:[S(`${M[m]} has ${ML[m]} days.`)] }; }
  if (k === 2) { const q = r.pick([["How many days are in one week?","7"],["How many months are in one year?","12"],["How many hours are in one day?","24"],["How many minutes are in one hour?","60"],["How many days are in a year (not a leap year)?","365"],["How many weeks are in a year (about)?","52"]]); return { q:q[0], ans:q[1], explain:`These are units of time.`, hint:`Think about a calendar and a clock.`, steps:[S(`Answer: ${q[1]}.`)] }; }
  const m = r.int(0, 10); return MC(r, `Which month comes right after ${M[m]}?`, M[m+1], M.filter((x,i) => i !== m + 1).slice(0, 6), { explain:`Months go in order from January to December.`, hint:`Say the months in order.`, steps:[S(`After ${M[m]} comes ${M[m+1]}.`)] }); };
X.timeUnits = function(r){ const k = r.int(0, 2);
  if (k === 0) { const h = r.int(1, 5), m = r.int(0, 59); return { q:`${h} hours ${m} minutes = how many minutes?`, ans:String(h * 60 + m), unit:"min", explain:`1 hour = 60 minutes.`, hint:`${h} × 60.`, steps:[S(`${h} × 60 = ${h*60}.`), S(`${h*60} + ${m} = ${h*60+m} minutes.`)] }; }
  if (k === 1) { const n = r.int(2, 8); return { q:`How many seconds are in ${n} minutes?`, ans:String(n * 60), unit:"s", explain:`1 minute = 60 seconds.`, hint:`${n} × 60.`, steps:[S(`${n} × 60 = ${n*60} seconds.`)] }; }
  const it = r.pick([["brushing your teeth","minutes"],["a school year","months"],["a summer holiday","weeks"],["blinking","seconds"],["sleeping at night","hours"],["growing up","years"]]); return MC(r, `Which unit fits how long ${it[0]} takes?`, it[1], ["seconds","minutes","hours","weeks","months","years"].filter(x => x !== it[1]).slice(0, 3), { explain:`Pick the unit that makes sense for the length of time.`, hint:`Is it quick or does it take a long time?`, steps:[S(`${it[0]} is measured in ${it[1]}.`)] }); };
X.time24 = function(r){ const h = r.int(0, 23), m = r.pick([0, 15, 30, 45, 5, 20, 50]); const h12 = h % 12 || 12, ap = h < 12 ? "a.m." : "p.m."; const t24 = String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"), t12 = `${h12}:${String(m).padStart(2,"0")} ${ap}`;
  if (r.chance(.5)) return MC(r, `A train leaves at ${t24}. What is that in 12-hour time?`, t12, [`${h12}:${String(m).padStart(2,"0")} ${ap === "a.m." ? "p.m." : "a.m."}`, `${(h12 % 12) + 1}:${String(m).padStart(2,"0")} ${ap}`, `${h}:${String(m).padStart(2,"0")}`], { explain:`In 24-hour time, hours after 12 subtract 12 and are p.m.`, hint:h >= 12 ? `${h} − 12 = ${h12}.` : `Before 12:00 is a.m.`, steps:[S(`${t24} → ${t12}.`)] });
  return MC(r, `Write ${t12} in 24-hour time.`, t24, [String(h12).padStart(2, "0") + ":" + String(m).padStart(2, "0"), String((h + 12) % 24).padStart(2, "0") + ":" + String(m).padStart(2, "0"), String(h).padStart(2,"0") + ":" + String((m + 30) % 60).padStart(2, "0")].filter(x => x !== t24), { explain:`For p.m. times add 12 to the hour (except 12 p.m.).`, hint:ap === "p.m." ? `${h12} + 12.` : `Morning times keep their hour.`, steps:[S(`${t12} → ${t24}.`)] }); };
X.mapScale = function(r){ const sc = r.pick([10, 20, 50, 100, 500]), cm = r.int(2, 12); return { q:`On a map of the village, 1 cm stands for ${sc} m. The school is ${cm} cm from the well on the map. How far is it really?`, ans:String(cm * sc), unit:"m", explain:`The scale tells how many real metres each centimetre on the map stands for.`, hint:`${cm} × ${sc}.`, steps:[S(`Each cm = ${sc} m.`), S(`${cm} × ${sc} = ${cm*sc} m.`)] }; };

/* ---------- geometry ---------- */
X.solids = function(r){ const S3 = [["cube",6,12,8],["rectangular prism",6,12,8],["triangular prism",5,9,6],["square pyramid",5,8,5],["triangular pyramid",4,6,4]]; const k = r.int(0, 3);
  if (k < 2) { const s = r.pick(S3), what = r.pick(["faces","edges","vertices"]); const v = {faces:s[1],edges:s[2],vertices:s[3]}[what]; return { q:`How many ${what} does a ${s[0]} have?`, ans:String(v), explain:`Faces are flat surfaces, edges are where two faces meet, vertices are corners.`, hint:`Picture a ${s[0]} and count carefully.`, steps:[S(`A ${s[0]} has ${s[1]} faces, ${s[2]} edges and ${s[3]} vertices.`), S(`So it has ${v} ${what}.`)] }; }
  if (k === 2) { const it = r.pick([["a ball","sphere"],["a can of soup","cylinder"],["an ice cream cone","cone"],["a dice","cube"],["a cereal box","rectangular prism"],["a tent","triangular prism"],["a pyramid in Egypt","square pyramid"]]); return MC(r, `${cap(it[0])} is shaped most like a…`, it[1], ["sphere","cylinder","cone","cube","rectangular prism","triangular prism","square pyramid"].filter(x => x !== it[1]).slice(0, 3), { explain:`Match the real object to the 3D shape.`, hint:`Think about its faces and whether it rolls.`, steps:[S(`${cap(it[0])} is a ${it[1]}.`)] }); }
  const q = r.pick([["Which solid can roll and has no flat faces?","sphere",["cube","cone","cylinder"]],["Which solid has 2 circle faces and can roll?","cylinder",["cone","cube","sphere"]],["Which solid has 1 circle face and a point?","cone",["cylinder","sphere","cube"]],["Which solid has 6 square faces?","cube",["triangular prism","square pyramid","cylinder"]]]);
  return MC(r, q[0], q[1], q[2], { explain:`Use the faces to tell 3D solids apart.`, hint:`Think about flat and curved surfaces.`, steps:[S(`The answer is the ${q[1]}.`)] }); };
X.views = function(r){ const it = r.pick([["a cylinder (like a glass)","top","circle"],["a cylinder (like a glass)","side","rectangle"],["a cone (like a party hat)","top","circle"],["a cone (like a party hat)","side","triangle"],["a cube (like a dice)","top","square"],["a ball","side","circle"],["a box of matches","top","rectangle"],["a square pyramid","top","square"],["a square pyramid","side","triangle"],["a tin of ghee","top","circle"],["a brick","side","rectangle"],["an orange","top","circle"],["a tent","front","triangle"],["a book lying flat","top","rectangle"],["a dice","side","square"],["a coin lying flat","top","circle"],["a coin standing on its edge","side","rectangle"],["a water tank (cylinder)","side","rectangle"],["a laddoo","side","circle"],["a party hat","top","circle"]]);
  return MC(r, `What do you see when you look at ${it[0]} from the ${it[1]}?`, it[2], ["circle","square","rectangle","triangle"].filter(x => x !== it[2]), { explain:`Things can look different from the top, side and front.`, hint:`Imagine standing ${it[1] === "top" ? "over it, looking down" : "beside it"}.`, steps:[S(`From the ${it[1]}, ${it[0]} looks like a ${it[2]}.`)] }); };
X.motion = function(r){ const k = r.pick(["slide","flip","turn"]); return MC(r, `How did the pink shape move to become the blue shape?`, k, ["slide","flip","turn"].filter(x => x !== k), { vis:XV.motion(k, r.int(0, SHAPES_M.length - 1), r.int(0, 3)), explain:`Slide (translation): same way up, just moved. Flip (reflection): mirror image. Turn (rotation): spun around a point.`, hint:`Is it a mirror image? Did it spin?`, steps:[S(k === "slide" ? `It faces the same way, just moved over: a slide.` : k === "flip" ? `It's a mirror image: a flip.` : `It spun a quarter turn: a turn.`)] }); };
X.coordMove = function(r){ const x = r.int(1, 8), y = r.int(1, 8); const k = r.int(0, 2);
  if (k === 0) { const dx = r.int(-3, 3) || 2, dy = r.int(-3, 3); const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0) return X.coordMove(r); const a = `(${nx}, ${ny})`;
    return MC(r, `Point A is at (${x}, ${y}). Slide it ${Math.abs(dx)} unit${Math.abs(dx) > 1 ? "s" : ""} ${dx > 0 ? "right" : "left"} and ${Math.abs(dy)} unit${Math.abs(dy) !== 1 ? "s" : ""} ${dy >= 0 ? "up" : "down"}. Where is it now?`, a, [`(${x - dx}, ${y + dy})`, `(${nx}, ${y - dy})`, `(${ny}, ${nx})`].filter(s => s !== a), { vis:V.grid([[x, y, "A"]]), explain:`Right/left changes x. Up/down changes y.`, hint:`x: ${x} ${dx > 0 ? "+" : "−"} ${Math.abs(dx)}.`, steps:[S(`x: ${x} → ${nx}.`), S(`y: ${y} → ${ny}.`), S(`New point: ${a}.`)] }); }
  if (k === 1) { const a = `(${x}, ${-y})`; return MC(r, `Reflect (flip) the point (${x}, ${y}) across the x-axis. Where does it land?`, a, [`(${-x}, ${y})`, `(${-x}, ${-y})`, `(${y}, ${x})`], { vis:V.grid([[x, y, "P"]], { q4:true, max:9 }), explain:`Flipping across the x-axis keeps x and changes the sign of y.`, hint:`Same x, opposite y.`, steps:[S(`(${x}, ${y}) → (${x}, −${y}).`)] }); }
  const a = `(${-x}, ${y})`; return MC(r, `Reflect the point (${x}, ${y}) across the y-axis. Where does it land?`, a, [`(${x}, ${-y})`, `(${-x}, ${-y})`, `(${y}, ${x})`], { vis:V.grid([[x, y, "P"]], { q4:true, max:9 }), explain:`Flipping across the y-axis changes the sign of x and keeps y.`, hint:`Opposite x, same y.`, steps:[S(`(${x}, ${y}) → (−${x}, ${y}).`)] }); };
X.angleKind = reflex => function(r){ const kinds = reflex ? ["acute","right","obtuse","straight","reflex"] : ["acute","right","obtuse"]; const k = r.pick(kinds);
  const deg = {acute:r.int(15, 80), right:90, obtuse:r.int(100, 170), straight:180, reflex:r.int(200, 330)}[k];
  return MC(r, `What kind of angle is this?`, k, kinds.filter(x => x !== k), { vis:k === "reflex" || k === "straight" ? XV.reflex(deg) : V.angle(deg), explain:`Acute < 90°, right = 90°, obtuse between 90° and 180°, straight = 180°, reflex > 180°.`, hint:`Compare it with a square corner (90°).`, steps:[S(`This angle is about ${deg}°.`), S(`So it is ${k}.`)] }); };
X.triAngle = function(r){ const k = r.int(0, 2);
  if (k === 0) { const a = r.int(25, 100), b = r.int(20, 150 - a); return { q:`A triangle has angles of ${a}° and ${b}°. What is the third angle?`, ans:String(180 - a - b), unit:"°", explain:`The three angles of any triangle add up to 180°.`, hint:`180 − ${a} − ${b}.`, steps:[S(`${a} + ${b} = ${a+b}.`), S(`180 − ${a+b} = ${180-a-b}°.`)] }; }
  if (k === 1) { const s = [r.int(2, 12), r.int(2, 12), r.int(2, 20)]; const ok = s[0] + s[1] > s[2] && s[0] + s[2] > s[1] && s[1] + s[2] > s[0]; return MC(r, `Can side lengths ${s.join(", ")} make a triangle?`, ok ? "Yes" : "No", [ok ? "No" : "Yes"], { explain:`Any two sides of a triangle must add up to more than the third side.`, hint:`Add the two shortest sides and compare with the longest.`, steps:[S(`Shortest two: ${s.slice().sort((a,b)=>a-b).slice(0,2).join(" + ")} = ${s.slice().sort((a,b)=>a-b).slice(0,2).reduce((a,b)=>a+b)}. Longest: ${Math.max(...s)}.`), S(ok ? `Bigger, so yes.` : `Not bigger, so no.`)] }); }
  const t = r.pick([["equilateral","3 equal sides"],["isosceles","exactly 2 equal sides"],["scalene","no equal sides"]]); return MC(r, `A triangle with ${t[1]} is called…`, t[0], ["equilateral","isosceles","scalene","right"].filter(x => x !== t[0]), { vis:V.shape2d(t[0]), explain:`Triangles are named by their sides: equilateral, isosceles, scalene.`, hint:`Count the equal sides.`, steps:[S(`${t[1]} → ${t[0]}.`)] }); };
X.trapArea = function(r){ const a = r.int(3, 12), b = r.int(a + 1, 18), h = r.int(2, 10); const A = (a + b) * h / 2; return { q:`A trapezoid has parallel sides ${a} cm and ${b} cm and height ${h} cm. What is its area?`, ans:String(A), unit:"cm²", explain:`Area of a trapezoid = (base 1 + base 2) ÷ 2 × height.`, hint:`(${a} + ${b}) ÷ 2 × ${h}.`, steps:[S(`${a} + ${b} = ${a+b}.`), S(`${a+b} ÷ 2 = ${(a+b)/2}.`), S(`${(a+b)/2} × ${h} = ${A} cm².`)] }; };
X.circle = function(r){ const rad = r.int(2, 20); if (r.chance(.5)) return { q:`A circle has radius ${rad} cm. What is its diameter?`, ans:String(rad * 2), unit:"cm", explain:`The diameter goes all the way across through the centre: it's 2 radii.`, hint:`2 × ${rad}.`, steps:[S(`Diameter = 2 × radius = ${rad*2} cm.`)] };
  return { q:`A circle has diameter ${rad * 2} cm. What is its radius?`, ans:String(rad), unit:"cm", explain:`The radius is half the diameter.`, hint:`${rad*2} ÷ 2.`, steps:[S(`Radius = ${rad*2} ÷ 2 = ${rad} cm.`)] }; };
X.geoTools = bank([
  ["Which tool draws a circle?", "a compass", ["a protractor","a set square","a ruler only"], "A compass keeps the same distance (radius) from the centre"],
  ["Which tool measures angles?", "a protractor", ["a compass","a divider","a ruler"], "A protractor measures angles in degrees"],
  ["A line segment has…", "two end points", ["no end points","one end point","it goes on forever both ways"], "A segment is part of a line with two end points"],
  ["A ray has…", "one end point and goes on forever one way", ["two end points","no end points","three end points"], "A ray starts at a point and goes on forever"],
  ["Two lines that never meet are…", "parallel", ["perpendicular","intersecting","curved"], "Parallel lines stay the same distance apart and never meet"],
  ["Two lines that meet at a right angle are…", "perpendicular", ["parallel","curved","the same line"], "Perpendicular lines make square corners (90°)"],
  ["To draw a perpendicular bisector of a line segment you use…", "a ruler and a compass", ["only a protractor","a calculator","a thermometer"], "Arcs from both end points meet; join them to bisect at 90°"],
  ["How many lines of symmetry does a square have?", "4", ["2","1","0"], "A square folds evenly along 2 diagonals and 2 middle lines"],
  ["How many lines of symmetry does a rectangle (not a square) have?", "2", ["4","1","0"], "A rectangle folds evenly top-to-bottom and side-to-side"],
  ["How many lines of symmetry does an equilateral triangle have?", "3", ["1","0","6"], "Each line goes from a corner to the middle of the opposite side"],
  ["How many lines of symmetry does a circle have?", "infinitely many", ["1","2","4"], "Any line through the centre of a circle is a line of symmetry"],
  ["How many lines of symmetry does a regular hexagon have?", "6", ["3","4","8"], "A regular polygon has as many lines of symmetry as sides"],
  ["To draw a circle of radius 4 cm, open the compass to…", "4 cm", ["8 cm","2 cm","4 mm"], "The compass opening is the radius"],
  ["A protractor's straight edge shows…", "180°", ["90°","360°","45°"], "A protractor is a half circle: 180 degrees"],
  ["An angle of 90° is drawn with a protractor or a…", "set square", ["compass","thermometer","divider"], "A set square has a ready-made right angle"],
  ["The line that cuts a segment into two equal parts at a right angle is its…", "perpendicular bisector", ["radius","diagonal","ray"], "Bisect means cut into two equal halves; perpendicular means at 90°"],
  ["Which tool compares two lengths without numbers?", "a divider", ["a protractor","a thermometer","a calendar"], "A divider has two points that you can set to a length"],
  r => { const n = r.pick([3,4,5,6,8,10]); return { q:`How many lines of symmetry does a regular polygon with ${n} sides have?`, ans:String(n), explain:`A regular polygon has the same number of lines of symmetry as sides.`, hint:`Count the sides.`, steps:[S(`${n} sides → ${n} lines of symmetry.`)] }; },
  r => { const a = r.int(20, 160); return { q:`An angle is ${a}°. If you bisect it (cut it in half), how big is each part?`, ans:String(a/2), unit:"°", explain:`Bisecting makes two equal angles.`, hint:`${a} ÷ 2.`, steps:[S(`${a} ÷ 2 = ${a/2}°.`)] }; }]);
X.netsCube = bank([
  ["How many squares are in a net of a cube?", "6", ["4","5","8"], "A cube has 6 square faces, so its net has 6 squares"],
  ["A net with 2 triangles and 3 rectangles folds into a…", "triangular prism", ["cube","cylinder","square pyramid"], "Two triangle ends + three rectangle sides = triangular prism"],
  ["A net with 1 square and 4 triangles folds into a…", "square pyramid", ["cube","triangular prism","cone"], "A square base with 4 triangle sides is a square pyramid"],
  ["A net with 2 circles and a rectangle folds into a…", "cylinder", ["cone","sphere","cube"], "Two circles and a curved rectangle make a cylinder"],
  ["A net with 6 rectangles (not all squares) folds into a…", "rectangular prism", ["cube","pyramid","cylinder"], "A box shape is a rectangular prism"],
  ["Which solid has NO net made of flat pieces?", "a sphere", ["a cube","a cylinder","a pyramid"], "A sphere's surface is curved everywhere, so it can't be cut flat"],
  ["A net with 4 triangles folds into a…", "triangular pyramid", ["square pyramid","cube","triangular prism"], "Four triangle faces make a triangular pyramid (tetrahedron)"],
  ["A net with 1 circle and a curved fan shape folds into a…", "cone", ["cylinder","sphere","pyramid"], "A circle base and a curved side make a cone"],
  ["How many rectangles are in the net of a triangular prism?", "3", ["2","4","5"], "A triangular prism has 3 rectangle faces and 2 triangle faces"],
  ["How many triangles are in the net of a square pyramid?", "4", ["3","5","1"], "One triangle for each side of the square base"],
  ["A matchbox net has how many faces?", "6", ["4","5","8"], "A matchbox is a rectangular prism with 6 faces"],
  ["When you fold a cube net, how many squares meet at each corner?", "3", ["2","4","6"], "Each corner (vertex) of a cube is where 3 faces meet"],
  ["How many edges does the box you fold from a cube net have?", "12", ["6","8","10"], "A cube has 12 edges"],
  ["How many corners does the box you fold from a cube net have?", "8", ["6","12","4"], "A cube has 8 vertices"],
  r => { const s = r.int(2, 9); return { q:`Each square in a cube's net is ${s} cm by ${s} cm. What is the total area of the net?`, ans:String(6*s*s), unit:"cm²", explain:`A cube's net has 6 equal squares.`, hint:`One square: ${s} × ${s}.`, steps:[S(`One square: ${s*s} cm².`), S(`6 × ${s*s} = ${6*s*s} cm².`)] }; }]);
X.prob = adv => function(r){ if (adv && r.chance(.6)) { const k = r.int(0, 1);
    if (k === 0) { const sides = 6, want = r.pick([["a 3",1],["an even number",3],["a number greater than 4",2],["a 1 or a 2",2],["a 7",0]]); const g = gcd(want[1], sides) || 1; const a = want[1] === 0 ? "0" : `${want[1]/g}/${sides/g}`; return { q:`You roll a regular 6-sided die. What is the probability of rolling ${want[0]}? (Write it as a fraction.)`, ans:a, keys:"/", explain:`Probability = favourable outcomes ÷ total outcomes.`, hint:`There are ${sides} outcomes.`, steps:[S(`Favourable: ${want[1]}. Total: ${sides}.`), S(`Probability = ${want[1]}/${sides}${want[1] && g > 1 ? " = " + a : ""}.`)] }; }
    const red = r.int(1, 5), blue = r.int(1, 5), green = r.int(1, 5), t = red + blue + green; const g = gcd(red, t); return { q:`A bag has ${red} red, ${blue} blue and ${green} green marbles. What is the probability of pulling a red marble?`, ans:`${red/g}/${t/g}`, keys:"/", explain:`Probability = red marbles ÷ all marbles.`, hint:`${red} out of ${t}.`, steps:[S(`${red} red out of ${t} marbles.`), S(`${red}/${t}${g > 1 ? " = " + (red/g) + "/" + (t/g) : ""}.`)] }; }
  const it = r.pick([["The sun will rise tomorrow.","certain"],["A cat will drive a bus to school.","impossible"],["It will snow in Vancouver in July.","unlikely"],["You will eat something today.","likely"],["A coin flip lands on heads.","equally likely"],["You will grow wings tonight.","impossible"],["It will rain sometime this year.","certain"],["Your teacher will be at school on a school day.","likely"],["A rolled die lands on an even number.","equally likely"],["A dog will start talking to you in French.","impossible"],["You will see a car on a busy street.","certain"],["You will find a dinosaur in your backyard.","impossible"],["It will be cold in Vancouver in January.","likely"],["A spinner with half red, half blue lands on red.","equally likely"],["You will win every game you ever play.","unlikely"],["The day after Monday will be Tuesday.","certain"],["A fish will climb a tree.","impossible"],["It will be sunny every single day this year.","unlikely"],["You will drink water today.","likely"],["You will pull a red sock from a drawer of only blue socks.","impossible"],["You will pull a blue sock from a drawer of only blue socks.","certain"],["You will hear a bird sing this week.","likely"],["You will meet a famous astronaut today.","unlikely"]]);
  return MC(r, `How likely is this? "${it[0]}"`, it[1], ["certain","likely","equally likely","unlikely","impossible"].filter(x => x !== it[1]).slice(0, 3), { explain:`Probability words go from impossible → unlikely → equally likely → likely → certain.`, hint:`Could it ever happen? Does it always happen?`, steps:[S(`"${it[0]}" is ${it[1]}.`)] }); };

/* ---------- data ---------- */
X.stemLeaf = function(r){ const n = r.int(7, 11); const base = r.int(1, 6) * 10; const data = Array.from({length:n}, () => base + r.int(0, 29)); const s = data.slice().sort((a,b) => a - b); const k = r.int(0, 3);
  const vis = XV.stemLeaf(data); const med = n % 2 ? s[(n-1)/2] : (s[n/2-1] + s[n/2]) / 2;
  if (k === 0) return { q:`What is the greatest value in the stem-and-leaf plot?`, vis, ans:String(s[n-1]), explain:`The last stem with its biggest leaf is the greatest value.`, hint:`Look at the bottom row.`, steps:[S(`Greatest: ${s[n-1]}.`)] };
  if (k === 1) return { q:`What is the range of the data?`, vis, ans:String(s[n-1] - s[0]), explain:`Range = greatest − least.`, hint:`Least is in the top row, greatest in the bottom row.`, steps:[S(`${s[n-1]} − ${s[0]} = ${s[n-1]-s[0]}.`)] };
  if (k === 2) { const st = Math.floor(s[r.int(0, n-1)] / 10); const c = s.filter(v => Math.floor(v / 10) === st).length; return { q:`How many data values are in the ${st}0s?`, vis, ans:String(c), explain:`Each leaf in a row is one value.`, hint:`Count the leaves next to stem ${st}.`, steps:[S(`Stem ${st} has ${c} leaves.`)] }; }
  return { q:`What is the median?`, vis, ans:String(med), explain:`The median is the middle value when data is in order.`, hint:`There are ${n} values.`, steps:[S(`In order: ${s.join(", ")}.`), S(`Middle: ${med}.`)] }; };
X.mmr = level => function(r){ const n = r.pick([5, 7, 9, 6, 8]); let data = Array.from({length:n}, () => r.int(1, level >= 5 ? 30 : 20)); if (r.chance(.7)) data[r.int(0, n-1)] = data[0]; const s = data.slice().sort((a,b) => a - b);
  const kinds = level >= 5 ? ["mean","median","mode","range"] : ["median","mode","range"]; const k = r.pick(kinds);
  const cnt = {}; s.forEach(v => cnt[v] = (cnt[v] || 0) + 1); const mx = Math.max(...Object.values(cnt)); const modes = Object.keys(cnt).filter(v => cnt[v] === mx).map(Number);
  if (k === "mode" && (mx === 1 || modes.length > 1)) return X.mmr(level)(r);
  if (k === "mean") { const sum = s.reduce((a,b) => a + b, 0); if (sum % n) { data[0] += n - sum % n; return X.mmr(level).call(this, r); } }
  const sum = s.reduce((a,b) => a + b, 0);
  const v = k === "range" ? s[n-1] - s[0] : k === "mode" ? modes[0] : k === "mean" ? sum / n : (n % 2 ? s[(n-1)/2] : (s[n/2-1] + s[n/2]) / 2);
  const how = { range:`greatest − least`, mode:`the value that appears most often`, median:`the middle value when the data is in order`, mean:`the total shared equally: add them all and divide by how many` }[k];
  return { q:`Data: ${data.join(", ")}. What is the ${k}?`, ans:String(v), explain:`The ${k} is ${how}.`, hint:k === "mean" ? `Add them: total ${sum}.` : `Put the data in order first.`, steps:[S(`In order: ${s.join(", ")}.`), S(k === "mean" ? `${sum} ÷ ${n} = ${v}.` : k === "range" ? `${s[n-1]} − ${s[0]} = ${v}.` : `The ${k} is ${v}.`)] }; };
X.lineGraph = function(r){ const L = ["Mon","Tue","Wed","Thu","Fri"]; const vals = L.map(() => r.int(2, 18) * (r.chance(.5) ? 1 : 2)); const k = r.int(0, 2); const i = r.int(0, 4), j = r.int(0, 4);
  const vis = XV.lineGraph(L, vals, "Temperature at noon (°C)");
  if (k === 0) return { q:`What was the temperature on ${L[i]}?`, vis, ans:String(vals[i]), unit:"°", explain:`Find the day on the bottom, go up to the dot, read across.`, hint:`Look at the dot above ${L[i]}.`, steps:[S(`${L[i]}: ${vals[i]}°C.`)] };
  if (k === 1) { const hi = vals.indexOf(Math.max(...vals)); return MC(r, `Which day was warmest?`, L[hi], L.filter((_, x) => x !== hi), { vis, explain:`The highest dot shows the greatest value.`, hint:`Find the highest point.`, steps:[S(`Highest point: ${L[hi]} at ${vals[hi]}°C.`)] }); }
  const a = Math.min(i, j), b = Math.max(i, j) === a ? Math.min(4, a + 1) : Math.max(i, j); return { q:`How much did the temperature change from ${L[a]} to ${L[b]}? (Use a negative number for a drop.)`, vis, ans:String(vals[b] - vals[a]), keys:"-", unit:"°", explain:`Change = later value − earlier value.`, hint:`${vals[b]} − ${vals[a]}.`, steps:[S(`${vals[b]} − ${vals[a]} = ${vals[b]-vals[a]}.`)] }; };
X.scatter = function(r){ const pts = Array.from({length:8}, () => [r.int(1, 10), r.int(1, 10)]); const t = r.int(3, 7); const c = pts.filter(p => p[1] > t).length;
  if (r.chance(.5)) return { q:`Each dot shows (hours practised, games won). How many dots show MORE than ${t} games won?`, vis:XV.scatter(pts), ans:String(c), explain:`A scatterplot shows paired data: each dot is one pair.`, hint:`Count the dots above the line at ${t}.`, steps:[S(`Dots above ${t}: ${c}.`)] };
  const p = r.pick(pts); return MC(r, `Which ordered pair matches one of the dots?`, `(${p[0]}, ${p[1]})`, [`(${p[1]}, ${p[0]})`, `(${p[0]+1}, ${p[1]})`, `(${p[0]}, ${Math.max(0, p[1]-2)})`].filter(s => !pts.some(q => `(${q[0]}, ${q[1]})` === s)), { vis:XV.scatter(pts), explain:`Read across (x) first, then up (y).`, hint:`x is the bottom number.`, steps:[S(`(${p[0]}, ${p[1]}) is a dot.`)] }); };
X.tally = function(r){ const cats = r.shuffle([["mango","🥭"],["banana","🍌"],["chikoo","🟤"],["guava","🍐"],["orange","🍊"]]).slice(0, 3); const vals = cats.map(() => r.int(2, 12));
  const tallyStr = n => "𝍸 ".repeat(Math.floor(n / 5)) + "|".repeat(n % 5);
  const vis = XV.table(["Fruit","Tally"], cats.map((c,i) => [c[1] + " " + c[0], `<span style="letter-spacing:2px">${"<s>||||</s> ".repeat(Math.floor(vals[i]/5))}${"|".repeat(vals[i]%5)}</span>`]));
  const i = r.int(0, 2); if (r.chance(.5)) return { q:`How many children like ${cats[i][0]}?`, vis, ans:String(vals[i]), explain:`Each crossed group of tally marks is 5.`, hint:`Count by 5s, then count the single marks.`, steps:[S(`${Math.floor(vals[i]/5)} groups of 5 and ${vals[i]%5} more = ${vals[i]}.`)] };
  const t = vals.reduce((a,b) => a + b, 0); return { q:`How many children were asked in all?`, vis, ans:String(t), explain:`Add the counts for every fruit.`, hint:`${vals.join(" + ")}.`, steps:[S(`${vals.join(" + ")} = ${t}.`)] }; };

/* ---------- patterns ---------- */
X.repeatPat = function(r){ const sets = [["🔴","🔵"],["🔺","🟩","🟩"],["⭐","🌙","🌙","⭐"],["🍎","🍌","🍇"]]; const p = r.pick(sets); const len = p.length * 2 + r.int(1, p.length); const seq = Array.from({length:len}, (_, i) => p[i % p.length]); const nx = p[len % p.length];
  return MC(r, `What comes next? ${seq.join(" ")} …`, nx, [...new Set(p.concat(["🟡","🟣"]))].filter(x => x !== nx).slice(0, 3), { explain:`Find the part that repeats (the core), then keep it going.`, hint:`The core is ${p.join(" ")}.`, steps:[S(`Core: ${p.join(" ")}.`), S(`Next: ${nx}.`)] }); };
X.growPat = function(r){ const start = r.int(1, 20), step = r.int(2, 9) * (r.chance(.25) ? -1 : 1); const seq = Array.from({length:5}, (_, i) => start + 30 * (step < 0 ? 1 : 0) + i * step); const nx = seq[4] + step;
  return { q:`${seq.join(", ")}, □`, ans:String(nx), explain:`Find the rule: how much does it change each time?`, hint:`${seq[1]} − ${seq[0]} = ${step}.`, steps:[S(`The rule is ${step > 0 ? "add" : "subtract"} ${Math.abs(step)}.`), S(`${seq[4]} ${step > 0 ? "+" : "−"} ${Math.abs(step)} = ${nx}.`)] }; };
X.oneStepEq = function(r){ const k = r.int(0, 3), x = r.int(2, 30), b = r.int(2, 20), m = r.int(2, 9); const v = r.pick(["n","x","y","□"]);
  if (k === 0) return { q:`${v} + ${b} = ${x + b}`, ans:String(x), explain:`Undo adding ${b} by subtracting ${b}.`, hint:`${x+b} − ${b}.`, steps:[S(`${v} = ${x+b} − ${b} = ${x}.`)] };
  if (k === 1) return { q:`${v} − ${b} = ${x}`, ans:String(x + b), explain:`Undo subtracting by adding.`, hint:`${x} + ${b}.`, steps:[S(`${v} = ${x} + ${b} = ${x+b}.`)] };
  if (k === 2) return { q:`${m}${v === "□" ? " × □" : v} = ${m * x}`, ans:String(x), explain:`Undo multiplying by dividing.`, hint:`${m*x} ÷ ${m}.`, steps:[S(`${v} = ${m*x} ÷ ${m} = ${x}.`)] };
  return { q:`${v} ÷ ${m} = ${x}`, ans:String(m * x), explain:`Undo dividing by multiplying.`, hint:`${x} × ${m}.`, steps:[S(`${v} = ${x} × ${m} = ${m*x}.`)] }; };

/* ---------- the places ---------- */
const COL = CA.map(g => [g.color, g.emoji]);
function grade(n, name, areas, topics, prefix){ return { n, name, color:COL[n-1][0], emoji:COL[n-1][1], areas, concepts:topics.map(t => ({ id:`${prefix}${n}_${t.key}`, title:t.title, std:t.std, icon:t.icon, how:t.how, gen:safe(t.gen) })) }; }

/* New Mexico: Common Core State Standards (adopted 2010, still in force) */
function nmGrades(){ return CA.map(g => ({ n:g.n, name:g.name, color:g.color, emoji:g.emoji, areas:g.areas, concepts:g.concepts.filter(c => !c.ca).map(c => ({ id:c.id, title:c.title, std:c.std, icon:c.icon, how:c.how, gen:safe(c.gen) })) })); }

/* Texas: TEKS §111.3–111.7, §111.26 */
const TX = [
 grade(1, "Grade 1", ["Place value to 120", "Adding and subtracting within 20", "Coins", "Shapes, fair shares and measuring", "Personal financial literacy"], [
  T("sub","See it fast (subitize)","1.2A","🎲","Kids learn to name small amounts instantly from dot patterns, dice and ten-frames, without counting one by one.",X.subitize),
  T("pv","Tens and ones to 120","1.2B,C","🧱","Numbers up to 120 are built with tens and ones (and a hundred), shown with blocks, pictures, expanded form and standard form.",["g1pv"]),
  T("more","One more, one less, 10 more, 10 less","1.2D · 1.5C","🔁","Kids make a number greater or less than a given number and find 10 more and 10 less using place value.",["g1tens"]),
  T("cmp","Compare and order to 120","1.2E,F,G","⚖️","Compare with place value and words like greater than and less than, order on an open number line, and write >, < or =.",["g1cmp"]),
  T("tens","Add tens to a number","1.3A","➕","Kids use models to add a multiple of 10 and a one-digit number, like 40 + 7.",["g1add100","g1tens"]),
  T("word","Story problems within 20","1.3B · 1.5D","📖","Joining, separating and comparing stories with the unknown in any spot, shown with models and number sentences.",["g1word"]),
  T("make10","Make 10","1.3C","🔟","Kids compose 10 with two or more addends, like 3 + 3 + 4.",["g1add20"]),
  T("facts","Add and subtract within 20","1.3D,E","🧮","Basic fact strategies: making 10, decomposing to 10, doubles; kids explain their strategy.",["g1add10","g1sub10","g1add20","g1sub20"]),
  T("make","Make a problem from a number sentence","1.3F","✏️","Kids create and solve story situations that match a number sentence within 20.",["g1word","g1miss"]),
  T("coins","Pennies, nickels, dimes and quarters","1.4A,B,C","🪙","Identify U.S. coins by value, write values with ¢, and count collections by 2s, 5s and 10s.",X.coinsUS(99,[1,5,10,25])),
  T("count","Count forward and back to 120","1.5A,B","🔢","Recite numbers forward and backward from any number to 120, and skip count by 2s, 5s and 10s.",["g1count"]),
  T("equal","The equal sign","1.5E","🟰","The equal sign means both sides have the same value: 3 + 4 = 5 + 2 is true.",["g1equal"]),
  T("miss","Find the unknown","1.5F","❓","The unknown can be any of the terms: 8 + □ = 11, □ − 3 = 5.",["g1miss"]),
  T("three","Add two or three numbers","1.5G","➕","Properties of operations let kids add numbers in any order and group them to make 10.",["g1three"]),
  T("shapes","2D shapes and their attributes","1.6A,B,C,D","🔷","Sort and classify shapes, tell defining attributes from non-defining ones (color, size), and name circles, triangles, rectangles, squares, rhombuses and hexagons.",["g1shape"]),
  T("solids","3D solids","1.6E","🧊","Spheres, cones, cylinders, rectangular prisms (including cubes) and triangular prisms, described with formal words.",X.solids),
  T("compose","Put shapes together","1.6F","🧩","Join two, three or four shapes to make a new shape, more than one way.",["g1compose"]),
  T("halves","Halves and fourths","1.6G,H","🍕","Partition shapes into two and four fair shares; know examples and non-examples of halves and fourths.",X.fracShade([2,4])),
  T("len","Measure length","1.7A,B,C,D","📏","Measure with same-size units end to end with no gaps; measure with two units and explain why the numbers differ.",["g1len","g1order"]),
  T("time","Time to the hour and half hour","1.7E","🕒","Read analog and digital clocks to the hour and half hour.",["g1time"]),
  T("data","Tally marks, T-charts and graphs","1.8A,B,C","📊","Collect and sort data into up to 3 categories, make picture and bar-type graphs, and answer questions.",["g1data"]),
  T("money","Earning, spending, saving and giving","1.9A,B,C,D","💵","Income is money earned; it buys goods and services. Kids tell wants from needs, spending from saving, and talk about charitable giving.",bank(FIN.tx1))], "tx"),
 grade(2, "Grade 2", ["Place value to 1,200", "Adding and subtracting to 1,000", "Fractions: halves, fourths, eighths", "Money, measuring and time", "Personal financial literacy"], [
  T("pv","Place value to 1,200","2.2A,B","🧱","Numbers to 1,200 as thousands, hundreds, tens and ones, in standard, word and expanded form.",["g2pv"]),
  T("cmp","Compare and order to 1,200","2.2C,D","⚖️","Make a number greater or less than another, and compare and order with >, < and =.",["g2cmp"]),
  T("nl","Number lines","2.2E,F · 2.9C","📍","Locate and name whole numbers on open number lines and as distances from a starting point.",["g2numline"]),
  T("frac","Halves, fourths and eighths","2.3A,B,D","🍕","Partition objects into equal parts; more parts means smaller parts.",X.fracShade([2,4,8])),
  T("beyond","Counting fraction parts past one whole","2.3C","🥧","Kids count fractional parts beyond one whole (5 fourths) and tell how many parts make one whole.",X.fracBeyond),
  T("facts","Facts within 20","2.4A","⚡","Recall addition and subtraction facts to 20 with automaticity.",["g2fact"]),
  T("add4","Add up to four 2-digit numbers","2.4B","➕","Mental strategies and place-value algorithms for adding up to four two-digit numbers and subtracting two-digit numbers.",["g2add4","g2add100","g2sub100"]),
  T("word","Story problems within 1,000","2.4C,D · 2.7C","📖","One-step and multi-step problems with any term unknown, and making a problem for a given number sentence.",["g2word","g2add1000"]),
  T("coins","Coins up to one dollar","2.5A,B","🪙","Find the value of a coin collection up to $1 and write it with ¢, $ and a decimal point.",["g2money"]),
  T("mult","Equal groups (multiplication)","2.6A","✖️","Join equal sets of objects and describe it as multiplication.",["g2array"]),
  T("div","Sharing equally (division)","2.6B","➗","Separate a set into equal shares and describe it as division.",r => { const g = r.int(2,5), e = r.int(2,6), n = g*e; return { q:`${n} cookies are shared equally by ${g} friends. How many cookies does each friend get?`, vis:emo("🍪", n), ans:String(e), explain:`Sharing equally means making equal groups.`, hint:`Deal them out one at a time to ${g} friends.`, steps:[S(`${n} shared by ${g}.`), S(`Each gets ${e}, because ${g} × ${e} = ${n}.`)] }; }),
  T("odd","Even and odd to 40","2.7A","👯","Pair up objects: if every object has a partner it's even.",["g2odd"]),
  T("mental","10 or 100 more or less","2.7B","🧠","Use place value to find 10 or 100 more or less than a number up to 1,200.",["g2mental"]),
  T("shapes","2D shapes and polygons","2.8A,C","🔷","Create shapes from attributes and sort polygons with 12 or fewer sides by sides and vertices.",["g2shapes"]),
  T("solids","3D solids","2.8B,D","🧊","Classify spheres, cones, cylinders, prisms and cubes, and build solids with given attributes.",X.solids),
  T("decomp","Break shapes apart","2.8E","✂️","Decompose shapes, like cutting a square from a rectangle or halving a shape, and name the parts.",["g2parts"]),
  T("len","Measure length","2.9A,B,D,E","📏","Measure with rulers, yardsticks, meter sticks and tapes; smaller units mean more of them; estimate lengths.",["g2ruler","g2longer"]),
  T("area","Area by covering","2.9F","🟩","Cover a rectangle with square units, no gaps or overlaps, and count them.",["g3area"]),
  T("time","Time to the minute, a.m. and p.m.","2.9G","🕒","Read and write time to the nearest minute and tell a.m. from p.m.",["g2time"]),
  T("graph","Pictographs and bar graphs","2.10A,B,C,D","📊","Organize data in up to four categories, solve one-step problems and draw conclusions.",["g2graph"]),
  T("money","Saving, banks, borrowing and producing","2.11A–F","💵","Money saved grows over time; deposits and withdrawals; responsible borrowing; lending decisions; producers, consumers and the cost to make something.",bank(FIN.tx2))], "tx"),
 grade(3, "Grade 3", ["Place value to 100,000", "Multiplication and division facts", "Fractions with denominators 2, 3, 4, 6, 8", "Area, perimeter, time, liquid volume and weight", "Personal financial literacy"], [
  T("pv","Place value to 100,000","3.2A,B","🧱","Compose and decompose numbers to 100,000 as ten thousands, thousands, hundreds, tens and ones; each place is 10 times the place to its right.",X.bigPV(100000)),
  T("round","Rounding on a number line","3.2C · 3.4B","🎯","Place a number between two multiples of 10, 100, 1,000 or 10,000 to round it; round or use compatible numbers to estimate.",["g3round"]),
  T("cmp","Compare and order to 100,000","3.2D","⚖️","Compare and order with >, < and =.",X.cmpBig(100000)),
  T("frac","Understand fractions","3.3A,B,C,D","🍕","Fractions with denominators 2, 3, 4, 6 and 8 on strips and number lines; 1/b is one part of b equal parts; a/b is a copies of 1/b.",["g3frac"]),
  T("share","Sharing with fractions","3.3E · 3.6E","🍫","Share objects among friends using fractions, and split equal wholes into equal-area parts.",["g3frac"]),
  T("equiv","Equivalent and compare fractions","3.3F,G,H","🟰","Equivalent fractions sit at the same point on a number line; compare fractions with the same numerator or denominator.",["g3fcmp"]),
  T("addsub","Add and subtract within 1,000","3.4A · 3.5A","➕","Solve one- and two-step problems fluently with place value and properties.",["g3addsub","g3two"]),
  T("money","Coins and bills","3.4C","💵","Find the value of a collection of coins and bills.",X.billsUS(100)),
  T("groups","Equal groups and arrays","3.4D,E","🔲","Multiplication as equal groups, arrays up to 10 × 10, area models, equal jumps and skip counting.",["g2array","g3mult"]),
  T("facts","Multiplication and division facts","3.4F,J","⚡","Recall facts to 10 × 10 and the related division facts.",["g3mult","g3div"]),
  T("2x1","2-digit × 1-digit","3.4G","✖️","Mental math, partial products and the standard algorithm.",["g4mult1"]),
  T("divshare","Division as sharing","3.4H,K","➗","Objects shared into equal groups; solve one- and two-step × and ÷ problems within 100.",["g3div","g3two"]),
  T("evenodd","Even or odd with divisibility","3.4I","👯","A number is even if it divides by 2 with no remainder (ends in 0, 2, 4, 6 or 8).",["g2odd"]),
  T("strip","Strip diagrams and comparisons","3.5B,C","📐","Represent × and ÷ problems with arrays, strip diagrams and equations; 3 × 24 means 3 times as much as 24.",["g4comp","g3two"]),
  T("unk","Missing factor or product","3.5D","❓","Find the unknown in a × or ÷ equation.",["g3unk"]),
  T("table","Number pairs in a table","3.5E","📋","Real-world relationships shown as pairs of numbers in a table.",["g3pattern"]),
  T("solids","Classify 2D and 3D figures","3.6A","🧊","Classify cones, cylinders, spheres, prisms and cubes with formal words.",X.solids),
  T("quad","Quadrilaterals","3.6B","🔷","Rhombuses, parallelograms, trapezoids, rectangles and squares are all quadrilaterals.",["g3quad"]),
  T("area","Area of rectangles and composite figures","3.6C,D","🟩","Area = rows × squares in each row; split composite figures into rectangles and add.",["g3area"]),
  T("nlfrac","Fractions as distances","3.7A","📍","Halves, fourths and eighths as distances from 0 on a number line.",["g3frac"]),
  T("perim","Perimeter","3.7B","🔲","Find perimeter, or a missing side when you know the perimeter.",["g3perim"]),
  T("time","Elapsed time","3.7C","⏱️","Add and subtract time intervals in minutes.",["g3elapsed"]),
  T("mass","Liquid volume and weight","3.7D,E","⚖️","Decide when to measure capacity or weight and use the right units and tools.",["g3mass"]),
  T("graph","Frequency tables, dot plots and graphs","3.8A,B","📊","Summarize data in frequency tables, dot plots, pictographs and scaled bar graphs; solve problems with them.",["g3graph","g3lineplot"]),
  T("fin","Income, credit and saving","3.9A–F","💵","Labor and income, scarcity and cost, planned vs unplanned spending, credit and interest, saving for college, and money decisions.",bank(FIN.tx3))], "tx"),
 grade(4, "Grade 4", ["Place value to one billion and decimals to hundredths", "Fractions and decimals", "Multi-digit multiplication and division", "Angles, measurement and data", "Personal financial literacy"], [
  T("pv","Place value to 1,000,000,000","4.2A,B","🧱","Each place is 10 times the place to its right; expanded notation for whole numbers and decimals.",["g4round"]),
  T("cmp","Compare, order and round","4.2C,D","⚖️","Compare and order whole numbers to a billion and round through the hundred thousands.",["g4round"]),
  T("dec","Decimals to hundredths","4.2E,F,G,H","💯","Tenths and hundredths with models and money; compare decimals; relate them to fractions; read them on number lines.",["g4dec"]),
  T("fsum","Fractions as sums","4.3A,B","🧩","Write a/b as a sum of 1/b, and decompose fractions in more than one way.",X.fracBeyond),
  T("equiv","Equivalent fractions","4.3C","🟰","Use models and multiplying numerator and denominator by the same number.",["g4equiv"]),
  T("fcmp","Compare fractions","4.3D","⚖️","Compare fractions with different numerators and denominators using >, = and <.",["g4fcmp"]),
  T("fadd","Add and subtract like fractions","4.3E,F","➕","Add and subtract fractions with equal denominators; check with benchmarks 0, 1/4, 1/2, 3/4 and 1.",["g4fadd"]),
  T("fnl","Tenths and hundredths on a number line","4.3G","📍","Show decimals as distances from 0.",["g4dec"]),
  T("addsub","Add and subtract whole numbers and decimals","4.4A","➕","Standard algorithm for whole numbers and decimals to hundredths.",["g4addsub","g5dadd"]),
  T("x10","Multiply by 10 and 100","4.4B","🔟","Use place value and properties.",["g5pow"]),
  T("mult","Multiply (including squares to 15 × 15)","4.4C,D","✖️","Arrays, area models and the standard algorithm: up to 4-digit × 1-digit and 2-digit × 2-digit.",["g4mult1","g4mult2"]),
  T("div","Divide by a 1-digit number","4.4E,F","➗","Arrays, area models and the standard algorithm with up to 4-digit dividends.",["g4div"]),
  T("est","Estimate","4.4G","🎯","Round to 10, 100 or 1,000, or use compatible numbers.",["g4round","g3round"]),
  T("word","Multiplication and division problems","4.4H · 4.5A","📖","Solve one- and two-step problems fluently, interpreting remainders; strip diagrams and equations with a letter.",["g4multistep"]),
  T("pattern","Input-output tables","4.5B","📋","Generate number patterns that follow a rule.",["g4pattern"]),
  T("formula","Perimeter and area formulas","4.5C,D","🟩","P = 2l + 2w, P = 4s, A = l × w; solve rectangle problems.",["g4areaper"]),
  T("lines","Points, lines, rays and angles","4.6A","📐","Identify points, lines, segments, rays, angles, perpendicular and parallel lines.",["g4lines"]),
  T("sym","Lines of symmetry","4.6B","🦋","Identify and draw lines of symmetry.",["g4sym"]),
  T("tri","Classify triangles and shapes","4.6C,D","🔺","Acute, right and obtuse triangles; classify figures by parallel or perpendicular lines and angle sizes.",["g4shapes"]),
  T("angle","Angles in degrees","4.7A–E","📏","An angle is part of a circle; 1° is 1/360 of a circle; measure, draw and find unknown adjacent angles.",["g4angle"]),
  T("units","Units and conversions","4.8A,B,C","🔄","Relative sizes of customary and metric units; convert within a system; solve length, time, volume, mass and money problems.",["g4convert"]),
  T("data","Frequency tables, dot plots and stem-and-leaf","4.9A,B","📊","Represent and solve problems with whole numbers, decimals and fractions in data displays.",mix(useGen(["g4lineplot"]), X.stemLeaf)),
  T("fin","Expenses, profit and banks","4.10A–E","💵","Fixed vs variable expenses, profit, savings options, splitting an allowance, and what banks do.",bank(FIN.tx4))], "tx"),
 grade(5, "Grade 5", ["Decimals to thousandths", "Fluent multiplication and division", "Fraction operations", "Volume, coordinate plane and data", "Personal financial literacy"], [
  T("dec","Decimal place value to thousandths","5.2A","🧱","Expanded notation and numerals to thousandths.",["g5pow"]),
  T("dround","Compare, order and round decimals","5.2B,C","⚖️","Compare to thousandths and round to tenths or hundredths.",["g5dround"]),
  T("est","Estimate","5.3A","🎯","Estimate solutions with all four operations.",["g4round","g5dround"]),
  T("mult","3-digit × 2-digit","5.3B","✖️","Fluent standard algorithm.",["g5mult"]),
  T("div","Divide by 2-digit numbers","5.3C","➗","Up to 4-digit dividends and 2-digit divisors.",["g5div"]),
  T("dmul","Multiply and divide decimals","5.3D,E,F,G","💯","Area models and algorithms for decimal products and quotients to hundredths, including money.",["g5dmul"]),
  T("fadd","Add and subtract unlike fractions","5.3H,K","➕","Use models and common denominators; add and subtract positive rational numbers fluently.",["g5fadd","g5dadd"]),
  T("fmul","Whole number × fraction","5.3I","✖️","Area models for multiplying a whole number and a fraction.",["g5fmul"]),
  T("fdiv","Divide with unit fractions","5.3J,L","➗","1/3 ÷ 7 and 7 ÷ 1/3 with models and numbers.",["g5fdiv"]),
  T("prime","Prime and composite","5.4A","🔢","Identify prime and composite numbers.",["g4fact"]),
  T("word","Multi-step problems with a letter","5.4B","📖","Equations with a letter for the unknown.",["g4multistep"]),
  T("pattern","Patterns y = ax and y = x + a","5.4C,D","📈","Generate and graph patterns; tell additive from multiplicative patterns.",["g5pattern"]),
  T("expr","Parentheses, brackets and order of operations","5.4E,F","🧮","Simplify expressions with up to two levels of grouping.",["g5expr"]),
  T("vol","Volume","5.4G,H · 5.6A,B","🧊","V = l × w × h = B × h; unit cubes; solve perimeter, area and volume problems.",["g5vol","g5volcomp"]),
  T("classify","Classify 2D figures","5.5","🔷","Graphic organizers show sets and subsets of shapes.",["g5classify"]),
  T("conv","Convert units","5.7","🔄","Convert within the customary or metric system to solve problems.",["g5conv"]),
  T("coord","Coordinate plane","5.8A,B,C","📍","Axes, origin (0, 0), graphing ordered pairs from problems and tables.",["g5coord"]),
  T("data","Bar graphs, dot plots, stem-and-leaf","5.9A,C","📊","Represent and solve problems with categorical and numerical data.",mix(useGen(["g5lineplot"]), X.stemLeaf)),
  T("scatter","Scatterplots","5.9B","✳️","Represent paired data on a scatterplot.",X.scatter),
  T("fin","Taxes, income, payments and budgets","5.10A–F","💵","Income, payroll, sales and property tax; gross vs net income; payment methods; records; balancing a budget.",bank(FIN.tx5))], "tx"),
 grade(6, "Grade 6", ["Integers and rational numbers", "Ratios, rates and percents", "Expressions, equations and inequalities", "Area, volume and data", "Personal financial literacy"], [
  T("sets","Number sets","6.2A","🔵","Whole numbers ⊂ integers ⊂ rational numbers, shown in a Venn diagram.",mix(r => { const k = r.int(0,3); const v = k === 0 ? String(r.int(0, 99)) : k === 1 ? "−" + r.int(1, 99) : k === 2 ? `${r.int(1,9)}/${r.pick([2,3,4,5,7,8])}` : (r.chance(.5) ? "−" : "") + r.int(0,9) + "." + r.int(1,9); const a = ["whole number, integer and rational number","integer and rational number (not whole)","rational number only","rational number only"][k];
   return MC(r, `Which sets does ${v} belong to?`, a, ["whole number, integer and rational number","integer and rational number (not whole)","rational number only","none of these sets"].filter(x => x !== a), { explain:`Whole numbers are inside the integers, and integers are inside the rational numbers.`, hint:k === 0 ? "It's a counting number or zero." : k === 1 ? "Negative, but no fraction part." : "It has a fraction or decimal part.", steps:[S(`${v} is a ${a}.`)] }); }, bank([["Which set does −7 belong to?","integers and rational numbers",["whole numbers only","none","whole numbers and integers"],"−7 is an integer, and every integer is also rational"],["Which number is rational but NOT an integer?","3/4",["−5","0","12"],"3/4 is a fraction that isn't a whole number"],["Which is a whole number?","0",["−1","1/2","−0.3"],"Whole numbers are 0, 1, 2, 3, …"]]))),
  T("abs","Opposites and absolute value","6.2B,C,D","↔️","Find opposites and absolute values; locate, compare and order integers and rational numbers.",["g6int"]),
  T("fdivn","Fractions as division","6.2E","➗","a/b means a ÷ b.",["g5fdivw"]),
  T("recip","Divide fractions","6.3A,B","🔄","Dividing by a fraction is multiplying by its reciprocal; predict if × a fraction makes a number bigger or smaller.",["g6fdiv","g5scale"]),
  T("int","Integer operations","6.3C,D","➕","Model, then add, subtract, multiply and divide integers fluently.",X.intOps),
  T("rat","Multiply and divide positive rational numbers","6.3E","✖️","Fractions and decimals.",["g6dec","g6fdiv"]),
  T("addmul","Additive vs multiplicative rules","6.4A · 6.6","📈","Compare y = ax and y = x + a; independent and dependent quantities; tables, graphs and equations.",["g6vars"]),
  T("ratio","Ratios and rates","6.4B,C,D · 6.5A","⚖️","Ratios compare like quantities; rates compare different ones; scale factors, tables and proportions.",["g6ratio","g6rate"]),
  T("pct","Percents","6.4E,F,G · 6.5B,C","💯","Benchmark percents, equivalent fractions, decimals and percents, and finding part, whole or percent.",["g6pct"]),
  T("conv","Convert units with ratios","6.4H","🔄","Proportions and unit rates.",["g6unitconv"]),
  T("expr","Exponents, order of operations and prime factorization","6.7A","🧮","Generate equivalent numeric expressions.",["g6exp","g5prime"]),
  T("eq","Expressions vs equations","6.7B,C,D","🟰","Tell expressions from equations; equivalent expressions with properties.",["g6equiv","g6write"]),
  T("tri","Triangles","6.8A","🔺","Angles add to 180°; the longest side is across from the biggest angle; which lengths form a triangle.",X.triAngle),
  T("area","Area and volume formulas","6.8B,C,D","🟩","Parallelograms, trapezoids, triangles and rectangular prisms with rational dimensions.",mix(useGen(["g6area","g6volfrac"]), X.trapArea)),
  T("eqs","One-step equations and inequalities","6.9A,B,C · 6.10A,B","❓","Write, model, solve and graph one-step equations and inequalities.",["g6eq","g6ineq"]),
  T("coord","Four quadrants","6.11","📍","Graph points with rational coordinates in all four quadrants.",["g6coord"]),
  T("display","Dot plots, histograms and box plots","6.12A · 6.13A","📊","Represent and interpret numeric data.",["g6display"]),
  T("center","Center, spread and shape","6.12B,C,D","🎯","Mean, median, range, IQR; mode and relative frequency for categorical data.",["g6stat","g6spread"]),
  T("var","Variability","6.13B","❔","Tell when data will vary.",["g6statq"]),
  T("fin","Banking, credit and paying for college","6.14A–H","💵","Checking accounts and fees, debit vs credit, check registers, credit history and reports, paying for college, and lifetime income.",bank(FIN.tx6))], "tx")
];

/* Florida: B.E.S.T. Standards for Mathematics */
const FL = [
 grade(1, "Grade 1", ["Counting, place value and comparing to 100", "Adding and subtracting with fluency", "Measurement, time and money", "Shapes and data"], [
  T("count","Count and skip count","MA.1.NSO.1.1","🔢","Count forward and back within 120; skip count by 2s to 20 and by 5s to 100.",["g1count"]),
  T("forms","Standard, expanded and word form","MA.1.NSO.1.2","📝","Read and write numbers 0–100 in all three forms.",["g1pv"]),
  T("pv","Tens and ones","MA.1.NSO.1.3","🧱","Compose and decompose two-digit numbers in more than one way.",["g1pv"]),
  T("cmp","Plot, order and compare to 100","MA.1.NSO.1.4","⚖️","Use number lines and >, <, =.",["g1cmp"]),
  T("f10","Facts to 10","MA.1.NSO.2.1","⚡","Recall addition facts to 10 and related subtraction facts with automaticity.",["g1add10","g1sub10"]),
  T("f20","Add and subtract within 20","MA.1.NSO.2.2","🧮","Procedural reliability with sums to 20.",["g1add20","g1sub20"]),
  T("more","One and ten more or less","MA.1.NSO.2.3","🔁","Find 1 more, 1 less, 10 more and 10 less than a two-digit number.",["g1tens"]),
  T("add","2-digit + 1-digit to 100","MA.1.NSO.2.4","➕","Add a two-digit and a one-digit number.",["g1add100"]),
  T("sub","2-digit − 1-digit","MA.1.NSO.2.5","➖","Subtract a one-digit number from a two-digit number.",r => { const a = r.int(20, 99), b = r.int(1, 9); return { q:`${a} − ${b} = □`, ans:String(a - b), explain:`Take ${b} away from ${a}.`, hint:a % 10 >= b ? `Just subtract the ones: ${a%10} − ${b}.` : `Go back to ${a - a%10} first.`, steps:[S(a % 10 >= b ? `${a%10} − ${b} = ${a%10-b}, keep the ${Math.floor(a/10)} tens.` : `${a} − ${a%10} = ${a-a%10}, then − ${b-a%10} more.`), S(`${a} − ${b} = ${a-b}.`)] }; }),
  T("three","Add three or more numbers","MA.1.AR.1.1","➕","Use properties to add in any order.",["g1three"]),
  T("word","Word problems","MA.1.AR.1.2","📖","Add and subtract stories with objects, drawings or equations.",["g1word"]),
  T("missing","Subtraction as a missing addend","MA.1.AR.2.1","❓","Rewrite 13 − 5 as 5 + □ = 13.",["g1miss"]),
  T("tf","True or false equations","MA.1.AR.2.2","🟰","Decide if equations are true and explain.",["g1equal"]),
  T("unk","Unknown in any position","MA.1.AR.2.3","❔","Find the unknown in an equation with three numbers.",["g1miss"]),
  T("len","Measure to the nearest inch or centimeter","MA.1.M.1.1","📏","Estimate and measure length.",["g1len"]),
  T("order","Compare and order lengths","MA.1.M.1.2","📐","Direct and indirect comparison of up to three objects.",["g1order"]),
  T("time","Time to the hour and half hour","MA.1.M.2.1","🕒","Analog and digital clocks.",["g1time"]),
  T("coins","Coins and how many make a dollar","MA.1.M.2.2","🪙","Pennies, nickels, dimes, quarters and how many of each make $1.",X.coinsUS(100,[1,5,10,25])),
  T("money","Coin and bill combinations","MA.1.M.2.3","💵","Find the value of pennies, nickels and dimes to $1, and $1, $5 and $10 bills to $100.",mix(X.coinsUS(100,[1,5,10]), r => { const list = Array.from({length:r.int(2,5)}, () => r.pick([1,5,10])).sort((a,b) => b - a); const t = list.reduce((a,b) => a + b, 0); return { q:`How many dollars is this?`, vis:XV.bills(list), ans:String(t), unit:"$", explain:`Count the bills, biggest first.`, hint:list.map(v => "$" + v).join(", "), steps:[S(list.map(v => "$" + v).join(" + ") + ` = $${t}.`)] }; })),
  T("halves","Halves and fourths","MA.1.FR.1.1","🍕","Partition circles and rectangles into two and four equal parts.",X.fracShade([2,4])),
  T("shapes","Sort 2D and 3D figures","MA.1.GR.1.1,1.2","🔷","Defining attributes of triangles, rectangles, squares, hexagons and solids; sketch shapes from attributes.",mix(useGen(["g1shape"]), X.solids)),
  T("compose","Compose and decompose shapes","MA.1.GR.1.3","🧩","Put shapes together and take them apart.",["g1compose"]),
  T("real","Shapes in the real world","MA.1.GR.1.4","🏠","Identify shapes that model parts of real objects.",X.solids),
  T("data","Tally marks and pictographs","MA.1.DP.1.1,1.2","📊","Sort data and find totals and differences.",["g1data"])], "fl"),
 grade(2, "Grade 2", ["Place value to 1,000", "Fluency within 100", "Measurement, time and money", "Fractions, shapes and perimeter", "Data"], [
  T("forms","Forms to 1,000","MA.2.NSO.1.1","📝","Standard, expanded and word form.",["g2pv"]),
  T("pv","Hundreds, tens and ones","MA.2.NSO.1.2","🧱","Compose and decompose three-digit numbers.",["g2pv"]),
  T("cmp","Plot, order and compare to 1,000","MA.2.NSO.1.3","⚖️","Number lines and symbols.",["g2cmp","g2numline"]),
  T("round","Round to the nearest 10","MA.2.NSO.1.4","🎯","Round 0–100 to the nearest 10.",X.roundTen(99,[10])),
  T("facts","Facts to 20","MA.2.NSO.2.1","⚡","Automatic recall.",["g2fact"]),
  T("more","10 and 100 more or less","MA.2.NSO.2.2","🔁","Mentally find 10 or 100 more or less.",["g2mental"]),
  T("add100","Add and subtract within 100","MA.2.NSO.2.3","➕","Procedural reliability.",["g2add100","g2sub100"]),
  T("add1000","Explore within 1,000","MA.2.NSO.2.4","🧮","Strategies for adding and subtracting within 1,000.",["g2add1000"]),
  T("word","One- and two-step word problems","MA.2.AR.1.1","📖","Sums and differences within 100.",["g2word"]),
  T("tf","True or false","MA.2.AR.2.1","🟰","Decide and explain.",["g1equal"]),
  T("unk","Find the unknown","MA.2.AR.2.2","❓","Unknown in any position.",["g1miss","g2word"]),
  T("odd","Even and odd","MA.2.AR.3.1","👯","Even numbers make two equal groups; odd numbers have one left over.",["g2odd"]),
  T("rep","Repeated addition","MA.2.AR.3.2","🔲","Arrays and equations for equal groups.",["g2array"]),
  T("len","Measure length","MA.2.M.1.1,1.2,1.3","📏","Inches, feet, yards, centimeters and meters; find differences; solve problems.",["g2ruler","g2longer"]),
  T("time","Time to 5 minutes","MA.2.M.2.1","🕒","a.m., p.m., quarter past, half past.",["g2time"]),
  T("money","Money problems within $100","MA.2.M.2.2","💵","Dollars and cents with $ and ¢.",mix(useGen(["g2money"]), X.billsUS(100))),
  T("frac","Halves, thirds and fourths","MA.2.FR.1.1,1.2","🍕","Partition circles and rectangles; equal parts can look different.",mix(X.fracShade([2,3,4]), useGen(["g2parts"]))),
  T("shapes","2D shapes","MA.2.GR.1.1,1.2","🔷","Triangles to octagons; sort by sides, vertices, open/closed, curved/straight.",["g2shapes"]),
  T("sym","Lines of symmetry","MA.2.GR.1.3","🦋","Identify lines of symmetry.",["g4sym"]),
  T("perim","Perimeter","MA.2.GR.2.1,2.2","🔲","Perimeter is the distance around; find it for polygons.",["g3perim"]),
  T("data","Tables, pictographs and bar graphs","MA.2.DP.1.1,1.2","📊","Collect, show and interpret data.",["g2graph"])], "fl"),
 grade(3, "Grade 3", ["Place value to 10,000", "Multiplication and division to 144", "Fractions, including greater than one", "Area, perimeter, time and measurement", "Lines, quadrilaterals and data"], [
  T("forms","Forms to 10,000","MA.3.NSO.1.1,1.2","📝","Standard, expanded and word form; compose and decompose.",X.bigPV(10000)),
  T("cmp","Plot, order and compare to 10,000","MA.3.NSO.1.3","⚖️","Number lines and symbols.",X.cmpBig(10000)),
  T("round","Round to 10 or 100","MA.3.NSO.1.4","🎯","Round 0–1,000.",["g3round"]),
  T("addsub","Multi-digit add and subtract","MA.3.NSO.2.1","➕","Standard algorithm.",["g3addsub"]),
  T("facts","Multiply to 144 and divide","MA.3.NSO.2.2,2.4","⚡","Facts to 12 × 12 and related division.",["g3mult","g3div"]),
  T("x10","Multiply by multiples of 10 and 100","MA.3.NSO.2.3","🔟","Like 4 × 60 and 7 × 300.",["g3x10"]),
  T("dist","Properties","MA.3.AR.1.1","🧩","Distributive property for 1-digit × 2-digit.",["g3dist"]),
  T("word","One- and two-step problems","MA.3.AR.1.2","📖","All four operations.",["g3two"]),
  T("missing","Division as a missing factor","MA.3.AR.2.1,2.3","❓","Restate 24 ÷ 6 as 6 × □ = 24; find unknowns anywhere.",["g3unk"]),
  T("tf","True or false","MA.3.AR.2.2","🟰","Multiplication and division equations.",r => { const a = r.int(2, 9), b = r.int(2, 9), t = r.chance(.5) ? a*b : a*b + r.pick([-a, a, 1, -1]); const ok = t === a*b; return MC(r, `True or false: ${a} × ${b} = ${t}`, ok ? "True" : "False", [ok ? "False" : "True"], { explain:`Work out the left side and compare.`, hint:`${a} × ${b} = ?`, steps:[S(`${a} × ${b} = ${a*b}.`), S(ok ? `True.` : `${a*b} ≠ ${t}, so false.`)] }); }),
  T("odd","Even or odd to 1,000","MA.3.AR.3.1","👯","Look at the ones digit.",["g2odd"]),
  T("mult","Multiples","MA.3.AR.3.2","🔢","Decide if a number to 144 is a multiple of a one-digit number.",r => { const d = r.int(2, 9); let n = r.int(10, 144); if (r.chance(.5)) n -= n % d; const ok = n % d === 0; return MC(r, `Is ${n} a multiple of ${d}?`, ok ? "Yes" : "No", [ok ? "No" : "Yes"], { explain:`A multiple of ${d} is ${d} × some whole number.`, hint:`Try dividing ${n} by ${d}.`, steps:[S(`${n} ÷ ${d} = ${Math.floor(n/d)}${ok ? "" : " R " + n % d}.`), S(ok ? "Yes." : "No.")] }); }),
  T("pattern","Number patterns","MA.3.AR.3.3","📈","Identify, create and extend patterns.",["g3pattern"]),
  T("tools","Measure with tools (incl. temperature)","MA.3.M.1.1","🌡️","Rulers, beakers and thermometers.",mix(X.temp, useGen(["g3mass","g3lineplot"]))),
  T("mprob","Measurement problems","MA.3.M.1.2","⚖️","Lengths, masses, weights, temperatures and liquid volumes.",["g3mass"]),
  T("time","Time to the minute and elapsed time","MA.3.M.2.1,2.2","⏱️","a.m. and p.m.; one- and two-step elapsed time.",["g3elapsed"]),
  T("unit","Unit fractions","MA.3.FR.1.1","🍕","1/n is one part of n equal parts.",["g3frac"]),
  T("copies","Fractions as copies of 1/n","MA.3.FR.1.2,1.3","🥧","Including fractions greater than one; read and write them.",X.fracBeyond),
  T("fcmp","Compare and equivalent fractions","MA.3.FR.2.1,2.2","🟰","Same numerator or same denominator; explain equivalence.",["g3fcmp"]),
  T("lines","Points, lines, rays and segments","MA.3.GR.1.1","📐","Intersecting, perpendicular and parallel lines.",["g4lines"]),
  T("quad","Quadrilaterals","MA.3.GR.1.2","🔷","Parallelograms, rhombi, rectangles, squares and trapezoids.",["g3quad"]),
  T("sym","Symmetry","MA.3.GR.1.3","🦋","Draw lines of symmetry.",["g4sym"]),
  T("area","Area","MA.3.GR.2.1,2.2","🟩","Unit squares and the multiplication formula.",["g3area"]),
  T("ap","Perimeter and area problems","MA.3.GR.2.3,2.4","🔲","Rectangles and composite figures.",["g3perim","g3area"]),
  T("data","Collect and interpret data","MA.3.DP.1.1,1.2","📊","Scaled pictographs, bar graphs, line plots and circle graphs.",["g3graph","g3lineplot"])], "fl"),
 grade(4, "Grade 4", ["Place value to 1,000,000 and decimals", "Multi-digit multiplication and division", "Fractions and decimals", "Angles, area and perimeter", "Data: mode, median, range"], [
  T("shift","Digits shifting places","MA.4.NSO.1.1","↔️","A digit is worth 10 times more one place to the left.",["g5pow"]),
  T("forms","Forms to 1,000,000","MA.4.NSO.1.2","📝","Standard, expanded and word form.",X.bigPV(1000000)),
  T("cmp","Compare to 1,000,000","MA.4.NSO.1.3","⚖️","Plot, order and compare.",X.cmpBig(1000000)),
  T("round","Round to 10, 100 or 1,000","MA.4.NSO.1.4","🎯","Whole numbers 0–10,000.",X.roundTen(10000,[10,100,1000])),
  T("dcmp","Compare decimals to hundredths","MA.4.NSO.1.5","💯","Plot, order and compare.",["g4dec"]),
  T("facts","Facts to 12 × 12","MA.4.NSO.2.1","⚡","Automatic recall.",["g3mult","g3div"]),
  T("mult","Multiply","MA.4.NSO.2.2,2.3","✖️","Up to 3-digit × 2-digit; 2-digit × 2-digit with the standard algorithm.",["g4mult1","g4mult2"]),
  T("div","Divide by 1-digit","MA.4.NSO.2.4","➗","Remainders as fractional parts of the divisor.",["g4div"]),
  T("est","Estimate","MA.4.NSO.2.5","🎯","Round and use place value.",["g4round"]),
  T("tenth","One tenth and one hundredth more or less","MA.4.NSO.2.6","🔍","Change the tenths or hundredths digit.",X.tenthMore),
  T("dadd","Add and subtract decimals","MA.4.NSO.2.7","➕","To hundredths.",["g5dadd"]),
  T("word","Multiply and divide in context","MA.4.AR.1.1","📖","Interpret remainders.",["g4multistep"]),
  T("fword","Fraction problems","MA.4.AR.1.2,1.3","🍕","Add and subtract like fractions and mixed numbers; fraction × whole number.",["g4fadd","g4fwhole"]),
  T("tf","True or false and unknowns","MA.4.AR.2.1,2.2","🟰","Four operations; unknown in any position.",["g3unk","g4comp"]),
  T("factors","Factors, primes and composites","MA.4.AR.3.1","🔢","Factor pairs of 0–144.",["g4fact"]),
  T("pattern","Patterns from a rule","MA.4.AR.3.2","📈","Generate and extend.",["g4pattern"]),
  T("tools","Choose a measuring tool","MA.4.M.1.1","🧰","Pick and use the right tool.",mix(X.temp, useGen(["g3mass"]))),
  T("conv","Convert within a system","MA.4.M.1.2","🔄","Length, weight, capacity and time.",["g4convert"]),
  T("dist","Distance and time problems","MA.4.M.2.1","⏱️","Two-step problems.",["g4convert","g3elapsed"]),
  T("money","Money in decimal notation","MA.4.M.2.2","💵","Add and subtract money.",r => { const a = r.int(100, 5000) / 100, b = r.int(100, 3000) / 100; const add = r.chance(.5) || a < b; const v = add ? a + b : a - b; return { q:`$${a.toFixed(2)} ${add ? "+" : "−"} $${b.toFixed(2)} = □`, ans:v.toFixed(2), unit:"$", explain:`Line up the decimal points and ${add ? "add" : "subtract"}.`, hint:`Dollars with dollars, cents with cents.`, steps:[S(`$${a.toFixed(2)} ${add ? "+" : "−"} $${b.toFixed(2)} = $${v.toFixed(2)}.`)] }; }),
  T("f100","Tenths as hundredths","MA.4.FR.1.1,1.2","💯","3/10 = 30/100 = 0.30.",["g4dec"]),
  T("equiv","Equivalent fractions","MA.4.FR.1.3","🟰","Including fractions greater than one.",["g4equiv"]),
  T("fcmp","Compare fractions","MA.4.FR.1.4","⚖️","Different numerators and denominators.",["g4fcmp"]),
  T("decomp","Decompose fractions","MA.4.FR.2.1","🧩","Write a fraction as a sum in more than one way.",X.fracBeyond),
  T("fadd","Add and subtract like fractions","MA.4.FR.2.2","➕","Procedural reliability.",["g4fadd"]),
  T("t100","Tenths + hundredths","MA.4.FR.2.3","➕","3/10 + 4/100 = 34/100.",r => { const a = r.int(1, 9), b = r.int(1, 99); return { q:`${fr(a,10)} + ${fr(b,100)} = □ (write as hundredths)`, ans:`${a*10 + b}/100`, keys:"/", explain:`Change tenths to hundredths, then add.`, hint:`${fr(a,10)} = ${fr(a*10,100)}.`, steps:[S(`${fr(a,10)} = ${fr(a*10,100)}.`), S(`${fr(a*10,100)} + ${fr(b,100)} = ${fr(a*10+b,100)}.`)] }; }),
  T("fwhole","Fraction × whole number","MA.4.FR.2.4","✖️","Multiply a fraction by a whole number.",["g4fwhole"]),
  T("angle","Classify angles","MA.4.GR.1.1","📐","Acute, right, obtuse, straight and reflex.",X.angleKind(true)),
  T("measure","Measure and add angles","MA.4.GR.1.2,1.3","📏","Protractors; angle measure is additive; find unknown angles.",["g4angle"]),
  T("ap","Perimeter and area","MA.4.GR.2.1,2.2","🟩","Including unknown sides; same perimeter, different area.",["g4areaper"]),
  T("data","Stem-and-leaf and line plots","MA.4.DP.1.1","📊","Display numerical data including fractions.",mix(useGen(["g4lineplot"]), X.stemLeaf)),
  T("mmr","Mode, median and range","MA.4.DP.1.2,1.3","🎯","Find them and solve problems.",X.mmr(4))], "fl"),
 grade(5, "Grade 5", ["Decimals to thousandths", "Fluent multiplication and division", "Fraction operations", "Volume and the coordinate plane", "Mean, median, mode and range"], [
  T("shift","Place value to thousandths","MA.5.NSO.1.1,1.2,1.3","🧱","Digit values shift; forms; compose and decompose decimals.",["g5pow"]),
  T("dcmp","Compare and round decimals","MA.5.NSO.1.4,1.5","⚖️","To thousandths; round to hundredths, tenths or whole.",["g5dround"]),
  T("mult","Multi-digit multiplication","MA.5.NSO.2.1","✖️","Standard algorithm with fluency.",["g5mult"]),
  T("div","Divide by 2-digit numbers","MA.5.NSO.2.2","➗","Remainders as fractions.",["g5div"]),
  T("dadd","Add and subtract decimals","MA.5.NSO.2.3","➕","To thousandths.",["g5dadd"]),
  T("dmul","Multiply and divide decimals","MA.5.NSO.2.4","💯","Estimate and use place value.",["g5dmul"]),
  T("tenth","× and ÷ by 0.1 and 0.01","MA.5.NSO.2.5","🔍","Move the decimal point.",X.byTenth),
  T("word","Multi-step problems","MA.5.AR.1.1","📖","Interpret remainders.",["g4multistep"]),
  T("fword","Fraction problems","MA.5.AR.1.2,1.3","🍕","Add, subtract, multiply fractions; divide with unit fractions.",["g5fadd","g5fmul","g5fdiv"]),
  T("expr","Expressions and order of operations","MA.5.AR.2.1,2.2","🧮","Translate words to expressions; evaluate.",["g5expr"]),
  T("eq","True or false and unknowns","MA.5.AR.2.3,2.4","🟰","Any of the four operations.",["g3unk","g4multistep"]),
  T("pattern","Pattern rules and tables","MA.5.AR.3.1,3.2","📈","Write rules and record input-output tables.",["g5pattern"]),
  T("conv","Convert units","MA.5.M.1.1","🔄","Multi-step conversions.",["g5conv"]),
  T("money","Money problems","MA.5.M.2.1","💵","Multi-step, decimal notation.",["g5dmul","g5dadd"]),
  T("fdivw","Fractions as division","MA.5.FR.1.1","➗","a/b = a ÷ b.",["g5fdivw"]),
  T("fadd","Add and subtract unlike fractions","MA.5.FR.2.1","➕","Including mixed numbers.",["g5fadd"]),
  T("fmul","Multiply fractions","MA.5.FR.2.2,2.3","✖️","Predict if the product is bigger or smaller.",["g5fmul","g5scale"]),
  T("fdiv","Divide with unit fractions","MA.5.FR.2.4","➗","Unit fraction ÷ whole and whole ÷ unit fraction.",["g5fdiv"]),
  T("classify","Classify triangles and quadrilaterals","MA.5.GR.1.1","🔷","By shared attributes.",["g5classify"]),
  T("solids","Classify 3D figures","MA.5.GR.1.2","🧊","Prisms, pyramids, cylinders, cones and spheres.",X.solids),
  T("areadec","Area with fraction and decimal sides","MA.5.GR.2.1","🟩","Rectangles with fractional or decimal sides.",["g6volfrac","g5fmul"]),
  T("vol","Volume","MA.5.GR.3.1,3.2,3.3","🧊","Unit cubes, formulas, unknown edges.",["g5vol","g5volcomp"]),
  T("coord","Coordinate plane","MA.5.GR.4.1,4.2","📍","First quadrant points and problems.",["g5coord"]),
  T("data","Line graphs and line plots","MA.5.DP.1.1","📊","Including fractions and decimals.",mix(X.lineGraph, useGen(["g5lineplot"]))),
  T("mmmr","Mean, median, mode and range","MA.5.DP.1.2","🎯","Whole-number data.",X.mmr(5))], "fl"),
 grade(6, "Grade 6", ["Rational numbers and integers", "Ratios, rates and percents", "Expressions, equations and inequalities", "Area, volume and surface area", "Statistics"], [
  T("rat","Rational numbers","MA.6.NSO.1.1,1.2","📍","Plot, order and compare; opposite directions; meaning of zero.",["g6int"]),
  T("abs","Absolute value","MA.6.NSO.1.3,1.4","↔️","Distance from zero; solve problems.",["g6int"]),
  T("dec","Multiply and divide decimals","MA.6.NSO.2.1","💯","Standard algorithm to thousandths.",["g6dec"]),
  T("fdiv","Multiply and divide fractions","MA.6.NSO.2.2,2.3","🔄","Including mixed numbers; multi-step problems.",["g6fdiv"]),
  T("gcf","GCF and LCM","MA.6.NSO.3.1,3.2","🔢","Factor a sum like 36 + 8 = 4(9 + 2).",["g6gcf"]),
  T("exp","Exponents and prime factorization","MA.6.NSO.3.3,3.4","🧮","Evaluate powers; write prime factorizations with exponents.",["g6exp","g5prime"]),
  T("fdp","Fractions, decimals and percents","MA.6.NSO.3.5","💯","Convert among them.",["g6pct"]),
  T("int","Integer operations","MA.6.NSO.4.1,4.2","➕","Add, subtract, multiply and divide integers fluently.",X.intOps),
  T("write","Write expressions and inequalities","MA.6.AR.1.1,1.2","✏️","Translate words; graph x > a on a number line.",["g6write","g6ineq"]),
  T("eval","Evaluate and equivalent expressions","MA.6.AR.1.3,1.4","🧩","Substitute; use properties.",["g6eval","g6equiv"]),
  T("eq","Solve one-step equations","MA.6.AR.2.1–2.4","❓","Integers, fractions and decimals.",mix(useGen(["g6eq"]), X.oneStepEq)),
  T("ratio","Ratios and rates","MA.6.AR.3.1,3.2,3.3","⚖️","a/b, a to b, a:b; unit rates; ratio tables.",["g6ratio","g6rate"]),
  T("pct","Percent problems","MA.6.AR.3.4","💯","Apply ratio reasoning.",["g6pct"]),
  T("rprob","Ratio problems and conversions","MA.6.AR.3.5","🔄","Comparisons, mixtures and unit conversions.",["g6unitconv","g6rate"]),
  T("coord","Four quadrants and reflections","MA.6.GR.1.1,1.2,1.3","📍","Plot points, reflect across axes, distances, perimeter and area on the plane.",mix(useGen(["g6coord","g6polycoord"]), X.coordMove)),
  T("area","Triangles and composite figures","MA.6.GR.2.1,2.2","🔺","Derive and use area formulas.",["g6area"]),
  T("vol","Volume with fraction edges","MA.6.GR.2.3","🧊","Right rectangular prisms.",["g6volfrac"]),
  T("surf","Surface area with nets","MA.6.GR.2.4","📦","Prisms and pyramids.",["g6surface"]),
  T("statq","Statistical questions","MA.6.DP.1.1","❔","Questions that expect varied numerical answers.",["g6statq"]),
  T("center","Mean, median, mode and range","MA.6.DP.1.2,1.6","🎯","Interpret in context; how changes affect them.",["g6stat"]),
  T("box","Box plots, histograms and line plots","MA.6.DP.1.3,1.4,1.5","📊","Quartiles, spread, skew, clusters and outliers.",["g6display","g6spread"])], "fl")
];

/* Vancouver, British Columbia: BC Mathematics curriculum (content learning standards) */
const BC = [
 grade(1, "Grade 1", ["Numbers to 20 as 10s and 1s", "Adding and subtracting to 20", "Patterns and equality", "Measurement, shapes and data", "Canadian coins"], [
  T("count","Counting to 20","Number concepts","🔢","Counting on and back, skip-counting by 2s and 5s, comparing and ordering to 20.",["g1count","g1cmp"]),
  T("sub","See amounts fast","Number concepts","🎲","Subitizing and linking sets to numerals.",X.subitize),
  T("ten","Ways to make 10","Ways to make 10","🔟","Decomposing 10, and benchmarks of 10 and 20.",["g1add20","g1miss"]),
  T("add","Addition and subtraction to 20","Addition and subtraction to 20","🧮","Mental math strategies: counting on, making 10, doubles.",["g1add10","g1sub10","g1add20","g1sub20"]),
  T("word","Number stories","Addition and subtraction to 20","📖","Real-life story problems.",["g1word"]),
  T("rep","Repeating patterns","Repeating patterns","🔁","Patterns with multiple elements and attributes; translating patterns.",X.repeatPat),
  T("change","Change in quantity to 20","Change in quantity","➕","Build 7 and make it 10 by adding 3.",X.changeQty),
  T("eq","Equal and not equal","Equality and inequality","🟰","Show and record with = and ≠.",X.equalNot),
  T("len","Direct measurement","Direct measurement","📏","Compare and order with non-standard units.",["g1order","g1len"]),
  T("shapes","2D shapes and 3D objects","Comparing 2D shapes and 3D objects","🔷","Sort by one attribute; describe positions.",mix(useGen(["g1shape"]), X.solids)),
  T("graph","Concrete graphs","Concrete graphs","📊","Create, describe and compare graphs with one-to-one correspondence.",["g1data"]),
  T("likely","Likelihood","Likelihood of familiar life events","🎲","Words like never, sometimes and always.",X.prob(false)),
  T("coins","Canadian coins","Financial literacy","🪙","Values of nickels, dimes, quarters, loonies and toonies; counting multiples; role-play buying.",X.cadCoins(500))], "bc"),
 grade(2, "Grade 2", ["Numbers to 100 as 10s and 1s", "Adding and subtracting to 100", "Patterns and change", "Measuring in cm and m", "Coins to 100 cents, spending and saving"], [
  T("skip","Skip-counting","Number concepts","🔢","By 2s, 5s and 10s from different starting points, forward and back.",["g2skip"]),
  T("pv","Place value to 99","Number concepts","🧱","Tens and ones; comparing and ordering to 100.",["g1pv","g1cmp"]),
  T("odd","Even and odd","Number concepts","👯","Pairing objects.",["g2odd"]),
  T("bench","Benchmarks 25, 50 and 100","Benchmarks","🎯","Estimate using 25, 50 and 100.",X.roundTen(99,[10])),
  T("facts","Facts to 20","Addition and subtraction to 20","⚡","Making 10 and related doubles.",["g2fact"]),
  T("add100","Adding and subtracting to 100","Addition and subtraction to 100","➕","Decomposing, compensation and open number lines.",["g2add100","g2sub100","g2numline"]),
  T("word","Story problems to 100","Addition and subtraction to 100","📖","Real-life problems.",["g2word"]),
  T("pat","Repeating and increasing patterns","Patterns","🔁","Circular, positional and growing patterns.",mix(X.repeatPat, X.growPat)),
  T("change","Change in quantity","Change in quantity","🔄","Describe change with numbers, pictures and = / ≠.",mix(X.changeQty, X.equalNot)),
  T("len","Length, height and width","Measurement","📏","Estimate and measure in centimetres and metres.",X.metricLen),
  T("shapes","2D shapes and 3D objects","Shapes","🔷","Sort by two attributes; find 2D faces on 3D objects.",mix(useGen(["g2shapes"]), X.solids)),
  T("graph","Concrete and pictorial graphs","Data","📊","One-to-one correspondence.",["g2graph"]),
  T("likely","More or less likely","Probability","🎲","Certain, uncertain, more and less likely.",X.prob(false)),
  T("coins","Coins to 100¢, spending and saving","Financial literacy","🪙","Coin combinations to 100 cents; wants and needs.",mix(X.cadCoins(100,[5,10,25]), bank(FIN.bc.slice(0,2))))], "bc"),
 grade(3, "Grade 3", ["Numbers to 1000", "Fractions", "Multiplication and division ideas", "Measurement with standard units", "Money to $100"], [
  T("pv","Numbers to 1000","Number concepts","🧱","Counting, place value and 0 as a place holder.",["g2pv","g2cmp"]),
  T("frac","Fractions","Fraction concepts","🍕","Fractions are numbers that represent an amount or quantity.",["g3frac","g3fcmp"]),
  T("est","Estimating to 1000","Addition and subtraction to 1000","🎯","Estimate sums and differences.",["g3round","g2est"]),
  T("addsub","Adding and subtracting to 1000","Addition and subtraction to 1000","➕","Flexible strategies.",["g3addsub","g2add1000"]),
  T("facts","Facts to 20","Addition and subtraction facts to 20","⚡","Recall addition facts to 20.",["g2fact"]),
  T("mult","Understanding multiplication","Multiplication and division concepts","✖️","Groups of, arrays, repeated addition.",["g2array","g3mult"]),
  T("div","Understanding division","Multiplication and division concepts","➗","Sharing and grouping; how × and ÷ are related.",["g3div"]),
  T("pat","Increasing and decreasing patterns","Patterns","📈","Find and use pattern rules.",X.growPat),
  T("eq","One-step equations","Patterns","❓","Addition and subtraction with an unknown.",X.oneStepEq),
  T("meas","Length, capacity and mass","Measurement","📏","Standard units (cm, m, mL, L, g, kg) and estimation.",mix(X.metricLen, X.capacity, X.weight)),
  T("area","Area","Measurement","🟩","Measure area with square units.",["g3area"]),
  T("time","Time units","Time concepts","📅","Seconds, minutes, hours, days, weeks, months, years and how they relate.",mix(X.timeUnits, X.calendar)),
  T("solids","3D objects","Geometry","🧊","Compare faces, edges and vertices.",X.solids),
  T("graph","Bar graphs and pictographs","Data","📊","Collect data, make graphs, charts and tables, and interpret.",["g3graph"]),
  T("likely","Likelihood of simulated events","Probability","🎲","Certain and uncertain.",X.prob(false)),
  T("money","Coins and bills to $100","Financial literacy","💵","Counting mixed coins and bills; earning and paying.",mix(X.cadCoins(1000), X.cadChange(40)))], "bc"),
 grade(4, "Grade 4", ["Numbers to 10 000 and decimals to hundredths", "Fractions", "Multiplying and dividing", "Time, polygons and perimeter", "Making change and money decisions"], [
  T("pv","Numbers to 10 000","Number concepts","🧱","Counting and place value.",X.bigPV(10000)),
  T("dec","Decimals to hundredths","Decimals","💯","Tenths and hundredths.",["g4dec"]),
  T("fcmp","Ordering and comparing fractions","Fractions","⚖️","Compare and order.",["g4fcmp","g4equiv"]),
  T("addsub","Adding and subtracting to 10 000","Addition and subtraction","➕","Strategies and algorithms.",["g4addsub"]),
  T("mult","Multiplying by one-digit numbers","Multiplication and division","✖️","Two- or three-digit numbers × one-digit numbers.",["g4mult1"]),
  T("div","Dividing by one-digit numbers","Multiplication and division","➗","Two- or three-digit numbers ÷ one-digit numbers.",["g4div"]),
  T("dadd","Adding and subtracting decimals","Decimals","➕","To hundredths.",["g5dadd"]),
  T("facts","Facts to 20 and to 100","Facts","⚡","Addition, subtraction, multiplication and division facts.",["g2fact","g3mult","g3div"]),
  T("pat","Patterns","Patterns","📈","Increasing and decreasing patterns.",["g4pattern"]),
  T("alg","Algebraic relationships and equations","Algebra","❓","One-step equations with an unknown.",X.oneStepEq),
  T("time","Telling time","Time","🕒","Analog and digital clocks, including 24-hour time.",mix(useGen(["g2time","g3elapsed"]), X.time24)),
  T("poly","Regular and irregular polygons","Geometry","🔷","Name and compare polygons.",["g2shapes"]),
  T("perim","Perimeter","Measurement","🔲","Regular and irregular shapes.",["g3perim"]),
  T("sym","Line symmetry","Geometry","🦋","Find lines of symmetry.",["g4sym"]),
  T("graph","Bar graphs and pictographs","Data","📊","One-to-one and many-to-one correspondence.",["g3graph"]),
  T("prob","Probability experiments","Probability","🎲","Predict and test.",X.prob(false)),
  T("money","Making change","Financial literacy","💵","Monetary calculations to $100 and simple financial decisions.",X.cadChange(90))], "bc"),
 grade(5, "Grade 5", ["Numbers to 1 000 000", "Decimals to thousandths", "Multiplying and dividing", "Area, perimeter and transformations", "Budgets to $1000"], [
  T("pv","Numbers to 1 000 000","Number concepts","🧱","Counting and place value.",X.bigPV(1000000)),
  T("equiv","Equivalent fractions","Fractions","🟰","Find and use equivalent fractions.",["g4equiv"]),
  T("addsub","Adding and subtracting to 1 000 000","Addition and subtraction","➕","Estimate sums and differences to 10 000.",["g4addsub","g4round"]),
  T("mult","Multiplication","Multiplication and division","✖️","Multi-digit whole numbers.",["g4mult2","g5mult"]),
  T("div","Division with remainders","Multiplication and division","➗","Interpret remainders.",["g4div"]),
  T("dec","Decimals to thousandths","Decimals","💯","Compare, order, add and subtract.",["g5dround","g5dadd"]),
  T("facts","Facts to 20 and 100","Facts","⚡","Mental math strategies.",["g3mult","g3div"]),
  T("pat","Pattern rules","Patterns","📈","Increasing and decreasing patterns.",["g4pattern","g5pattern"]),
  T("eq","One-step equations with a variable","Algebra","❓","Solve for the variable.",X.oneStepEq),
  T("ap","Area and perimeter","Measurement","🟩","Squares and rectangles, and how area and perimeter relate.",["g4areaper"]),
  T("time","Duration and elapsed time","Time","⏱️","Real-life time problems.",["g3elapsed"]),
  T("classify","3D objects and 2D shapes","Geometry","🧊","Classify prisms, pyramids and 2D shapes.",mix(X.solids, useGen(["g5classify"]))),
  T("motion","Slide, flip and turn","Transformations","🔄","Single transformations.",X.motion),
  T("graph","Double bar graphs","Data","📊","One-to-one and many-to-one correspondence.",["g3graph"]),
  T("prob","Probability experiments","Probability","🎲","Single events or outcomes.",X.prob(true)),
  T("budget","Change and budgets to $1000","Financial literacy","💵","Monetary calculations, making change and simple budgets.",mix(X.cadChange(200), bank([FIN.tx5[7]])))], "bc"),
 grade(6, "Grade 6", ["Thousandths to billions", "Factors, ratios and percents", "Decimals and fractions", "Area, angles, volume and transformations", "Line graphs, probability and budgeting"], [
  T("pv","Thousandths to billions","Place value","🧱","Compare, order and estimate.",X.bigPV(1000000000)),
  T("facts","Facts to 100","Facts","⚡","Mental math strategies.",["g3mult","g3div"]),
  T("ops","Order of operations","Order of operations","🧮","Whole numbers, including brackets.",["g5expr"]),
  T("fact","Factors and multiples","Factors and multiples","🔢","Primes, composites, divisibility rules, GCF and LCM.",mix(useGen(["g4fact","g6gcf"]), X.divisible)),
  T("mixed","Improper fractions and mixed numbers","Fractions","🍕","Convert, compare and order.",X.mixedImp),
  T("ratio","Ratios","Ratios","⚖️","Part-to-part and part-to-whole.",["g6ratio"]),
  T("pct","Percents and discounts","Percents","💯","Whole-number percents, missing part or whole, discounts.",mix(useGen(["g6pct"]), bank([FIN.bc[3]]))),
  T("dec","× and ÷ decimals","Decimals","✖️","Multiply and divide decimals.",["g5dmul","g6dec"]),
  T("pat","Increasing and decreasing patterns","Patterns","📈","Pattern rules and tables.",["g5pattern"]),
  T("eq","One-step equations","Algebra","❓","Whole-number coefficients and solutions.",X.oneStepEq),
  T("perim","Perimeter of complex shapes","Measurement","🔲","Composite shapes.",["g3perim","g4areaper"]),
  T("area","Area of triangles, parallelograms and trapezoids","Measurement","🔺","Use formulas.",mix(useGen(["g6area"]), X.trapArea)),
  T("angle","Angles","Geometry","📐","Straight, acute, right, obtuse and reflex.",X.angleKind(true)),
  T("vol","Volume and capacity","Measurement","🧊","cm³, m³, mL and L.",mix(useGen(["g5vol"]), X.metricConv(2))),
  T("tri","Triangles","Geometry","🔺","Scalene, isosceles, equilateral; right, acute, obtuse.",X.triAngle),
  T("trans","Transformations on a grid","Transformations","🔄","Combinations of transformations in the first quadrant.",X.coordMove),
  T("line","Line graphs","Data","📈","Create and interpret line graphs.",X.lineGraph),
  T("prob","Single-outcome probability","Probability","🎲","Theoretical and experimental probability.",X.prob(true)),
  T("budget","Saving, buying and budgeting","Financial literacy","💵","Informed decisions about saving and purchasing; simple budgets and consumer math.",bank(FIN.bc.slice(2)))], "bc")
];

/* Gujarat: GSEB English-medium primary maths (NCERT Math-Magic books for Std 1–5, NCERT Mathematics for Std 6) */
const GJ = [
 grade(1, "Std 1", ["Shapes and space", "Numbers up to 100", "Adding and subtracting", "Time, measurement and money", "Patterns and data"], [
  T("space","Shapes and Space","Ch 1","🔷","Inside/outside, above/below, near/far, bigger/smaller, and shapes like round and flat.",["g1shape","g1order"]),
  T("n9","Numbers from One to Nine","Ch 2","🔢","Count objects and match them to numerals 1–9.",mix(X.subitize, useGen(["g1count"]))),
  T("add","Addition","Ch 3","➕","Putting together small groups up to 9.",["g1add10"]),
  T("sub","Subtraction","Ch 4","➖","Taking away from groups up to 9.",["g1sub10"]),
  T("n20","Numbers from Ten to Twenty","Ch 5","🔟","Ten and some more ones.",["g1pv","g1add20"]),
  T("time","Time","Ch 6","🕒","Morning, afternoon, evening and night; which takes longer; days of the week.",mix(X.calendar, useGen(["g1time"]))),
  T("meas","Measurement","Ch 7","📏","Longer, shorter, taller; heavier and lighter; measuring with hand spans.",mix(useGen(["g1order"]), X.weight)),
  T("n50","Numbers from Twenty-one to Fifty","Ch 8","🔢","Tens and ones up to 50.",["g1pv","g1cmp"]),
  T("data","Data Handling","Ch 9","📊","Count and record with tally marks and pictures.",mix(X.tally, useGen(["g1data"]))),
  T("pat","Patterns","Ch 10","🔁","Find and continue patterns in shapes and numbers.",X.repeatPat),
  T("n100","Numbers (51 to 100)","Ch 11","💯","Counting, before and after, and comparing to 100.",["g1count","g1cmp","g1tens"]),
  T("money","Money","Ch 12","🪙","Know rupee coins and notes and add small amounts.",X.rupees(1)),
  T("many","How Many","Ch 13","🍎","Counting and comparing groups of objects.",["g1word"])], "gj"),
 grade(2, "Std 2", ["Shapes and lines", "Counting in groups and in tens", "Numbers to 100 and beyond", "Adding and subtracting", "Measuring, time and data"], [
  T("round","What is Long, What is Round","Ch 1","⚽","Things that roll and slide; round and flat shapes.",X.solids),
  T("groups","Counting in Groups","Ch 2","🔲","Count in 2s, 3s, 4s and 5s.",["g2skip","g2array"]),
  T("carry","How Much Can You Carry","Ch 3","🎒","Heavier and lighter; using a simple balance.",X.weight),
  T("tens","Counting in Tens","Ch 4","🔟","Bundles of ten and loose ones.",["g1pv","g2skip"]),
  T("pat","Patterns","Ch 5","🔁","Patterns in shapes, numbers and designs.",mix(X.repeatPat, X.growPat)),
  T("foot","Footprints","Ch 6","👣","Tracing and comparing shapes; flat faces of solids.",["g2shapes"]),
  T("jugs","Jugs and Mugs","Ch 7","🫗","Comparing how much containers hold.",X.capacity),
  T("to","Tens and Ones","Ch 8","🧱","Place value; numbers up to 100.",["g1pv","g2pv","g1cmp"]),
  T("fun","My Funday","Ch 9","📅","Days of the week, months and calendar.",X.calendar),
  T("points","Add our Points","Ch 10","➕","Adding two-digit numbers.",["g2add100","g1add100"]),
  T("lines","Lines and Lines","Ch 11","📐","Straight, curved, slanting, standing and sleeping lines.",["g2shapes"]),
  T("give","Give and Take","Ch 12","➖","Adding and subtracting money and numbers.",mix(useGen(["g2sub100","g2word"]), X.rupees(2))),
  T("step","The Longest Step","Ch 13","📏","Measuring length with non-standard units.",["g1len","g1order"]),
  T("birds","Birds Come, Birds Go","Ch 14","🐦","Story problems: adding and taking away.",["g2word"]),
  T("pony","How Many Ponytails","Ch 15","📊","Collecting data and reading tallies.",mix(X.tally, useGen(["g2graph"])))], "gj"),
 grade(3, "Std 3", ["Numbers to 1000", "Adding and subtracting", "Multiplying and sharing", "Length, weight, capacity and time", "Patterns, data and money"], [
  T("look","Where To Look From","Ch 1","👀","Top, side and front views of objects.",X.views),
  T("fun","Fun With Numbers","Ch 2","🔢","Numbers up to 999; place value and comparing.",["g2pv","g2cmp"]),
  T("give","Give and Take","Ch 3","➕","Adding and subtracting 3-digit numbers.",["g2add1000","g3addsub"]),
  T("long","Long and Short","Ch 4","📏","Measuring in centimetres and metres.",X.metricLen),
  T("shapes","Shapes and Designs","Ch 5","🔷","Corners, sides and tiling patterns.",["g2shapes"]),
  T("fgive","Fun With Give and Take","Ch 6","🧮","Mental addition and subtraction, estimation.",["g2mental","g2est"]),
  T("time","Time Goes On","Ch 7","📅","Calendar, days, months and reading time.",mix(X.calendar, useGen(["g2time"]))),
  T("heavy","Who is Heavier","Ch 8","⚖️","Weighing and comparing objects in grams and kilograms.",X.weight),
  T("times","How Many Times","Ch 9","✖️","Multiplication as repeated addition and tables.",["g2array","g3mult"]),
  T("pat","Play With Patterns","Ch 10","🔁","Number and shape patterns.",mix(X.repeatPat, X.growPat)),
  T("jugs","Jugs and Mugs","Ch 11","🫗","Litres and millilitres.",X.capacity),
  T("share","Can We Share","Ch 12","➗","Sharing equally and division.",["g3div"]),
  T("charts","Smart Charts!","Ch 13","📊","Tally marks, tables and pictographs.",mix(X.tally, useGen(["g2graph"]))),
  T("rupees","Rupees and Paise","Ch 14","₹","Notes, coins, rupees and paise, making bills.",X.rupees(3))], "gj"),
 grade(4, "Std 4", ["Large numbers", "Multiplication and division", "Fractions", "Measurement, time and money", "Patterns, maps and data"], [
  T("bricks","Building With Bricks","Ch 1","🧱","Patterns and views of brick walls and solids.",mix(X.views, X.solids)),
  T("long","Long And Short","Ch 2","📏","Millimetres, centimetres, metres and kilometres.",mix(X.metricLen, X.metricConv(2))),
  T("trip","A Trip To Bhopal","Ch 3","🚌","Adding, subtracting, multiplying to plan a trip.",["g3two","g4multistep"]),
  T("tick","Tick-Tick-Tick","Ch 4","⏰","Clock time, 24-hour time, calendar and time intervals.",mix(X.time24, X.calendar, useGen(["g3elapsed"]))),
  T("world","The Way The World Looks","Ch 5","🗺️","Top views and simple maps.",mix(X.views, X.mapScale)),
  T("junk","The Junk Seller","Ch 6","₹","Money: rupees and paise; buying and selling.",X.rupees(4)),
  T("jugs","Jugs And Mugs","Ch 7","🫗","Capacity in litres and millilitres.",X.capacity),
  T("carts","Carts And Wheels","Ch 8","⭕","Circles: centre, radius and diameter.",X.circle),
  T("halves","Halves And Quarters","Ch 9","🍕","Halves, quarters and three-quarters.",X.fracShade([2,4])),
  T("pat","Play With Patterns","Ch 10","🔁","Number and shape patterns.",mix(X.growPat, X.repeatPat)),
  T("tables","Tables And Shares","Ch 11","➗","Multiplication tables and division.",["g3mult","g3div","g4div"]),
  T("heavy","How Heavy? How Light?","Ch 12","⚖️","Weighing in grams and kilograms.",X.weight),
  T("fields","Fields And Fences","Ch 13","🔲","Perimeter of fields and shapes.",["g3perim"]),
  T("charts","Smart Charts","Ch 14","📊","Tables, tallies, bar graphs and pie charts.",mix(X.tally, useGen(["g3graph"])))], "gj"),
 grade(5, "Std 5", ["Large numbers and estimation", "Factors and multiples", "Fractions and decimals", "Area, perimeter, volume and angles", "Patterns, maps and data"], [
  T("mango","Our National Fruit-Mango","Ch 1","🥭","Large numbers, place value and estimating with lakhs and thousands.",mix(X.indian, X.bigPV(1000000, true))),
  T("angles","Shapes And Angles","Ch 2","📐","Angles: right, acute and obtuse; measuring angles.",X.angleKind(false)),
  T("squares","How Many Squares","Ch 3","🟩","Area by counting squares.",["g3area"]),
  T("parts","Parts And Wholes","Ch 4","🍕","Fractions and equivalent fractions.",["g3frac","g4equiv"]),
  T("same","Does it Look The Same","Ch 5","🦋","Symmetry and turns.",mix(useGen(["g4sym"]), X.motion)),
  T("factor","Be My Multiple, I'll Be Your Factor","Ch 6","🔢","Factors, multiples and common multiples.",["g4fact"]),
  T("pat","Can You See The Pattern","Ch 7","🔁","Patterns in numbers and designs.",mix(X.growPat, useGen(["g4pattern"]))),
  T("map","Mapping Your Way","Ch 8","🗺️","Maps and scale.",X.mapScale),
  T("boxes","Boxes And Sketches","Ch 9","📦","Nets of boxes and drawing solids.",X.netsCube),
  T("dec","Tenths And Hundredths","Ch 10","💯","Decimals: tenths and hundredths, mm and cm.",["g4dec"]),
  T("area","Area and Its Boundary","Ch 11","🔲","Area and perimeter.",["g4areaper"]),
  T("charts","Smart Charts","Ch 12","📊","Tables, bar charts and pie charts.",mix(X.tally, useGen(["g3graph"]))),
  T("ways","Ways To Multiply And Divide","Ch 13","✖️","Multiplying and dividing larger numbers.",["g4mult2","g4div","g5div"]),
  T("big","How Big? How Heavy?","Ch 14","🧊","Volume and weight.",mix(useGen(["g5vol"]), X.weight))], "gj"),
 grade(6, "Std 6", ["Knowing our numbers", "Whole numbers, integers, fractions and decimals", "Geometry and mensuration", "Algebra, ratio and proportion", "Data handling and symmetry"], [
  T("indian","Knowing Our Numbers: Indian and International","Ch 1","🔢","Lakhs and crores vs millions; commas; estimation.",X.indian),
  T("roman","Knowing Our Numbers: Roman Numerals","Ch 1","🏛️","I, V, X, L, C and the rules for writing them.",X.roman),
  T("cmp","Knowing Our Numbers: Comparing Large Numbers","Ch 1","⚖️","Compare and order numbers.",X.cmpBig(10000000)),
  T("whole","Whole Numbers","Ch 2","0️⃣","Successor, predecessor, number line and properties.",X.wholeNum),
  T("play","Playing With Numbers: Divisibility","Ch 3","🧩","Tests for divisibility by 2, 3, 4, 5, 6, 9 and 10.",X.divisible),
  T("hcf","Playing With Numbers: HCF and LCM","Ch 3","🔢","Prime factorization, HCF and LCM.",["g6gcf","g5prime","g4fact"]),
  T("geo","Basic Geometrical Ideas","Ch 4","📐","Points, lines, segments, rays, curves, polygons and circles.",mix(useGen(["g4lines"]), X.circle)),
  T("shapes","Understanding Elementary Shapes","Ch 5","🔺","Angles, triangles, quadrilaterals and solids.",mix(X.angleKind(true), X.triAngle, X.solids)),
  T("int","Integers","Ch 6","➕","Negative numbers, number line, adding and subtracting integers.",mix(useGen(["g6int"]), X.intOps)),
  T("frac","Fractions","Ch 7","🍕","Proper, improper and mixed fractions; equivalent fractions; adding and subtracting.",mix(X.mixedImp, useGen(["g4equiv","g5fadd"]))),
  T("dec","Decimals","Ch 8","💯","Tenths and hundredths; money, length and weight in decimals.",mix(useGen(["g4dec","g5dadd"]), X.rupees(4))),
  T("data","Data Handling","Ch 9","📊","Tally, pictographs and bar graphs.",mix(X.tally, useGen(["g3graph"]))),
  T("mens","Mensuration","Ch 10","🔲","Perimeter and area of rectangles and squares.",["g4areaper","g3perim"]),
  T("alg","Algebra","Ch 11","❓","Variables, expressions and simple equations.",mix(useGen(["g6write","g6eval"]), X.oneStepEq)),
  T("ratio","Ratio and Proportion","Ch 12","⚖️","Ratios, proportions and the unitary method.",["g6ratio","g6rate"]),
  T("sym","Symmetry","Ch 13","🦋","Lines of symmetry and reflection.",mix(useGen(["g4sym"]), X.geoTools)),
  T("pg","Practical Geometry","Ch 14","🧭","Ruler and compass: circles, perpendiculars and angles.",X.geoTools)], "gj")
];

/* ---------- regions and screens ---------- */
const REGIONS = [
 { id:"ca", name:"California", emoji:"🌉", color:"#F08A24", std:"California Common Core + CA additions", grades:CA, store:"mathlib-v1" },
 { id:"nm", name:"New Mexico", emoji:"🌵", color:"#E2574C", std:"Common Core State Standards (New Mexico)", grades:nmGrades(), store:"mathlib-nm" },
 { id:"tx", name:"Texas", emoji:"⭐", color:"#3B7DD8", std:"Texas Essential Knowledge and Skills (TEKS)", grades:TX, store:"mathlib-tx" },
 { id:"fl", name:"Florida", emoji:"🌴", color:"#2FA36B", std:"Florida B.E.S.T. Standards", grades:FL, store:"mathlib-fl" },
 { id:"bc", name:"Vancouver, BC", emoji:"🍁", color:"#C0392B", std:"British Columbia Mathematics curriculum", grades:BC, store:"mathlib-bc" },
 { id:"gj", name:"Gujarat, India", emoji:"🪁", color:"#8A5CD1", std:"GSEB English medium (NCERT Math-Magic Std 1–5, Mathematics Std 6)", grades:GJ, store:"mathlib-gj" }
];
window.MATH_REGIONS = REGIONS;
let REG = null;
const KEYR = "mathlib-region";
function loadDB(store){ const d = { p:{}, q:{}, t:{}, round:{} }; try { const s = JSON.parse(localStorage.getItem(store) || "null"); if (s) Object.assign(d, s); } catch(e) {} return d; }
window.save = function(){ try { localStorage.setItem(REG ? REG.store : "mathlib-v1", JSON.stringify(DB)); } catch(e) {} };
function setRegion(id){ REG = REGIONS.find(r => r.id === id) || REGIONS[0]; GRADES.length = 0; REG.grades.forEach(g => GRADES.push(g)); DB = loadDB(REG.store); try { localStorage.setItem(KEYR, REG.id); } catch(e) {} }

const css = document.createElement("style");
css.textContent = `.regbtn{display:inline-flex;align-items:center;gap:8px;margin-top:12px;font:800 15px/1 var(--f);background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:999px;padding:8px 14px;cursor:pointer;box-shadow:0 3px 0 var(--ink)}
.regbtn:active{transform:translateY(2px);box-shadow:0 1px 0 var(--ink)}
#region .book .gs{min-height:2.6em}`;
document.head.appendChild(css);
const sec = document.createElement("section"); sec.className = "scr"; sec.id = "region"; document.querySelector("main").appendChild(sec);

function renderRegion(){ let shelves = ""; for (let s = 0; s < 2; s++) { shelves += `<div class="shelf">`; REGIONS.slice(s*3, s*3 + 3).forEach(r => { const db = loadDB(r.store); const done = Object.values(db.p).reduce((a, x) => a + ((x && x.ok) || []).length, 0);
    shelves += `<button class="book" style="--bc:${r.color}" data-r="${r.id}" aria-label="${r.name}"><span class="em">${r.emoji}</span><span class="gt">${r.name}</span><span class="gs">${esc(r.std)}</span><span class="bp">${done ? done + " practice problems solved" : "Grades 1–6"}</span></button>`; }); shelves += `</div>`; }
  $("#region").innerHTML = `<div class="pad"><div class="hero"><h1>The <span>Math</span> Library</h1><p>Where do you go to school? Pick your place, and the grade notebooks follow that place's own math standards, topic by topic.</p></div><div class="case">${shelves}<div style="height:18px"></div></div>
  <div class="note"><b>Every place</b> has grades 1–6 with every topic its standards list. Each topic has <b>20 practice problems</b> with a 3-step <b>“I need help”</b> button, <b>3 quizzes</b>, and each grade has <b>10 tests</b> plus <b>Tutor Mode</b>. Progress is saved separately for each place.</div></div>`;
  $$("#region .book").forEach(b => b.onclick = () => { sfx.tap(); setRegion(b.dataset.r); renderHome(); });
  NAV.scr = "region"; show("region"); }

const origHome = window.renderHome;
window.renderHome = function(){ origHome();
  const p = $("#home .hero p"); if (p && REG) p.innerHTML = REG.id === "ca" ? p.innerHTML : `Practice, quizzes and tests for ${REG.id === "gj" ? "Std" : "grades"} 1–6, built on <b>${esc(REG.std)}</b>, topic by topic, and the way math is taught in class today.`;
  const hero = $("#home .hero"); if (hero && REG) { const b = document.createElement("button"); b.className = "regbtn"; b.innerHTML = `${REG.emoji} ${esc(REG.name)} · change place`; b.onclick = () => { sfx.tap(); renderRegion(); }; hero.appendChild(b); } };
const origBack = window.goBack;
window.goBack = function(){ if (NAV.scr === "home") { Voice.stop(); renderRegion(); return; } origBack(); };
window.WGNav = { isHome:() => NAV.scr === "region", goHome:() => window.goBack() };


/* ===================== Parent mode =====================
   Find the topic from what the family has (grade + month, or kid/teacher words),
   give the parent a 30-second panel, a clear signal, and trace back to the real gap. */
const FAM = [
 { id:"fin", re:/financ|income|budget|tax|credit|saving|spend|profit|expense|bank|allowance|money sense|wants|needs/, name:"money decisions",
   plain:"Using numbers to make smart choices with money: earning, saving, spending and borrowing.", method:"Real-life stories and simple tables (income − expenses).", mistake:"Mixing up words like deposit and withdrawal, or gross and net.", say:"\"If you had this money, what would you do first? Let's check the math.\"", pre:["addsub"] },
 { id:"money", re:/coin|\bbills?\b|money|rupee|paise|dollar|\bcents?\b|making change|change and budget|loonie|junk seller/, name:"counting money",
   plain:"Knowing what each coin or note is worth and adding them up.", method:"Start with the biggest coin and count on (25, 35, 40, 41…).", mistake:"Counting coins instead of their values (3 coins ≠ 3 cents).", say:"\"Which coin is worth the most? Start there and count on.\"", pre:["count","add20"] },
 { id:"time", re:/\btimes? (to|goes|units)|\btime\b|clock|calendar|elapsed|duration|tick-tick|funday/, name:"telling time",
   plain:"Reading clocks and figuring out how much time passes.", method:"Clock faces and number lines that jump by hours, then minutes.", mistake:"Mixing up the hour hand and the minute hand.", say:"\"Find the short hand first. That's the hour.\"", pre:["count"] },
 { id:"prob", re:/probab|likel|chance/, name:"probability",
   plain:"How likely something is, from impossible to certain, and later as a fraction.", method:"Spinners, dice and bags of marbles; favourable ÷ total.", mistake:"Thinking a coin 'is due' for heads after many tails.", say:"\"How many ways can it happen? How many ways in all?\"", pre:["frac"] },
 { id:"int", re:/integer|negative|absolute|opposite|four quadrants|rational|number sets/, name:"negative numbers",
   plain:"Numbers below zero, like temperatures and owing money.", method:"Number lines and 'zero pairs' with + and − chips.", mistake:"Thinking −8 is bigger than −3.", say:"\"Which one is further left on the number line? That one is smaller.\"", pre:["addsub"] },
 { id:"ratio", re:/ratio|rate|percent|proportion|discount|unit conv/, name:"ratios and percents",
   plain:"Comparing two amounts, like 2 cups of flour for every 1 cup of sugar.", method:"Ratio tables, tape diagrams and 10-by-10 grids for percents.", mistake:"Adding instead of multiplying to make equal ratios (2:3 → 4:5 is wrong).", say:"\"What did we multiply the top by? Do the same to the bottom.\"", pre:["multfacts","frac","div"] },
 { id:"pattern", re:/pattern|expression|equation|order of op|variable|unknown|missing|equal sign|inequal|algebra|true or false|exponent|prime factor|properties|input|=/, name:"patterns and equations",
   plain:"Finding the rule and the missing number that makes both sides equal.", method:"'Balance' thinking: the = sign means both sides are the same amount.", mistake:"Thinking = means 'the answer comes next' (so 8 + □ = 10 + 2 gets 18).", say:"\"Is the left side the same amount as the right side?\"", pre:["add20","multfacts"] },
 { id:"fracops", re:/(add|subtract|multiply|divide|unlike|reciprocal|mixed|improper).*(fraction)|fraction.*(add|subtract|multiply|divide|whole number)|unit fraction|fractions as division|divide fractions|parts and wholes/, name:"fraction operations",
   plain:"Adding, subtracting, multiplying and dividing fractions.", method:"Common denominators with fraction strips and area models; 'keep, change, flip' for dividing.", mistake:"Adding the bottoms (1/2 + 1/3 = 2/5 is wrong).", say:"\"Are the pieces the same size yet? If not, make them match first.\"", pre:["frac","multfacts"] },
 { id:"frac", re:/fraction|half|halves|fourth|quarter|equal shares|eighth|thirds/, name:"fractions",
   plain:"Equal parts of a whole: the bottom number is how many parts, the top is how many you have.", method:"Fraction strips, pizza circles and number lines.", mistake:"Thinking 1/8 is bigger than 1/4 because 8 is bigger.", say:"\"If you cut a pizza into more pieces, are the pieces bigger or smaller?\"", pre:["multfacts"] },
 { id:"dec", re:/decimal|tenth|hundredth|thousandth|× and ÷ by 0/, name:"decimals",
   plain:"Another way to write tenths and hundredths, like money.", method:"Place-value charts and money ($0.25 = 25 hundredths).", mistake:"Thinking 0.25 is bigger than 0.3 because 25 > 3.", say:"\"Line up the decimal points. Compare tenths first.\"", pre:["pv","frac"] },
 { id:"div", re:/divi|sharing equally|share equally|quotient|remainder|tables and shares|can we share/, name:"division",
   plain:"Splitting into equal groups, or finding how many groups fit.", method:"Partial quotients ('big 7' or 'bus stop') and thinking of the times-table fact.", mistake:"Not knowing the matching multiplication fact, so every step is slow.", say:"\"What times 6 makes 42?\"", pre:["multfacts","addsub"] },
 { id:"multi", re:/2-digit ×|× 1-digit|multi-digit mult|multiply by a 1-digit|multiplying by one-digit|2-digit by|3-digit × 2|multiply by 10|multiples of 10|ways to multiply|powers of 10|x10|×10/, name:"multi-digit multiplication",
   plain:"Multiplying bigger numbers by breaking them into tens and ones.", method:"Area model (the 'box method'), partial products, then the standard algorithm.", mistake:"Forgetting the zero when multiplying by tens (4 × 30 = 12).", say:"\"Break it into tens and ones. What's 4 × 30? What's 4 × 7?\"", pre:["multfacts","pv"] },
 { id:"multfacts", re:/multipl|times|array|equal groups|repeated addition|how many times|counting in groups|factor|multiple|prime|be my multiple/, name:"times tables",
   plain:"Multiplication facts up to 10 × 10 (or 12 × 12).", method:"Arrays, skip counting and 'strategy facts' (doubles, ×5 then add one more group).", mistake:"Counting on fingers for every fact, so harder math gets slow and confusing.", say:"\"What fact do you know that's close? 6 × 5 = 30… so 6 × 6 is one more 6.\"", pre:["add20","count"] },
 { id:"data", re:/graph|chart|plot|data|tally|mean|median|mode|range|statistic|histogram|box plot|stem|scatter|center|spread|variab|ponytails/, name:"graphs and data",
   plain:"Reading charts and finding things like the middle (median) and average (mean).", method:"Tally charts, bar graphs and line plots, then mean/median.", mistake:"Reading the wrong scale on a bar graph (each square = 2).", say:"\"What does one square or one picture stand for?\"", pre:["addsub"] },
 { id:"area", re:/area|perimeter|volume|surface|fields and fences|how many squares|boundary|mensuration|nets|boxes/, name:"area, perimeter and volume",
   plain:"Perimeter is the distance around; area is the space inside; volume is space a 3D box holds.", method:"Counting unit squares/cubes, then formulas (length × width).", mistake:"Mixing up perimeter (add the sides) and area (multiply).", say:"\"Are we walking around the edge or covering the inside?\"", pre:["multfacts","addsub"] },
 { id:"word", re:/story|word problem|two-step|multistep|multi-step|problems|trip|birds/, name:"word problems",
   plain:"Turning a story into a number sentence.", method:"Draw it: bar models (tape diagrams) and key questions (what do we know? what do we need?).", mistake:"Grabbing the numbers and adding without reading.", say:"\"Tell me the story in your own words. Is something joining, leaving or being compared?\"", pre:["addsub"] },
 { id:"addsub", re:/within 100|within 1,000|to 1000|to 10 000|multi-digit add|add & sub|add and sub|subtract within 100|add within 100|four 2-digit|add our points|give and take|2-digit|2-digit −|estimate|mental|10 or 100|10 more|tens to/, name:"adding and subtracting bigger numbers",
   plain:"Adding and subtracting 2- and 3-digit numbers.", method:"Place-value blocks and open number lines first, then the standard algorithm with regrouping ('trading').", mistake:"Subtracting the smaller digit from the bigger one in each column (52 − 38 = 26).", say:"\"Do we have enough ones to take away? If not, trade a ten.\"", pre:["add20","pv"] },
 { id:"add20", re:/within 10|within 20|facts|make 10|make a ten|ways to make|addition|subtraction|add three|three numbers|change in quantity|equal and not/, name:"addition and subtraction facts",
   plain:"Quick facts up to 20, like 8 + 7 and 15 − 9.", method:"Make-a-ten (8 + 7 = 8 + 2 + 5), doubles, number bonds and fact families.", mistake:"Counting every fact one by one instead of using a strategy.", say:"\"How many more does 8 need to make 10?\"", pre:["count"] },
 { id:"pv", re:/place value|tens and ones|hundreds|expanded|forms|compare(?!.*length)|order(?!.*length)|rounding|round to|round off|and round|& round|numbers to|number line|thousand|lakh|knowing our|fun with numbers|shift|whole numbers|roman|digit|subitize|see it fast|benchmark/, name:"place value",
   plain:"What each digit is worth: in 352 the 5 means 50.", method:"Base-ten blocks, place-value charts and expanded form (300 + 50 + 2).", mistake:"Reading 305 as 'thirty-five' or lining digits up wrong.", say:"\"How many hundreds? How many tens? How many ones?\"", pre:["count"] },
 { id:"geo", re:/shape|angle|\blines?\b|\brays?\b|symmetr|solid|3d|2d|polygon|triangle|quadril|circle|slide|flip|turn|transform|views?\b|where to look|geometr|compose|bricks|what is long|footprints|carts|look the same|coordinate|plane|figure|quadrant/, name:"shapes and geometry",
   plain:"Naming shapes and angles and how they move or fit together.", method:"Sorting real objects, folding paper, and protractors for angles.", mistake:"Thinking a turned square isn't a square anymore.", say:"\"Count the sides and corners. Does the name change if we turn it?\"", pre:[] },
 { id:"meas", re:/measur|length|long|short|ruler|weigh|heav|mass|capacity|liquid|jug|mug|convert|unit|metric|cm|tools|temperature|step|carry|map/, name:"measurement",
   plain:"How long, how heavy or how much something holds, and changing units.", method:"Rulers starting at 0, conversion tables (1 m = 100 cm).", mistake:"Starting a ruler at 1 instead of 0, or dividing when they should multiply in conversions.", say:"\"Is the new unit bigger or smaller? So will we have more of them or fewer?\"", pre:["multfacts"] },
 { id:"count", re:/count|skip|number|how many|one to nine|ten to twenty|to 120|to 50/, name:"counting",
   plain:"Counting forward and back, and skip counting by 2s, 5s and 10s.", method:"Hundreds charts and number lines.", mistake:"Skipping or repeating numbers when crossing a ten (28, 29, 20).", say:"\"What comes after 29? We go to the next ten.\"", pre:[] }
];
const FAMBY = {}; FAM.forEach(f => FAMBY[f.id] = f);
function famsOf(c, strict){ const s = (c.title + " " + c.id.replace(/^[a-z]+\d_?/, "")).toLowerCase(); const out = FAM.filter(f => f.re.test(s)); return out.length ? out : strict ? [] : [FAMBY.pv]; }
function famOf(c){ const s = (c.title + " " + c.id.replace(/^[a-z]+\d_?/, "")).toLowerCase(); for (const f of FAM) if (f.re.test(s)) return f; return FAMBY.pv; }
/* typical teaching order within a grade, then spread over the school year */
const ORDER = ["count","pv","add20","addsub","word","money","time","multfacts","pattern","multi","div","frac","fracops","dec","meas","area","geo","data","int","ratio","prob","fin"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
function yearPlan(g){ const start = REG && REG.id === "gj" ? 5 : REG && REG.id === "bc" ? 8 : 7; const len = REG && REG.id === "gj" ? 10 : 10;
  const list = g.concepts.map((c, i) => ({ c, i, k:ORDER.indexOf(famOf(c).id) })).sort((a, b) => a.k - b.k || a.i - b.i);
  return list.map((x, j) => ({ c:x.c, month:(start + Math.floor(j * len / list.length)) % 12 })); }
/* kid and teacher words → topics */
const ALIASES = [
 [/\b(box method|area model|partial products?|lattice|standard algorithm|multi.?digit multipl)/, ["multi"]],
 [/\b(times tables?|multiplication facts?|times facts?|tables|skip count\w*|multiply|multiplication|times)\b/, ["multfacts","multi"]],
 [/\b(borrow\w*|regroup\w*|carry\w*|trading|column add\w*|column subtract\w*|stacking)\b/, ["addsub"]],
 [/\b(number bonds?|make a ten|make ten|fact famil\w*|doubles|near doubles?|counting on)\b/, ["add20"]],
 [/\b(long division|bus stop|big 7|partial quotients?|remainders?|divide|division|sharing)\b/, ["div"]],
 [/\b(keep.?change.?flip|kcf|common denominators?|lcd|butterfly|mixed numbers?|improper)\b/, ["fracops"]],
 [/\b(pemdas|bodmas|bedmas|order of operations?|parenthes\w*|brackets?)\b/, ["pattern"]],
 [/\b(pizza|half|halves|numerators?|denominators?|fractions?)\b/, ["frac","fracops"]],
 [/\b(alligator|greater than|less than|expanded form|place value|base ten|base 10|lakh|crore|rounding|round|round off)\b/, ["pv"]],
 [/\b(time|telling time|tell time|elapsed|o.?clock|clocks?|calendar|minutes?|hours?|am|pm)\b/, ["time"]],
 [/\bquarters?\b/, ["money","frac"]],
 [/\b(money|rupees?|paise|penny|pennies|nickels?|dimes?|coins?|making change|counting coins|loonie|toonie|dollars?|cents?)\b/, ["money"]],
 [/\b(tally|bar graphs?|pictographs?|picture graphs?|line plots?|mean|median|mode|average|box plots?|graphs?|charts?|data)\b/, ["data"]],
 [/\b(perimeter|area|volume|square units|cubic)\b/, ["area"]],
 [/\b(protractor|angles?|degrees|parallel|perpendicular|symmetry|polygons?|prisms?|pyramids?|cubes?|shapes?|triangles?)\b/, ["geo"]],
 [/\b(ruler|inch\w*|centimet\w*|met(er|re)s?|grams?|kilograms?|lit(re|er)s?|ounces?|pounds?|convert\w*|measur\w*)\b/, ["meas"]],
 [/\b(tape diagrams?|bar models?|word problems?|story problems?|cubes strategy)\b/, ["word"]],
 [/\b(negative|integers?|below zero|absolute value|quadrants?)\b/, ["int"]],
 [/\b(ratios?|percent\w*|unit rates?|proportions?|discounts?)\b|% off/, ["ratio"]],
 [/\b(decimals?|decimal point|tenths|hundredths)\b/, ["dec"]],
 [/\b(budgets?|tax\w*|saving\w*|income|credit|debit|banks?|allowance)\b/, ["fin"]],
 [/\b(likely|probab\w*|chance|spinners?|dice)\b/, ["prob"]],
 [/\b(equations?|variables?|unknowns?|missing numbers?|balance|algebra)\b/, ["pattern"]],
 [/\b(patterns?)\b/, ["pattern"]], [/\b(counting|count to|count by)\b/, ["count"]]
];
function search(q){ q = q.toLowerCase().trim(); if (q.length < 2) return [];
  /* the first (most specific) phrase that matches decides the topic families */
  const hit = ALIASES.find(a => a[0].test(q)); const fams = hit ? hit[1] : [];
  const STOP = /^(the|and|for|with|how|what|method|model|way|ways|math|problem|problems|kid|kids|help|learning|learn|does|doing|grade|school|homework|strategy|using|telling|tell|how|to|of|in|on|my|is)$/;
  const words = q.split(/\s+/).filter(w => w.length > 2 && !STOP.test(w));
  const wre = w => new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const out = [];
  GRADES.forEach(g => g.concepts.forEach(c => { const title = c.title.toLowerCase(); let sc = 0;
    if (fams.length) { const mine = famsOf(c, true).map(f => f.id); const i = fams.findIndex(f => mine.includes(f));
      if (i >= 0) sc = 20 - i * 4 + (mine[0] === fams[i] ? 2 : 0) + (title.includes(q) ? 3 : 0) + 3 * words.filter(w => wre(w.replace(/(ing|s)$/, "")).test(title)).length; }
    else { if (title.includes(q)) sc = 10; else { const n = words.filter(w => wre(w).test(title)).length; if (n && n === words.length) sc = 4 + n; } }
    if (sc) out.push({ g, c, sc }); }));
  return out.sort((a, b) => b.sc - a.sc || a.g.n - b.g.n).slice(0, 12); }
/* the signal: Got it / Almost / Stuck */
function signal(c){ const qs = [1,2,3].map(k => DB.q[c.id + "_" + k]).filter(v => v != null); const best = qs.length ? Math.max(...qs) : null;
  const ok = ((DB.p[c.id] || {}).ok || []).length; const help = (DB.h || {})[c.id] || 0;
  if (best != null && best >= 80) return { k:"g", icon:"✅", word:"Got it" };
  if ((best != null && best < 60) || (help >= 6 && ok < 10)) return { k:"r", icon:"🔴", word:"Stuck" };
  if (best != null || ok >= 5) return { k:"y", icon:"🟡", word:"Almost" };
  return null; }
function findPrereq(c, g){ const fam = famOf(c); const pres = fam.pre.map(id => FAMBY[id]).filter(Boolean); const cands = [];
  GRADES.filter(x => x.n <= g.n).forEach(x => x.concepts.forEach(k => { if (k === c) return; const f = famOf(k); if (pres.includes(f)) cands.push({ g:x, c:k, f }); }));
  /* prefer skills not yet mastered, nearest grade below, then same grade */
  cands.sort((a, b) => ((signal(a.c) || {}).k === "g") - ((signal(b.c) || {}).k === "g") || (a.g.n === g.n) - (b.g.n === g.n) || b.g.n - a.g.n || /fact/i.test(b.c.title) - /fact/i.test(a.c.title));
  return cands[0] || null; }
function gradeLabel(g){ return g.name; }
function openConcept(g, c){ NAV.g = g; NAV.tab = "concepts"; renderConcept(c); }
const pcss = document.createElement("style");
pcss.textContent = `.ptools{display:flex;flex-wrap:wrap;gap:12px;align-items:stretch;margin:4px 0 16px}
.srch{flex:1 1 320px;background:#fff;border:3px solid var(--ink);border-radius:16px;padding:10px 12px;box-shadow:0 4px 0 var(--ink)}
.srch input{width:100%;font:700 18px/1.2 var(--f);border:0;outline:0;background:transparent;color:var(--ink)}
.srch small{display:block;color:var(--ink2);font-size:13px;margin-top:4px}
.sres{display:grid;gap:8px;margin-top:10px}
.sres button{display:flex;gap:10px;align-items:center;text-align:left;background:#F4F8FD;border:2px solid #CBD7E8;border-radius:12px;padding:8px 10px;font:700 15px/1.2 var(--f)}
.sres button span{font-size:12px;color:var(--ink2);font-weight:600}
.month{flex:1 1 300px;background:#FFF6D6;border:3px solid var(--ink);border-radius:16px;padding:10px 12px;box-shadow:0 4px 0 var(--ink)}
.month h4{margin:0 0 6px;font:800 16px/1.2 var(--f)}
.month .chips2{display:flex;flex-wrap:wrap;gap:6px}
.month .chips2 button{background:#fff;border:2px solid var(--ink);border-radius:999px;padding:5px 10px;font:700 14px/1.1 var(--f)}
.month small{display:block;margin-top:6px;color:var(--ink2);font-size:12px}
.sig{position:absolute;right:10px;top:8px;font:800 12px/1 var(--f);background:#fff;border-radius:999px;padding:4px 8px;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.card{position:relative}
.parent{margin:14px 0;background:#FFFBEA;border:3px solid var(--ink);border-radius:18px;box-shadow:0 5px 0 var(--ink);overflow:hidden}
.parent summary{cursor:pointer;list-style:none;padding:12px 16px;font:800 18px/1.2 var(--f);display:flex;align-items:center;gap:10px}
.parent summary::-webkit-details-marker{display:none}
.parent .pb{padding:0 16px 14px;display:grid;gap:8px;font-size:16px}
.parent .pb div b{display:inline-block;min-width:150px}
.signal{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0;padding:12px 14px;border-radius:16px;border:3px solid var(--ink);font:700 16px/1.35 var(--f);background:#fff}
.signal.g{background:#E3F7EC}.signal.y{background:#FFF3C4}.signal.r{background:#FDE3E0}
.signal .big{font-size:26px}
.signal button{background:var(--ink);color:#fff;border-radius:12px;padding:8px 12px;font:800 15px/1.1 var(--f)}`;
document.head.appendChild(pcss);
function toolsHTML(g){ const now = new Date().getMonth(); const plan = g ? yearPlan(g) : null;
  let month = "";
  if (plan) { let cur = plan.filter(p => p.month === now); if (!cur.length) cur = plan.filter(p => p.month === (now + 1) % 12); if (!cur.length) cur = plan.slice(0, 3);
    month = `<div class="month"><h4>📅 Usually taught around ${MONTHS[now]}</h4><div class="chips2">${cur.map(p => `<button data-jc="${p.c.id}">${p.c.icon} ${esc(p.c.title)}</button>`).join("")}</div><small>Typical school order. Your class may be a little ahead or behind.</small></div>`; }
  return `<div class="ptools"><div class="srch"><input id="psearch" placeholder="What is your kid learning? Try “box method”, “borrowing”, “fractions”…" autocomplete="off"><small>Type the words on the homework or what your kid calls it.</small><div class="sres" id="psres"></div></div>${month}</div>`; }
function wireTools(el, g){ const inp = $("#psearch", el); if (inp) inp.oninput = () => { const res = search(inp.value); $("#psres", el).innerHTML = res.map(x => `<button data-sg="${x.g.n}" data-sc="${x.c.id}">${x.c.icon} <div>${esc(x.c.title)}<br><span>${esc(gradeLabel(x.g))} · ${esc(x.c.std)}</span></div></button>`).join("") || (inp.value.trim().length > 1 ? `<small>No match yet. Try a simpler word, like “fractions” or “time”.</small>` : "");
    $$("#psres button", el).forEach(b => b.onclick = () => { sfx.tap(); const gg = GRADES.find(x => x.n == b.dataset.sg); openConcept(gg, gg.concepts.find(c => c.id === b.dataset.sc)); }); };
  $$("[data-jc]", el).forEach(b => b.onclick = () => { sfx.tap(); openConcept(g, g.concepts.find(c => c.id === b.dataset.jc)); }); }
const origGrade = window.renderGrade;
window.renderGrade = function(g, tab){ origGrade(g, tab); const el = $("#grade"); const t = NAV.tab;
  if (t === "concepts") { const grid = $(".grid", el); if (grid) { grid.insertAdjacentHTML("beforebegin", toolsHTML(g)); wireTools(el, g); }
    $$(".card[data-c]", el).forEach(b => { const c = g.concepts.find(x => x.id === b.dataset.c); const s = c && signal(c); if (s) b.insertAdjacentHTML("beforeend", `<span class="sig">${s.icon} ${s.word}</span>`); }); } };
const homeWithTools = window.renderHome;
window.renderHome = function(){ homeWithTools(); const el = $("#home"); const cs = $(".case", el); if (cs) { cs.insertAdjacentHTML("beforebegin", toolsHTML(null)); wireTools(el, null); } };
const origConcept = window.renderConcept;
window.renderConcept = function(c){ origConcept(c); const el = $("#concept"); const g = NAV.g; const f = famOf(c); const s = signal(c);
  let sig = "";
  if (s && s.k === "g") { const i = g.concepts.indexOf(c); const nx = g.concepts[i + 1]; sig = `<div class="signal g"><span class="big">✅</span><div><b>Got it.</b> Best quiz 80% or more. ${nx ? `Next up: <b>${esc(nx.title)}</b>.` : "This grade's topics are done!"}</div>${nx ? `<button data-go="${nx.id}">Next topic →</button>` : ""}</div>`; }
  else if (s && s.k === "y") sig = `<div class="signal y"><span class="big">🟡</span><div><b>Almost.</b> Do one more round of practice with the help button, then take another quiz.</div></div>`;
  else if (s && s.k === "r") { const pr = findPrereq(c, g); sig = `<div class="signal r"><span class="big">🔴</span><div><b>Stuck.</b> ${pr ? `Kids often get stuck here because of <b>${esc(pr.f.name)}</b>. Do 10 minutes of <b>${esc(pr.c.title)}</b> (${esc(pr.g.name)}) first, then come back.` : "Go back to the practice problems and press “I need help” for the full tutor."}</div>${pr ? `<button data-pg="${pr.g.n}" data-pc="${pr.c.id}">Go to ${esc(pr.c.title)} →</button>` : ""}</div>`; }
  const pr = findPrereq(c, g);
  const panel = `<details class="parent"><summary>👪 For parents · 30-second guide</summary><div class="pb">
   <div><b>In plain words:</b> ${esc(f.plain)}</div>
   <div><b>How school teaches it:</b> ${esc(f.method)} ${esc(c.how)}</div>
   <div><b>Most common mistake:</b> ${esc(f.mistake)}</div>
   <div><b>When your kid is stuck, say:</b> ${esc(f.say)}</div>
   ${pr ? `<div><b>Needs first:</b> ${esc(pr.f.name)}, like <a href="#" data-pg="${pr.g.n}" data-pc="${pr.c.id}">${esc(pr.c.title)} (${esc(pr.g.name)})</a>.</div>` : ""}
   <div><b>Your job:</b> keep the routine (10–15 minutes), then check the signal: ✅ Got it · 🟡 Almost · 🔴 Stuck.</div></div></details>`;
  const how = $(".how", el); if (how) how.insertAdjacentHTML("afterend", sig + panel);
  $$("[data-pg]", el).forEach(b => b.onclick = e => { e.preventDefault(); sfx.tap(); const gg = GRADES.find(x => x.n == b.dataset.pg); openConcept(gg, gg.concepts.find(k => k.id === b.dataset.pc)); });
  $$("[data-go]", el).forEach(b => b.onclick = () => { sfx.tap(); renderConcept(g.concepts.find(k => k.id === b.dataset.go)); }); };
/* count help presses, so "Stuck" also notices a kid who keeps needing the tutor */
const origHelp = window.helpPress;
window.helpPress = function(){ origHelp(); if (Play.mode === "practice") { DB.h = DB.h || {}; DB.h[Play.key] = (DB.h[Play.key] || 0) + 1; save(); } };
window.MATH_PARENT = { famOf, search, signal, findPrereq, yearPlan };

let start = null; try { start = localStorage.getItem(KEYR); } catch(e) {}
const fromHash = (location.hash || "").replace("#", ""); if (REGIONS.some(r => r.id === fromHash)) start = fromHash;
if (start) { setRegion(start); renderHome(); } else { setRegion("ca"); renderRegion(); }
})();
