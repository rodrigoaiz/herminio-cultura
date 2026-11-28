/* Original vector paper theatre. No generated video or external runtime. */
import { child } from './paper-child.js';
// Side faces of the town building, receding by `depth` (0 = seen straight on).
const SIDE_COLORS = ['#c58f34', '#b97b2f', '#b97b2f', '#a8432f'];
export const buildingSide = (depth) => {
 const dx = -38 * depth, dy = -14 * depth;
 const face = (x, y, h) => `M${x} ${y}l${dx} ${dy}v${h}l${-dx} ${-dy}Z`;
 return [face(-146, -39, 238), face(-166, 172, 27), face(-170, -47, 23), `M-160-49l${dx} ${dy}L${dx} ${-144 + dy}L0-144Z`];
};
// Títeres de cartón y estambre en palito (raster, ver docs/assets/figuras-prompts.md); el palito sale por abajo del escenario o se esconde tras la colina. Cada una se mece por su cuenta; flip las voltea para que miren al grupo.
// long: la imagen trae el palito alargado (cinco veces el alto del niño) para que salga por abajo del escenario.
const fig = (name, x, y, w, h, kind = '', flip = false, long = false) => `<g class="cutout ${kind}${long ? ' cutout-stick' : ''}"><image href="/assets/${name}.webp" x="${x}" y="${y}" width="${w}" height="${long ? 5 * h : h}"${flip ? ` transform="translate(${2 * x + w} 0) scale(-1 1)"` : ''}/></g>`;
const wrap = (content) => `<svg viewBox="0 0 800 650" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
const plant = (x,y,s=1,color='#52755a') => `<g class="paper-piece" transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-18-90 7-150Q18-80 0 0" fill="${color}"/><path d="M0-16Q-70-28-66-84Q-12-82 0-16M2-55Q55-48 65-112Q11-118 2-55M2-92Q-37-104-30-151Q9-138 2-92" fill="${color}"/><path d="M0-10 0-111" stroke="#fbf5e8" stroke-width="1.5" fill="none" opacity=".5"/></g>`;
// Día de Muertos: papel picado colgado del mismo hilo, con borde de puntos y una flor o una calavera caladas.
const hole = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const petal = (a) => {
 const at = (r, da = 0) => [(r * Math.cos(a + da)).toFixed(1), (26 + r * Math.sin(a + da)).toFixed(1)].join(' ');
 return `M${at(5)}Q${at(11, .3)} ${at(18)}Q${at(11, -.3)} ${at(5)}Z`;
};
const flower = Array.from({ length: 8 }, (_, i) => petal(i * Math.PI / 4)).join('') + hole(0, 26, 3);
// La calavera se recorta entera; ojos, nariz y dientes quedan de papel (evenodd).
const skull = `M-13 22a13 13 0 1 1 26 0q0 8-5 10v8h-16v-8q-5-2-5-10Z${hole(-5.5, 22, 4)}${hole(5.5, 22, 4)}${hole(0, 29, 1.6)}M-4.7 34h1.4v6h-1.4ZM-.7 34h1.4v6h-1.4ZM3.3 34h1.4v6h-1.4Z`;
const dots = [...Array.from({ length: 9 }, (_, i) => hole(-32 + i * 8, 6, 1.3)), ...[14, 22, 30, 38, 46].flatMap(y => [hole(-32, y, 1.3), hole(32, y, 1.3)]), ...[0, 1, 2, 3].map(i => hole(-27.75 + i * 18.5, 57, 1.8))].join('');
// Un banderín de papel picado; también lo usa el álbum de ofrendas.
export const picadoFlag = (i, transform) => `<path transform="${transform}" fill="${['#d63384', '#ef7d22', '#1fa2c4', '#7a3fae', '#4f9e3a', '#f0b92a'][i % 6]}" fill-rule="evenodd" d="M-37 0H37V54a9.25 9.25 0 0 1-18.5 0 9.25 9.25 0 0 1-18.5 0 9.25 9.25 0 0 1-18.5 0 9.25 9.25 0 0 1-18.5 0Z${dots}${i % 2 ? skull : flower}"/>`;
const picado = Array.from({ length: 6 }, (_, i) => {
 const t = 0.08 + i * 0.168, u = 1 - t;
 const x = u * u * 130 + 2 * u * t * 430 + t * t * 765, y = u * u * 80 + 2 * u * t * 140 + t * t * 64;
 const angle = Math.atan2(2 * u * 60 + 2 * t * -76, 2 * u * 300 + 2 * t * 335) * 180 / Math.PI + [-3, 2, -2, 3, -1, 2][i];
 return picadoFlag(i, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
}).join('');
const seasonal = `<g class="season-prop"><path d="M130 80Q430 140 765 64" stroke="#68557a" stroke-width="2" fill="none"/>${picado}<g transform="translate(699 508) rotate(12)"><path d="M-34-12Q-38-51 1-52Q39-52 35-11l-9 15-1 28h-51l-1-28Z" fill="#fbf5e8"/><ellipse cx="-15" cy="-17" rx="9" ry="10" fill="#68557a"/><ellipse cx="16" cy="-17" rx="9" ry="10" fill="#68557a"/><path d="m0-1-5 8H6Z" fill="#cf503c"/><path d="M-18 18h36m-28-5v12M0 13v12m10-12v12" stroke="#68557a" stroke-width="2"/></g></g>`;
// Día de Muertos: pan de muerto con sus huesitos, sobre un plato de barro (sólo en el jardín).
const bone = (x, y) => `<path d="M0-34L${x} ${y}" stroke="#c8873f" stroke-width="7" stroke-linecap="round"/>${[1, 2].map(k => `<circle cx="${x * k / 3}" cy="${-34 + (y + 34) * k / 3}" r="5" fill="#c8873f"/>`).join('')}`;
const pan = `<g class="season-prop paper-piece" transform="translate(600 580)"><ellipse cy="18" rx="58" ry="11" fill="#8c5a3a"/><path d="M-44 14C-46-24-24-40 0-40S46-24 44 14Z" fill="#dda65e"/>${bone(-34, 8)}${bone(34, 8)}${bone(-12, 13)}${bone(12, 13)}<circle cy="-36" r="9" fill="#c8873f"/><g fill="#fbf5e8" opacity=".8">${[[-26,-6],[-6,-22],[20,-16],[30,2],[-18,6],[6,0],[-34,-2],[14,8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g></g>`;
const scenes = [
  wrap(`${plant(158,600,.85,'#729170')}${plant(752,595,1.2)}${fig('figuras/arbol',280,40,396,450,'cutout-ground')}${pan.replace('translate(600 580)','translate(250 560)')}${fig('estambre/perrito',148,445,113,66,'cutout-perrito',false,true)}${fig('estambre/jardin-observa',262,410,154,105,'',false,true)}${fig('estambre/jardin-escucha',425,355,98,165,'',false,true)}${fig('estambre/jardin-lectura',530,355,134,165,'',false,true)}${seasonal}`),
  wrap(`<g class="paper-piece building" transform="translate(395 345) rotate(-3) scale(.9)"><g class="building-side">${buildingSide(1).map((d, i) => `<path d="${d}" fill="${SIDE_COLORS[i]}"/>`).join('')}</g><path d="m-160-49 160-95 160 95Z" fill="#cf503c"/><path d="M-146-39h293v221h-293Z" fill="#eab64f"/><path d="M-170-47h341v23h-341M-166 172h332v27h-332" fill="#d5923c"/><path d="M-122-5h31v159h-31m65-159h31v159h-31M28-5h31v159H28m65-159h31v159H93" fill="#fbf5e8"/><path d="M-5 173V89q17-24 36 0v84" fill="#4b6899"/><circle cy="-86" r="21" fill="#fbf5e8"/><circle cy="-86" r="16" fill="none" stroke="#4b6899" stroke-width="2"/><path d="M0-100v3M0-75v3M-14-86h3M11-86h3" stroke="#4b6899" stroke-width="1.6" stroke-linecap="round"/><path d="M0-86v-11M0-86l4 7" stroke="#cf503c" stroke-width="2.4" stroke-linecap="round"/><circle cy="-86" r="2" fill="#cf503c"/></g><g class="paper-piece ticket" transform="translate(612 280) rotate(8) scale(.85)"><path d="M-60-95H60a10 10 0 0 0 10 10V50a10 10 0 0 0 0 20v45a10 10 0 0 0-10 10H-60a10 10 0 0 0-10-10V70a10 10 0 0 0 0-20V-85a10 10 0 0 0 10-10Z" fill="#4b6899"/><path d="M-55-80H55V45H-55Z" fill="none" stroke="#fbf5e8" stroke-width="1.5" opacity=".7"/><g fill="#fbf5e8" font-family="Manrope,sans-serif" font-weight="700" text-anchor="middle"><text y="-56" font-size="8.5" textLength="100" lengthAdjust="spacing">ADMITE UNA FAMILIA</text><text y="-8" font-size="32" font-style="italic" font-weight="600" font-family="Cormorant Garamond,Georgia,serif" fill="#eab64f">Función</text><text y="16" font-size="12" font-weight="600">sábado · 5 p. m.</text><text y="34" font-size="9" letter-spacing="1" opacity=".8">FILA 3 · 4 ASIENTOS</text><text y="98" font-size="13" letter-spacing="2">Nº 0024</text></g><path d="M-58 60h116" stroke="#fbf5e8" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/></g>${plant(754,605,.8)}`),
  wrap(`<g class="paper-piece" transform="translate(320 200) rotate(-18) scale(.85)"><path d="M-53-71h106V71H-53Z" fill="#eab64f"/><path d="M-43-71V71" stroke="#c98536" stroke-width="5"/><path d="m-23-27 21-15 28 15L-1 9Z" fill="#cf503c"/><path d="M-25 34h52M-18 46h38" stroke="#233d3a" stroke-width="3"/></g><g class="paper-piece" transform="translate(638 261) rotate(13)"><path d="M-48-68h96V68h-96Z" fill="#4b6899"/><path d="M-38-68V68" stroke="#334f77" stroke-width="5"/><circle cy="-10" r="25" fill="#fbf5e8"/><path d="m-12-8 24-20-9 38Z" fill="#cf503c"/></g>${plant(181,607,.6)}<defs><radialGradient id="fogata-luz"><stop offset="0" stop-color="#ffb35c" stop-opacity=".5"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient></defs>${fig('estambre/bosque-farol',215,335,144,165,'',false,true)}${fig('estambre/bosque-lectura',495,335,101,165,'',true,true)}<path class="paper-piece" d="M110 650Q170 515 300 505T520 500T790 520V650Z" fill="#1f2b45"/><ellipse cx="430" cy="508" rx="190" ry="46" fill="url(#fogata-luz)"/>${fig('siluetas/fogata',386,394,89,120,'cutout-ground')}${seasonal}`),
  wrap(`<g class="paper-piece" transform="translate(451 338) rotate(-7)"><path d="M-156-161h310v364h-310Z" fill="#fbf5e8"/><path d="M-133-136h264v49h-264Z" fill="#4b6899"/><text x="0" y="-104" text-anchor="middle" fill="#fbf5e8" font-size="21" font-weight="700" font-family="Manrope,sans-serif">La voz de la comunidad</text><path d="M-131-60h115V45h-115Z" fill="#a7c7b2"/><circle cx="-73" cy="-12" r="30" fill="#eab64f"/><path d="M10-52h115M10-32h115M10-12h115M10 8h83M-130 77h255M-130 99h255M-130 121h255M-130 143h194" stroke="#a5aa8d" stroke-width="5"/><path d="m120 201 34-36v36Z" fill="#dfd8bd"/></g><g class="paper-piece" transform="translate(646 204) rotate(15)"><path d="m-96 0 195-61-79 135-29-55Z" fill="#eab64f"/><path d="m-96 0 107 19 88-80L-8 49Z" fill="#f6ce75"/><path d="m11 19 9 55-28-25Z" fill="#cf503c"/></g>${child(656,418,.63,'#cf503c','#a87452','#293b31','girl')}${plant(218,612,.8)}${seasonal}`),
  // Recomienda un libro: árbol de hojas de colores, pila de libros, gato negro y una reseña que sale volando.
  wrap(`<g class="paper-piece" transform="translate(520 335) scale(1.08)"><path d="M-22 300Q-14 170-30 70Q-6 92 0 40Q8 96 30 66Q14 170 24 300Z" fill="#8c5a3a"/><path d="M-6 120Q-60 60-120 52M8 96Q70 40 128 40M-2 60Q-30 0-20-50" stroke="#8c5a3a" stroke-width="12" fill="none" stroke-linecap="round"/>${[
   [-150,40,'#cf503c'],[-110,-10,'#eab64f'],[-60,-60,'#4b6899'],[0,-90,'#9fb397'],[60,-70,'#cf503c'],[115,-30,'#fbf5e8'],[160,20,'#4b6899'],
   [-170,-20,'#9fb397'],[-120,-80,'#cf503c'],[-50,-130,'#fbf5e8'],[30,-150,'#eab64f'],[100,-120,'#9fb397'],[150,-70,'#eab64f'],
   [-80,20,'#fbf5e8'],[-20,-20,'#cf503c'],[50,-10,'#4b6899'],[100,30,'#cf503c'],[-140,90,'#4b6899'],[150,90,'#9fb397'],[-30,-190,'#cf503c'],[60,-210,'#4b6899']
  ].map(([x,y,c],i) => `<path d="M0-30Q24-6 0 30Q-24-6 0-30Z" fill="${c}" transform="translate(${x} ${y}) rotate(${(i * 47) % 140 - 70}) scale(1.25)"/>`).join('')}</g>`
   + `<g class="paper-piece" transform="translate(300 560) rotate(-2)"><path d="M-118 0h236v38h-236Z" fill="#4b6899"/><path d="M-108 6h216v26h-216Z" fill="#fbf5e8" opacity=".9"/><path d="M-100-40h206v40h-206Z" fill="#cf503c"/><path d="M-90-34h186v28h-186Z" fill="#fbf5e8" opacity=".9"/><path d="M-110-76h214v36h-214Z" fill="#5d7a55"/><path d="M-100-70h194v24h-194Z" fill="#fbf5e8" opacity=".9"/><path d="M-118 0h22v38h-22M-100-40h20V0h-20M-110-76h20v36h-20" fill="#00000022"/></g>`
   + `${child(292,262,.76,'#4b6899','#c78b65','#3a2a22','girl')}`
   + `<g class="paper-piece" transform="translate(150 150) rotate(-14)"><path d="M-62-40h124v80h-124Z" fill="#fbf5e8"/><path d="M-62-40 0 8 62-40" fill="none" stroke="#d9cbab" stroke-width="3"/><path d="M-62 40-14 0M62 40 14 0" stroke="#d9cbab" stroke-width="2"/><path d="M0 14q-12-12-12-20 0-8 7-8 5 0 5 6 0-6 5-6 7 0 7 8 0 8-12 20Z" fill="#cf503c"/></g><path d="M220 182q40 10 54 50" stroke="#fbf5e8" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" fill="none" opacity=".9"/>`
   + `<g class="paper-piece" transform="translate(655 590)"><path d="M34-6q46-30 26-92-6-20 8-26" stroke="#2a2622" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-40 30Q-46-30 0-36Q46-30 40 30Z" fill="#2a2622"/><path d="M-40-52-34-90-12-66ZM40-52 34-90 12-66Z" fill="#2a2622"/><circle cy="-52" r="40" fill="#2a2622"/><circle cx="-16" cy="-54" r="12" fill="#eab64f"/><circle cx="16" cy="-54" r="12" fill="#eab64f"/><circle cx="-14" cy="-52" r="5.5" fill="#2a2622"/><circle cx="18" cy="-52" r="5.5" fill="#2a2622"/><path d="M-4-36h8l-4 5Z" fill="#cf503c"/></g>`
   + `${plant(110,640,.7,'#5d7a55')}`)
];

export function mountPaperArt() {
 document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = scenes[Number(el.dataset.art)] || ''; });
 const back = document.querySelector('.forest-back');
 const front = document.querySelector('.forest-front');
 if (back) back.innerHTML = wrap(`${plant(60,650,2,'#354779')}${plant(235,650,2.7,'#3a4d7c')}${plant(650,650,3,'#344372')}${plant(790,650,2.4,'#27375f')}`);
 if (front) front.innerHTML = wrap(`${plant(85,650,2.8,'#273454')}${plant(720,650,3.3,'#202f50')}`);
 const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Mexico_City',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const month = Number(parts.find(p => p.type === 'month').value);
 const day = Number(parts.find(p => p.type === 'day').value);
 document.body.dataset.theme = (month === 10 && day >= 20) || (month === 11 && day <= 3) ? 'muertos' : 'base';
}
