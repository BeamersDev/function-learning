// @ts-nocheck
/* ============================================================
   engine.ts —— 从原单文件 functions.html 原样迁移（绘图 / 滑块 / 小测绑定 / KaTeX）
   只去掉了 DOM 起步代码（boot / render / buildTOC），由 React 组件接管。
   ============================================================ */
import katex from 'katex';

var ACTIVE_PLOTS = [];

function fmt(v, d){
  var p = Math.pow(10, d === undefined ? 2 : d);
  var r = Math.round(v * p) / p;
  if (Object.is(r, -0)) r = 0;
  return String(r);
}
function num(v){ return fmt(v, 2); }

/* ---------- Plot ---------- */
function Plot(canvas, o){
  this.c = canvas;
  this.ctx = canvas.getContext('2d');
  this.xmin = -5; this.xmax = 5; this.ymin = -4; this.ymax = 4;
  this.pad = 24;
  if (o) for (var k in o) this[k] = o[k];
  this.drawFn = null;
  ACTIVE_PLOTS.push(this);
  this.W = 0; this.H = 0;
  var self = this;
  if (window.ResizeObserver){
    this._ro = new ResizeObserver(function(){ self.resize(); });
    this._ro.observe(canvas.parentElement || canvas);
  } else {
    window.addEventListener('resize', function(){ self.resize(); });
  }
  this.resize();
}
Plot.prototype.resize = function(){
  var r = this.c.getBoundingClientRect();
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  if (!r.width || !r.height) return;
  this.c.width = Math.round(r.width * dpr);
  this.c.height = Math.round(r.height * dpr);
  this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  this.W = r.width; this.H = r.height;
  this.render();
};
Plot.prototype.X = function(x){ return this.pad + (x - this.xmin) / (this.xmax - this.xmin) * (this.W - 2 * this.pad); };
Plot.prototype.Y = function(y){ return this.H - this.pad - (y - this.ymin) / (this.ymax - this.ymin) * (this.H - 2 * this.pad); };
Plot.prototype.xInv = function(px){ return this.xmin + (px - this.pad) / (this.W - 2 * this.pad) * (this.xmax - this.xmin); };
Plot.prototype.yInv = function(py){ return this.ymin + (this.H - this.pad - py) / (this.H - 2 * this.pad) * (this.ymax - this.ymin); };
Plot.prototype.setDraw = function(fn){ this.drawFn = fn; this.render(); };
Plot.prototype.render = function(){
  var ctx = this.ctx;
  if (!this.W || !this.H) return;
  ctx.clearRect(0, 0, this.W, this.H);
  this.grid();
  this.axes();
  if (this.drawFn) this.drawFn(this);
};

Plot.prototype.grid = function(){
  var ctx = this.ctx, p = this.pad;
  var xs = this.xmax - this.xmin, ys = this.ymax - this.ymin;
  var step = xs > 18 ? 2 : 1;
  ctx.lineWidth = 1;
  ctx.strokeStyle = __rgba('--ink',.075);
  ctx.beginPath();
  var gx;
  for (gx = Math.ceil(this.xmin / step) * step; gx <= this.xmax; gx += step){
    var px = Math.round(this.X(gx)) + .5;
    ctx.moveTo(px, p); ctx.lineTo(px, this.H - p);
  }
  for (gx = Math.ceil(this.ymin / step) * step; gx <= this.ymax; gx += step){
    var py = Math.round(this.Y(gx)) + .5;
    ctx.moveTo(p, py); ctx.lineTo(this.W - p, py);
  }
  ctx.stroke();
};
Plot.prototype.axes = function(){
  var ctx = this.ctx, p = this.pad;
  var x0 = this.X(0), y0 = this.Y(0);
  var xs = this.xmax - this.xmin;
  var step = xs > 18 ? 2 : 1;
  ctx.strokeStyle = __rgba('--ink',.4);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(p, y0); ctx.lineTo(this.W - p, y0);
  ctx.moveTo(x0, p); ctx.lineTo(x0, this.H - p);
  ctx.stroke();
  ctx.fillStyle = __rgba('--ink',.58);
  ctx.font = '11px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  var t;
  for (t = Math.ceil(this.xmin / step) * step; t <= this.xmax; t += step){
    if (Math.abs(t) < 1e-9) continue;
    var px = this.X(t);
    if (px < p || px > this.W - p) continue;
    ctx.beginPath(); ctx.moveTo(px, y0 - 3); ctx.lineTo(px, y0 + 3); ctx.stroke();
    ctx.fillText(fmt(t, 1), px, Math.min(y0 + 6, this.H - 16));
  }
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (t = Math.ceil(this.ymin / step) * step; t <= this.ymax; t += step){
    if (Math.abs(t) < 1e-9) continue;
    var py = this.Y(t);
    if (py < p || py > this.H - p) continue;
    ctx.beginPath(); ctx.moveTo(x0 - 3, py); ctx.lineTo(x0 + 3, py); ctx.stroke();
    ctx.fillText(fmt(t, 1), Math.max(x0 - 6, 18), py);
  }
  ctx.fillStyle = __rgba('--ink',.55);
  ctx.font = 'italic 12px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillText('x', this.W - p - 6, Math.min(Math.max(y0 + 6, p), this.H - p - 14));
  ctx.fillText('y', Math.max(x0 + 6, p + 2), p - 2);
};

Plot.prototype.clip = function(){
  var ctx = this.ctx, p = this.pad;
  ctx.save();
  ctx.beginPath();
  ctx.rect(p, p, this.W - 2 * p, this.H - 2 * p);
  ctx.clip();
};
Plot.prototype.unclip = function(){ this.ctx.restore(); };

Plot.prototype.curve = function(fn, opt){
  opt = opt || {};
  var ctx = this.ctx, p = this.pad, W = this.W;
  var a = opt.a !== undefined ? opt.a : this.xmin;
  var b = opt.b !== undefined ? opt.b : this.xmax;
  ctx.save();
  this.clip();
  ctx.strokeStyle = opt.color || __c('--curve','#2f6b4f');
  ctx.lineWidth = opt.width || 2;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (opt.dash) ctx.setLineDash(opt.dash);
  ctx.beginPath();
  var started = false, prevY = null, spanY = this.ymax - this.ymin;
  var px;
  for (px = this.X(a); px <= this.X(b) + .01; px += 1){
    var x = this.xInv(px);
    var y = fn(x);
    if (y === null || y === undefined || !isFinite(y) || Math.abs(y) > spanY * 40 + 50){
      started = false; prevY = null; continue;
    }
    if (prevY !== null && Math.abs(y - prevY) > spanY * 6){ started = false; }
    var py = this.Y(y);
    if (!started){ ctx.moveTo(px, py); started = true; }
    else ctx.lineTo(px, py);
    prevY = y;
  }
  ctx.stroke();
  ctx.restore();
  ctx.setLineDash([]);
};
Plot.prototype.seg = function(x1, y1, x2, y2, opt){
  opt = opt || {};
  var ctx = this.ctx;
  ctx.save();
  this.clip();
  ctx.strokeStyle = opt.color || __rgba('--ink',.35);
  ctx.lineWidth = opt.width || 1;
  if (opt.dash) ctx.setLineDash(opt.dash);
  ctx.beginPath();
  ctx.moveTo(this.X(x1), this.Y(y1));
  ctx.lineTo(this.X(x2), this.Y(y2));
  ctx.stroke();
  ctx.restore();
  ctx.setLineDash([]);
};
Plot.prototype.line = function(fn, opt){ // full line given y = fn(x) style: fn(x0)=y0, slope
  opt = opt || {};
  var x1 = this.xmin, x2 = this.xmax;
  this.seg(x1, fn(x1), x2, fn(x2), opt);
};
Plot.prototype.dot = function(x, y, opt){
  opt = opt || {};
  var ctx = this.ctx;
  this.clip();
  ctx.beginPath();
  ctx.arc(this.X(x), this.Y(y), opt.r || 4, 0, Math.PI * 2);
  if (opt.open){
    ctx.fillStyle = __c('--paper','#eef2ec');
    ctx.fill();
    ctx.strokeStyle = opt.color || __c('--ink','#17251f');
    ctx.lineWidth = 1.8;
    ctx.stroke();
  } else {
    ctx.fillStyle = opt.color || __c('--ink','#17251f');
    ctx.fill();
  }
  this.unclip();
};
Plot.prototype.vline = function(x, opt){
  opt = opt || {};
  this.seg(x, this.ymin, x, this.ymax, { color: opt.color || __rgba('--ink',.4), dash: opt.dash || [4, 4], width: opt.width || 1 });
};
Plot.prototype.hline = function(y, opt){
  opt = opt || {};
  this.seg(this.xmin, y, this.xmax, y, { color: opt.color || __rgba('--ink',.4), dash: opt.dash || [4, 4], width: opt.width || 1 });
};
Plot.prototype.bandX = function(a, b, opt){
  opt = opt || {};
  var ctx = this.ctx;
  ctx.save();
  ctx.globalAlpha = opt.alpha || .16;
  ctx.fillStyle = opt.color || __c('--accent','#f1d84a');
  ctx.fillRect(this.X(a), this.pad, Math.max(0, this.X(b) - this.X(a)), this.H - 2 * this.pad);
  ctx.restore();
};
Plot.prototype.bandY = function(a, b, opt){
  opt = opt || {};
  var ctx = this.ctx;
  ctx.save();
  ctx.globalAlpha = opt.alpha || .16;
  ctx.fillStyle = opt.color || __c('--accent','#f1d84a');
  var y1 = this.Y(b), y2 = this.Y(a);
  ctx.fillRect(this.pad, y1, this.W - 2 * this.pad, Math.max(0, y2 - y1));
  ctx.restore();
};
Plot.prototype.rect = function(x1, y1, x2, y2, opt){
  opt = opt || {};
  var ctx = this.ctx;
  ctx.save();
  this.clip();
  ctx.fillStyle = opt.fill || __rgba('--curve',.16);
  ctx.strokeStyle = opt.stroke || __rgba('--curve',.5);
  ctx.lineWidth = opt.width || 1;
  var px = this.X(Math.min(x1, x2)), py = this.Y(Math.max(y1, y2));
  var w = Math.abs(this.X(x2) - this.X(x1)), h = Math.abs(this.Y(y1) - this.Y(y2));
  ctx.fillRect(px, py, w, h);
  ctx.strokeRect(px + .5, py + .5, w, h);
  ctx.restore();
};
Plot.prototype.text = function(x, y, str, opt){
  opt = opt || {};
  var ctx = this.ctx;
  ctx.save();
  this.clip();
  ctx.fillStyle = opt.color || __c('--ink','#17251f');
  ctx.font = (opt.italic === false ? '' : 'italic ') + (opt.size || 13) + 'px Georgia, "Times New Roman", serif';
  ctx.textAlign = opt.align || 'left';
  ctx.textBaseline = opt.baseline || 'bottom';
  ctx.fillText(str, this.X(x) + (opt.dx || 0), this.Y(y) + (opt.dy || 0));
  ctx.restore();
};
Plot.prototype.hover = function(cb){
  var self = this, c = this.c;
  function move(e){
    var r = c.getBoundingClientRect();
    var px = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    if (px < self.pad || px > self.W - self.pad) return;
    cb(self.xInv(px));
  }
  c.addEventListener('mousemove', move);
  c.addEventListener('touchmove', move, { passive: true });
};

/* ---------- widget helpers ---------- */
function buildViz(host, opts){
  host.classList.add('viz');
  host.innerHTML = '<div class="viz-frame"><canvas></canvas><div class="viz-read"></div></div><div class="viz-ctrl"></div>';
  var canvas = host.querySelector('canvas');
  var plot = new Plot(canvas, opts);
  return {
    host: host,
    canvas: canvas,
    plot: plot,
    read: host.querySelector('.viz-read'),
    ctrl: host.querySelector('.viz-ctrl')
  };
}
function sliderRow(ctrl){
  var row = document.createElement('div');
  row.className = 'sl-row';
  ctrl.appendChild(row);
  return row;
}
function addSlider(parent, o){
  var wrap = document.createElement('label');
  wrap.className = 'sl';
  wrap.innerHTML = '<span class="sl-name"></span><span class="sl-val"></span><input type="range">';
  wrap.querySelector('.sl-name').textContent = o.label;
  var val = wrap.querySelector('.sl-val');
  var input = wrap.querySelector('input');
  input.min = o.min; input.max = o.max; input.step = o.step; input.value = o.value;
  input.setAttribute('aria-label', o.label);
  function upd(){
    var v = parseFloat(input.value);
    val.textContent = o.fmt ? o.fmt(v) : num(v);
    o.onInput(v);
  }
  input.addEventListener('input', upd);
  parent.appendChild(wrap);
  o.onInput(parseFloat(input.value));
  return {
    input: input,
    set: function(v){ input.value = v; upd(); }
  };
}
function addTabs(parent, items, active, onPick){
  var bar = document.createElement('div');
  bar.className = 'tabs';
  var btns = [];
  items.forEach(function(it, i){
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = it.label;
    b.setAttribute('aria-pressed', i === active ? 'true' : 'false');
    b.addEventListener('click', function(){
      btns.forEach(function(x){ x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      onPick(it.value, i);
    });
    bar.appendChild(b);
    btns.push(b);
  });
  parent.appendChild(bar);
  return btns;
}

/* ---------- progress store (localStorage) ---------- */
var STORE_KEY = 'functions-course-progress-v1';
function loadProgress(){
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw){ var a = JSON.parse(raw); if (Array.isArray(a)) return new Set(a); }
  } catch (e) {}
  return new Set();
}
var progress = loadProgress();
function saveProgress(){
  try { localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(progress))); } catch (e) {}
}


const progressListeners = new Set();

export function onProgressChange(fn: () => void): () => void {
  progressListeners.add(fn);
  return function(){ progressListeners.delete(fn); };
}
export function markRead(id: string): void {
  if (progress.has(id)) return;
  progress.add(id);
  saveProgress();
  progressListeners.forEach(function(f){ f(); });
}
export function resetProgress(): void {
  progress.clear();
  saveProgress();
  progressListeners.forEach(function(f){ f(); });
}
export function getProgressSet(): Set<string> { return progress; }

/* ---------- element helper ---------- */
function el(tag, cls, text){
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/* ---------- section registry ---------- */
export interface SectionDef {
  id: string;
  part: string;
  title: string;
  html: string;
  init?: (root: HTMLElement) => void;
}
export const SECTIONS: SectionDef[] = [];
export function addSection(s: SectionDef): void { SECTIONS.push(s); }
export function findSection(id: string): SectionDef | null {
  for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return SECTIONS[i];
  return null;
}
export function partGroups(): { name: string; items: SectionDef[] }[] {
  var groups = [];
  var map = {};
  SECTIONS.forEach(function(s){
    if (!map[s.part]){ map[s.part] = { name: s.part, items: [] }; groups.push(map[s.part]); }
    map[s.part].items.push(s);
  });
  return groups;
}

/* ---------- katex ---------- */
export function renderTex(root: HTMLElement): void {
  var els = root.querySelectorAll('[data-tex]');
  Array.prototype.forEach.call(els, function(el){
    try {
      katex.render(el.getAttribute('data-tex'), el, {
        displayMode: el.getAttribute('data-display') !== 'inline',
        throwOnError: false
      });
    } catch (e) { console.error('tex', e); }
  });
}


/* ---------- interactive bindings (reveal / quiz) ---------- */
export function bindInteractive(root: HTMLElement): void {
  // reveal answers
  root.querySelectorAll?.('.reveal');
  Array.prototype.forEach.call(root.querySelectorAll('.reveal'), function(btn){
    btn.addEventListener('click', function(){
      var t = document.getElementById(btn.dataset.target);
      if (!t) return;
      var open = t.classList.toggle('open');
      btn.textContent = open ? '收起解答' : '查看解答';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  // quizzes
  Array.prototype.forEach.call(root.querySelectorAll('.quiz'), function(q){
    var opts = q.querySelectorAll('.opts button');
    var fb = q.querySelector('.fb');
    var explain = q.dataset.explain || '';
    opts.forEach(function(b){
      b.addEventListener('click', function(){
        var ok = b.dataset.ok === '1';
        if (ok){
          opts.forEach(function(x){
            x.disabled = true;
            if (x.dataset.ok === '1') x.classList.add('right');
          });
          fb.innerHTML = '<span class="ok">对。</span>' + explain;
        } else {
          b.classList.add('wrong');
          b.disabled = true;
          fb.innerHTML = '<span class="no">再想想。</span>';
        }
      });
    });
  });
}


/* ---------- css var helpers ---------- */
function __cv(n){try{return getComputedStyle(document.documentElement).getPropertyValue(n).trim();}catch(e){return '';}}
function __c(n,f){return __cv(n)||f;}
function __rgba(n,a){var c=__cv(n);if(!c)return 'rgba(0,0,0,'+a+')';if(c.charAt(0)==='#'){var h=c.slice(1);if(h.length===3){h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];}return 'rgba('+parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)+','+a+')';}return c;}

/* ---------- teardown between sections / theme switches ---------- */
export function disposePlots(): void {
  ACTIVE_PLOTS.forEach(function(p){
    try { if (p._ro) p._ro.disconnect(); } catch (e) {}
  });
  ACTIVE_PLOTS.length = 0;
}

/* ---------- helper exports for section content ---------- */
export { fmt, num, Plot, buildViz, sliderRow, addSlider, addTabs, __cv, __c, __rgba };
