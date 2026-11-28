import { mountPaperArt } from './paper-art.js';
mountPaperArt();

// One act on stage; when the timer line under its label fills, the next act
// fades in. Nothing reads the scroll. The line is a CSS animation, so pausing
// it pauses the change: while keyboard focus is on stage (the stage fills
// the screen, so a hovering mouse would pause it for good), while the
// stage is off screen or the tab hidden. An arrow click stops autoplay, and
// reduced motion hides the line so its animation never ends.
const intro = document.querySelector('.theatre-intro');
const stage = intro.querySelector('.stage-window');
const sets = [...intro.querySelectorAll('.intro-scene')];
const name = document.querySelector('#scene-name');
const count = document.querySelector('#chapter-progress');
const timer = intro.querySelector('.act-timer span');
const ORDINAL = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto'];
let index = 0, focused = false, visible = true, idle = false;

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
// Must match the CSS: the last zone (.dim-all) is dark after 0.88s delay + 0.22s.
const OUT = 1150;
let swap = 0;

// Cada acto se mueve un rato al entrar y luego se queda quieto: mientras algo
// se anima, el navegador redibuja la pantalla entera 60 veces por segundo. En
// equipos modestos (ahorro de datos o poca memoria) no se mueve; los núcleos no sirven: Safari en iPhone siempre reporta pocos.
const BURST = 3500;
const lite = navigator.connection?.saveData || navigator.deviceMemory <= 4;
let settle = 0;
function stir() {
 clearTimeout(settle);
 intro.classList.toggle('theatre-settled', lite);
 if (!lite) settle = setTimeout(() => intro.classList.add('theatre-settled'), BURST);
}
function setScene() {
 stir();
 sets.forEach((set, j) => {
  const active = j === index;
  set.classList.toggle('is-active', active);
  set.inert = !active;
  set.setAttribute('aria-hidden', String(!active));
 });
}
// Between acts the lights go out zone by zone (back, middle, front), the set
// changes in the dark, and the zones come back up in reverse order.
function show(i, lights = true) {
 index = (i + sets.length) % sets.length;
 name.textContent = sets[index].dataset.name;
 count.textContent = `${ORDINAL[index]} acto`;
 // Restart the line from zero for the new act.
 timer.style.animation = 'none';
 void timer.offsetWidth;
 timer.style.animation = '';
 clearTimeout(swap);
 if (!lights || reduced.matches) { setScene(); return; }
 stage.classList.add('lights-out');
 swap = setTimeout(() => { setScene(); stage.classList.remove('lights-out'); }, OUT);
}
function pause() {
 intro.classList.toggle('theatre-paused', focused || !visible || document.hidden || idle);
 intro.classList.toggle('theatre-rest', idle);
}
// Un escenario animado cuesta unos dos tercios de un núcleo; quieto, casi nada.
// Tras 30 s sin que nadie mueva el mouse, toque,
// teclee o haga scroll, el teatro se queda quieto hasta la siguiente señal.
const REST = 30000;
let rest = 0;
function wake() {
 if (idle) { idle = false; pause(); stir(); }
 clearTimeout(rest);
 rest = setTimeout(() => { idle = true; pause(); }, REST);
}
['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll', 'touchstart'].forEach(type => addEventListener(type, wake, { passive: true }));
wake();
function step(direction) { intro.classList.add('theatre-stopped'); show(index + direction); }

timer.addEventListener('animationend', () => { if (!intro.classList.contains('theatre-stopped')) show(index + 1); });
document.querySelector('#step-prev').addEventListener('click', () => step(-1));
document.querySelector('#step-next').addEventListener('click', () => step(1));
stage.addEventListener('focusin', () => { focused = true; pause(); });
stage.addEventListener('focusout', () => { focused = false; pause(); });
new IntersectionObserver(([entry]) => {
 visible = entry.isIntersecting;
 intro.classList.toggle('theatre-away', !visible);
 pause();
}).observe(intro);
document.addEventListener('visibilitychange', pause);
document.documentElement.classList.add('js-world');
show(0, false);
