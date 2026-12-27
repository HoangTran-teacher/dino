'use strict';
/* words.js – NỘI DUNG câu hỏi của game "Cứu khủng long" (bấm thiên thạch)
   Từ vựng: big, small, beautiful, busy, noisy, quiet, country, town; cách ghép  a + adj + noun
   Mẫu câu: What’s the … like? – It’s a busy street. / It’s busy.
   Kỹ năng: Look and choose the correct answer; Put the words into the correct order
   Muốn sửa/thêm câu hỏi: chỉnh SCENES (hình + từ), OPP (từ trái nghĩa), SENT (câu sắp xếp). File index.html không cần sửa.
   (words.js phải được nạp TRƯỚC script của index.html vì index.html dùng shuf, pick, makeQuestion.) */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];

/* ---------- Hình vẽ ---------- */
const svg=b=>`<svg class="pic" viewBox="0 0 120 120" role="img" aria-hidden="true">${b}</svg>`;
const framed=(b,bg='#dff1ff')=>svg(`<defs><clipPath id="rc"><rect width="120" height="120" rx="14"/></clipPath></defs><g clip-path="url(#rc)"><rect width="120" height="120" fill="${bg}"/>${b}</g>`);
const house=(x,y,c,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="3" y="12" width="20" height="18" fill="#fff4d6" stroke="#8a6d3b" stroke-width="1.5"/><path d="M0 13L13 0L26 13Z" fill="${c}" stroke="#6b3a2a" stroke-width="1.5" stroke-linejoin="round"/><rect x="10" y="19" width="6" height="11" fill="#8a5a2b"/></g>`;
const wins=(x,y,w,h,c='#ffe27a')=>{let s='';for(let j=y+6;j<y+h-8;j+=12)for(let i=x+5;i<x+w-6;i+=9)s+=`<rect x="${i}" y="${j}" width="5" height="6" fill="${c}"/>`;return s};
const bld=(x,y,w,h,c,wc)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${wins(x,y,w,h,wc)}`;

const SCENES=[
 {adj:'busy',noun:'street',svg:framed(`${bld(0,30,30,50,'#b56576')}${bld(34,20,26,60,'#6d597a')}${bld(64,34,28,46,'#e56b6f')}${bld(94,24,26,56,'#355070')}<rect y="76" width="120" height="44" fill="#6b6f76"/><path d="M0 98H120" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><text x="4" y="96" font-size="28">🚗</text><text x="42" y="116" font-size="28">🚌</text><text x="84" y="94" font-size="28">🛵</text><text x="76" y="116" font-size="24">🚕</text><text x="22" y="76" font-size="18">🚶</text><text x="60" y="76" font-size="18">🚶</text><text x="96" y="76" font-size="18">🚶</text>`)},
 {adj:'noisy',noun:'street',svg:framed(`${bld(0,36,30,44,'#8d99ae')}${bld(34,28,26,52,'#6c7a93')}${bld(64,38,28,42,'#a0aabc')}${bld(94,30,26,50,'#7d8aa3')}<rect y="78" width="120" height="42" fill="#6b6f76"/><path d="M0 98H120" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><text x="6" y="26" font-size="26">🔊</text><text x="50" y="20" font-size="20">🎵</text><text x="82" y="26" font-size="24">📢</text><text x="10" y="102" font-size="26">🚑</text><text x="52" y="116" font-size="26">🚓</text><text x="86" y="100" font-size="24">🚒</text>`)},
 {adj:'quiet',noun:'street',svg:framed(`<rect width="120" height="80" fill="#2c3e6b"/><circle cx="14" cy="14" r="1.5" fill="#fff"/><circle cx="44" cy="26" r="1.5" fill="#fff"/><circle cx="70" cy="12" r="1.5" fill="#fff"/><circle cx="104" cy="30" r="1.5" fill="#fff"/><text x="86" y="26" font-size="22">🌙</text>${bld(0,38,30,42,'#5a6a8c','#6b7aa0')}${bld(34,30,26,50,'#4c5b7d','#ffe27a')}${bld(64,42,28,38,'#5a6a8c','#6b7aa0')}${bld(94,34,26,46,'#4c5b7d','#6b7aa0')}<rect y="78" width="120" height="42" fill="#555b66"/><path d="M0 98H120" stroke="#bbb" stroke-width="2" stroke-dasharray="10 8"/><text x="46" y="26" font-size="22">🤫</text><text x="48" y="108" font-size="20">🐈</text>`,'#2c3e6b')},
 {adj:'big',noun:'town',svg:framed(`${bld(0,52,16,60,'#8d99ae')}${bld(18,30,20,82,'#6c7a93')}${bld(40,12,24,100,'#5d6b86')}${bld(66,38,18,74,'#a0aabc')}${bld(86,22,16,90,'#7d8aa3')}${bld(104,48,16,64,'#8d99ae')}<rect y="108" width="120" height="12" fill="#5b6070"/>`)},
 {adj:'small',noun:'town',svg:framed(`<circle cx="98" cy="22" r="10" fill="#ffd24a"/><ellipse cx="60" cy="118" rx="90" ry="34" fill="#7ccf6a"/>${house(34,70,'#d9534f',.9)}${house(66,72,'#4c8bd9',.9)}<path d="M60 120L60 98" stroke="#c9b48a" stroke-width="6"/><text x="6" y="100" font-size="20">🌳</text><text x="94" y="100" font-size="20">🌳</text>`)},
 {adj:'beautiful',noun:'town',svg:framed(`<path d="M6 76A54 54 0 0 1 114 76" stroke="#ef476f" stroke-width="5" fill="none"/><path d="M13 76A47 47 0 0 1 107 76" stroke="#ffd166" stroke-width="5" fill="none"/><path d="M20 76A40 40 0 0 1 100 76" stroke="#06d6a0" stroke-width="5" fill="none"/><path d="M27 76A33 33 0 0 1 93 76" stroke="#118ab2" stroke-width="5" fill="none"/><circle cx="14" cy="16" r="9" fill="#ffd24a"/><ellipse cx="60" cy="118" rx="90" ry="30" fill="#8fd18a"/>${house(12,66,'#ff8fc0')}${house(46,60,'#ffd166')}${house(80,68,'#9b7fd1')}<text x="4" y="112" font-size="18">🌷</text><text x="32" y="114" font-size="18">🌸</text><text x="62" y="114" font-size="18">🌻</text><text x="92" y="112" font-size="18">🌷</text>`)},
 {adj:'beautiful',noun:'country',svg:framed(`<circle cx="98" cy="20" r="10" fill="#ffd24a"/><path d="M-5 76L30 34L62 76Z" fill="#8aa0b8"/><path d="M30 34L38 48L33 45L30 50L26 45L22 48Z" fill="#fff"/><path d="M40 76L86 28L130 76Z" fill="#6f86a2"/><path d="M86 28L95 44L89 41L86 46L81 41L77 44Z" fill="#fff"/><rect y="74" width="120" height="46" fill="#7ccf6a"/><ellipse cx="60" cy="98" rx="38" ry="12" fill="#5bb4e6"/><text x="4" y="108" font-size="20">🌻</text><text x="92" y="110" font-size="20">🌷</text><text x="86" y="84" font-size="22">🌳</text>`)},
 {adj:'quiet',noun:'country',svg:framed(`<circle cx="22" cy="20" r="10" fill="#ffd24a"/><rect y="64" width="120" height="56" fill="#9bd66b"/><path d="M0 84H120M0 100H120" stroke="#84c258" stroke-width="5"/><rect x="62" y="44" width="40" height="34" fill="#d9534f"/><path d="M58 46L82 24L106 46Z" fill="#8a3b34"/><rect x="74" y="56" width="16" height="22" fill="#fff4d6"/><text x="12" y="100" font-size="26">🐄</text><text x="38" y="76" font-size="26">🌳</text><text x="40" y="26" font-size="20">🤫</text>`)}
];
/* từ trái nghĩa / từ gây nhiễu */
const OPP={busy:'quiet',quiet:'noisy',noisy:'quiet',big:'small',small:'big',beautiful:'noisy'};
/* câu / cụm từ để sắp xếp (≥ 3 từ) */
const SENT=[
 'It’s a busy street.','It’s a noisy street.','It’s a quiet street.','It’s a big town.','It’s a small town.',
 'It’s a beautiful town.','It’s a beautiful country.','It’s a quiet country.',
 'What’s the street like?','What’s the town like?','What’s the country like?',
 'a big town','a small town','a busy street','a noisy street','a quiet country','a beautiful country'
];

/* ---------- Các dạng câu hỏi ---------- */
function qLook(){ /* Look and choose the correct answer – What's the … like? */
 const s=pick(SCENES),short=Math.random()<.35,L=a=>short?`It’s ${a}.`:`It’s a ${a} ${s.noun}.`,
  bad=short?`It’s a ${s.adj}.`:pick([`It’s ${s.adj} ${s.noun}.`,`It’s a ${s.noun} ${s.adj}.`]);
 return {id:`look:${s.adj}:${s.noun}:${short}`,type:'Look and choose the correct answer',kind:'choice',pic:s.svg,title:`What’s the ${s.noun} like?`,
  o:shuf([{h:L(s.adj),ok:true},{h:L(OPP[s.adj]),ok:false},{h:bad,ok:false}]),ans:L(s.adj),rv:`What’s the ${s.noun} like? (nhìn hình)`,tm:1}}
function qPhrase(){ /* Look and choose – a + adj + noun */
 const s=pick(SCENES),P=a=>`a ${a} ${s.noun}`,bad=pick([`${s.adj} a ${s.noun}`,`a ${s.noun} ${s.adj}`]);
 return {id:`phr:${s.adj}:${s.noun}`,type:'Look and choose the correct answer',kind:'choice',pic:s.svg,ctx:'a + adj + noun',title:'Choose the correct phrase.',
  o:shuf([{h:P(s.adj),ok:true},{h:P(OPP[s.adj]),ok:false},{h:bad,ok:false}]),ans:P(s.adj),rv:'Chọn cụm từ đúng (nhìn hình)',tm:1}}
function qSort(){ /* Put the words into the correct order */
 const s=pick(SENT);
 return {id:'sort:'+s,type:'Put the words into the correct order',kind:'sort',ctx:'Chạm các từ theo đúng thứ tự',units:s.split(' '),ans:s,rv:'Sắp xếp từ thành câu',tm:1.8}}
const Q_TYPES=[[qLook,4],[qPhrase,3],[qSort,4]];
function makeQuestion(){
 let r=Math.random()*Q_TYPES.reduce((s,x)=>s+x[1],0);
 for(const [f,w] of Q_TYPES){if((r-=w)<0)return f()}
 return qLook()}
