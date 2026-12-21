// @ts-nocheck
/* ============================================================
   52 节课程内容（讲解 HTML + canvas 可视化 init + 小测），
   前 30 节从原单文件 functions.html 原样迁移，第 4 部分「超越与微积分」、第 5 部分
   「泛函分析预备」（12 节）与第 6 部分「泛函分析初步」为新写。
   ============================================================ */
import { addSection, fmt, num, buildViz, sliderRow, addSlider, addTabs, __c, __rgba } from '../engine';

/* ============================================================
   Part 1 —— 函数基础
   ============================================================ */

/* 1.1 函数的概念 */
addSection({
  id: '1-1', part: '一 · 函数基础', title: '函数的概念',
  html: `
<p>把一个数 <span class="m">x</span> 送进一台机器，它按固定规则吐出唯一的一个数 <span class="m">y</span>，这台机器就叫<strong>函数</strong>。记作 <span class="m">y = f(x)</span>，其中 <span class="m">x</span> 是输入（自变量），<span class="m">y</span> 是输出（因变量）。</p>
<div class="eq"><span class="tex" data-tex="y = f(x),\\quad x \\in D"></span> <span class="tag">D 为定义域</span></div>
<p>两个要点值得反复确认：</p>
<ul>
  <li><strong>每个输入只能对应一个输出。</strong>同一根竖线 <span class="m">x = a</span> 与图像最多交一次，这就是「竖线检验」。</li>
  <li><strong>不同的输入可以给出相同的输出。</strong><span class="m">f(x) = x²</span> 时 <span class="m">f(2) = f(−2) = 4</span>，函数并不要求「一对一」。</li>
</ul>
<p>所有输入的集合叫<strong>定义域</strong>，所有实际输出的集合叫<strong>值域</strong>。下面是一条抛物线，拖动 <span class="m">x</span> 看输入怎样决定输出。</p>
<div class="viz" data-viz="concept"></div>
<h3>用「机器」的眼光读符号</h3>
<p><span class="m">f(a)</span> 的意思是「把 <span class="m">a</span> 放进 <span class="m">f</span> 里」，不是 <span class="m">f</span> 乘 <span class="m">a</span>。同理 <span class="m">f(x + 1)</span> 是把整个 <span class="m">x + 1</span> 当作新的输入，换掉公式里每一处 <span class="m">x</span>。这是后面讨论复合函数与图像平移的基础。</p>
<div class="note"><b>别混淆：</b><span class="m">f(x)</span> 是函数值；<span class="m">f</span> 是规则本身。说「求 <span class="m">f(x)</span> 的定义域」时，问的是哪些 <span class="m">x</span> 能让这台机器正常运转。</div>
<h3>例题</h3>
<div class="example">
  <span class="label">例 1</span>
  已知 <span class="m">f(x) = x² − 2x</span>，求 <span class="m">f(3)</span> 与 <span class="m">f(a + 1)</span>。
  <br><button class="reveal" type="button" data-target="a11" aria-expanded="false">查看解答</button>
  <div class="answer" id="a11">
    <p><span class="m">f(3) = 3² − 2×3 = 9 − 6 = 3</span>。</p>
    <p><span class="m">f(a + 1) = (a + 1)² − 2(a + 1) = a² + 2a + 1 − 2a − 2 = a² − 1</span>。注意是把整个 <span class="m">a + 1</span> 代入。</p>
  </div>
</div>
<div class="quiz" data-explain="x = y² 中一个 x（比如 4）对应 y = ±2 两个输出，不满足「一个输入只有一个输出」，所以它不是 y 关于 x 的函数。">
  <p class="q"><span class="mark">小测</span>下列关系中，哪一个<strong>不是</strong> <span class="m">x</span> 的函数？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">y = x²</span></button>
    <button type="button" data-ok="1"><span class="m">x = y²</span></button>
    <button type="button" data-ok="0"><span class="m">y = √x</span>（<span class="m">x ≥ 0</span>）</button>
    <button type="button" data-ok="0"><span class="m">y = |x|</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="concept"]'), { xmin: -1.5, xmax: 4.5, ymin: -3.5, ymax: 5 });
    var p = v.plot;
    var f = function(x){ return 0.5 * x * x - 1.8 * x + 1; };
    var state = { x: 1 };
    var row = sliderRow(v.ctrl);
    var s = addSlider(row, { label: '输入 x', min: -1, max: 4, step: 0.05, value: 1, onInput: function(x){ state.x = x; draw(); } });
    function draw(){
      p.setDraw(function(){
        p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.2 });
        p.vline(state.x, { color: 'rgba(23,37,31,.45)' });
        var y = f(state.x);
        p.seg(state.x, 0, state.x, y, { color: '#a04b2c', dash: [4, 4] });
        p.seg(0, y, state.x, y, { color: '#a04b2c', dash: [4, 4] });
        p.dot(state.x, 0, { color: __c('--ink','#17251f'), r: 3 });
        p.dot(0, y, { color: __c('--ink','#17251f'), r: 3 });
        p.dot(state.x, y, { color: '#a04b2c', r: 5 });
        p.text(state.x, y, ' (x, f(x))', { color: '#a04b2c', dx: 6, dy: -8 });
        p.text(state.x, -0.35, 'x', { color: __c('--ink','#17251f'), align: 'center', dy: -10, italic: true });
        v.read.textContent = 'x = ' + num(state.x) + '   f(x) = ' + num(y);
      });
    }
    draw();
  }
});

/* 1.2 函数的表示法 */
addSection({
  id: '1-2', part: '一 · 函数基础', title: '函数的表示法',
  html: `
<p>同一个函数可以有很多种「说法」，常见的有四种：</p>
<ul>
  <li><strong>解析式</strong>：直接写公式，例如 <span class="m">f(x) = x²</span>，便于计算和求导。</li>
  <li><strong>图像</strong>：把全部点 <span class="m">(x, f(x))</span> 画出来，便于看形状、单调和极值。</li>
  <li><strong>表格</strong>：列出一批输入输出，便于查数据、找规律。</li>
  <li><strong>分段函数</strong>：不同的 <span class="m">x</span> 区间用不同的规则，是一个函数而不是几个函数。</li>
</ul>
<p>下面这个分段函数在 <span class="m">x = 0</span> 处换了规则：左边是直线 <span class="m">2x + 1</span>，右边是抛物线 <span class="m">x²</span>。拖动 <span class="m">x</span> 看它落在哪一支上。</p>
<div class="viz" data-viz="piece"></div>
<h3>注意端点</h3>
<p>分段函数在分界点处要看清楚「取不取得到」：实心点表示包含，空心圈表示不包含。写定义域时要把每一段的范围完整列出。</p>
<div class="eq"><span class="tex" data-tex="f(x) = \\begin{cases} 2x+1, &amp; x&lt;0 \\\\ x^2, &amp; x\\ge 0 \\end{cases}"></span></div>
<p>此时 <span class="m">f(−1) = −1</span>，<span class="m">f(0) = 0</span>，<span class="m">f(2) = 4</span>。这种「在 <span class="m">0</span> 处有一个缺口」的分段函数，后面讲极限和间断点时还会再用到。</p>
<div class="quiz" data-explain="f(−1) 用左支 2(−1)+1 = −1；f(2) 用右支 2² = 4；两者相加为 3。">
  <p class="q"><span class="mark">小测</span>对上面的分段函数，<span class="m">f(−1) + f(2)</span> 等于多少？</p>
  <div class="opts">
    <button type="button" data-ok="0">1</button>
    <button type="button" data-ok="1">3</button>
    <button type="button" data-ok="0">4</button>
    <button type="button" data-ok="0">5</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="piece"]'), { xmin: -3.2, xmax: 3.2, ymin: -2.5, ymax: 5.5 });
    var p = v.plot;
    var f = function(x){ return x < 0 ? 2 * x + 1 : x * x; };
    var state = { x: 1 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '输入 x', min: -2.6, max: 2.6, step: 0.05, value: 1, onInput: function(x){ state.x = x; draw(); } });
    function draw(){
      p.setDraw(function(){
        p.curve(f, { a: -3.2, b: 0, color: __c('--curve','#2f6b4f'), width: 2.2 });
        p.curve(f, { a: 0, b: 3.2, color: '#3a5f8a', width: 2.2 });
        p.dot(0, 1, { open: true, color: __c('--curve','#2f6b4f'), r: 4 });
        p.dot(0, 0, { color: '#3a5f8a', r: 4 });
        p.vline(state.x, { color: __rgba('--ink',.4) });
        var y = f(state.x);
        var c = state.x < 0 ? __c('--curve','#2f6b4f') : '#3a5f8a';
        p.seg(state.x, 0, state.x, y, { color: '#a04b2c', dash: [4, 4] });
        p.seg(0, y, state.x, y, { color: '#a04b2c', dash: [4, 4] });
        p.dot(state.x, y, { color: '#a04b2c', r: 5 });
        var branch = state.x < 0 ? '左支 2x + 1' : '右支 x²';
        v.read.textContent = 'x = ' + num(state.x) + '   f(x) = ' + num(y) + '   ' + branch;
      });
    }
    draw();
  }
});

/* 1.3 定义域与值域 */
addSection({
  id: '1-3', part: '一 · 函数基础', title: '定义域与值域',
  html: `
<p><strong>定义域</strong>是函数能接受的全部输入；<strong>值域</strong>是全部输出组成的集合。求定义域，就是检查表达式里哪些运算会「出问题」：</p>
<ul>
  <li>分母不能为 <span class="m">0</span>：<span class="m">1/(x − a)</span> 要求 <span class="m">x ≠ a</span>。</li>
  <li>偶次根号内非负：<span class="m">√(x − a)</span> 要求 <span class="m">x ≥ a</span>。</li>
  <li>对数的真数必须为正：<span class="m">ln(x − a)</span> 要求 <span class="m">x &gt; a</span>。</li>
</ul>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &\\frac{1}{x-a}:\\ x\\neq a,\\qquad \\sqrt{x-a}:\\ x\\ge a,\\\\ &\\ln(x-a):\\ x>a \\end{aligned}"></span> <span class="tag">定义域的三种限制</span></div>
<p>切换函数类型、拖动 <span class="m">a</span>，黄色带标出定义域在 <span class="m">x</span> 轴上的位置，绿色带标出值域在 <span class="m">y</span> 轴上的位置。</p>
<div class="viz" data-viz="dom"></div>
<h3>值域怎么想</h3>
<p>值域往往要结合图像或单调性来看。比如 <span class="m">y = (x − a)²</span> 的最小值是 <span class="m">0</span>，而且随着 <span class="m">|x − a|</span> 变大可以无限上升，所以值域是 <span class="m">[0, +∞)</span>；而 <span class="m">y = 1/(x − a)</span> 可以取到除 <span class="m">0</span> 以外的一切实数，值域是 <span class="m">(−∞, 0) ∪ (0, +∞)</span>。</p>
<div class="note"><b>口诀：</b>定义域看「输入限制」（横向），值域看「输出范围」（纵向）。求定义域是解不等式，求值域常常要画图或配方。</div>
<div class="example">
  <span class="label">例 2</span>
  求 <span class="m">f(x) = √(x − 1) + 1/(x − 3)</span> 的定义域。
  <br><button class="reveal" type="button" data-target="a13" aria-expanded="false">查看解答</button>
  <div class="answer" id="a13">
    <p>根号要求 <span class="m">x − 1 ≥ 0</span>，即 <span class="m">x ≥ 1</span>；分母要求 <span class="m">x − 3 ≠ 0</span>，即 <span class="m">x ≠ 3</span>。两个条件同时满足：</p>
    <p><span class="m">[1, 3) ∪ (3, +∞)</span>。注意 <span class="m">3</span> 要挖掉，写成区间时用小括号。</p>
  </div>
</div>
<div class="quiz" data-explain="真数必须严格大于 0，所以 x − a > 0，即 x > a；a 本身取不到，定义域是开区间。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = ln(x − a)</span> 的定义域是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">x ≥ a</span></button>
    <button type="button" data-ok="1"><span class="m">x &gt; a</span></button>
    <button type="button" data-ok="0"><span class="m">x ≠ a</span></button>
    <button type="button" data-ok="0"><span class="m">全体实数</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="dom"]'), { xmin: -4, xmax: 6, ymin: -4, ymax: 7 });
    var p = v.plot;
    var state = { type: 'sqrt', a: 1 };
    var tabs = addTabs(v.ctrl, [
      { label: '√(x − a)', value: 'sqrt' },
      { label: '1/(x − a)', value: 'inv' },
      { label: 'ln(x − a)', value: 'log' },
      { label: '(x − a)²', value: 'sq' }
    ], 0, function(val){ state.type = val; draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '平移 a', min: -2, max: 3, step: 0.25, value: 1, onInput: function(a){ state.a = a; draw(); } });
    function draw(){
      var a = state.a, t = state.type;
      var f, domTxt, rngTxt, domA, domB, rngA, rngB, openA, openB;
      var domOpen = false;
      if (t === 'sqrt'){ f = function(x){ return x >= a ? Math.sqrt(x - a) : NaN; }; domA = a; domB = 6; rngA = 0; rngB = 7; domTxt = 'x ≥ ' + num(a); rngTxt = 'y ≥ 0'; }
      else if (t === 'inv'){ f = function(x){ return x === a ? NaN : 1 / (x - a); }; domA = -4; domB = 6; rngA = -4; rngB = 7; domTxt = 'x ≠ ' + num(a); rngTxt = 'y ≠ 0'; }
      else if (t === 'log'){ f = function(x){ return x > a ? Math.log(x - a) : NaN; }; domA = a; domB = 6; rngA = -4; rngB = 7; domTxt = 'x > ' + num(a); rngTxt = '全体实数'; }
      else { f = function(x){ var u = x - a; return u * u; }; domA = -4; domB = 6; rngA = 0; rngB = 7; domTxt = '全体实数'; rngTxt = 'y ≥ 0'; }
      p.setDraw(function(){
        p.bandX(domA, domB, { color: __c('--accent','#f1d84a'), alpha: .26 });
        if (t === 'sqrt' || t === 'log') p.vline(a, { color: colorEdge(t), dash: t === 'log' ? [2, 3] : [], width: 1.4 });
        if (t === 'inv'){
          p.vline(a, { color: '#a04b2c', dash: [5, 4], width: 1.4 });
          p.hline(0, { color: __c('--curve','#2f6b4f'), dash: [5, 4], width: 1.4 });
        }
        if (t === 'inv'){
          p.bandY(0.02, 7, { color: __c('--curve','#2f6b4f'), alpha: .12 });
          p.bandY(-4, -0.02, { color: __c('--curve','#2f6b4f'), alpha: .12 });
        } else if (t === 'log'){
          p.bandY(-4, 7, { color: __c('--curve','#2f6b4f'), alpha: .08 });
        } else {
          p.bandY(rngA, rngB, { color: __c('--curve','#2f6b4f'), alpha: .12 });
        }
        p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.2 });
        if (t === 'sqrt' || t === 'log') p.dot(a, 0, { open: true, color: '#a04b2c', r: 4 });
        v.read.textContent = '定义域： ' + domTxt + '      值域： ' + rngTxt;
      });
    }
    function colorEdge(t){ return t === 'log' ? '#a04b2c' : __c('--ink','#17251f'); }
    draw();
  }
});

/* 1.4 单调性 */
addSection({
  id: '1-4', part: '一 · 函数基础', title: '单调性',
  html: `
<p>在区间 <span class="m">I</span> 上，若 <span class="m">x₁ &lt; x₂</span> 总有 <span class="m">f(x₁) ≤ f(x₂)</span>，称 <span class="m">f</span> 在 <span class="m">I</span> 上<strong>单调递增</strong>；若总有 <span class="m">f(x₁) ≥ f(x₂)</span>，称<strong>单调递减</strong>。直观地说：沿 <span class="m">x</span> 轴从左往右走，曲线只上不下（或只下不上）。</p>
<div class="eq"><span class="tex" data-tex="x_1 &lt; x_2 \\implies f(x_1) &lt; f(x_2)"></span> <span class="tag">严格递增</span></div>
<p>任取区间上的两点 <span class="m">a &lt; b</span>，它们连线的斜率</p>
<div class="eq"><span class="tex" data-tex="\\frac{f(b)-f(a)}{b-a}"></span> <span class="tag">平均变化率</span></div>
<p>正号意味着区间内「整体向上」，负号意味着「整体向下」。拖动 <span class="m">a</span>、<span class="m">b</span> 选一段区间，看它是不是单调的。</p>
<div class="viz" data-viz="mono"></div>
<h3>单调性常犯错的地方</h3>
<ul>
  <li>单调性是<strong>区间性质</strong>，必须说清楚「在哪个区间上」。像 <span class="m">y = 1/x</span> 在 <span class="m">(−∞, 0)</span> 和 <span class="m">(0, +∞)</span> 上都递减，但不能说它在整条定义域上递减（跨过 0 时反而跳上去）。</li>
  <li>图像有一段向上、有一段向下，就叫「非单调」，不能说「不单调」等于「没有单调区间」。</li>
</ul>
<div class="quiz" data-explain="平均变化率为负只说明 b 点比 a 点低；若区间内曲线先降后升，整体平均变化率仍可能为负，但函数并不单调递减。用导数或图像检查每一段才可靠。">
  <p class="q"><span class="mark">小测</span>若 <span class="m">f(b) &lt; f(a)</span>（<span class="m">a &lt; b</span>），能否断定 <span class="m">f</span> 在 <span class="m">[a, b]</span> 上单调递减？</p>
  <div class="opts">
    <button type="button" data-ok="0">能，因为终点比起点低</button>
    <button type="button" data-ok="1">不能，区间内可能先升后降</button>
    <button type="button" data-ok="0">能，平均变化率为负</button>
    <button type="button" data-ok="0">不能，必须 f(b) &gt; f(a) 才递减</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="mono"]'), { xmin: -3.2, xmax: 3.2, ymin: -4.5, ymax: 4.5 });
    var p = v.plot;
    var state = { type: 'cubic', a: -1.2, b: 2 };
    var tabs = addTabs(v.ctrl, [
      { label: 'x³/3 − x', value: 'cubic' },
      { label: 'x²', value: 'sq' },
      { label: 'x³', value: 'cube' }
    ], 0, function(val){ state.type = val; draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '左端点 a', min: -3, max: 3, step: 0.1, value: -1.2, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '右端点 b', min: -3, max: 3, step: 0.1, value: 2, onInput: function(x){ state.b = x; draw(); } });
    function models(){ return {
      cubic: { f: function(x){ return x * x * x / 3 - x; }, d: function(x){ return x * x - 1; } },
      sq: { f: function(x){ return x * x; }, d: function(x){ return 2 * x; } },
      cube: { f: function(x){ return x * x * x; }, d: function(x){ return 3 * x * x; } }
    }; }
    function draw(){
      var M = models()[state.type];
      var a = Math.min(state.a, state.b), b = Math.max(state.a, state.b);
      var anyPos = false, anyNeg = false;
      for (var i = 0; i <= 80; i++){ var d = M.d(a + (b - a) * i / 80); if (d > 1e-9) anyPos = true; if (d < -1e-9) anyNeg = true; }
      var slope = b > a ? (M.f(b) - M.f(a)) / (b - a) : 0;
      var verdict = anyPos && anyNeg ? '非单调' : (anyNeg ? '单调递减' : '单调递增');
      var col = anyPos && anyNeg ? '#a04b2c' : __c('--curve','#2f6b4f');
      p.setDraw(function(){
        p.bandX(a, b, { color: __c('--accent','#f1d84a'), alpha: .22 });
        p.curve(M.f, { color: __c('--ink','#17251f'), width: 1.5 });
        p.seg(a, M.f(a), b, M.f(b), { color: col, width: 2 });
        p.dot(a, M.f(a), { color: col, r: 5 });
        p.dot(b, M.f(b), { color: col, r: 5 });
        p.text(a, M.f(a), ' a', { color: col, dx: -14, dy: -6 });
        p.text(b, M.f(b), ' b', { color: col, dx: 4, dy: -6 });
        v.read.textContent = '区间 [' + num(a) + ', ' + num(b) + ']   平均变化率 ' + num(slope) + '   ' + verdict;
      });
    }
    draw();
  }
});

/* 1.5 奇偶性 */
addSection({
  id: '1-5', part: '一 · 函数基础', title: '奇偶性',
  html: `
<p>奇偶性描述图像在<strong>对称</strong>上的脾气。定义域必须关于原点对称，然后看 <span class="m">f(−x)</span> 与 <span class="m">f(x)</span> 的关系：</p>
<div class="eq"><span class="tex" data-tex="f(-x) = f(x) \\iff \\text{偶函数·图像关于 } y \\text{ 轴对称}"></span></div>
<div class="eq"><span class="tex" data-tex="f(-x) = -f(x) \\iff \\text{奇函数·图像关于原点中心对称}"></span></div>
<p>看下面 <span class="m">f(x) = a x³ + b x²</span>。把 <span class="m">b</span> 拉到 0，只剩奇次项，图像关于原点对称；把 <span class="m">a</span> 拉到 0，只剩偶次项，图像关于 <span class="m">y</span> 轴对称；两个都不为 0 时，两种对称都没有。虚线是 <span class="m">f(−x)</span> 的图像。</p>
<div class="viz" data-viz="parity"></div>
<h3>常见的奇偶函数</h3>
<ul>
  <li>偶：<span class="m">x²</span>、<span class="m">|x|</span>、<span class="m">cos x</span>、<span class="m">cosh x</span></li>
  <li>奇：<span class="m">x³</span>、<span class="m">1/x</span>、<span class="m">sin x</span>、<span class="m">tan x</span>、<span class="m">sinh x</span></li>
  <li>非奇非偶：<span class="m">x² + x</span>、<span class="m">eˣ</span>、<span class="m">ln x</span></li>
</ul>
<p>运算规律：奇 ± 奇 = 奇，偶 ± 偶 = 偶，奇 × 奇 = 偶，偶 × 偶 = 偶，奇 × 偶 = 奇。但奇 + 偶通常没有奇偶性。</p>
<div class="note"><b>先查定义域：</b>若定义域不关于原点对称（例如 <span class="m">[−1, 2]</span>），直接判「非奇非偶」，不用再算 <span class="m">f(−x)</span>。</div>
<div class="quiz" data-explain="f(−x) = (−x)² + (−x) = x² − x，既不等于 f(x) 也不等于 −f(x)，所以非奇非偶。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = x² + x</span> 是？</p>
  <div class="opts">
    <button type="button" data-ok="0">偶函数</button>
    <button type="button" data-ok="0">奇函数</button>
    <button type="button" data-ok="1">非奇非偶函数</button>
    <button type="button" data-ok="0">既是奇函数又是偶函数</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="parity"]'), { xmin: -2.6, xmax: 2.6, ymin: -4, ymax: 4 });
    var p = v.plot;
    var state = { a: 0.5, b: 0.6, x: 1.1 };
    function f(x){ return state.a * x * x * x + state.b * x * x; }
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '三次项 a', min: -1.5, max: 1.5, step: 0.1, value: 0.5, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '二次项 b', min: -1.5, max: 1.5, step: 0.1, value: 0.6, onInput: function(x){ state.b = x; draw(); } });
    addSlider(row, { label: '取样 x', min: 0.2, max: 2.2, step: 0.05, value: 1.1, onInput: function(x){ state.x = x; draw(); } });
    function draw(){
      var a = state.a, b = state.b;
      var kind = (Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9) ? '既是奇又是偶（零函数）'
        : (Math.abs(b) < 1e-9 ? '奇函数' : (Math.abs(a) < 1e-9 ? '偶函数' : '非奇非偶'));
      var x = state.x;
      p.setDraw(function(){
        if (kind === '偶函数' || kind.indexOf('零') >= 0) p.vline(0, { color: __c('--accent','#f1d84a'), width: 5, dash: [] });
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.curve(function(t){ return f(-t); }, { color: '#a04b2c', width: 1.6, dash: [5, 4] });
        if (kind === '奇函数' || kind.indexOf('零') >= 0) p.dot(0, 0, { color: __c('--ink','#17251f'), r: 4 });
        p.vline(x, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
        p.vline(-x, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
        p.dot(x, f(x), { color: __c('--curve','#2f6b4f'), r: 4.5 });
        p.dot(-x, f(-x), { color: '#a04b2c', r: 4.5 });
        v.read.textContent = 'f(x) = ' + num(f(x)) + '   f(−x) = ' + num(f(-x)) + '   ' + kind;
      });
    }
    draw();
  }
});

/* 1.6 周期性 */
addSection({
  id: '1-6', part: '一 · 函数基础', title: '周期性',
  html: `
<p>如果存在常数 <span class="m">T &gt; 0</span>，使定义域内每个 <span class="m">x</span> 都满足</p>
<div class="eq"><span class="tex" data-tex="f(x+T) = f(x)"></span> <span class="tag">T 是 f 的一个周期</span></div>
<p>就说 <span class="m">f</span> 是周期函数。图像沿 <span class="m">x</span> 轴每平移 <span class="m">T</span> 就与原来完全重合。最小的正周期叫<strong>最小正周期</strong>。</p>
<p>下面用三角波演示：周期 <span class="m">T</span> 可调，黄带标出一个完整周期。拖动 <span class="m">x</span> 比较 <span class="m">f(x)</span> 与 <span class="m">f(x + T)</span>，它们永远相等。</p>
<div class="viz" data-viz="period"></div>
<h3>不只有三角函数才周期</h3>
<p>三角波、方波、<span class="m">sin</span>、<span class="m">cos</span> 都是周期函数；常数函数也是周期函数（任何正数都是周期，但没有最小正周期）。而 <span class="m">x²</span>、<span class="m">eˣ</span> 不是周期函数。常考结论：若 <span class="m">f</span> 的周期为 <span class="m">T</span>，则 <span class="m">f(ax + b)</span> 的周期为 <span class="m">T / |a|</span>。</p>
<div class="example">
  <span class="label">例 3</span>
  已知 <span class="m">f(x) = sin(2x)</span>，求它的最小正周期；并求 <span class="m">f(x + π)</span>。
  <br><button class="reveal" type="button" data-target="a16" aria-expanded="false">查看解答</button>
  <div class="answer" id="a16">
    <p><span class="m">sin x</span> 的周期是 <span class="m">2π</span>，<span class="m">sin(2x)</span> 相当于把横轴压缩为一半，周期 <span class="m">T = 2π / 2 = π</span>。</p>
    <p>因此 <span class="m">f(x + π) = sin(2x + 2π) = sin(2x) = f(x)</span>。</p>
  </div>
</div>
<div class="quiz" data-explain="sin x 周期 2π，sin(3x) 横轴压缩为 1/3，周期是 2π/3。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = sin(3x)</span> 的最小正周期是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">2π</span></button>
    <button type="button" data-ok="0"><span class="m">π</span></button>
    <button type="button" data-ok="1"><span class="m">2π / 3</span></button>
    <button type="button" data-ok="0"><span class="m">3π</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="period"]'), { xmin: -5, xmax: 5, ymin: -2.4, ymax: 2.4 });
    var p = v.plot;
    var state = { T: 2, amp: 1.2, x: 0.7 };
    function f(x){
      var u = x / state.T;
      var s = u - Math.floor(u);
      return state.amp * (s < 0.5 ? 4 * s - 1 : 3 - 4 * s);
    }
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '周期 T（黄带）', min: 0.8, max: 3.2, step: 0.1, value: 2, onInput: function(t){ state.T = t; draw(); } });
    addSlider(row, { label: '振幅', min: 0.4, max: 2, step: 0.1, value: 1.2, onInput: function(a){ state.amp = a; draw(); } });
    addSlider(row, { label: '取样 x', min: -4, max: 4, step: 0.05, value: 0.7, onInput: function(x){ state.x = x; draw(); } });
    function draw(){
      var T = state.T, x = state.x;
      // 其中一个完整周期窗口，尽量围绕取样点
      var start = Math.floor((x - T) / T) * T;
      p.setDraw(function(){
        p.bandX(start, start + T, { color: __c('--accent','#f1d84a'), alpha: .30 });
        p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.2 });
        p.vline(start, { color: __rgba('--ink',.35), dash: [3, 4] });
        p.vline(start + T, { color: __rgba('--ink',.35), dash: [3, 4] });
        p.dot(x, f(x), { color: __c('--ink','#17251f'), r: 4.5 });
        p.dot(x + T, f(x + T), { color: __c('--curve-2','#a04b2c'), r: 4.5 });
        p.seg(x, f(x), x + T, f(x + T), { color: __rgba('--curve-2',.35), dash: [2, 4] });
        p.text(start + T / 2, -2.05, '一个周期 T', { color: __rgba('--ink',.5), align: 'center', italic: false, size: 11, dy: 0 });
        v.read.textContent = 'T = ' + num(T) + '   f(x) = ' + num(f(x)) + '   f(x + T) = ' + num(f(x + T));
      });
    }
    draw();
  }
});

/* 1.7 有界性 */
addSection({
  id: '1-7', part: '一 · 函数基础', title: '有界性',
  html: `
<p>如果存在正数 <span class="m">M</span>，使定义域内每个 <span class="m">x</span> 都满足</p>
<div class="eq"><span class="tex" data-tex="|f(x)| \\le M"></span> <span class="tag">f 有界，M 是一个上界</span></div>
<p>就说 <span class="m">f</span> 是<strong>有界函数</strong>。图像被夹在两条水平线 <span class="m">y = M</span> 和 <span class="m">y = −M</span> 之间。</p>
<p>看 <span class="m">f(x) = a x / (1 + x²)</span>。分母有 <span class="m">1 + x²</span>，不等式 <span class="m">|x| ≤ (1 + x²)/2</span> 给出 <span class="m">|f(x)| ≤ |a| / 2</span>，且等号在 <span class="m">x = ±1</span> 取到。拖动 <span class="m">M</span> 试试：如果带子太窄，曲线就会冲出边界。</p>
<div class="viz" data-viz="bound"></div>
<h3>有界与极限的关系</h3>
<p><span class="m">f(x) = 1/x</span> 在 <span class="m">(0, 1]</span> 上无界（<span class="m">x → 0⁺</span> 时冲到无穷），但在 <span class="m">[1, +∞)</span> 上有界（<span class="m">0 &lt; 1/x ≤ 1</span>）。所以讨论有界性同样要先说区间。</p>
<div class="note"><b>提醒：</b>有界不等于能取到最值。<span class="m">f(x) = x</span> 在 <span class="m">(0, 1)</span> 上有界，但既取不到最小值也取不到最大值；到数分里，闭区间上的连续函数才会保证取到最值。</div>
<div class="quiz" data-explain="无论 M 取多大，始终取 M = 1 就能夹住所有 |sin(1/x)| ≤ 1，所以它是有界的；只是 x → 0⁺ 时函数值在 ±1 之间来回振荡，没有极限。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = sin(1/x)</span> 在 <span class="m">(0, 1]</span> 上是否有界？</p>
  <div class="opts">
    <button type="button" data-ok="1">有界，|f(x)| ≤ 1</button>
    <button type="button" data-ok="0">无界，x 接近 0 时振荡到无穷</button>
    <button type="button" data-ok="0">无法判断</button>
    <button type="button" data-ok="0">只有 x ≥ 1 时才有界</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="bound"]'), { xmin: -5, xmax: 5, ymin: -2.6, ymax: 2.6 });
    var p = v.plot;
    var state = { a: 2, M: 1.2 };
    function f(x){ return state.a * x / (1 + x * x); }
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '系数 a', min: -3, max: 3, step: 0.1, value: 2, onInput: function(a){ state.a = a; draw(); } });
    addSlider(row, { label: '边界 M', min: 0.2, max: 3, step: 0.05, value: 1.2, onInput: function(m){ state.M = m; draw(); } });
    function draw(){
      var bound = Math.abs(state.a) / 2;
      var ok = state.M >= bound - 1e-9;
      p.setDraw(function(){
        p.bandY(-state.M, state.M, { color: ok ? __c('--curve','#2f6b4f') : '#a04b2c', alpha: .16 });
        p.hline(state.M, { color: ok ? __c('--curve','#2f6b4f') : '#a04b2c', dash: [6, 4], width: 1.4 });
        p.hline(-state.M, { color: ok ? __c('--curve','#2f6b4f') : '#a04b2c', dash: [6, 4], width: 1.4 });
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.dot(1, state.a / 2, { color: '#a04b2c', r: 4 });
        p.dot(-1, -state.a / 2, { color: '#a04b2c', r: 4 });
        p.hline(0, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
        v.read.textContent = '|f(x)| ≤ |a|/2 = ' + num(bound) + '   M = ' + num(state.M) + '   ' + (ok ? '在带内，有界' : '冲出边界：此 M 不够');
      });
    }
    draw();
  }
});

/* 1.8 反函数与复合函数 */
addSection({
  id: '1-8', part: '一 · 函数基础', title: '反函数与复合函数',
  html: `
<p><strong>反函数</strong>把输出送回输入：若 <span class="m">y = f(x)</span> 是一一对应的，就把 <span class="m">x</span> 解出来记作 <span class="m">x = f⁻¹(y)</span>。在平面直角坐标系里，<span class="m">y = f⁻¹(x)</span> 的图像就是 <span class="m">y = f(x)</span> 关于直线 <span class="m">y = x</span> 的镜像。</p>
<p>不是每个函数都有反函数。<span class="m">y = x²</span> 在全体实数上「二对一」，需要先限制定义域到 <span class="m">x ≥ 0</span>，才得到反函数 <span class="m">y = √x</span>。下面切换两组经典的反函数对，灰色虚线是 <span class="m">y = x</span>。</p>
<div class="viz" data-viz="inv"></div>
<h3>复合函数</h3>
<p>把一个函数的输出直接喂给另一个函数，就得到<strong>复合函数</strong> <span class="m">(g ∘ f)(x) = g(f(x))</span>。例如 <span class="m">f(x) = x²</span>、<span class="m">g(x) = sin x</span>，则 <span class="m">g(f(x)) = sin(x²)</span>，而 <span class="m">f(g(x)) = (sin x)²</span>，次序不同结果不同。复合时要注意内层函数的值域必须落在外层函数的定义域里。</p>
<div class="eq"><span class="tex" data-tex="f^{-1}(f(x))=x,\\qquad (g\\circ f)(x)=g(f(x))"></span> <span class="tag">反函数与复合</span></div>
<div class="note"><b>反函数的三个性质：</b>定义域与值域互换；图像关于 <span class="m">y = x</span> 对称；<span class="m">f⁻¹(f(x)) = x</span>。严格单调函数一定有反函数。</div>
<div class="example">
  <span class="label">例 4</span>
  求 <span class="m">f(x) = 2x + 3</span> 的反函数。
  <br><button class="reveal" type="button" data-target="a18" aria-expanded="false">查看解答</button>
  <div class="answer" id="a18">
    <p>由 <span class="m">y = 2x + 3</span> 解出 <span class="m">x = (y − 3)/2</span>，交换字母得 <span class="m">f⁻¹(x) = (x − 3)/2</span>。</p>
    <p>检查：<span class="m">f(f⁻¹(x)) = 2·(x − 3)/2 + 3 = x</span>。</p>
  </div>
</div>
<div class="quiz" data-explain="y = eˣ 的值域是 (0, +∞)，所以反函数 ln x 的定义域是 (0, +∞)；y = eˣ 的值域变成反函数的定义域，两者互换。">
  <p class="q"><span class="mark">小测</span><span class="m">y = eˣ</span> 的反函数 <span class="m">y = ln x</span> 的定义域是？</p>
  <div class="opts">
    <button type="button" data-ok="0">全体实数</button>
    <button type="button" data-ok="1"><span class="m">(0, +∞)</span></button>
    <button type="button" data-ok="0"><span class="m">[0, +∞)</span></button>
    <button type="button" data-ok="0"><span class="m">(−∞, 0)</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="inv"]'), { xmin: -1.5, xmax: 6.5, ymin: -1.5, ymax: 6.5 });
    var p = v.plot;
    var state = { mode: 'sq' };
    addTabs(v.ctrl, [
      { label: 'x² (x ≥ 0) ↔ √x', value: 'sq' },
      { label: '2ˣ ↔ log₂x', value: 'exp' }
    ], 0, function(val){ state.mode = val; draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '取样 x', min: 0.2, max: 2.0, step: 0.05, value: 1.6, onInput: function(x){ state.x = x; draw(); } });
    function draw(){
      var x = state.x;
      if (state.mode === 'sq'){
        p.xmin = -0.6; p.xmax = 4.3; p.ymin = -0.6; p.ymax = 4.3;
        p.render();
        p.setDraw(function(){
          p.curve(function(t){ return t >= 0 ? t * t : NaN; }, { color: __c('--ink','#17251f'), width: 2.2 });
          p.curve(function(t){ return t >= 0 ? Math.sqrt(t) : NaN; }, { color: '#a04b2c', width: 2.2, dash: [7, 4] });
          p.curve(function(t){ return t < 0 ? t * t : NaN; }, { color: 'rgba(23,37,31,.22)', width: 1.4, dash: [3, 4] });
          p.seg(-0.6, -0.6, 4.3, 4.3, { color: __rgba('--ink',.35), dash: [4, 4] });
          var px = Math.min(x, 2.05), py = px * px;
          p.dot(px, py, { color: __c('--ink','#17251f'), r: 4.5 });
          p.dot(py, px, { color: '#a04b2c', r: 4.5 });
          p.seg(px, py, py, px, { color: 'rgba(160,75,44,.45)', dash: [3, 3] });
          v.read.textContent = 'f(' + num(px) + ') = ' + num(py) + '   f⁻¹(' + num(py) + ') = ' + num(px) + '  （关于 y = x 对称）';
        });
      } else {
        p.xmin = -2.5; p.xmax = 6; p.ymin = -2.5; p.ymax = 6;
        p.render();
        p.setDraw(function(){
          p.curve(function(t){ return Math.pow(2, t); }, { color: __c('--ink','#17251f'), width: 2.2, a: -2.5, b: 2.55 });
          p.curve(function(t){ return t > 0 ? Math.log(t) / Math.LN2 : NaN; }, { color: '#a04b2c', width: 2.2, dash: [7, 4], a: 0.02, b: 6 });
          p.hline(0, { color: 'rgba(23,37,31,.25)', dash: [2, 3] });
          p.vline(0, { color: 'rgba(23,37,31,.25)', dash: [2, 3] });
          p.seg(-2.5, -2.5, 6, 6, { color: __rgba('--ink',.35), dash: [4, 4] });
          var px = Math.min(x, 2.3);
          var py = Math.pow(2, px);
          p.dot(px, py, { color: __c('--ink','#17251f'), r: 4.5 });
          p.dot(py, px, { color: '#a04b2c', r: 4.5 });
          p.seg(px, py, py, px, { color: 'rgba(160,75,44,.45)', dash: [3, 3] });
          v.read.textContent = '2^' + num(px) + ' = ' + num(py) + '   log₂(' + num(py) + ') = ' + num(px);
        });
      }
    }
    draw();
  }
});
/* ============================================================
   Part 2 —— 初等函数族
   ============================================================ */

/* 2.1 一次函数 */
addSection({
  id: '2-1', part: '二 · 初等函数族', title: '一次函数',
  html: `
<p>形如 <span class="m">f(x) = a x + b</span>（<span class="m">a ≠ 0</span>）的函数叫一次函数，图像永远是一条直线。</p>
<div class="eq"><span class="tex" data-tex="a = \\frac{y_2-y_1}{x_2-x_1},\\qquad b = f(0)"></span></div>
<ul>
  <li><strong>a</strong> 管倾斜程度：<span class="m">a &gt; 0</span> 从左下到右上（单调递增），<span class="m">a &lt; 0</span> 从左上到右下（单调递减），<span class="m">|a|</span> 越大越陡。</li>
  <li><strong>b</strong> 管上下位置：直线与 <span class="m">y</span> 轴交于 <span class="m">(0, b)</span>。</li>
  <li>零点（与 <span class="m">x</span> 轴交点）：<span class="m">x = −b / a</span>（<span class="m">a ≠ 0</span> 时）。</li>
</ul>
<p>图上的直角三角形是「斜率三角形」：横着走 1 格，竖着走 <span class="m">a</span> 格。拖动 <span class="m">a</span>、<span class="m">b</span> 看斜率与截距怎么动。</p>
<div class="viz" data-viz="linear"></div>
<h3>两点式与点斜式</h3>
<p>已知一点 <span class="m">(x₀, y₀)</span> 和斜率 <span class="m">a</span>，直线是 <span class="m">y − y₀ = a(x − x₀)</span>；已知两点先算 <span class="m">a</span> 再代回。一次函数是最简单的「均匀变化」模型：每走一步，输出改变同样的量。</p>
<div class="quiz" data-explain="斜率 a = (7 − 3)/(2 − 0) = 2；代 (0, 3) 得 b = 3，所以 y = 2x + 3。">
  <p class="q"><span class="mark">小测</span>过点 <span class="m">(0, 3)</span> 和 <span class="m">(2, 7)</span> 的一次函数是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">y = 3x + 2</span></button>
    <button type="button" data-ok="1"><span class="m">y = 2x + 3</span></button>
    <button type="button" data-ok="0"><span class="m">y = 2x − 3</span></button>
    <button type="button" data-ok="0"><span class="m">y = 4x + 3</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="linear"]'), { xmin: -6, xmax: 6, ymin: -5, ymax: 5 });
    var p = v.plot;
    var state = { a: 1, b: 1 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '斜率 a', min: -3, max: 3, step: 0.1, value: 1, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '截距 b', min: -4, max: 4, step: 0.1, value: 1, onInput: function(x){ state.b = x; draw(); } });
    function draw(){
      var a = state.a, b = state.b;
      p.setDraw(function(){
        p.curve(function(x){ return a * x + b; }, { color: __c('--curve','#2f6b4f'), width: 2.2 });
        p.dot(0, b, { color: __c('--ink','#17251f'), r: 4.5 });
        p.text(0, b, '(0, ' + num(b) + ')', { dx: -8, dy: -6, align: 'right', italic: false, size: 12 });
        p.dot(1, b + a, { color: __c('--ink','#17251f'), r: 4.5 });
        p.text(1, b + a, '(1, ' + num(b + a) + ')', { dx: 8, dy: -8, align: 'left', italic: false, size: 12 });
        // 斜率三角形
        p.seg(0, b, 1, b, { color: '#a04b2c', dash: [4, 3], width: 1.4 });
        p.seg(1, b, 1, b + a, { color: '#a04b2c', dash: [4, 3], width: 1.4 });
        p.text(0.5, b, '1', { color: '#a04b2c', align: 'center', dy: 16, size: 12, italic: false });
        if (Math.abs(a) > 0.15) p.text(1, b + a / 2, 'a = ' + num(a), { color: __c('--curve-2','#a04b2c'), dx: 8, dy: 4, size: 12, italic: false });
        var zero = Math.abs(a) > 1e-9 ? -b / a : null;
        if (zero !== null && zero > -6 && zero < 6) p.dot(zero, 0, { color: __c('--ink','#17251f'), r: 3.5 });
        v.read.textContent = 'y = ' + num(a) + 'x ' + (b < 0 ? '− ' : '+ ') + num(Math.abs(b)) + (zero !== null && Math.abs(zero) < 6 ? '   零点 x = ' + num(zero) : '') + (a === 0 ? '   （a = 0：常函数）' : '');
      });
    }
    draw();
  }
});

/* 2.2 二次函数 */
addSection({
  id: '2-2', part: '二 · 初等函数族', title: '二次函数',
  html: `
<p>二次函数 <span class="m">f(x) = a x² + b x + c</span>（<span class="m">a ≠ 0</span>）的图像是一条抛物线。配方后能一眼看出顶点：</p>
<div class="eq"><span class="tex" data-tex="f(x) = a\\left(x+\\frac{b}{2a}\\right)^2 + \\frac{4ac-b^2}{4a}"></span></div>
<ul>
  <li><span class="m">a &gt; 0</span> 开口向上，顶点是最小值点；<span class="m">a &lt; 0</span> 开口向下，顶点是最大值点。</li>
  <li>对称轴：<span class="m">x = −b / (2a)</span>；顶点：<span class="m">(−b/2a, (4ac − b²)/4a)</span>。</li>
  <li><span class="m">c</span> 是与 <span class="m">y</span> 轴的交点；判别式 <span class="m">Δ = b² − 4ac</span> 决定与 <span class="m">x</span> 轴的交点个数。</li>
</ul>
<p>拖动三个参数，看顶点、对称轴与根怎样变化。红色虚线是对称轴，橙点是顶点。</p>
<div class="viz" data-viz="quad"></div>
<h3>判别式与零点</h3>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\Delta = b^2-4ac:\\\\ &amp;\\Delta&gt;0\\ \\text{两个不等实根};\\quad \\Delta=0\\ \\text{一个重根};\\quad \\Delta&lt;0\\ \\text{无实根} \\end{aligned}"></span></div>
<p>求根公式 <span class="m">x = (−b ± √Δ) / (2a)</span> 是配方的直接结果。实际问题里，二次函数常用于描述抛体高度、面积最值和利润最大。</p>
<div class="example">
  <span class="label">例 5</span>
  求 <span class="m">f(x) = x² − 4x + 1</span> 的顶点与最小值。
  <br><button class="reveal" type="button" data-target="a22" aria-expanded="false">查看解答</button>
  <div class="answer" id="a22">
    <p>配方：<span class="m">x² − 4x + 1 = (x − 2)² − 3</span>。所以顶点是 <span class="m">(2, −3)</span>。</p>
    <p>因为 <span class="m">a = 1 &gt; 0</span>，抛物线开口向上，最小值是 <span class="m">−3</span>（在 <span class="m">x = 2</span> 处取到）。</p>
  </div>
</div>
<div class="quiz" data-explain="Δ = (−4)² − 4·1·1 = 12 > 0，所以与 x 轴有两个不同的交点。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = x² − 4x + 1</span> 与 <span class="m">x</span> 轴有几个交点？</p>
  <div class="opts">
    <button type="button" data-ok="0">0 个</button>
    <button type="button" data-ok="0">1 个</button>
    <button type="button" data-ok="1">2 个</button>
    <button type="button" data-ok="0">无法确定</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="quad"]'), { xmin: -6, xmax: 6, ymin: -7, ymax: 9 });
    var p = v.plot;
    var state = { a: 1, b: 0, c: -2 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: 'a', min: -2, max: 2, step: 0.1, value: 1, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: 'b', min: -5, max: 5, step: 0.1, value: 0, onInput: function(x){ state.b = x; draw(); } });
    addSlider(row, { label: 'c', min: -5, max: 5, step: 0.1, value: -2, onInput: function(x){ state.c = x; draw(); } });
    function draw(){
      var a = state.a, b = state.b, c = state.c;
      var f = function(x){ return a * x * x + b * x + c; };
      var D = b * b - 4 * a * c;
      var vx = a !== 0 ? -b / (2 * a) : 0;
      var vy = a !== 0 ? (4 * a * c - b * b) / (4 * a) : c;
      p.setDraw(function(){
        if (a !== 0){
          p.vline(vx, { color: '#a04b2c', dash: [5, 4], width: 1.3 });
          p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.2 });
          p.dot(vx, vy, { color: '#a04b2c', r: 5 });
          p.dot(0, c, { color: __c('--ink','#17251f'), r: 3.5 });
          if (D >= 0){
            var r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
            p.dot(r1, 0, { color: __c('--ink','#17251f'), r: 4 });
            if (Math.abs(r1 - r2) > 1e-6) p.dot(r2, 0, { color: __c('--ink','#17251f'), r: 4 });
          }
        } else {
          p.curve(function(x){ return b * x + c; }, { color: '#a04b2c', width: 2, dash: [5, 4] });
        }
        v.read.textContent = a === 0
          ? 'a = 0：退化为一次函数 y = ' + num(b) + 'x ' + (c < 0 ? '− ' : '+ ') + num(Math.abs(c))
          : '顶点 (' + num(vx) + ', ' + num(vy) + ')   Δ = ' + num(D) + (D > 0 ? '  两个实根' : D === 0 ? '  一个重根' : '  无实根');
      });
    }
    draw();
  }
});

/* 2.3 幂函数 */
addSection({
  id: '2-3', part: '二 · 初等函数族', title: '幂函数',
  html: `
<p>幂函数 <span class="m">f(x) = x^p</span> 的全部脾气都藏在指数 <span class="m">p</span> 里。拖动 <span class="m">p</span>，同时对照几条常见的参考曲线（细虚线）：</p>
<div class="viz" data-viz="power"></div>
<ul>
  <li><span class="m">p = 1</span>：直线 <span class="m">y = x</span>。</li>
  <li><span class="m">p &gt; 1</span>：过原点，<span class="m">x &gt; 1</span> 时增长越来越快（如 <span class="m">x², x³</span>）。</li>
  <li><span class="m">0 &lt; p &lt; 1</span>：像 <span class="m">√x</span>，增长越来越慢，只在 <span class="m">x ≥ 0</span> 有实数值。</li>
  <li><span class="m">p &lt; 0</span>：双曲线型，<span class="m">x ≠ 0</span>，<span class="m">x → 0</span> 时冲向无穷，<span class="m">x → ∞</span> 时贴向 <span class="m">0</span>。</li>
</ul>
<div class="eq"><span class="tex" data-tex="f(x)=x^{m/n}=\\sqrt[n]{x^{m}}\\quad(x>0,\\ m,n\\in\\mathbb{N})"></span> <span class="tag">分数指数幂</span></div>
<h3>奇偶由分母决定</h3>
<p>当 <span class="m">p</span> 是整数时，奇偶性很明显：<span class="m">x², x⁴</span> 偶，<span class="m">x³, x⁵</span> 奇。当 <span class="m">p = m/n</span> 是分数时，要看约分后的分子分母：<span class="m">x^(2/3)</span> 是偶函数（定义域全体实数），<span class="m">x^(1/3)</span> 是奇函数，而 <span class="m">x^(1/2)</span> 只在 <span class="m">x ≥ 0</span> 有定义。在本页的图上，负数区域没有图像就是「无实数定义」。</p>
<div class="note"><b>和指数函数的区别：</b>幂函数是「底数变、指数固定」<span class="m">x^p</span>；指数函数是「底数固定、指数变」<span class="m">a^x</span>。两者在 <span class="m">x &gt; 0</span> 时增长方式可以很像，但定义域和零点完全不同。</div>
<div class="quiz" data-explain="p = −1 时 f(x) = 1/x，定义域是 x ≠ 0，x 不能为 0；而且它关于原点对称，是奇函数。">
  <p class="q"><span class="mark">小测</span>关于 <span class="m">f(x) = x⁻¹</span>，下列说法正确的是？</p>
  <div class="opts">
    <button type="button" data-ok="0">定义域是全体实数</button>
    <button type="button" data-ok="1">定义域 <span class="m">x ≠ 0</span>，是奇函数</button>
    <button type="button" data-ok="0">值域是有界的</button>
    <button type="button" data-ok="0">在 <span class="m">x = 0</span> 处等于 0</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="power"]'), { xmin: -3.2, xmax: 3.2, ymin: -5, ymax: 7 });
    var p = v.plot;
    var state = { p: 2 };
    var refs = [1, 2, 3, 0.5, -1];
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '指数 p', min: -2.5, max: 3.5, step: 0.1, value: 2, onInput: function(x){ state.p = x; draw(); } });
    function pow(x, q){
      if (x === 0) return q > 0 ? 0 : NaN;
      if (x < 0 && Math.abs(q - Math.round(q)) > 1e-9) return NaN;
      return Math.pow(x, q);
    }
    function draw(){
      var q = state.p;
      var kind = Math.abs(q) < 1e-9 ? 'p = 0：常函数 y = 1（x ≠ 0）'
        : (q === 1 ? 'p = 1：直线' : (q > 1 ? 'p > 1：加速上升' : (q > 0 ? '0 < p < 1：增速变慢，仅 x ≥ 0' : 'p < 0：双曲线型，x = 0 处断开')));
      p.setDraw(function(){
        refs.forEach(function(r){
          p.curve(function(x){ return pow(x, r); }, { color: 'rgba(23,37,31,.20)', width: 1.1, dash: [3, 4] });
        });
        p.curve(function(x){ return pow(x, q); }, { color: __c('--curve','#2f6b4f'), width: 2.3 });
        if (Math.abs(q) < 0.05){
          p.curve(function(x){ return x === 0 ? NaN : 1; }, { color: __c('--curve','#2f6b4f'), width: 2.3 });
        }
        v.read.textContent = 'p = ' + num(q) + '   ' + kind;
      });
    }
    draw();
  }
});

/* 2.4 指数函数 */
addSection({
  id: '2-4', part: '二 · 初等函数族', title: '指数函数',
  html: `
<p>指数函数 <span class="m">f(x) = a · bˣ</span>（<span class="m">b &gt; 0</span>，<span class="m">b ≠ 1</span>，<span class="m">a ≠ 0</span>）。定义域是全体实数，值域与 <span class="m">a</span> 同号：<span class="m">a &gt; 0</span> 时值域 <span class="m">(0, +∞)</span>。</p>
<ul>
  <li><span class="m">b &gt; 1</span>：单调递增，<span class="m">x → −∞</span> 时贴向 <span class="m">x</span> 轴但永远不碰；<span class="m">x → +∞</span> 时爆炸增长。</li>
  <li><span class="m">0 &lt; b &lt; 1</span>：单调递减，图像是前一种的左右镜像。</li>
  <li>所有图像都过 <span class="m">(0, a)</span>；<span class="m">y = 0</span> 是水平渐近线。</li>
</ul>
<p>特别地，<span class="m">b = e ≈ 2.718</span> 时记 <span class="m">eˣ</span>，它在后来的导数与积分里拥有最干净的性质：<span class="m">(eˣ)′ = eˣ</span>。拖动底数 <span class="m">b</span> 和系数 <span class="m">a</span>。</p>
<div class="viz" data-viz="exp"></div>
<h3>指数运算律</h3>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;b^x \\cdot b^y = b^{x+y},\\quad (b^x)^y = b^{xy},\\\\ &amp;b^{-x} = \\frac{1}{b^x},\\quad b^0 = 1 \\end{aligned}"></span></div>
<p>还有「同底比较」：<span class="m">b &gt; 1</span> 时 <span class="m">b^x</span> 递增，所以 <span class="m">b^x₁ &lt; b^x₂ ⟺ x₁ &lt; x₂</span>；<span class="m">0 &lt; b &lt; 1</span> 时不等号反向。这是解指数不等式的依据。</p>
<div class="quiz" data-explain="2ˣ 在 R 上严格递增，且 2³ = 8，所以 2ˣ > 8 等价于 x > 3。">
  <p class="q"><span class="mark">小测</span>不等式 <span class="m">2ˣ &gt; 8</span> 的解集是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">x &gt; 4</span></button>
    <button type="button" data-ok="1"><span class="m">x &gt; 3</span></button>
    <button type="button" data-ok="0"><span class="m">x &lt; 3</span></button>
    <button type="button" data-ok="0"><span class="m">x &gt; 8</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="exp"]'), { xmin: -3.5, xmax: 3.5, ymin: -1.5, ymax: 8 });
    var p = v.plot;
    var state = { a: 1, b: 2 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '底数 b', min: 0.25, max: 3, step: 0.05, value: 2, onInput: function(x){ state.b = x; draw(); } });
    addSlider(row, { label: '系数 a', min: -2, max: 2, step: 0.1, value: 1, onInput: function(x){ state.a = x; draw(); } });
    function draw(){
      var a = state.a, b = state.b;
      p.setDraw(function(){
        p.hline(0, { color: '#a04b2c', dash: [5, 4], width: 1.3 });
        p.curve(function(x){ return a * Math.pow(b, x); }, { color: __c('--curve','#2f6b4f'), width: 2.3 });
        p.curve(function(x){ return Math.pow(Math.E, x); }, { color: 'rgba(23,37,31,.22)', width: 1.1, dash: [3, 4] });
        p.dot(0, a, { color: __c('--ink','#17251f'), r: 4.5 });
        p.text(0, a, ' (0, ' + num(a) + ')', { dx: 5, dy: -6, italic: false, size: 12 });
        var kind = b > 1 ? '单调递增' : '单调递减';
        if (Math.abs(b - 1) < 1e-9) kind = 'b = 1：常函数（不满足指数函数定义）';
        v.read.textContent = 'y = ' + num(a) + ' · ' + num(b) + '^x    ' + kind + '    虚线为 e^x';
      });
    }
    draw();
  }
});

/* 2.5 对数函数 */
addSection({
  id: '2-5', part: '二 · 初等函数族', title: '对数函数',
  html: `
<p>对数函数 <span class="m">f(x) = log_b x</span> 是指数函数 <span class="m">y = bˣ</span> 的反函数，所以定义域 <span class="m">x &gt; 0</span>，值域全体实数。它「回答的是」：<span class="m">b</span> 的多少次方等于 <span class="m">x</span>？</p>
<div class="eq"><span class="tex" data-tex="\\log_b x = y \\iff b^y = x \\qquad (x>0,\\; b>0,\\; b\\ne 1)"></span></div>
<ul>
  <li><span class="m">b &gt; 1</span>：单调递增，<span class="m">x → 0⁺</span> 时掉向 <span class="m">−∞</span>（<span class="m">y</span> 轴是渐近线）。</li>
  <li><span class="m">0 &lt; b &lt; 1</span>：单调递减。</li>
  <li><span class="m">b = 10</span> 时记 <span class="m">lg x</span>；<span class="m">b = e</span> 时记 <span class="m">ln x</span>（自然对数）。</li>
</ul>
<p>图中粗线是 <span class="m">a · log_b x</span>，细虚线是它的反函数 <span class="m">bˣ / a</span>，两者关于 <span class="m">y = x</span> 对称。</p>
<div class="viz" data-viz="log"></div>
<h3>对数运算律</h3>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\log(xy) = \\log x + \\log y,\\\\ &amp;\\log\\frac{x}{y} = \\log x - \\log y,\\quad \\log(x^k) = k\\log x \\end{aligned}"></span></div>
<div class="eq"><span class="tex" data-tex="\\log_b x = \\frac{\\ln x}{\\ln b}"></span></div>
<div class="note"><b>为什么它增长慢：</b>底数越大，<span class="m">bˣ</span> 涨得越快，反过来它的反函数 <span class="m">log_b x</span> 就压得越扁。所有对数函数的图像都过 <span class="m">(1, 0)</span>，因为 <span class="m">log_b 1 = 0</span>。</div>
<div class="example">
  <span class="label">例 6</span>
  计算 <span class="m">log₂ 8 + log₂ 4</span>。
  <br><button class="reveal" type="button" data-target="a25" aria-expanded="false">查看解答</button>
  <div class="answer" id="a25">
    <p>直接算：<span class="m">log₂ 8 = 3</span>，<span class="m">log₂ 4 = 2</span>，和为 <span class="m">5</span>。</p>
    <p>用运算律验证：<span class="m">log₂ 8 + log₂ 4 = log₂(8 × 4) = log₂ 32 = 5</span>。</p>
  </div>
</div>
<div class="quiz" data-explain="log₂ 1 = 0，因为 2⁰ = 1；对数函数图像恒过 (1, 0)。">
  <p class="q"><span class="mark">小测</span><span class="m">log₂ 1</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="0">1</button>
    <button type="button" data-ok="1">0</button>
    <button type="button" data-ok="0">2</button>
    <button type="button" data-ok="0">无定义</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="log"]'), { xmin: -1.5, xmax: 6, ymin: -4, ymax: 6 });
    var p = v.plot;
    var state = { a: 1, b: 2 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '底数 b', min: 0.3, max: 4, step: 0.1, value: 2, onInput: function(x){ state.b = x; draw(); } });
    addSlider(row, { label: '系数 a', min: 0.4, max: 2, step: 0.1, value: 1, onInput: function(x){ state.a = x; draw(); } });
    function draw(){
      var a = state.a, b = state.b;
      p.setDraw(function(){
        p.vline(0, { color: '#a04b2c', dash: [5, 4], width: 1.3 });
        p.seg(-1.5, -1.5, 6, 6, { color: __rgba('--ink',.35), dash: [4, 4] });
        p.curve(function(x){ return x > 0 ? a * Math.log(x) / Math.log(b) : NaN; }, { color: __c('--curve','#2f6b4f'), width: 2.3, a: 0.01, b: 6 });
        p.curve(function(x){ return Math.pow(b, x / a); }, { color: 'rgba(23,37,31,.28)', width: 1.2, dash: [4, 4], a: -3, b: 2 });
        p.dot(1, 0, { color: __c('--ink','#17251f'), r: 4 });
        p.dot(0, 1, { color: 'rgba(23,37,31,.45)', r: 3 });
        var kind = b > 1 ? '单调递增' : '单调递减';
        if (Math.abs(b - 1) < 0.051) kind = 'b ≈ 1：无效底数';
        v.read.textContent = 'y = ' + num(a) + ' · log_' + num(b) + ' x    定义域 x > 0    ' + kind + '    恒过 (1, 0)';
      });
    }
    draw();
  }
});

/* 2.6 三角函数 */
addSection({
  id: '2-6', part: '二 · 初等函数族', title: '三角函数',
  html: `
<p>三角函数把「角度」变成「比值」，最常用的是正弦：</p>
<div class="eq"><span class="tex" data-tex="f(x) = a\\sin(bx+c)"></span></div>
<ul>
  <li><strong>振幅</strong> <span class="m">|a|</span>：值域是 <span class="m">[−|a|, |a|]</span>；<span class="m">a</span> 为负时图像上下翻转。</li>
  <li><strong>周期</strong> <span class="m">T = 2π / |b|</span>：<span class="m">b</span> 越大，横向压得越紧。</li>
  <li><strong>相位</strong>：<span class="m">c</span> 让图像左移（<span class="m">c &gt; 0</span>）或右移（<span class="m">c &lt; 0</span>），移动量 <span class="m">−c / b</span>。</li>
</ul>
<p>正弦的定义域是全体实数，值域是 <span class="m">[−|a|, |a|]</span>。黄带标出上下界，淡黄竖带标出一个完整周期。拖动三个参数看看。</p>
<div class="viz" data-viz="trig"></div>
<h3>和其余几个三角函数的关系</h3>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\tan x = \\frac{\\sin x}{\\cos x},\\quad \\sec x = \\frac{1}{\\cos x},\\\\ &amp;\\sin^2 x + \\cos^2 x = 1 \\end{aligned}"></span></div>
<div class="example">
  <span class="label">例 7</span>
  求 <span class="m">f(x) = 2 sin(3x + π)</span> 的振幅、周期和最大值。
  <br><button class="reveal" type="button" data-target="a26" aria-expanded="false">查看解答</button>
  <div class="answer" id="a26">
    <p>振幅 <span class="m">|a| = 2</span>；周期 <span class="m">T = 2π / 3</span>；相位平移 <span class="m">−π / 3</span>（左移 <span class="m">π/3</span>）。</p>
    <p>最大值 <span class="m">2</span>，在 <span class="m">3x + π = π/2 + 2kπ</span> 即 <span class="m">x = −π/6 + 2kπ/3</span> 时取到。</p>
  </div>
</div>
<div class="quiz" data-explain="周期 T = 2π/|b|，这里 b = 2，所以 T = π。振幅是 |a| = 2。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = 2 sin(2x)</span> 的振幅与周期是？</p>
  <div class="opts">
    <button type="button" data-ok="0">振幅 2，周期 2π</button>
    <button type="button" data-ok="1">振幅 2，周期 π</button>
    <button type="button" data-ok="0">振幅 1，周期 π</button>
    <button type="button" data-ok="0">振幅 2，周期 π/2</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="trig"]'), { xmin: -6.3, xmax: 6.3, ymin: -2.8, ymax: 2.8 });
    var p = v.plot;
    var state = { a: 1.2, b: 1, c: 0 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '振幅 a', min: -2.5, max: 2.5, step: 0.1, value: 1.2, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '频率 b', min: 0.5, max: 3, step: 0.1, value: 1, onInput: function(x){ state.b = x; draw(); } });
    addSlider(row, { label: '相位 c', min: -3.1, max: 3.1, step: 0.1, value: 0, onInput: function(x){ state.c = x; draw(); } });
    function draw(){
      var a = state.a, b = state.b, c = state.c;
      var T = 2 * Math.PI / Math.abs(b);
      p.setDraw(function(){
        p.bandY(-Math.abs(a), Math.abs(a), { color: __c('--curve','#2f6b4f'), alpha: .09 });
        p.hline(Math.abs(a), { color: __rgba('--curve',.5), dash: [5, 4], width: 1 });
        p.hline(-Math.abs(a), { color: __rgba('--curve',.5), dash: [5, 4], width: 1 });
        p.bandX(0, T, { color: __c('--accent','#f1d84a'), alpha: .20 });
        p.curve(function(x){ return a * Math.sin(b * x + c); }, { color: __c('--curve','#2f6b4f'), width: 2.3 });
        p.dot(0, a * Math.sin(c), { color: __c('--ink','#17251f'), r: 4 });
        v.read.textContent = '振幅 ' + num(Math.abs(a)) + '   周期 T = ' + num(T) + '   平移 ' + num(-c / b) + '   y = ' + num(a) + '·sin(' + num(b) + 'x ' + (c < 0 ? '− ' : '+ ') + num(Math.abs(c)) + ')';
      });
    }
    draw();
  }
});

/* 2.7 反三角函数 */
addSection({
  id: '2-7', part: '二 · 初等函数族', title: '反三角函数',
  html: `
<p>三角函数的周期性和对称性让它们「多对一」，不能直接取反。做法是先<strong>截取一段单调的区间</strong>，再取反函数，这就是反三角函数的主值：</p>
<ul>
  <li><strong>arcsin x</strong>：定义域 <span class="m">[−1, 1]</span>，值域 <span class="m">[−π/2, π/2]</span>，单调递增。</li>
  <li><strong>arccos x</strong>：定义域 <span class="m">[−1, 1]</span>，值域 <span class="m">[0, π]</span>，单调递减。</li>
  <li><strong>arctan x</strong>：定义域全体实数，值域 <span class="m">(−π/2, π/2)</span>，单调递增，有两条水平渐近线 <span class="m">y = ±π/2</span>。</li>
</ul>
<p>切到不同函数，细虚线是被截取的原函数（例如 <span class="m">sin</span> 限制在 <span class="m">[−π/2, π/2]</span>），粗线是它的反函数，关于 <span class="m">y = x</span> 对称。</p>
<div class="viz" data-viz="itrig"></div>
<h3>别把 arcsin 当成 1/sin</h3>
<p><span class="m">arcsin x</span> 读作「反正弦」，是「正弦值等于 <span class="m">x</span> 的那个角」。<span class="m">1 / sin x</span> 是 <span class="m">csc x</span>（余割），完全是另一个东西。写的时候要留意。</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &y=\\arcsin x\\iff x=\\sin y,\\quad y\\in\\big[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}\\big]\\\\ &\\tan(\\arctan x)=x,\\quad \\arctan x\\in\\big(-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}\\big) \\end{aligned}"></span> <span class="tag">反三角函数的主值</span></div>
<div class="note"><b>常用特殊值：</b><span class="m">arcsin(1/2) = π/6</span>，<span class="m">arccos(√2/2) = π/4</span>，<span class="m">arctan 1 = π/4</span>，<span class="m">arctan 0 = 0</span>。</div>
<div class="quiz" data-explain="arcsin 的值域被限定在 [−π/2, π/2]。虽然 sin(5π/6) = 1/2，但 5π/6 不在这个区间里，所以 arcsin(1/2) = π/6。">
  <p class="q"><span class="mark">小测</span><span class="m">arcsin(1/2)</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">5π/6</span></button>
    <button type="button" data-ok="0"><span class="m">π/3</span></button>
    <button type="button" data-ok="1"><span class="m">π/6</span></button>
    <button type="button" data-ok="0"><span class="m">−π/6</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="itrig"]'), { xmin: -3.2, xmax: 3.2, ymin: -3.2, ymax: 3.2 });
    var p = v.plot;
    var state = { mode: 'asin', x: 0.5 };
    var tabs = addTabs(v.ctrl, [
      { label: 'arcsin', value: 'asin' },
      { label: 'arccos', value: 'acos' },
      { label: 'arctan', value: 'atan' }
    ], 0, function(val){
      state.mode = val;
      var lim = val === 'atan' ? 3 : 1;
      state.x = Math.max(-lim, Math.min(lim, state.x));
      sw.input.min = -lim; sw.input.max = lim; sw.input.value = state.x;
      sw.input.parentElement.querySelector('.sl-val').textContent = num(state.x);
      draw();
    });
    var row = sliderRow(v.ctrl);
    var sw = addSlider(row, { label: '取样 x', min: -1, max: 1, step: 0.05, value: 0.5, onInput: function(x){ state.x = x; draw(); } });
    function draw(){
      var t = state.mode;
      var D = Math.PI;
      var f, ghost;
      if (t === 'asin'){
        f = Math.asin;
        ghost = function(x){ return (x >= -D / 2 && x <= D / 2) ? Math.sin(x) : NaN; };
      } else if (t === 'acos'){
        f = Math.acos;
        ghost = function(x){ return (x >= 0 && x <= D) ? Math.cos(x) : NaN; };
      } else {
        f = Math.atan;
        ghost = function(x){ return (x > -D / 2 && x < D / 2) ? Math.tan(x) : NaN; };
      }
      var x0 = state.x;
      p.setDraw(function(){
        p.seg(-3.2, -3.2, 3.2, 3.2, { color: __rgba('--ink',.35), dash: [4, 4] });
        p.curve(ghost, { color: 'rgba(23,37,31,.28)', width: 1.2, dash: [4, 4] });
        p.curve(function(x){ return f(x); }, { color: __c('--curve','#2f6b4f'), width: 2.3 });
        if (t === 'atan'){
          p.hline(D / 2, { color: '#a04b2c', dash: [5, 4], width: 1.2 });
          p.hline(-D / 2, { color: '#a04b2c', dash: [5, 4], width: 1.2 });
        }
        if (t === 'asin' || t === 'acos'){
          p.vline(-1, { color: 'rgba(23,37,31,.3)', dash: [2, 4] });
          p.vline(1, { color: 'rgba(23,37,31,.3)', dash: [2, 4] });
        }
        var y = f(x0);
        p.vline(x0, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
        p.seg(0, y, x0, y, { color: '#a04b2c', dash: [3, 3] });
        p.dot(x0, y, { color: '#a04b2c', r: 4.5 });
        var name = t === 'asin' ? 'arcsin' : t === 'acos' ? 'arccos' : 'arctan';
        var deg = y * 180 / D;
        v.read.textContent = name + '(' + num(x0) + ') = ' + num(y) + ' rad ≈ ' + num(deg) + '°';
      });
    }
    draw();
  }
});

/* 2.8 双曲函数 */
addSection({
  id: '2-8', part: '二 · 初等函数族', title: '双曲函数',
  html: `
<p>双曲函数是用指数函数拼出来的「双曲线版三角函数」，定义非常直接：</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\sinh x = \\frac{e^x-e^{-x}}{2},\\quad \\cosh x = \\frac{e^x+e^{-x}}{2},\\\\ &amp;\\tanh x = \\frac{\\sinh x}{\\cosh x} \\end{aligned}"></span></div>
<ul>
  <li><span class="m">sinh x</span> 是奇函数，定义域全体实数，值域全体实数，单调递增。</li>
  <li><span class="m">cosh x</span> 是偶函数，值域 <span class="m">[1, +∞)</span>，最小值 <span class="m">1</span> 在 <span class="m">x = 0</span> 取到；它的图像就是悬挂的电线、悬索桥主缆的形状——悬链线。</li>
  <li><span class="m">tanh x</span> 是奇函数，值域 <span class="m">(−1, 1)</span>，有两条水平渐近线 <span class="m">y = ±1</span>。</li>
</ul>
<p>图中细虚线是 <span class="m">eˣ/2</span> 与 <span class="m">e⁻ˣ/2</span>，粗线是它们的和或差得到的双曲函数，拖动 <span class="m">x</span> 看取值。</p>
<div class="viz" data-viz="hyper"></div>
<h3>和三角函数的类比</h3>
<div class="eq"><span class="tex" data-tex="\\cosh^2 x - \\sinh^2 x = 1 \\quad\\leftrightarrow\\quad \\cos^2 x + \\sin^2 x = 1"></span></div>
<p>因为恒等式 cosh²x − sinh²x = 1 而把它叫作双曲函数：参数方程 <span class="m">(cosh t, sinh t)</span> 描出的正是双曲线 <span class="m">x² − y² = 1</span> 的右支，对应单位圆上的 <span class="m">(cos t, sin t)</span>。</p>
<div class="quiz" data-explain="sinh 0 = (e⁰ − e⁻⁰)/2 = (1 − 1)/2 = 0；cosh 0 = (1 + 1)/2 = 1。">
  <p class="q"><span class="mark">小测</span><span class="m">sinh 0</span> 与 <span class="m">cosh 0</span> 分别是？</p>
  <div class="opts">
    <button type="button" data-ok="1">0 和 1</button>
    <button type="button" data-ok="0">1 和 0</button>
    <button type="button" data-ok="0">都是 0</button>
    <button type="button" data-ok="0">都是 1</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="hyper"]'), { xmin: -3, xmax: 3, ymin: -3.5, ymax: 5.5 });
    var p = v.plot;
    var state = { mode: 'sinh', x: 0.8 };
    addTabs(v.ctrl, [
      { label: 'sinh', value: 'sinh' },
      { label: 'cosh', value: 'cosh' },
      { label: 'tanh', value: 'tanh' }
    ], 0, function(val){ state.mode = val; draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '取样 x', min: -2.5, max: 2.5, step: 0.05, value: 0.8, onInput: function(x){ state.x = x; draw(); } });
    function draw(){
      var m = state.mode;
      var f = m === 'sinh' ? Math.sinh : m === 'cosh' ? Math.cosh : Math.tanh;
      var x0 = state.x;
      p.setDraw(function(){
        if (m !== 'cosh'){
          p.hline(1, { color: 'rgba(160,75,44,.55)', dash: [5, 4], width: 1.1 });
          p.hline(-1, { color: 'rgba(160,75,44,.55)', dash: [5, 4], width: 1.1 });
        } else {
          p.hline(1, { color: 'rgba(160,75,44,.4)', dash: [3, 4], width: 1 });
        }
        if (m === 'sinh' || m === 'cosh'){
          p.curve(function(x){ return Math.exp(x) / 2; }, { color: 'rgba(23,37,31,.26)', width: 1.1, dash: [3, 4], a: -3, b: 2.4 });
          p.curve(function(x){ return Math.exp(-x) / 2; }, { color: 'rgba(23,37,31,.26)', width: 1.1, dash: [3, 4], a: -2.4, b: 3 });
        }
        p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.3 });
        var y = f(x0);
        p.vline(x0, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
        p.seg(0, y, x0, y, { color: '#a04b2c', dash: [3, 3] });
        p.dot(x0, y, { color: '#a04b2c', r: 4.5 });
        p.dot(0, f(0), { color: __c('--ink','#17251f'), r: 3.5 });
        var defs = { sinh: 'sinh', cosh: 'cosh', tanh: 'tanh' };
        v.read.textContent = defs[m] + '(' + num(x0) + ') = ' + num(y);
      });
    }
    draw();
  }
});
/* ============================================================
   Part 3 —— 数学分析衔接
   ============================================================ */

/* 3.1 极限与 ε-δ */
addSection({
  id: '3-1', part: '三 · 数分衔接', title: '极限与 ε-δ 直观',
  html: `
<p>函数 <span class="m">f(x)</span> 在 <span class="m">x → a</span> 时的极限是 <span class="m">L</span>，意思是：只要 <span class="m">x</span> 足够靠近 <span class="m">a</span>（但不必等于 <span class="m">a</span>），<span class="m">f(x)</span> 就可以任意接近 <span class="m">L</span>。写成</p>
<div class="eq"><span class="tex" data-tex="\\lim_{x\\to a} f(x) = L"></span></div>
<p>「任意接近」的严格翻译就是 <span class="m">ε-δ</span> 语言：</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\forall\\,\\varepsilon&gt;0,\\ \\exists\\,\\delta&gt;0:\\\\ &amp;0&lt;|x-a|&lt;\\delta \\implies |f(x)-L|&lt;\\varepsilon \\end{aligned}"></span></div>
<div class="def"><span class="label">定义（极限）</span>设 f 在 a 的某去心邻域内有定义。若对任意 ε &gt; 0，都存在 δ &gt; 0，使得当 0 &lt; |x − a| &lt; δ 时总有 |f(x) − L| &lt; ε，则称 x → a 时 f(x) 的极限为 L，记作 <span class="m">lim<sub>x→a</sub> f(x) = L</span>。用逻辑符号写：<span class="m">∀ε &gt; 0, ∃δ &gt; 0, ∀x (0 &lt; |x − a| &lt; δ ⇒ |f(x) − L| &lt; ε)</span>。</div>
<p>看经典例子 <span class="m">f(x) = (x² − 1)/(x − 1)</span>。它在 <span class="m">x = 1</span> 处没有定义，但对 <span class="m">x ≠ 1</span> 可以约分成 <span class="m">x + 1</span>，所以 <span class="m">x → 1</span> 时极限是 <span class="m">2</span>。下面拖动 <span class="m">ε</span>（高度带）与 <span class="m">δ</span>（宽度带）：只要宽度带足够窄，曲线在带内的部分就完全落在高度带里。</p>
<div class="viz" data-viz="eps"></div>
<h3>极限不要求函数在该点有定义</h3>
<p>这是极限和函数值的关键区别：<span class="m">x → a</span> 只关心 <span class="m">a</span> 附近，不关心 <span class="m">a</span> 本身。即使 <span class="m">f(a)</span> 不存在，或者存在但不等于 <span class="m">L</span>，极限仍可能是 <span class="m">L</span>。</p>
<div class="example">
  <span class="label">例 8</span>
  求 <span class="m">lim<sub>x→2</sub> (x² − 4)/(x − 2)</span>。
  <br><button class="reveal" type="button" data-target="a31" aria-expanded="false">查看解答</button>
  <div class="answer" id="a31">
    <p><span class="m">x ≠ 2</span> 时 <span class="m">(x² − 4)/(x − 2) = (x − 2)(x + 2)/(x − 2) = x + 2</span>。</p>
    <p>所以极限是 <span class="m">2 + 2 = 4</span>。注意原式在 <span class="m">x = 2</span> 处无定义，但极限照样存在。</p>
  </div>
</div>
<div class="quiz" data-explain="x ≠ 3 时上下同除 x − 3，得 x + 3，代入 x = 3 得 6。">
  <p class="q"><span class="mark">小测</span><span class="m">lim<sub>x→3</sub> (x² − 9)/(x − 3)</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="0">0</button>
    <button type="button" data-ok="0">3</button>
    <button type="button" data-ok="1">6</button>
    <button type="button" data-ok="0">不存在</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="eps"]'), { xmin: 0, xmax: 2, ymin: 1, ymax: 3 });
    var p = v.plot;
    var state = { eps: 0.5, delta: 0.35 };
    var f = function(x){ return x === 1 ? NaN : (x * x - 1) / (x - 1); };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: 'ε（高度）', min: 0.1, max: 1, step: 0.05, value: 0.5, onInput: function(x){ state.eps = x; draw(); } });
    addSlider(row, { label: 'δ（宽度）', min: 0.05, max: 1, step: 0.05, value: 0.35, onInput: function(x){ state.delta = x; draw(); } });
    function draw(){
      var e = state.eps, d = state.delta;
      var ok = d <= e + 1e-9;
      p.setDraw(function(){
        p.bandY(2 - e, 2 + e, { color: ok ? __c('--curve','#2f6b4f') : '#a04b2c', alpha: .15 });
        p.bandX(1 - d, 1 + d, { color: __c('--accent','#f1d84a'), alpha: .28 });
        p.hline(2 + e, { color: ok ? __c('--curve','#2f6b4f') : '#a04b2c', dash: [6, 4], width: 1.3 });
        p.hline(2 - e, { color: ok ? __c('--curve','#2f6b4f') : '#a04b2c', dash: [6, 4], width: 1.3 });
        p.vline(1 - d, { color: __rgba('--ink',.55), dash: [4, 3], width: 1.3 });
        p.vline(1 + d, { color: __rgba('--ink',.55), dash: [4, 3], width: 1.3 });
        p.hline(2, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
        p.vline(1, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.dot(1, 2, { open: true, color: '#a04b2c', r: 5 });
        p.text(1, 2, ' 洞 (1, 2)', { color: '#a04b2c', dx: 8, dy: -6, italic: false, size: 12 });
        v.read.textContent = 'ε = ' + num(e) + '   δ = ' + num(d) + '   |x−1| < δ ⇒ |f(x)−2| = |x−1| < ' + num(d) + (ok ? '  ✓ 满足' : '  ✗ 超出，需 δ ≤ ε');
      });
    }
    draw();
  }
});

/* 3.2 连续与间断点 */
addSection({
  id: '3-2', part: '三 · 数分衔接', title: '连续与间断点',
  html: `
<p>函数在 <span class="m">x = a</span> 连续，要同时满足三件事：<span class="m">f(a)</span> 有定义、极限 <span class="m">lim<sub>x→a</sub> f(x)</span> 存在、并且这个极限等于 <span class="m">f(a)</span>。只看左、右两侧的靠近方式，就得到<strong>左极限</strong>与<strong>右极限</strong>：</p>
<div class="def"><span class="label">定义（连续）</span>设 f 在 a 的某邻域内有定义。若 <span class="m">lim<sub>x→a</sub> f(x) = f(a)</span>，即 ∀ε &gt; 0，∃δ &gt; 0，当 |x − a| &lt; δ 时 |f(x) − f(a)| &lt; ε，则称 f 在 x = a 处<strong>连续</strong>；在区间 I 上每一点都连续，就说 f 在 I 上连续。等价地，f 在 a 连续 ⟺ lim<sub>Δx→0</sub> Δy = 0（Δy = f(a + Δx) − f(a)）。</div>
<div class="eq"><span class="tex" data-tex="\\lim_{x\\to a^-} f(x) \\quad\\text{与}\\quad \\lim_{x\\to a^+} f(x)"></span></div>
<p>极限存在当且仅当左右极限都存在且相等。若不连续，就叫<strong>间断点</strong>，按左右极限的情形分几类。切换下面的类型，拖动 <span class="m">h</span> 让 <span class="m">x</span> 从两侧靠近断点：</p>
<div class="viz" data-viz="disc"></div>
<ul>
  <li><strong>跳跃间断点</strong>：左右极限都存在但不等（图有台阶）。</li>
  <li><strong>可去间断点</strong>：左右极限相等，但函数值缺失或不等（图上有洞或错点）。</li>
  <li><strong>无穷间断点</strong>：至少一侧极限为 <span class="m">∞</span>（竖直渐近线）。</li>
  <li><strong>振荡间断点</strong>：极限不存在也不趋于无穷，函数在附近来回振荡（如 <span class="m">sin(1/x)</span>）。</li>
</ul>
<div class="note"><b>经典反例：</b><span class="m">f(x) = (sin x)/x</span> 在 <span class="m">x = 0</span> 无定义，但左右极限都是 <span class="m">1</span>，属于可去间断点——补上 <span class="m">f(0) = 1</span> 就连续了。这就是「可去」的含义。</div>
<div class="quiz" data-explain="左右极限都等于 2，只是 x = 1 处没有定义，属于可去间断点；补充 f(1) = 2 就能修复。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = (x² − 1)/(x − 1)</span> 在 <span class="m">x = 1</span> 处属于哪种间断点？</p>
  <div class="opts">
    <button type="button" data-ok="0">跳跃间断点</button>
    <button type="button" data-ok="1">可去间断点</button>
    <button type="button" data-ok="0">无穷间断点</button>
    <button type="button" data-ok="0">振荡间断点</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="disc"]'), { xmin: -1.5, xmax: 3.5, ymin: -4, ymax: 4 });
    var p = v.plot;
    var state = { mode: 'jump', h: 0.4 };
    var funcs = {
      jump: function(x){ return x < 1 ? x + 1 : x * x; },
      removable: function(x){ return (x * x - 1) / (x - 1); },
      infinite: function(x){ return x === 1 ? NaN : 1 / ((x - 1) * (x - 1)); },
      osc: function(x){ return x === 1 ? NaN : Math.sin(1 / (x - 1)); }
    };
    addTabs(v.ctrl, [
      { label: '跳跃', value: 'jump' },
      { label: '可去', value: 'removable' },
      { label: '无穷', value: 'infinite' },
      { label: '振荡', value: 'osc' }
    ], 0, function(val){ state.mode = val; draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '靠近距离 h', min: 0.02, max: 1, step: 0.02, value: 0.4, onInput: function(x){ state.h = x; draw(); } });
    function draw(){
      var m = state.mode, h = state.h, f = funcs[m];
      var xl = 1 - h, xr = 1 + h;
      var yl = f(xl), yr = f(xr);
      var txt;
      if (m === 'jump') txt = '左极限 2，右极限 1，不相等 → 跳跃';
      else if (m === 'removable') txt = '左极限 2，右极限 2，但 f(1) 无定义 → 可去';
      else if (m === 'infinite') txt = '左右极限都是 +∞ → 无穷';
      else txt = 'h = ' + num(h) + ' 时 f(1−h) = ' + num(yl) + '，f(1+h) = ' + num(yr) + '，来回振荡，极限不存在 → 振荡';
      p.setDraw(function(){
        p.vline(1, { color: 'rgba(160,75,44,.75)', dash: [5, 4], width: 1.4 });
        if (m === 'osc'){
          p.curve(f, { color: __c('--curve','#2f6b4f'), width: 1.5, a: -1.5, b: 0.94 });
          p.curve(f, { color: __c('--curve','#2f6b4f'), width: 1.5, a: 1.06, b: 3.5 });
        } else {
          p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.2 });
        }
        if (m === 'jump'){
          p.dot(1, 2, { open: true, color: __c('--curve','#2f6b4f'), r: 4.5 });
          p.dot(1, 1, { color: '#3a5f8a', r: 4.5 });
        } else if (m === 'removable'){
          p.dot(1, 2, { open: true, color: '#a04b2c', r: 5 });
        }
        p.vline(xl, { color: 'rgba(23,37,31,.25)', dash: [2, 3] });
        p.vline(xr, { color: 'rgba(23,37,31,.25)', dash: [2, 3] });
        if (m === 'jump' || m === 'removable' || m === 'osc'){
          if (isFinite(yl) && Math.abs(yl) < 4) p.dot(xl, yl, { color: __c('--ink','#17251f'), r: 3.5 });
          if (isFinite(yr) && Math.abs(yr) < 4) p.dot(xr, yr, { color: __c('--ink','#17251f'), r: 3.5 });
        }
        v.read.textContent = txt;
      });
    }
    draw();
  }
});

/* 3.3 导数与切线 */
addSection({
  id: '3-3', part: '三 · 数分衔接', title: '导数与切线',
  html: `
<p>导数描述「某一瞬间的变化率」。在曲线 <span class="m">y = f(x)</span> 上取一点 <span class="m">x₀</span>，再取邻近的点 <span class="m">x₀ + h</span>，两点连线的斜率是平均变化率：</p>
<div class="eq"><span class="tex" data-tex="\\frac{f(x_0+h)-f(x_0)}{h}"></span> <span class="tag">割线斜率</span></div>
<p>让 <span class="m">h → 0</span>，割线绕 <span class="m">(x₀, f(x₀))</span> 旋转，最后贴上去的那条直线就是切线，它的斜率就是导数：</p>
<div class="eq"><span class="tex" data-tex="f'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}"></span></div>
<div class="def"><span class="label">定义（导数）</span>设 f 在 x₀ 的某邻域内有定义。若极限 <span class="m">lim<sub>h→0</sub> [f(x₀ + h) − f(x₀)] / h</span> 存在，则称 f 在 x₀ 处<strong>可导</strong>，该极限记作 f′(x₀)。等价写法：<span class="m">f′(x₀) = lim<sub>x→x₀</sub> [f(x) − f(x₀)] / (x − x₀)</span>。左导数 f′₋(x₀) 与右导数 f′₊(x₀) 都存在且相等 ⟺ 可导。<strong>可导 ⇒ 连续</strong>，反之不然（如 |x| 在 x = 0 处连续但不可导）。</div>
<p>下面拖动 <span class="m">x₀</span> 换切点、拖动 <span class="m">h</span> 把割线逼近切线。橙色是割线，深绿是切线。</p>
<div class="viz" data-viz="deriv"></div>
<h3>几何意义：三条读数</h3>
<ul>
  <li><span class="m">f′(x₀) &gt; 0</span>：曲线在该点上升；<span class="m">f′(x₀) &lt; 0</span>：下降；<span class="m">f′(x₀) = 0</span>：切线水平（可能是极值或拐点）。</li>
  <li>切线方程：<span class="m">y − f(x₀) = f′(x₀)(x − x₀)</span>。</li>
  <li>导数就是「瞬时速度」：路程的导数是速度，速度的导数是加速度。</li>
</ul>
<div class="example">
  <span class="label">例 9</span>
  求 <span class="m">f(x) = x³/3 − x</span> 在 <span class="m">x = 2</span> 处的导数与切线方程。
  <br><button class="reveal" type="button" data-target="a33" aria-expanded="false">查看解答</button>
  <div class="answer" id="a33">
    <p><span class="m">f′(x) = x² − 1</span>，所以 <span class="m">f′(2) = 4 − 1 = 3</span>。</p>
    <p><span class="m">f(2) = 8/3 − 2 = 2/3</span>。切线：<span class="m">y − 2/3 = 3(x − 2)</span>，即 <span class="m">y = 3x − 16/3</span>。</p>
  </div>
</div>
<div class="quiz" data-explain="f′(x) = 2x，在 x = 3 处切线斜率是 6；又 f(3) = 9，所以 y − 9 = 6(x − 3)。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = x²</span> 在 <span class="m">x = 3</span> 处的切线方程是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">y = 6x</span></button>
    <button type="button" data-ok="1"><span class="m">y = 6x − 9</span></button>
    <button type="button" data-ok="0"><span class="m">y = 3x − 9</span></button>
    <button type="button" data-ok="0"><span class="m">y = 6x + 9</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="deriv"]'), { xmin: -2.6, xmax: 2.6, ymin: -3, ymax: 3 });
    var p = v.plot;
    var state = { x0: 1.1, h: 0.8 };
    var f = function(x){ return x * x * x / 3 - x; };
    var d = function(x){ return x * x - 1; };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '切点 x₀', min: -2.2, max: 2.2, step: 0.05, value: 1.1, onInput: function(x){ state.x0 = x; draw(); } });
    addSlider(row, { label: '步长 h', min: 0.05, max: 1.6, step: 0.05, value: 0.8, onInput: function(x){ state.h = x; draw(); } });
    function draw(){
      var x0 = state.x0, h = state.h;
      var y0 = f(x0);
      var sec = (f(x0 + h) - y0) / h;
      var tan = d(x0);
      p.setDraw(function(){
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        // 割线
        p.line(function(x){ return y0 + sec * (x - x0); }, { color: '#a04b2c', width: 1.5, dash: [6, 4] });
        p.dot(x0 + h, f(x0 + h), { color: '#a04b2c', r: 4 });
        p.seg(x0, y0, x0 + h, y0, { color: 'rgba(160,75,44,.4)', dash: [3, 3] });
        p.seg(x0 + h, y0, x0 + h, f(x0 + h), { color: 'rgba(160,75,44,.4)', dash: [3, 3] });
        // 切线
        p.line(function(x){ return y0 + tan * (x - x0); }, { color: __c('--curve','#2f6b4f'), width: 2 });
        p.dot(x0, y0, { color: __c('--ink','#17251f'), r: 5 });
        v.read.textContent = 'x₀ = ' + num(x0) + '   割线斜率 = ' + num(sec) + '   切线斜率 f′(x₀) = ' + num(tan);
      });
    }
    draw();
  }
});

/* 3.4 单调、极值与中值定理 */
addSection({
  id: '3-4', part: '三 · 数分衔接', title: '单调性、极值与中值定理',
  html: `
<p>导数把「曲线怎么走」变成了「符号怎么变」。设 <span class="m">f</span> 在区间上可导，则：</p>
<ul>
  <li><span class="m">f′(x) &gt; 0</span> ⇒ 严格递增；<span class="m">f′(x) &lt; 0</span> ⇒ 严格递减。</li>
  <li>若 <span class="m">f′(x₀) = 0</span>，且导数在 <span class="m">x₀</span> 两侧由正变负，<span class="m">x₀</span> 是<strong>极大值点</strong>；由负变正则是<strong>极小值点</strong>。</li>
</ul>
<div class="def"><span class="label">定理（拉格朗日中值定理）</span>若 f 在闭区间 [a, b] 上连续、在开区间 (a, b) 内可导，则存在 c ∈ (a, b)，使 <span class="m">f′(c) = [f(b) − f(a)] / (b − a)</span>。（罗尔定理：再加上 f(a) = f(b)，则存在 c 使 f′(c) = 0。）</div>
<div class="eq"><span class="tex" data-tex="\\text{在 }(a,b)\\text{ 内存在 }c,\\ \\text{使}\\quad f'(c) = \\frac{f(b)-f(a)}{b-a}"></span></div>
<p>几何说法：任意一段曲线弧，至少有一点的<strong>切线与两端点连线平行</strong>。看上图里的 <span class="m">f(x) = x³/3 − x</span>：拖动 <span class="m">a</span>、<span class="m">b</span> 选割线（橙色），程序会找一个 <span class="m">c</span>（橙点）使得该处切线（绿色）与割线平行。灰色竖线是两个驻点 <span class="m">x = ±1</span>。</p>
<div class="viz" data-viz="mvt"></div>
<h3>罗尔定理是特殊情形</h3>
<p>若再要求 <span class="m">f(a) = f(b)</span>（割线水平），中值定理就变成罗尔定理：区间内必有一点导数为 0。把 <span class="m">a</span>、<span class="m">b</span> 拖到 <span class="m">−2</span> 和 <span class="m">2</span>（此时两端函数值恰好相等），会看到割线水平，而区间内的 <span class="m">c = ±1</span> 处切线也水平。</p>
<div class="note"><b>驻点不一定是极值：</b>例如 <span class="m">x³</span> 在 <span class="m">0</span> 处导数为 0，但两侧都递增，不是极值。判断极值要看导数是否变号，而不是只看导数为 0。</div>
<div class="quiz" data-explain="f′(x) = x² − 1 = (x − 1)(x + 1)，在 x = 1 处由负变正，是极小值点；在 x = −1 处由正变负，是极大值点。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = x³/3 − x</span> 的极小值点是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">x = −1</span></button>
    <button type="button" data-ok="1"><span class="m">x = 1</span></button>
    <button type="button" data-ok="0"><span class="m">x = 0</span></button>
    <button type="button" data-ok="0">没有极小值点</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="mvt"]'), { xmin: -3.2, xmax: 3.2, ymin: -3, ymax: 4.5 });
    var p = v.plot;
    var state = { a: -1, b: 1.8 };
    var f = function(x){ return x * x * x / 3 - x + 1; };
    var d = function(x){ return x * x - 1; };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '左端点 a', min: -2.6, max: 2.6, step: 0.1, value: -1, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '右端点 b', min: -2.6, max: 2.6, step: 0.1, value: 1.8, onInput: function(x){ state.b = x; draw(); } });
    function draw(){
      var a = Math.min(state.a, state.b), b = Math.max(state.a, state.b);
      var slope = b > a ? (f(b) - f(a)) / (b - a) : 0;
      var c = null;
      if (b > a){
        var N = 400, prevX = a, prevG = d(a) - slope;
        for (var i = 1; i <= N; i++){
          var x = a + (b - a) * i / N;
          var g = d(x) - slope;
          if (prevG === 0){ c = prevX; break; }
          if (prevG * g < 0){ c = prevX + (x - prevX) * (-prevG) / (g - prevG); break; }
          prevX = x; prevG = g;
        }
      }
      p.setDraw(function(){
        p.bandX(a, b, { color: __c('--accent','#f1d84a'), alpha: .16 });
        // 驻点
        p.vline(-1, { color: 'rgba(23,37,31,.25)', dash: [2, 3] });
        p.vline(1, { color: 'rgba(23,37,31,.25)', dash: [2, 3] });
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.dot(-1, f(-1), { color: 'rgba(23,37,31,.6)', r: 3.5 });
        p.dot(1, f(1), { color: 'rgba(23,37,31,.6)', r: 3.5 });
        if (b > a){
          p.seg(a, f(a), b, f(b), { color: '#a04b2c', width: 1.8 });
          p.dot(a, f(a), { color: '#a04b2c', r: 4 });
          p.dot(b, f(b), { color: '#a04b2c', r: 4 });
        }
        if (c !== null){
          var yc = f(c);
          p.line(function(x){ return yc + slope * (x - c); }, { color: __c('--curve','#2f6b4f'), width: 1.8 });
          p.dot(c, yc, { color: __c('--curve','#2f6b4f'), r: 5 });
          p.vline(c, { color: 'rgba(47,107,79,.4)', dash: [3, 3] });
        }
        v.read.textContent = '割线斜率 ' + num(slope) + (c !== null ? '   找到 c ≈ ' + num(c) + '，f′(c) = ' + num(d(c)) : '   这两点之间没有满足条件的 c（试着调大区间）');
      });
    }
    draw();
  }
});

/* 3.5 二阶导数与凹凸 */
addSection({
  id: '3-5', part: '三 · 数分衔接', title: '二阶导数与凹凸',
  html: `
<p>导数的导数 <span class="m">f″(x)</span> 描述斜率自己的变化。它决定曲线的<strong>弯曲方向</strong>：</p>
<div class="def"><span class="label">定义（凸函数）</span>若对区间 I 内任意两点 x₁, x₂ 及任意 t ∈ (0, 1) 都有 <span class="m">f(t x₁ + (1 − t) x₂) ≤ t f(x₁) + (1 − t) f(x₂)</span>，则称 f 在 I 上是<strong>凸函数</strong>（下凸）；不等号反向则称凹函数。二阶可导时：f″ &gt; 0 ⇒ 凸，f″ &lt; 0 ⇒ 凹。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;f''(x)&gt;0 \\implies \\text{凸（下凸，开口向上）},\\\\ &amp;f''(x)&lt;0 \\implies \\text{凹（上凸，开口向下）} \\end{aligned}"></span></div>
<p>几何上很好记：<span class="m">f″ &gt; 0</span> 的区间里，曲线总在切线的<strong>上方</strong>；<span class="m">f″ &lt; 0</span> 时，曲线总在切线的<strong>下方</strong>。凹凸发生改变的点叫<strong>拐点</strong>。</p>
<p>下图 <span class="m">f(x) = x³/3 − x</span> 的二阶导数是 <span class="m">f″(x) = 2x</span>：<span class="m">x &lt; 0</span> 时上凸（淡红底），<span class="m">x &gt; 0</span> 时下凸（淡绿底），<span class="m">x = 0</span> 是拐点。拖动 <span class="m">x₀</span> 看切线相对曲线的位置。</p>
<div class="viz" data-viz="concave"></div>
<h3>用二阶导数判断极值</h3>
<p>若 <span class="m">f′(x₀) = 0</span> 且 <span class="m">f″(x₀) &gt; 0</span>，则 <span class="m">x₀</span> 是极小值点（像碗底）；若 <span class="m">f″(x₀) &lt; 0</span>，则是极大值点（像山顶）。如果 <span class="m">f″(x₀) = 0</span>，这个方法失效，要回到一阶导数看变号。</p>
<div class="quiz" data-explain="f″(x) = 6x，在 x = 1 处为正，说明曲线下凸；而 f′(1) = 3 > 0 说明在上升。">
  <p class="q"><span class="mark">小测</span><span class="m">f(x) = x³</span> 的 <span class="m">f″(1)</span> 与曲线在 <span class="m">x = 1</span> 附近的凹凸是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">f″(1) = 3</span>，上凸</button>
    <button type="button" data-ok="1"><span class="m">f″(1) = 6</span>，下凸</button>
    <button type="button" data-ok="0"><span class="m">f″(1) = 1</span>，下凸</button>
    <button type="button" data-ok="0"><span class="m">f″(1) = 6</span>，上凸</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="concave"]'), { xmin: -2.6, xmax: 2.6, ymin: -3, ymax: 3 });
    var p = v.plot;
    var state = { x0: 0.9 };
    var f = function(x){ return x * x * x / 3 - x; };
    var d = function(x){ return x * x - 1; };
    var dd = function(x){ return 2 * x; };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '切点 x₀', min: -2.2, max: 2.2, step: 0.05, value: 0.9, onInput: function(x){ state.x0 = x; draw(); } });
    function draw(){
      var x0 = state.x0, y0 = f(x0), k = d(x0), d2 = dd(x0);
      p.setDraw(function(){
        p.bandX(-2.6, 0, { color: '#a04b2c', alpha: .07 });
        p.bandX(0, 2.6, { color: __c('--curve','#2f6b4f'), alpha: .08 });
        p.vline(0, { color: __rgba('--ink',.35), dash: [4, 4] });
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.line(function(x){ return y0 + k * (x - x0); }, { color: __c('--curve','#2f6b4f'), width: 2 });
        p.dot(x0, y0, { color: __c('--curve','#2f6b4f'), r: 5 });
        p.dot(0, 0, { color: '#a04b2c', r: 4 });
        p.text(0, 0, ' 拐点 (0, 0)', { color: '#a04b2c', dx: 6, dy: -7, italic: false, size: 12 });
        var side = d2 > 0.05 ? '曲线在切线上方（下凸）' : (d2 < -0.05 ? '曲线在切线下方（上凸）' : '拐点附近，切线穿过曲线');
        v.read.textContent = 'x₀ = ' + num(x0) + '   f′(x₀) = ' + num(k) + '   f″(x₀) = ' + num(d2) + '   ' + side;
      });
    }
    draw();
  }
});

/* 3.6 渐近线与函数作图 */
addSection({
  id: '3-6', part: '三 · 数分衔接', title: '渐近线与函数作图',
  html: `
<p>作函数图像时，先找几条「远处的骨架」：</p>
<ul>
  <li><strong>竖直渐近线</strong> <span class="m">x = a</span>：当 <span class="m">x → a</span> 时 <span class="m">f(x) → ±∞</span>，通常出现在分母为零处。</li>
  <li><strong>水平渐近线</strong> <span class="m">y = b</span>：当 <span class="m">x → ±∞</span> 时 <span class="m">f(x) → b</span>。</li>
  <li><strong>斜渐近线</strong> <span class="m">y = kx + b</span>：当 <span class="m">x → ±∞</span> 时 <span class="m">f(x) − (kx + b) → 0</span>。</li>
</ul>
<p>看有理函数</p>
<div class="eq"><span class="tex" data-tex="f(x) = \\frac{ax^2+1}{x-d}"></span></div>
<p>分母在 <span class="m">x = d</span> 处为零，<span class="m">x = d</span> 是竖直渐近线；分子分母次数差 1，做多项式除法得</p>
<div class="eq"><span class="tex" data-tex="f(x) = ax + ad + \\frac{1+ad^2}{x-d}"></span></div>
<p>最后一项当 <span class="m">x → ±∞</span> 时趋于 0，所以 <span class="m">y = a x + a d</span> 是斜渐近线。拖动 <span class="m">a</span>、<span class="m">d</span> 看两条渐近线怎样跟着曲线走。</p>
<div class="viz" data-viz="asym"></div>
<h3>作图的一般顺序</h3>
<ol>
  <li>定义域、奇偶性、周期性。</li>
  <li>与坐标轴的交点。</li>
  <li>一阶导数 → 单调区间、极值点。</li>
  <li>二阶导数 → 凹凸区间、拐点。</li>
  <li>渐近线 → 给远处的曲线定方向。</li>
</ol>
<div class="quiz" data-explain="分子次数 2、分母次数 1，差 1，所以没有水平渐近线而有斜渐近线：做除法得 y = ax + ad。">
  <p class="q"><span class="mark">小测</span>函数 <span class="m">f(x) = (a x² + 1)/(x − d)</span> 在 <span class="m">x → ±∞</span> 时的渐近线类型是？</p>
  <div class="opts">
    <button type="button" data-ok="0">只有水平渐近线</button>
    <button type="button" data-ok="1">有斜渐近线，没有水平渐近线</button>
    <button type="button" data-ok="0">两条竖直渐近线</button>
    <button type="button" data-ok="0">没有渐近线</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="asym"]'), { xmin: -6, xmax: 6, ymin: -6, ymax: 6 });
    var p = v.plot;
    var state = { a: 1, d: 1 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '二次项系数 a', min: 0.3, max: 2, step: 0.1, value: 1, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '竖直渐近线 d', min: -2.5, max: 2.5, step: 0.25, value: 1, onInput: function(x){ state.d = x; draw(); } });
    function draw(){
      var a = state.a, d = state.d;
      var f = function(x){ return x === d ? NaN : (a * x * x + 1) / (x - d); };
      p.setDraw(function(){
        p.vline(d, { color: '#a04b2c', dash: [6, 4], width: 1.5 });
        p.line(function(x){ return a * x + a * d; }, { color: '#3a5f8a', dash: [7, 4], width: 1.5 });
        p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.2, a: -6, b: d - 0.02 });
        p.curve(f, { color: __c('--curve','#2f6b4f'), width: 2.2, a: d + 0.02, b: 6 });
        p.text(d, 5.4, ' x = ' + num(d), { color: '#a04b2c', dx: 4, dy: 0, italic: false, size: 12 });
        p.text(2.2, a * 2.2 + a * d, ' y = ' + num(a) + 'x ' + (a * d < 0 ? '− ' : '+ ') + num(Math.abs(a * d)), { color: '#3a5f8a', dx: 4, dy: -6, italic: false, size: 12 });
        v.read.textContent = '竖直渐近线 x = ' + num(d) + '   斜渐近线 y = ' + num(a) + 'x ' + (a * d < 0 ? '− ' : '+ ') + num(Math.abs(a * d));
      });
    }
    draw();
  }
});

/* 3.7 泰勒展开与近似 */
addSection({
  id: '3-7', part: '三 · 数分衔接', title: '泰勒展开与近似',
  html: `
<p>多项式是最容易计算的函数。泰勒的想法是：用无穷多阶的导数信息，在一个点附近把函数「复制」成一个多项式。</p>
<div class="def"><span class="label">定理（泰勒公式）</span>若 f 在 a 处有直到 n 阶的导数，则 <span class="m">f(x) = Σ<sub>k=0</sub><sup>n</sup> f<sup>(k)</sup>(a)/k! · (x − a)<sup>k</sup> + R<sub>n</sub>(x)</span>，其中 R<sub>n</sub>(x) = o((x − a)<sup>n</sup>)（佩亚诺余项）；若 f 在含 a 的区间上有 n+1 阶导数，还可写成 R<sub>n</sub>(x) = f<sup>(n+1)</sup>(ξ)/(n+1)! · (x − a)<sup>n+1</sup>，ξ 介于 a 与 x 之间（拉格朗日余项）。</div>
<div class="eq"><span class="tex" data-tex="f(x) \\approx T_n(x) = \\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k"></span></div>
<p>在 <span class="m">a = 0</span> 时也叫麦克劳林展开。两个最重要的例子：</p>
<div class="eq"><span class="tex" data-tex="\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!} + \\cdots"></span></div>
<div class="eq"><span class="tex" data-tex="e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots"></span></div>
<p>下面拖动阶数 <span class="m">n</span>：项数越多，多项式在原点附近贴合得越远（但离原点太远仍然会跑偏）。拖动取样点 <span class="m">x₀</span> 看误差怎样随距离增大。</p>
<div class="viz" data-viz="taylor"></div>
<h3>余项与误差</h3>
<p>泰勒公式的误差叫余项。拉格朗日余项形式是 <span class="m">R<sub>n</sub>(x) = f<sup>(n+1)</sup>(ξ)/(n+1)! · (x − a)<sup>n+1</sup></span>，其中 <span class="m">ξ</span> 介于 <span class="m">a</span> 与 <span class="m">x</span> 之间。它告诉我们：误差大概按 <span class="m">|x − a|<sup>n+1</sup></span> 的量级缩小，所以展开中心附近收敛得最快。</p>
<div class="note"><b>和数分的联系：</b>泰勒展开是「用导数刻画函数」的极致形式，也是计算器算 <span class="m">sin</span>、<span class="m">eˣ</span> 的原理。</div>
<div class="quiz" data-explain="sin x = x − x³/3! + x⁵/5! − …，三阶项系数是 −1/3! = −1/6。">
  <p class="q"><span class="mark">小测</span><span class="m">sin x</span> 的泰勒展开中 <span class="m">x³</span> 的系数是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">1/6</span></button>
    <button type="button" data-ok="1"><span class="m">−1/6</span></button>
    <button type="button" data-ok="0"><span class="m">1/3</span></button>
    <button type="button" data-ok="0"><span class="m">−1/3</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="taylor"]'), { xmin: -6.4, xmax: 6.4, ymin: -3, ymax: 3 });
    var p = v.plot;
    var state = { mode: 'sin', n: 5, x0: 2 };
    addTabs(v.ctrl, [
      { label: 'sin x', value: 'sin' },
      { label: 'eˣ', value: 'exp' }
    ], 0, function(val){
      state.mode = val;
      if (val === 'exp'){ p.xmin = -3; p.xmax = 3; p.ymin = -2; p.ymax = 8; }
      else { p.xmin = -6.4; p.xmax = 6.4; p.ymin = -3; p.ymax = 3; }
      p.render();
      draw();
    });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '阶数 n', min: 1, max: 15, step: 1, value: 5, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    addSlider(row, { label: '取样 x₀', min: -3, max: 3, step: 0.05, value: 2, onInput: function(x){ state.x0 = x; draw(); } });
    function fact(k){ var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
    function taylor(mode, n, x){
      var s = 0;
      if (mode === 'sin'){
        for (var k = 0; k <= n; k++){
          var pow = 2 * k + 1;
          s += (k % 2 ? -1 : 1) * Math.pow(x, pow) / fact(pow);
        }
      } else {
        for (var j = 0; j <= n; j++) s += Math.pow(x, j) / fact(j);
      }
      return s;
    }
    function draw(){
      var m = state.mode, n = state.n, x0 = state.x0;
      var f = m === 'sin' ? Math.sin : Math.exp;
      var T = function(x){ return taylor(m, n, x); };
      p.setDraw(function(){
        p.curve(f, { color: 'rgba(23,37,31,.6)', width: 2, dash: [6, 4] });
        p.curve(T, { color: __c('--curve','#2f6b4f'), width: 2.3 });
        var y = T(x0), fy = f(x0);
        if (isFinite(y) && Math.abs(y) < 30){
          p.vline(x0, { color: 'rgba(23,37,31,.3)', dash: [2, 3] });
          if (Math.abs(y) <= p.ymax && y >= p.ymin) p.dot(x0, y, { color: __c('--curve','#2f6b4f'), r: 4.5 });
          if (fy <= p.ymax && fy >= p.ymin) p.dot(x0, fy, { color: __c('--ink','#17251f'), r: 4 });
        }
        v.read.textContent = (m === 'sin' ? 'sin' : 'e^x') + '  T_' + n + '(' + num(x0) + ') = ' + num(y) + '   真值 = ' + num(fy) + '   误差 = ' + num(fy - y);
      });
    }
    draw();
  }
});

/* 3.8 积分与面积 */
addSection({
  id: '3-8', part: '三 · 数分衔接', title: '积分与面积（微积分基本定理）',
  html: `
<p>把区间 <span class="m">[a, b]</span> 切成很多小段，每段用一个矩形近似曲边梯形的面积，再把它们加起来，就是<strong>黎曼和</strong>。切得越细，和越接近真实的面积：</p>
<div class="def"><span class="label">定义（定积分·黎曼积分）</span>把 [a, b] 分成 n 个小区间，分点 a = x₀ &lt; x₁ &lt; ⋯ &lt; x<sub>n</sub> = b，记 Δx<sub>i</sub> = x<sub>i</sub> − x<sub>i−1</sub>，λ = max<sub>i</sub> Δx<sub>i</sub>，并在每个小区间上任取 ξ<sub>i</sub> ∈ [x<sub>i−1</sub>, x<sub>i</sub>]。若当 λ → 0 时黎曼和 Σ f(ξ<sub>i</sub>) Δx<sub>i</sub> 的极限存在、且与分法及 ξ<sub>i</sub> 的取法无关，则称 f 在 [a, b] 上<strong>可积</strong>，这个极限称为 f 在 [a, b] 上的<strong>定积分</strong>，记作 <span class="m">∫<sub>a</sub><sup>b</sup> f(x) dx = lim<sub>λ→0</sub> Σ<sub>i=1</sub><sup>n</sup> f(ξ<sub>i</sub>) Δx<sub>i</sub></span>。[a, b] 上的连续函数一定可积。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\int_a^b f(x)\\,dx = \\lim_{\\lambda\\to 0} \\sum_{i=1}^{n} f(\\xi_i)\\,\\Delta x_i,\\\\ &amp;\\lambda = \\max_i \\Delta x_i \\end{aligned}"></span></div>
<p>而<strong>牛顿–莱布尼茨公式</strong>（微积分基本定理）把定积分和原函数连了起来：</p>
<div class="def"><span class="label">定理（牛顿–莱布尼茨公式）</span>若 f 在闭区间 [a, b] 上连续，且 F 在 [a, b] 上满足 F′(x) = f(x)（F 是 f 的一个原函数），则 <span class="m">∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) − F(a)</span>，也写作 <span class="m">[F(x)]<sub>a</sub><sup>b</sup></span>。它把「求面积」化成了「先找原函数、再作差」。</div>
<div class="eq"><span class="tex" data-tex="\\int_a^b f(x)\\,dx = F(b) - F(a)"></span></div>
<p>下面 <span class="m">f(x) = 0.3x² + 1</span>，原函数 <span class="m">F(x) = 0.1x³ + x</span>。拖动 <span class="m">a</span>、<span class="m">b</span> 选区间，拖动 <span class="m">n</span> 增加矩形个数，还能切换取左端点 / 中点 / 右端点。</p>
<div class="viz" data-viz="riemann"></div>
<h3>为什么「求导」和「求面积」是互逆的</h3>
<p>设 <span class="m">A(x)</span> 是从 <span class="m">a</span> 到 <span class="m">x</span> 的累积面积。当 <span class="m">x</span> 增加一点点 <span class="m">Δx</span>，面积多出来一小条，约等于 <span class="m">f(x)Δx</span>。于是</p>
<div class="eq"><span class="tex" data-tex="A'(x) = \\lim_{\\Delta x\\to 0}\\frac{A(x+\\Delta x)-A(x)}{\\Delta x} = f(x)"></span></div>
<p>由此得到完整证明：A′(x) = f(x) 说明 A 也是 f 的一个原函数，因此 A(x) = F(x) + C。由 A(a) = 0 得 C = −F(a)，于是 A(x) = F(x) − F(a)；取 x = b 正是牛顿–莱布尼茨公式。</p>
<p>所以累积面积函数的导数正好是原来的函数 <span class="m">f</span>。这条互逆关系是整个微积分的枢纽：求导容易、求面积难，就反过来先找原函数。</p>
<div class="example">
  <span class="label">例 10</span>
  用基本定理计算 <span class="m">∫<sub>0</sub><sup>3</sup> (0.3x² + 1) dx</span>。
  <br><button class="reveal" type="button" data-target="a38" aria-expanded="false">查看解答</button>
  <div class="answer" id="a38">
    <p>原函数 <span class="m">F(x) = 0.1x³ + x</span>。于是</p>
    <p><span class="m">F(3) − F(0) = (0.1×27 + 3) − 0 = 2.7 + 3 = 5.7</span>。</p>
  </div>
</div>
<div class="quiz" data-explain="∫₀² 2x dx = [x²]₀² = 4 − 0 = 4。">
  <p class="q"><span class="mark">小测</span><span class="m">∫<sub>0</sub><sup>2</sup> 2x dx</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="0">2</button>
    <button type="button" data-ok="1">4</button>
    <button type="button" data-ok="0">6</button>
    <button type="button" data-ok="0">8</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="riemann"]'), { xmin: -1, xmax: 3.2, ymin: -0.5, ymax: 5 });
    var p = v.plot;
    var state = { a: 0, b: 3, n: 8, mode: 'mid' };
    var f = function(x){ return 0.3 * x * x + 1; };
    var F = function(x){ return 0.1 * x * x * x + x; };
    addTabs(v.ctrl, [
      { label: '左端点', value: 'left' },
      { label: '中点', value: 'mid' },
      { label: '右端点', value: 'right' }
    ], 1, function(val){ state.mode = val; draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '下限 a', min: -1, max: 2, step: 0.1, value: 0, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '上限 b', min: 0.5, max: 3, step: 0.1, value: 3, onInput: function(x){ state.b = x; draw(); } });
    addSlider(row, { label: '分割数 n', min: 1, max: 40, step: 1, value: 8, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function draw(){
      var a = Math.min(state.a, state.b), b = Math.max(state.a, state.b);
      var n = state.n, dx = (b - a) / n;
      var sum = 0;
      for (var q = 0; q < n; q++){
        var xl2 = a + q * dx;
        var xi2 = state.mode === 'left' ? xl2 : state.mode === 'right' ? xl2 + dx : xl2 + dx / 2;
        sum += f(xi2) * dx;
      }
      var exact = F(b) - F(a);
      p.setDraw(function(){
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        for (var i = 0; i < n; i++){
          var xl = a + i * dx;
          var xi = state.mode === 'left' ? xl : state.mode === 'right' ? xl + dx : xl + dx / 2;
          var h = f(xi);
          p.rect(xl, 0, xl + dx, h, { fill: 'rgba(47,107,79,.15)', stroke: 'rgba(47,107,79,.42)' });
        }
        p.vline(a, { color: '#a04b2c', dash: [4, 3], width: 1.2 });
        p.vline(b, { color: '#a04b2c', dash: [4, 3], width: 1.2 });
        v.read.textContent = 'n = ' + n + '   黎曼和 = ' + num(sum) + '   精确值 F(b) − F(a) = ' + num(exact) + '   误差 = ' + num(exact - sum);
      });
    }
    draw();
  }
});

/* 3.9 简单级数与收敛 */
addSection({
  id: '3-9', part: '三 · 数分衔接', title: '简单级数与收敛',
  html: `
<p>把一列数无穷相加 <span class="m">Σ a<sub>k</sub></span>，先看前 <span class="m">n</span> 项的和 <span class="m">S<sub>n</sub></span>（部分和）。如果 <span class="m">S<sub>n</sub></span> 随 <span class="m">n → ∞</span> 趋于一个有限的数 <span class="m">S</span>，就说级数<strong>收敛</strong>于 <span class="m">S</span>；否则说<strong>发散</strong>。</p>
<div class="def"><span class="label">定义（收敛）</span>记部分和 S<sub>n</sub> = a₁ + a₂ + ⋯ + a<sub>n</sub>。若 <span class="m">lim<sub>n→∞</sub> S<sub>n</sub> = S</span> 存在且为有限数，则称级数 <span class="m">Σ a<sub>k</sub></span> <strong>收敛</strong>，记 <span class="m">Σ<sub>k=1</sub><sup>∞</sup> a<sub>k</sub> = S</span>（S 称为级数的和）；否则称<strong>发散</strong>。</div>
<h3>几何级数</h3>
<div class="eq"><span class="tex" data-tex="\\sum_{k=0}^{\\infty} r^k = \\frac{1}{1-r}\\qquad (|r|&lt;1)"></span></div>
<p>当 <span class="m">|r| ≥ 1</span> 时部分和不会停在有限数上，级数发散。下面拖动 <span class="m">r</span> 与 <span class="m">n</span>：点列是部分和，虚线是极限 <span class="m">1/(1 − r)</span>。</p>
<div class="viz" data-viz="series"></div>
<h3>调和级数与 p-级数</h3>
<p>另一个重要成员是 <span class="m">Σ 1/k</span>：每一项都趋于 0，但加得足够慢，部分和其实会无限增长（发散）。把它和 <span class="m">Σ 1/k²</span> 对比：后者收敛，而且极限正好是 <span class="m">π²/6 ≈ 1.6449</span>——这就是著名的巴塞尔问题。切换类型看部分和曲线。</p>
<div class="note"><b>收敛的必要条件：</b><span class="m">Σ a<sub>k</sub></span> 收敛必有 <span class="m">a<sub>k</sub> → 0</span>；但反过来不成立，调和级数就是反例（<span class="m">1/k → 0</span> 却发散）。</div>
<div class="quiz" data-explain="几何级数当且仅当 |r| < 1 时收敛，极限为 1/(1 − r)；r = 1/2 时和为 2，r = 2 时部分和爆炸发散。">
  <p class="q"><span class="mark">小测</span>几何级数 <span class="m">Σ r<sup>k</sup></span> 收敛的条件是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">r &gt; 0</span></button>
    <button type="button" data-ok="1"><span class="m">|r| &lt; 1</span></button>
    <button type="button" data-ok="0"><span class="m">r &lt; 1</span></button>
    <button type="button" data-ok="0">对所有 <span class="m">r</span> 都收敛</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="series"]'), { xmin: 0, xmax: 30, ymin: 0, ymax: 4 });
    var p = v.plot;
    var state = { mode: 'geom', r: 0.5, n: 12 };
    var rSl;
    addTabs(v.ctrl, [
      { label: '几何级数 rᵏ', value: 'geom' },
      { label: '调和级数 1/k', value: 'harm' },
      { label: '平方倒数和 1/k²', value: 'p2' }
    ], 0, function(val){ state.mode = val; draw(); });
    var row = sliderRow(v.ctrl);
    rSl = addSlider(row, { label: '公比 r', min: -0.9, max: 0.9, step: 0.05, value: 0.5, onInput: function(x){ state.r = x; draw(); } });
    addSlider(row, { label: '项数 n', min: 1, max: 30, step: 1, value: 12, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function draw(){
      var m = state.mode, n = state.n, r = state.r;
      var sums = [], limit = null, label = '';
      if (m === 'geom'){
        if (rSl) rSl.input.parentElement.style.visibility = 'visible';
        var s = 0;
        for (var k = 0; k <= n; k++){ s += Math.pow(r, k); sums.push({ x: k, y: s }); }
        if (Math.abs(r) < 1) limit = 1 / (1 - r);
        p.xmin = 0; p.xmax = Math.max(10, n + 1);
        p.ymin = Math.min(-1, limit !== null ? 0 : 0); p.ymax = Math.max(3, Math.abs(sums[sums.length - 1].y) * 1.15 + 1);
        label = 'S_' + n + ' = ' + num(s);
      } else if (m === 'harm'){
        if (rSl) rSl.input.parentElement.style.visibility = 'hidden';
        var sh = 0;
        for (var i = 1; i <= n; i++){ sh += 1 / i; sums.push({ x: i, y: sh }); }
        p.xmin = 0; p.xmax = Math.max(10, n + 1);
        p.ymin = 0; p.ymax = Math.max(3, Math.ceil(sh + 1));
        label = 'S_' + n + ' = ' + num(sh) + '（继续增大，发散）';
      } else {
        if (rSl) rSl.input.parentElement.style.visibility = 'hidden';
        var sp = 0;
        for (var j = 1; j <= n; j++){ sp += 1 / (j * j); sums.push({ x: j, y: sp }); }
        limit = Math.PI * Math.PI / 6;
        p.xmin = 0; p.xmax = Math.max(10, n + 1);
        p.ymin = 0; p.ymax = 2;
        label = 'S_' + n + ' = ' + num(sp) + '   极限 π²/6 ≈ 1.6449';
      }
      p.render();
      p.setDraw(function(){
        if (limit !== null){
          p.hline(limit, { color: '#a04b2c', dash: [6, 4], width: 1.4 });
          if (limit > p.ymin && limit < p.ymax) p.text(p.xmax * 0.62, limit, ' 极限 = ' + num(limit), { color: '#a04b2c', dx: 0, dy: -6, italic: false, size: 12 });
        }
        p.curve(function(x){
          if (sums.length === 0) return NaN;
          var first = sums[0].x, last = sums[sums.length - 1].x;
          if (x < first || x > last) return NaN;
          var i0 = Math.floor(x - first);
          if (i0 >= sums.length - 1) return sums[sums.length - 1].y;
          var frac = x - first - i0;
          return sums[i0].y + (sums[i0 + 1].y - sums[i0].y) * frac;
        }, { color: __c('--curve','#2f6b4f'), width: 2 });
        for (var t = 0; t < sums.length; t++) p.dot(sums[t].x, sums[t].y, { color: __c('--curve','#2f6b4f'), r: 2.6 });
        var last = sums[sums.length - 1];
        p.text(last.x, last.y, ' ' + num(last.y), { color: __c('--ink','#17251f'), dx: 5, dy: -6, italic: false, size: 11 });
        v.read.textContent = label;
      });
    }
    draw();
  }
});

/* ============================================================
   Part 4 —— 超越与微积分
   ============================================================ */

/* 4.1 求导法则与导数表 */
addSection({
  id: '4-1', part: '四 · 超越与微积分', title: '求导法则与导数表',
  html: `
<p>只用极限定义求导太慢。实际计算靠的是几条<strong>运算法则</strong>，再加上一张常见函数的导数表，就能把复杂函数拆开来求导。</p>
<div class="eq"><span class="tex" data-tex="(f \\pm g)' = f' \\pm g'"></span></div>
<div class="eq"><span class="tex" data-tex="(fg)' = f'g + fg'"></span> <span class="tag">积法则</span></div>
<div class="eq"><span class="tex" data-tex="\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}"></span> <span class="tag">商法则</span></div>
<div class="eq"><span class="tex" data-tex="\\big[f(g(x))\\big]' = f'(g(x))\\cdot g'(x)"></span> <span class="tag">链式法则</span></div>
<p>积法则不是「导数的积」，而是两项交叉相加；商法则分子是「上导下不导减上不导下导」，分母平方；链式法则则是「外层导数乘内层导数」，从外往内一层层剥。</p>
<h3>常见导数表</h3>
<ul>
  <li><span class="m">(x<sup>a</sup>)′ = a x<sup>a−1</sup></span>，<span class="m">(e<sup>x</sup>)′ = e<sup>x</sup></span>，<span class="m">(ln x)′ = 1/x</span></li>
  <li><span class="m">(sin x)′ = cos x</span>，<span class="m">(cos x)′ = −sin x</span>，<span class="m">(tan x)′ = 1/cos²x</span></li>
  <li><span class="m">(arcsin x)′ = 1/√(1 − x²)</span>，<span class="m">(arctan x)′ = 1/(1 + x²)</span></li>
</ul>
<p>下面切换三种法则，拖动参数 <span class="m">a</span> 与切点 <span class="m">x₀</span>：绿色是公式算出的切线，读数里把「数值斜率」和「公式导数」并排放，两者应当一致。</p>
<div class="viz" data-viz="drules"></div>
<div class="example">
  <span class="label">例 11</span>
  用积法则求 <span class="m">f(x) = x e<sup>x</sup></span> 的导数。
  <br><button class="reveal" type="button" data-target="a41" aria-expanded="false">查看解答</button>
  <div class="answer" id="a41">
    <p>取 <span class="m">u = x</span>，<span class="m">v = e<sup>x</sup></span>，则 <span class="m">u′ = 1</span>，<span class="m">v′ = e<sup>x</sup></span>。</p>
    <p><span class="m">f′(x) = 1 · e<sup>x</sup> + x · e<sup>x</sup> = (1 + x) e<sup>x</sup></span>。</p>
  </div>
</div>
<div class="quiz" data-explain="积法则：(x eˣ)′ = 1·eˣ + x·eˣ = (1 + x)eˣ；链式法则用于 eᵍ⁽ˣ⁾ 时要乘内层导数，别漏。">
  <p class="q"><span class="mark">小测</span><span class="m">(x e<sup>x</sup>)′</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">e<sup>x</sup></span></button>
    <button type="button" data-ok="1"><span class="m">(1 + x) e<sup>x</sup></span></button>
    <button type="button" data-ok="0"><span class="m">x e<sup>x</sup></span></button>
    <button type="button" data-ok="0"><span class="m">e<sup>x</sup> + 1</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="drules"]'), { xmin: -2, xmax: 1.6, ymin: -4, ymax: 14 });
    var p = v.plot;
    var state = { mode: 'prod', a: 1, x0: 0.5 };
    var modes = {
      prod: {
        view: { xmin: -2, xmax: 1.6, ymin: -4, ymax: 14 },
        ar: [0.3, 2], xr: [-1.8, 1.3],
        f: function(x, a){ return (x * x + a) * Math.exp(x); },
        d: function(x, a){ return (x * x + 2 * x + a) * Math.exp(x); },
        name: '(x² + a) eˣ'
      },
      quot: {
        view: { xmin: -3, xmax: 3, ymin: -2.5, ymax: 2.5 },
        ar: [0.3, 2], xr: [-2.5, 2.5],
        f: function(x, a){ return (a * x + 1) / (x * x + 1); },
        d: function(x, a){
          var den = x * x + 1;
          return (a * den - (a * x + 1) * 2 * x) / (den * den);
        },
        name: '(a x + 1) / (x² + 1)'
      },
      chain: {
        view: { xmin: -2, xmax: 2, ymin: -2, ymax: 8 },
        ar: [0.3, 1.2], xr: [-1.6, 1.4],
        f: function(x, a){ return Math.exp(a * x); },
        d: function(x, a){ return a * Math.exp(a * x); },
        name: 'e^(a x)'
      }
    };
    addTabs(v.ctrl, [
      { label: '积法则', value: 'prod' },
      { label: '商法则', value: 'quot' },
      { label: '链式法则', value: 'chain' }
    ], 0, function(val){
      state.mode = val;
      var md = modes[val], vw = md.view;
      p.xmin = vw.xmin; p.xmax = vw.xmax; p.ymin = vw.ymin; p.ymax = vw.ymax;
      p.render();
      if (aSl && xSl){
        aSl.input.min = md.ar[0]; aSl.input.max = md.ar[1];
        xSl.input.min = md.xr[0]; xSl.input.max = md.xr[1];
        state.a = Math.min(md.ar[1], Math.max(md.ar[0], state.a));
        state.x0 = Math.min(md.xr[1], Math.max(md.xr[0], state.x0));
        aSl.set(state.a); xSl.set(state.x0);
      }
      draw();
    });
    var aSl, xSl;
    var row = sliderRow(v.ctrl);
    aSl = addSlider(row, { label: '参数 a', min: 0.3, max: 2, step: 0.1, value: 1, onInput: function(x){ state.a = x; draw(); } });
    xSl = addSlider(row, { label: '切点 x₀', min: -1.8, max: 1.3, step: 0.05, value: 0.5, onInput: function(x){ state.x0 = x; draw(); } });
    function draw(){
      var m = modes[state.mode], a = state.a, x0 = state.x0;
      var f = function(x){ return m.f(x, a); };
      var d = function(x){ return m.d(x, a); };
      var y0 = f(x0), k = d(x0), h = 1e-4;
      var numSlope = (f(x0 + h) - f(x0 - h)) / (2 * h);
      p.setDraw(function(){
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.line(function(x){ return y0 + k * (x - x0); }, { color: __c('--curve','#2f6b4f'), width: 2 });
        p.dot(x0, y0, { color: __c('--curve','#2f6b4f'), r: 5 });
        v.read.textContent = 'f(x) = ' + m.name + '   f(x₀) = ' + num(y0) + '   数值斜率 ' + num(numSlope) + '   公式 f′(x₀) = ' + num(k);
      });
    }
    draw();
  }
});

/* 4.2 不定积分与换元法 */
addSection({
  id: '4-2', part: '四 · 超越与微积分', title: '不定积分与换元法',
  html: `
<p>求导是把函数变得「更尖锐」，求积分是反过来问：<strong>谁的导数是它</strong>。这样的函数叫<strong>原函数</strong>，全体原函数写成不定积分，末尾的 <span class="m">+ C</span> 表示它们只差一个常数：</p>
<div class="def"><span class="label">定义（原函数与不定积分）</span>设 f 定义在区间 I 上。若 F′(x) = f(x) 对一切 x ∈ I 成立，则称 F 为 f 在 I 上的一个<strong>原函数</strong>。f 的全体原函数记作 <strong>不定积分</strong> <span class="m">∫ f(x) dx = F(x) + C</span>（C 为任意常数）：任意两个原函数只差一个常数。</div>
<div class="eq"><span class="tex" data-tex="\\int f(x)\\,dx = F(x) + C \\iff F'(x) = f(x)"></span></div>
<p>导数表倒过来读，就是基本积分表：</p>
<ul>
  <li><span class="m">∫ x<sup>a</sup> dx = x<sup>a+1</sup>/(a+1) + C</span>（<span class="m">a ≠ −1</span>）；<span class="m">∫ x<sup>−1</sup> dx = ln|x| + C</span></li>
  <li><span class="m">∫ e<sup>x</sup> dx = e<sup>x</sup> + C</span>，<span class="m">∫ cos x dx = sin x + C</span>，<span class="m">∫ sin x dx = −cos x + C</span></li>
</ul>
<h3>换元法：把链式法则倒过来</h3>
<p>链式法则说 <span class="m">[F(g(x))]′ = F′(g(x)) g′(x)</span>。两边积分，就得到换元公式：令 <span class="m">u = g(x)</span>，<span class="m">du = g′(x) dx</span>，</p>
<div class="eq"><span class="tex" data-tex="\\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du"></span></div>
<p>直观上，就是把「内层函数的导数」凑进微分里。例如 <span class="m">∫ 2x e<sup>x²</sup> dx</span>，注意到 <span class="m">(x²)′ = 2x</span>，令 <span class="m">u = x²</span>，就化为 <span class="m">∫ e<sup>u</sup> du = e<sup>x²</sup> + C</span>。</p>
<p>下图切换被积函数，拖动 <span class="m">C</span> 把整族原函数上下平移；虚线是 <span class="m">f</span>，绿色切线表示原函数在该点的斜率正好等于 <span class="m">f(x₀)</span>。</p>
<div class="viz" data-viz="anti"></div>
<div class="example">
  <span class="label">例 12</span>
  求 <span class="m">∫ 2x (x² + 1)⁵ dx</span>。
  <br><button class="reveal" type="button" data-target="a42" aria-expanded="false">查看解答</button>
  <div class="answer" id="a42">
    <p>令 <span class="m">u = x² + 1</span>，则 <span class="m">du = 2x dx</span>，原式 <span class="m">= ∫ u⁵ du = u⁶/6 + C</span>。</p>
    <p>代回：<span class="m">(x² + 1)⁶ / 6 + C</span>。验证：对结果求导正好得到 <span class="m">2x (x² + 1)⁵</span>。</p>
  </div>
</div>
<div class="quiz" data-explain="令 u = x²，du = 2x dx，∫ 2x eˣ² dx = ∫ eᵘ du = eᵘ + C = eˣ² + C。">
  <p class="q"><span class="mark">小测</span><span class="m">∫ 2x e<sup>x²</sup> dx</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">2e<sup>x²</sup> + C</span></button>
    <button type="button" data-ok="1"><span class="m">e<sup>x²</sup> + C</span></button>
    <button type="button" data-ok="0"><span class="m">x² e<sup>x²</sup> + C</span></button>
    <button type="button" data-ok="0"><span class="m">e<sup>2x</sup> + C</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="anti"]'), { xmin: -3, xmax: 3, ymin: -5, ymax: 11 });
    var p = v.plot;
    var state = { mode: 'poly', C: 0, k: 0.8, x0: 0.8 };
    var modes = {
      poly: {
        view: { xmin: -3, xmax: 3, ymin: -5, ymax: 11 },
        xr: [-2.5, 2.5],
        f: function(x, k){ return 2 * x; },
        F: function(x, k){ return x * x; },
        name: 'f(x) = 2x，F(x) = x²'
      },
      exp: {
        view: { xmin: -3, xmax: 3, ymin: -5, ymax: 11 },
        xr: [-2, 2],
        f: function(x, k){ return k * Math.exp(k * x); },
        F: function(x, k){ return Math.exp(k * x); },
        name: 'f(x) = k e^(kx)，F(x) = e^(kx)'
      },
      chain: {
        view: { xmin: -1.6, xmax: 1.6, ymin: -5, ymax: 11 },
        xr: [-1.4, 1.4],
        f: function(x, k){ return 2 * x * Math.exp(x * x); },
        F: function(x, k){ return Math.exp(x * x); },
        name: 'f(x) = 2x e^(x²)，F(x) = e^(x²)'
      }
    };
    addTabs(v.ctrl, [
      { label: '2x', value: 'poly' },
      { label: 'k e^(kx)', value: 'exp' },
      { label: '2x e^(x²)', value: 'chain' }
    ], 0, function(val){
      state.mode = val;
      var md = modes[val], vw = md.view;
      p.xmin = vw.xmin; p.xmax = vw.xmax; p.ymin = vw.ymin; p.ymax = vw.ymax;
      p.render();
      if (xSl){
        xSl.input.min = md.xr[0]; xSl.input.max = md.xr[1];
        state.x0 = Math.min(md.xr[1], Math.max(md.xr[0], state.x0));
        xSl.set(state.x0);
      }
      draw();
    });
    var xSl;
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '常数 C', min: -3, max: 3, step: 0.25, value: 0, onInput: function(x){ state.C = x; draw(); } });
    addSlider(row, { label: '参数 k', min: 0.3, max: 1, step: 0.05, value: 0.8, onInput: function(x){ state.k = x; draw(); } });
    xSl = addSlider(row, { label: '切点 x₀', min: -2.5, max: 2.5, step: 0.05, value: 0.8, onInput: function(x){ state.x0 = x; draw(); } });
    function draw(){
      var m = modes[state.mode], k = state.k, C = state.C, x0 = state.x0;
      var f = function(x){ return m.f(x, k); };
      var F = function(x){ return m.F(x, k) + C; };
      var Fm = function(x){ return m.F(x, k) + C - 2; };
      var Fp = function(x){ return m.F(x, k) + C + 2; };
      var y0 = F(x0), slope = f(x0);
      p.setDraw(function(){
        p.curve(Fm, { color: 'rgba(47,107,79,.22)', width: 1.5 });
        p.curve(Fp, { color: 'rgba(47,107,79,.22)', width: 1.5 });
        p.curve(F, { color: __c('--curve','#2f6b4f'), width: 2.4 });
        p.curve(f, { color: '#a04b2c', width: 1.8, dash: [6, 4] });
        p.line(function(x){ return y0 + slope * (x - x0); }, { color: '#3a5f8a', width: 1.6 });
        p.dot(x0, y0, { color: '#3a5f8a', r: 4.5 });
        v.read.textContent = m.name + '   F(x₀) = ' + num(y0) + '   F′(x₀) = ' + num(slope);
      });
    }
    draw();
  }
});

/* 4.3 定积分的性质与应用 */
addSection({
  id: '4-3', part: '四 · 超越与微积分', title: '定积分的性质与应用',
  html: `
<p>定积分 <span class="m">∫<sub>a</sub><sup>b</sup> f(x) dx</span> 是一个数，不是函数。它满足几条和求和完全一致的性质：</p>
<div class="eq"><span class="tex" data-tex="\\int_a^b (\\alpha f + \\beta g)\\,dx = \\alpha\\int_a^b f\\,dx + \\beta\\int_a^b g\\,dx"></span></div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\int_a^b f\\,dx = \\int_a^c f\\,dx + \\int_c^b f\\,dx,\\\\ &amp;\\int_a^b f\\,dx = -\\int_b^a f\\,dx \\end{aligned}"></span></div>
<p>若在区间上 <span class="m">f(x) ≥ g(x)</span>，则 <span class="m">∫<sub>a</sub><sup>b</sup> f dx ≥ ∫<sub>a</sub><sup>b</sup> g dx</span>（比较性质）。这些性质都来自「矩形面积可以合并、可以取负号」。</p>
<h3>应用一：净面积与总面积</h3>
<p>曲线在 <span class="m">x</span> 轴下方时，黎曼和给出的「面积」是<strong>负的</strong>。因此定积分算的是<strong>有向面积</strong>（净面积）：</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\text{净面积} = \\int_a^b f(x)\\,dx,\\\\ &amp;\\text{总面积} = \\int_a^b |f(x)|\\,dx \\end{aligned}"></span></div>
<p>下图 <span class="m">f(x) = x² − a</span>，在 <span class="m">[−b, b]</span> 上：绿色是正的部分，红棕色是负的部分。拖动 <span class="m">a</span> 让曲线上下移，观察净面积怎样被正负抵消。</p>
<div class="viz" data-viz="defint"></div>
<h3>应用二：累积与微积分基本定理</h3>
<p>把上限 <span class="m">b</span> 换成变量 <span class="m">x</span>，定义<strong>累积函数</strong> <span class="m">A(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt</span>，则</p>
<div class="eq"><span class="tex" data-tex="A'(x) = f(x)"></span></div>
<p>这就是微积分基本定理的另一半：积分和求导互逆。物理上也很直接：速度 <span class="m">v(t)</span> 的定积分是<strong>位移</strong>（可正可负），而 <span class="m">∫ |v(t)| dt</span> 才是<strong>路程</strong>。</p>
<div class="quiz" data-explain="由性质，∫₀² 3x² dx = [x³]₀² = 8 − 0 = 8；先找原函数再代端点。">
  <p class="q"><span class="mark">小测</span><span class="m">∫<sub>0</sub><sup>2</sup> 3x² dx</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="0">4</button>
    <button type="button" data-ok="1">8</button>
    <button type="button" data-ok="0">12</button>
    <button type="button" data-ok="0">6</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="defint"]'), { xmin: -2.5, xmax: 2.5, ymin: -2.5, ymax: 5 });
    var p = v.plot;
    var state = { a: 1, b: 2 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '平移 a（f = x² − a）', min: -1, max: 4, step: 0.1, value: 1, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '区间半宽 b', min: 0.2, max: 2.4, step: 0.05, value: 2, onInput: function(x){ state.b = x; draw(); } });
    function draw(){
      var a = state.a, b = state.b;
      var f = function(x){ return x * x - a; };
      var net = 2 * (b * b * b / 3 - a * b);
      var total = 0, N = 4000, lo = -b, hi = b;
      for (var i = 0; i < N; i++){
        var xm = lo + (hi - lo) * (i + 0.5) / N;
        total += Math.abs(f(xm)) * (hi - lo) / N;
      }
      p.setDraw(function(){
        var ctx = p.ctx;
        ctx.save();
        p.clip();
        var x0p = p.X(-b), x1p = p.X(b);
        var y0p = p.Y(0);
        for (var px = x0p; px < x1p; px += 1){
          var xv = p.xInv(px);
          var yv = f(xv);
          var yp = p.Y(yv);
          ctx.fillStyle = yv >= 0 ? __rgba('--curve',.2) : __rgba('--curve-2',.2);
          ctx.fillRect(px, Math.min(yp, y0p), 1, Math.abs(y0p - yp));
        }
        ctx.restore();
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.vline(-b, { color: '#a04b2c', dash: [4, 3], width: 1.2 });
        p.vline(b, { color: '#a04b2c', dash: [4, 3], width: 1.2 });
        p.dot(-b, 0, { color: '#a04b2c', r: 3.5 });
        p.dot(b, 0, { color: '#a04b2c', r: 3.5 });
        v.read.textContent = '净面积 ∫f = ' + num(net) + '   总面积 ∫|f| = ' + num(total) + '   区间 [−' + num(b) + ', ' + num(b) + ']';
      });
    }
    draw();
  }
});

/* 4.4 超越函数与超越方程 */
addSection({
  id: '4-4', part: '四 · 超越与微积分', title: '超越函数与超越方程',
  html: `
<p>有理数可以写成两个整数之比，代数数可以是任意整系数多项式方程的根。但还有一类数，它<strong>不是任何整系数多项式方程的根</strong>，称为<strong>超越数</strong>。<span class="m">e</span> 与 <span class="m">π</span> 都是超越数（Hermite 1873 证明 <span class="m">e</span>，Lindemann 1882 证明 <span class="m">π</span>），所以「化圆为方」用尺规作不出来。</p>
<p>相应地，<strong>超越函数</strong>指不是多项式（或多项式之商）的函数，指数、对数函数都是典型代表。它们常常出现在无法用初等代数列出解的<strong>超越方程</strong>里：</p>
<div class="eq"><span class="tex" data-tex="x = e^{-x} \\iff x e^x = 1,\\quad x = W(1) \\approx 0.567143"></span></div>
<p>这里的 <span class="m">W</span> 是朗伯 <span class="m">W</span> 函数，满足 <span class="m">W(z) e<sup>W(z)</sup> = z</span>。解这类方程有两条路：</p>
<ul>
  <li><strong>图像法</strong>：把方程拆成两条曲线，交点的横坐标就是解。下图里是直线 <span class="m">y = x</span> 与曲线 <span class="m">y = a e<sup>−x</sup></span>。</li>
  <li><strong>数值法</strong>：从初值 <span class="m">x₀</span> 出发反复代入 <span class="m">x<sub>n+1</sub> = a e<sup>−x<sub>n</sub></sup></span>（不动点迭代）；收敛较慢，因为斜率约 <span class="m">−0.57</span>。牛顿法则用切线加速：<span class="m">x<sub>n+1</sub> = x<sub>n</sub> − (x<sub>n</sub>e<sup>x<sub>n</sub></sup> − a)/((x<sub>n</sub> + 1)e<sup>x<sub>n</sub></sup>)</span>。</li>
</ul>
<p>指数函数还是<strong>增长与衰减</strong>的数学模型：<span class="m">N(t) = N₀ e<sup>kt</sup></span>。当 <span class="m">k &gt; 0</span> 时增长，翻倍时间 <span class="m">ln 2 / k</span>；当 <span class="m">k &lt; 0</span> 时衰减，半衰期 <span class="m">ln 2 / |k|</span>。拖动 <span class="m">a</span> 改变方程、拖动步数 <span class="m">n</span> 看不动点迭代一步步逼近交点。</p>
<div class="viz" data-viz="trans"></div>
<div class="example">
  <span class="label">例 13</span>
  解 <span class="m">x = e<sup>−x</sup></span>，并说明为什么它在 <span class="m">(0, 1)</span> 内有唯一解。
  <br><button class="reveal" type="button" data-target="a44" aria-expanded="false">查看解答</button>
  <div class="answer" id="a44">
    <p>令 <span class="m">g(x) = x − e<sup>−x</sup></span>。则 <span class="m">g′ = 1 + e<sup>−x</sup> &gt; 0</span>，严格递增；且 <span class="m">g(0) = −1 &lt; 0</span>，<span class="m">g(1) = 1 − e<sup>−1</sup> &gt; 0</span>。</p>
    <p>由介值定理和单调性，恰有一个根。数值约 <span class="m">0.567143</span>，可用不动点迭代或牛顿法求出。</p>
  </div>
</div>
<div class="quiz" data-explain="x = e⁻ˣ 即 x eˣ = 1，由 W 的定义得 x = W(1)；数值约 0.567143，介于 0.5 与 0.6 之间。">
  <p class="q"><span class="mark">小测</span>方程 <span class="m">x = e<sup>−x</sup></span> 的解是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">x = 0</span></button>
    <button type="button" data-ok="0"><span class="m">x = 0.5</span></button>
    <button type="button" data-ok="1"><span class="m">x = W(1) ≈ 0.5671</span></button>
    <button type="button" data-ok="0">没有实数解</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="trans"]'), { xmin: 0, xmax: 3, ymin: 0, ymax: 3 });
    var p = v.plot;
    var state = { a: 1, n: 3 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '参数 a（方程 x = a e⁻ˣ）', min: 0.2, max: 2, step: 0.05, value: 1, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '迭代步数 n', min: 0, max: 12, step: 1, value: 3, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function newton(a){
      var x = 1;
      for (var i = 0; i < 30; i++){
        var ex = Math.exp(x);
        x = x - (x * ex - a) / ((x + 1) * ex);
      }
      return x;
    }
    function draw(){
      var a = state.a, n = state.n;
      var exact = newton(a);
      var xs = [0];
      for (var k = 0; k < n; k++) xs.push(a * Math.exp(-xs[xs.length - 1]));
      var xn = xs[xs.length - 1];
      p.setDraw(function(){
        p.curve(function(x){ return a * Math.exp(-x); }, { color: __c('--curve','#2f6b4f'), width: 2.2 });
        p.curve(function(x){ return x; }, { color: '#3a5f8a', width: 1.6 });
        p.dot(exact, exact, { color: '#a04b2c', r: 5 });
        for (var j = 0; j < xs.length; j++){
          var px = xs[j];
          if (j > 0){
            var prev = xs[j - 1];
            p.seg(prev, prev, prev, px, { color: 'rgba(241,216,74,.95)', width: 2.2 });
            p.seg(prev, px, px, px, { color: 'rgba(241,216,74,.95)', width: 2.2 });
          }
          p.dot(px, px, { color: __c('--ink','#17251f'), r: 3 });
        }
        v.read.textContent = 'a = ' + num(a) + '   精确解 W(a) = ' + num(exact) + '   迭代 x_' + n + ' = ' + num(xn) + '   误差 = ' + num(Math.abs(xn - exact));
      });
    }
    draw();
  }
});

/* 4.5 增长速率比较 */
addSection({
  id: '4-5', part: '四 · 超越与微积分', title: '增长速率比较',
  html: `
<p>同样趋于无穷，速度可以差得很远。当 <span class="m">n → ∞</span> 时，对数、幂、指数三族函数按如下顺序排列（其中 <span class="m">a &gt; 0</span> 任意固定）：</p>
<div class="eq"><span class="tex" data-tex="\\ln n \\ll n^a \\ll e^n"></span></div>
<p>「≪」表示前者除以后者趋于 0。证明靠洛必达法则或泰勒展开：</p>
<div class="eq"><span class="tex" data-tex="\\lim_{n\\to\\infty}\\frac{\\ln n}{n^a} = \\lim_{n\\to\\infty}\\frac{1/n}{a\\,n^{a-1}} = 0"></span></div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} e^n &amp;= 1 + n + \\frac{n^2}{2!} + \\cdots + \\frac{n^k}{k!} + \\cdots\\\\ &amp;&gt; \\frac{n^k}{k!} \\implies \\frac{n^a}{e^n} \\to 0 \\end{aligned}"></span></div>
<p>所以不管幂指数 <span class="m">a</span> 多大（哪怕 <span class="m">a = 100</span>），指数最终都会反超；而对数无论多少次方也追不上任何一个正幂。<strong>阶</strong>是相对的：这决定了算法复杂度里 <span class="m">O(n log n)</span> 与 <span class="m">O(n²)</span>、<span class="m">O(2<sup>n</sup>)</span> 的差别。</p>
<p>下图纵轴用对数刻度 <span class="m">lg y</span>，这样才能把三个量级放在同一张图里。拖动 <span class="m">a</span> 改变幂函数的指数，拖动 <span class="m">n</span> 看三者在该点的实际取值与比值。</p>
<div class="viz" data-viz="growth"></div>
<div class="note"><b>别被小 n 骗了：</b>在 <span class="m">n = 2</span> 时 <span class="m">ln 2 ≈ 0.69</span> 比 <span class="m">n<sup>0.2</sup> ≈ 1.15</span> 小不了多少，但到了 <span class="m">n = 10<sup>6</sup></span>，<span class="m">ln n ≈ 13.8</span> 而 <span class="m">n<sup>0.2</sup> = 15.8</span>，差距还在拉大。比较阶要往远处看。</div>
<div class="quiz" data-explain="指数增长最快：n^a / e^n → 0 对任意 a > 0 成立，所以 eⁿ 的阶最高，ln n 最低。">
  <p class="q"><span class="mark">小测</span>当 <span class="m">n → ∞</span> 时，下列增长最慢的是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">e<sup>n</sup></span></button>
    <button type="button" data-ok="0"><span class="m">n<sup>0.5</sup></span></button>
    <button type="button" data-ok="1"><span class="m">ln n</span></button>
    <button type="button" data-ok="0"><span class="m">n<sup>2</sup></span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="growth"]'), { xmin: 1, xmax: 12, ymin: -1, ymax: 4 });
    var p = v.plot;
    var state = { a: 0.5, n: 6 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '幂指数 a', min: 0.2, max: 2, step: 0.05, value: 0.5, onInput: function(x){ state.a = x; draw(); } });
    addSlider(row, { label: '取样点 n', min: 2, max: 12, step: 0.5, value: 6, onInput: function(x){ state.n = x; draw(); } });
    function big(v){
      if (v >= 10000) return v.toExponential(2);
      if (v >= 100) return fmt(v, 1);
      return fmt(v, 2);
    }
    function draw(){
      var a = state.a, n = state.n;
      var l10 = Math.log(10);
      var cLog = function(x){ return Math.log(Math.log(x)) / l10; };
      var cPow = function(x){ return a * Math.log(x) / l10; };
      var cExp = function(x){ return x / l10; };
      p.setDraw(function(){
        p.curve(cLog, { color: '#3a5f8a', width: 2, a: 1.05, b: 12 });
        p.curve(cPow, { color: __c('--curve','#2f6b4f'), width: 2.2 });
        p.curve(cExp, { color: '#a04b2c', width: 2 });
        p.vline(n, { color: 'rgba(23,37,31,.3)', dash: [3, 3] });
        p.dot(n, cLog(n), { color: '#3a5f8a', r: 4 });
        p.dot(n, cPow(n), { color: __c('--curve','#2f6b4f'), r: 4.5 });
        p.dot(n, cExp(n), { color: '#a04b2c', r: 4 });
        p.text(8.6, 3.75, '蓝 ln n   绿 n^a   橙 eⁿ', { color: __c('--ink','#17251f'), italic: false, size: 11, dx: 0, dy: 0 });
        var lv = Math.log(n), pv = Math.pow(n, a);
        v.read.textContent = 'n = ' + num(n) + '   ln n = ' + big(lv) + '   n^a = ' + big(pv) + '   eⁿ = ' + big(Math.exp(n)) + '   （纵轴 lg y）';
      });
    }
    draw();
  }
});



/* ============================================================
   Part 5 —— 泛函分析预备
   ============================================================ */

/* 5.1 集合与映射 */
addSection({
  id: '5-1', part: '五 · 泛函分析预备', title: '集合与映射：单射、满射与可数性',
  html: `
<p>泛函分析研究的是「集合 + 结构」。第一步把两样最基础的东西说清楚：集合之间的<strong>映射</strong>，以及集合的<strong>大小</strong>（基数）。</p>
<div class="def"><span class="label">定义（单射 · 满射 · 双射）</span>设 <span class="m">f : X → Y</span>。若由 <span class="m">f(x₁) = f(x₂)</span> 必有 <span class="m">x₁ = x₂</span>，称 <span class="m">f</span> <strong>单射</strong>（不同的输入给出不同的输出）；若对每个 <span class="m">y ∈ Y</span> 都存在 <span class="m">x ∈ X</span> 使 <span class="m">f(x) = y</span>，称 <span class="m">f</span> <strong>满射</strong>；既单又满称为<strong>双射</strong>（一一对应）。</div>
<p>单射管「不撞车」，满射管「不漏点」。下图把 <span class="m">X</span> 的点排在左列、<span class="m">Y</span> 的点排在右列，箭头是 <span class="m">x → f(x)</span>：红色箭头表示多个输入撞到同一个输出，空心圆表示没被取到的值。切换四个例子对比三种情形。</p>
<div class="viz" data-viz="mapkind"></div>
<p>集合的运算同样重要：并 <span class="m">A ∪ B</span>、交 <span class="m">A ∩ B</span>、差 <span class="m">A − B</span>、补 <span class="m">A<sup>c</sup></span>。它们满足 <strong>De Morgan 律</strong>：</p>
<div class="eq"><span class="tex" data-tex="(A\\cup B)^c=A^c\\cap B^c,\\qquad (A\\cap B)^c=A^c\\cup B^c"></span> <span class="tag">De Morgan 律</span></div>
<p>证明只需一句「元素法」：<span class="m">x ∈ (A ∪ B)<sup>c</sup> ⇔ x ∉ A ∪ B ⇔ x ∉ A 且 x ∉ B ⇔ x ∈ A<sup>c</sup> ∩ B<sup>c</sup></span>。后面开集、闭集的运算（任意并、有限交）会反复用到这套翻译。</p>
<h3>可数集与不可数集</h3>
<p>若存在双射 <span class="m">f : N → A</span>，称 <span class="m">A</span> <strong>可数</strong>——意思是它的元素可以排成一列 <span class="m">a₁, a₂, a₃, …</span>，一个不漏。整数 <span class="m">Z</span> 与有理数 <span class="m">Q</span> 都可数（<span class="m">Q</span> 可按分子与分母之和逐层枚举），但实数 <span class="m">R</span> 不可数。</p>
<p>R 的不可数性靠 <strong>Cantor 对角线论证</strong>：假设 <span class="m">(0,1)</span> 中的数能排成 <span class="m">x₁, x₂, …</span>，把 <span class="m">xₙ</span> 写成十进制小数，构造一个新数 <span class="m">y</span>，使小数点后第 <span class="m">n</span> 位与 <span class="m">xₙ</span> 的第 <span class="m">n</span> 位不同，则 <span class="m">y</span> 与每个 <span class="m">xₙ</span> 都至少差一位——它没被排进去，矛盾。同样的对角线也说明幂集总比原集大：<span class="m">|P(A)| &gt; |A|</span>。写小数时要避开「<span class="m">0.4999… = 0.5000…</span>」这类双表示，约定不取循环 9 的写法，否则一个数会被排成两项，对角线构造会失效。</p>
<div class="note"><b>为什么关心集合大小：</b>无穷维空间里「基」是否可数、有没有可数稠密子集（可分性）、紧集能否被有限个球盖住，最终都落在集合论的语言里。</div>
<div class="quiz" data-explain="实数 R（甚至 (0,1)）不可数，这正是 Cantor 对角线论证的结论；整数 Z、有理数 Q、自然数 N 都能与 N 建立一一对应，都是可数集。">
  <p class="q"><span class="mark">小测</span>下列哪个集合是<strong>不可数</strong>的？</p>
  <div class="opts">
    <button type="button" data-ok="0">整数集 <span class="m">Z</span></button>
    <button type="button" data-ok="0">有理数集 <span class="m">Q</span></button>
    <button type="button" data-ok="1">实数集 <span class="m">R</span></button>
    <button type="button" data-ok="0">自然数集 <span class="m">N</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="mapkind"]'), { xmin: 0, xmax: 10, ymin: 0, ymax: 6.4 });
    var p = v.plot;
    var cases = [
      { name: 'f(x) = x', X: [0, 1, 2, 3], Y: [0, 1, 2, 3], f: [0, 1, 2, 3] },
      { name: 'f(x) = x²', X: [0, 1, 2], Y: [0, 1, 2, 3, 4], f: [0, 1, 4] },
      { name: 'f(x) = ⌊x/2⌋', X: [0, 1, 2, 3, 4], Y: [0, 1, 2], f: [0, 0, 1, 1, 2] },
      { name: 'f(x) = min(x, 1)', X: [0, 1, 2, 3], Y: [0, 1, 2, 3], f: [0, 1, 1, 1] }
    ];
    var state = { tab: 0 };
    addTabs(v.ctrl, [
      { label: '双射', value: 0 },
      { label: '单射非满射', value: 1 },
      { label: '满射非单射', value: 2 },
      { label: '既非单也非满', value: 3 }
    ], 0, function(val){ state.tab = Number(val); draw(); });
    function ypos(i, n){ return n === 1 ? 3 : 5.2 - i * 4.4 / (n - 1); }
    function draw(){
      var cs = cases[state.tab], X = cs.X, Y = cs.Y, f = cs.f;
      var used = {};
      f.forEach(function(y){ used[y] = (used[y] || 0) + 1; });
      var inj = f.every(function(y, i){ return f.indexOf(y) === i; });
      var sur = Y.every(function(y){ return used[y] > 0; });
      p.setDraw(function(){
        p.text(2.2, 5.78, 'X', { align: 'center', italic: false, size: 13 });
        p.text(7.8, 5.78, 'Y', { align: 'center', italic: false, size: 13 });
        X.forEach(function(x, i){
          var yy = ypos(i, X.length);
          p.dot(2.2, yy, { color: __c('--ink', '#17251f'), r: 4 });
          p.text(2.2, yy, String(x), { align: 'right', dx: -8, dy: 4, italic: false, size: 12 });
        });
        Y.forEach(function(y, j){
          var yy = ypos(j, Y.length);
          var miss = !(used[y] > 0);
          p.dot(7.8, yy, miss ? { open: true, color: __rgba('--ink', .45), r: 4 } : { color: __c('--ink', '#17251f'), r: 4 });
          p.text(7.8, yy, String(y), { align: 'left', dx: 8, dy: 4, italic: false, size: 12 });
        });
        X.forEach(function(x, i){
          var yx = ypos(i, X.length);
          var yy = ypos(Y.indexOf(f[i]), Y.length);
          var col = used[f[i]] > 1 ? '#a04b2c' : __c('--curve', '#2f6b4f');
          p.seg(2.2, yx, 7.8, yy, { color: col, width: used[f[i]] > 1 ? 1.8 : 1.4 });
          var dx = 5.6, dy = yy - yx, L = Math.sqrt(dx * dx + dy * dy) || 1;
          var ux = dx / L, uy = dy / L;
          p.seg(7.7, yy, 7.7 - 0.34 * ux + 0.13 * uy, yy - 0.34 * uy - 0.13 * ux, { color: col, width: 1.4 });
          p.seg(7.7, yy, 7.7 - 0.34 * ux - 0.13 * uy, yy - 0.34 * uy + 0.13 * ux, { color: col, width: 1.4 });
        });
        var kind = inj && sur ? '双射' : (inj ? '单射非满射' : (sur ? '满射非单射' : '既非单射也非满射'));
        v.read.textContent = cs.name + '   单射 ' + (inj ? '✓' : '✗') + '   满射 ' + (sur ? '✓' : '✗') + '   → ' + kind;
      });
    }
    draw();
  }
});

/* 5.2 ε-N 与 ε-δ 推理复习 */
addSection({
  id: '5-2', part: '五 · 泛函分析预备', title: 'ε-N 与 ε-δ 推理复习：量词顺序与证明模板',
  html: `
<p>第 3 部分已经用图像看过 <span class="m">ε-δ</span>；但真到写证明时，卡人的往往不是定义，而是<strong>量词的顺序</strong>与「先给 ε、后找 N」的逻辑。这一节把两个定义拆成可以反复套用的模板。</p>
<div class="def"><span class="label">定义（数列极限）</span><span class="m">aₙ → L</span> 的意思是：对任意 <span class="m">ε &gt; 0</span>，存在 <span class="m">N</span>，使得当 <span class="m">n &gt; N</span> 时都有 <span class="m">|aₙ − L| &lt; ε</span>。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &\\lim_{n\\to\\infty}a_n=L:\\quad \\forall\\varepsilon>0\\ \\exists N\\ \\forall n>N:\\ |a_n-L|<\\varepsilon\\\\ &\\text{不收敛：}\\quad \\forall L\\ \\exists\\varepsilon_0>0\\ \\forall N\\ \\exists n>N:\\ |a_n-L|\\ge\\varepsilon_0 \\end{aligned}"></span> <span class="tag">量词的形式写法</span></div>
<p>把量词当成一场游戏：<strong>对手先递给你一个 ε，你后手交出一个 N</strong>。所以 N 可以依赖 ε，但绝不能依赖 n（n 是在 N 之后才任取的）。否定一个命题时，量词逐个翻转（<span class="m">∀ ⇄ ∃</span>），顺序保持不变。</p>
<div class="note"><b>常见错误：</b>先说「取 n 充分大」再定 N；或者把 <span class="m">∀ε∃N</span> 写成 <span class="m">∃N∀ε</span>（后者要求一个 N 对所有 ε 同时生效，是强得多的命题）。</div>
<h3>写证明的三步模板</h3>
<ul>
  <li><strong>草稿</strong>：从目标 <span class="m">|aₙ − L| &lt; ε</span> 出发，解出 <span class="m">n &gt; g(ε)</span>，由此看出 N 该取多少。这一步不会写进证明。</li>
  <li><strong>正式</strong>：任给 <span class="m">ε &gt; 0</span>，取一个比 <span class="m">g(ε)</span> 大的整数 <span class="m">N</span>，当 <span class="m">n &gt; N</span> 时逐行放缩到 <span class="m">&lt; ε</span>。</li>
  <li><strong>核对</strong>：N 里有没有 n？放缩每一步是否对 <span class="m">n &gt; N</span> 成立？</li>
</ul>
<div class="example">
  <span class="label">例</span>
  用定义证明 <span class="m">aₙ = (2n + 1)/(n + 3) → 2</span>。
  <br><button class="reveal" type="button" data-target="a52" aria-expanded="false">查看解答</button>
  <div class="answer" id="a52">
    <p><strong>草稿：</strong><span class="m">|aₙ − 2| = |(2n + 1) − 2(n + 3)|/(n + 3) = 5/(n + 3)</span>。要 <span class="m">5/(n + 3) &lt; ε</span>，只需 <span class="m">n &gt; 5/ε − 3</span>。</p>
    <p><strong>正式：</strong>任给 <span class="m">ε &gt; 0</span>，取 <span class="m">N</span> 为比 <span class="m">5/ε</span> 大的最小整数（如 <span class="m">5/ε</span> 不是整数就向上取整）。当 <span class="m">n &gt; N</span> 时 <span class="m">n + 3 &gt; 5/ε</span>，于是 <span class="m">|aₙ − 2| = 5/(n + 3) &lt; ε</span>。证毕。</p>
  </div>
</div>
<p>下图把这件事画了出来：<span class="m">aₙ = 2 + (−1)ⁿ/n</span>，黄色带是 <span class="m">(2 − ε, 2 + ε)</span>。拖动 ε，程序直接给出「比 1/ε 大的最小整数」N：越过竖线之后的点全部落进带内。</p>
<div class="viz" data-viz="epsn"></div>
<h3>从 ε-N 到 ε-δ</h3>
<p>函数极限与连续只把「n 趋于无穷」换成「x 趋于 a」：</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &\\lim_{x\\to a}f(x)=L:\\quad \\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x:\\ 0<|x-a|<\\delta\\Rightarrow |f(x)-L|<\\varepsilon\\\\ &f\\text{ 在 }a\\text{ 连续}:\\quad \\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x:\\ |x-a|<\\delta\\Rightarrow |f(x)-f(a)|<\\varepsilon \\end{aligned}"></span> <span class="tag">函数极限与连续</span></div>
<p>两者的差别只在有没有挖去 <span class="m">a</span> 这一点（极限不管 <span class="m">f(a)</span> 取什么）。同样，<span class="m">δ</span> 允许依赖 <span class="m">ε</span> 与 <span class="m">a</span>；如果它能只依赖 <span class="m">ε</span>、对区间上所有 <span class="m">a</span> 通用，那就是 5-9 节的<strong>一致连续</strong>。第 6 部分把 <span class="m">|x − a|</span> 换成距离 <span class="m">d(x, a)</span>，这个模板一字不改地继续用。</p>
<div class="quiz" data-explain="N 是在 ε 给定之后才选出的，所以可以依赖 ε；但 n 是在 N 之后再任取的，N 如果依赖 n 就会循环论证，等于对每个 n 各找各的 N，不再是「从某项起全部成立」。">
  <p class="q"><span class="mark">小测</span>在 <span class="m">∀ε &gt; 0 ∃N ∀n &gt; N: |aₙ − L| &lt; ε</span> 中，<span class="m">N</span> 可以依赖什么？</p>
  <div class="opts">
    <button type="button" data-ok="1">只依赖 <span class="m">ε</span></button>
    <button type="button" data-ok="0">可以依赖 <span class="m">n</span></button>
    <button type="button" data-ok="0">同时依赖 <span class="m">ε</span> 与 <span class="m">n</span></button>
    <button type="button" data-ok="0">不能依赖任何东西，必须是固定的</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="epsn"]'), { xmin: 0, xmax: 26, ymin: 1.2, ymax: 2.8 });
    var p = v.plot;
    var L = 2;
    var a = function(n){ return L + Math.pow(-1, n) / n; };
    var state = { eps: 0.2 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '误差容限 ε', min: 0.05, max: 0.6, step: 0.01, value: 0.2, onInput: function(t){ state.eps = t; draw(); } });
    function draw(){
      var e = state.eps;
      var N = Math.ceil(1 / e);
      p.setDraw(function(){
        p.bandY(L - e, L + e, { color: __c('--accent', '#f1d84a'), alpha: .28 });
        p.hline(L, { color: __c('--curve', '#2f6b4f'), dash: [], width: 1.5 });
        p.text(25.6, L, 'L = 2', { color: __c('--curve', '#2f6b4f'), align: 'right', dy: -6, italic: false, size: 12 });
        var lastOut = 0;
        for (var n = 1; n <= 25; n++){
          var y = a(n);
          var inside = Math.abs(y - L) < e;
          if (!inside) lastOut = n;
          p.dot(n, y, { color: inside ? __c('--curve', '#2f6b4f') : '#a04b2c', r: inside ? 2.8 : 3.6 });
        }
        var xN = Math.min(N + 0.5, 25);
        p.vline(xN, { color: __rgba('--ink', .5), dash: [5, 4], width: 1.3 });
        p.text(xN, 2.74, 'N = ' + (N > 25 ? '> 25' : String(N)), { align: 'center', dy: 0, italic: false, size: 12 });
        v.read.textContent = 'aₙ = 2 + (−1)ⁿ/n   ε = ' + num(e) + '   取 N = ceil(1/ε) = ' + N + '   n > N 的点全部落进带内（最小的越界序号 = ' + lastOut + '）';
      });
    }
    draw();
  }
});

/* 5.3 实数完备性 */
addSection({
  id: '5-3', part: '五 · 泛函分析预备', title: '实数完备性：sup / inf、Cauchy 与 Weierstrass',
  html: `
<p>有理数轴上有「洞」：<span class="m">√2</span> 附近的数列可以越靠越近却停不下来。把洞补上得到的实数系 <span class="m">R</span> 有一个本质性质——<strong>完备性</strong>。整套极限理论都架在它上面，而它有几种彼此等价的说法。</p>
<div class="def"><span class="label">定义（上确界 · 下确界）</span>设 <span class="m">S ⊆ R</span> 非空。若 <span class="m">M</span> 满足 (i) 对一切 <span class="m">s ∈ S</span> 有 <span class="m">s ≤ M</span>（<span class="m">M</span> 是上界）；(ii) 对任意 <span class="m">ε &gt; 0</span> 存在 <span class="m">s ∈ S</span> 使 <span class="m">s &gt; M − ε</span>（再小一点就不是上界），则称 <span class="m">M</span> 为 <span class="m">S</span> 的<strong>上确界</strong>，记作 <span class="m">sup S</span>。<strong>下确界</strong> <span class="m">inf S</span> 对称定义：最大下界。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &\\sup S=M:\\quad \\forall s\\in S,\\ s\\le M,\\quad \\forall\\varepsilon>0,\\ \\exists s\\in S,\\ s>M-\\varepsilon\\\\ &\\inf S=m:\\quad \\forall s\\in S,\\ s\\ge m,\\quad \\forall\\varepsilon>0,\\ \\exists s\\in S,\\ s<m+\\varepsilon \\end{aligned}"></span> <span class="tag">确界的刻画</span></div>
<p>注意 <span class="m">sup S</span> 不一定属于 <span class="m">S</span>。对 <span class="m">S = {1 − 1/n : n ≥ 1}</span> 有 <span class="m">sup S = 1</span>，而 <span class="m">1</span> 不在 <span class="m">S</span> 里，所以 <span class="m">S</span> 没有最大元。只有最大值被取到时才能写 <span class="m">max S</span>。</p>
<div class="viz" data-viz="supinf"></div>
<p>拖动候选上界 <span class="m">M</span> 与 <span class="m">ε</span>：<span class="m">M &lt; 1</span> 时总有 <span class="m">s</span> 跑到 <span class="m">M</span> 之上；<span class="m">M &gt; 1</span> 时 <span class="m">M − ε</span> 与 <span class="m">M</span> 之间可选得足够空，说明 <span class="m">M</span> 还能再调小；只有 <span class="m">M = 1</span> 对一切 <span class="m">ε</span> 都满足第二条。</p>
<h3>完备性的几种等价说法</h3>
<p><strong>确界原理</strong>：非空有上界的 <span class="m">S ⊆ R</span> 必有上确界。这是实数系的完备性公理，由它可以推出下面每一条，反过来每一条也都推得出确界原理：</p>
<ul>
  <li><strong>单调有界定理</strong>：单调递增且有上界的数列必收敛，极限就是 <span class="m">sup aₙ</span>。</li>
  <li><strong>区间套定理</strong>：闭区间列 <span class="m">[aₙ, bₙ]</span> 满足 <span class="m">[aₙ₊₁, bₙ₊₁] ⊆ [aₙ, bₙ]</span> 且长度趋于 0，则它们交于唯一一点。</li>
  <li><strong>Cauchy 收敛准则</strong>：<span class="m">(aₙ)</span> 收敛 ⇔ <span class="m">(aₙ)</span> 是 Cauchy 列：<span class="m">∀ε &gt; 0 ∃N ∀m, n &gt; N: |aₘ − aₙ| &lt; ε</span>。</li>
  <li><strong>Bolzano–Weierstrass 定理</strong>（Weierstrass 聚点原理）：有界数列必有收敛子列。</li>
  <li><strong>Heine–Borel 定理</strong>：闭区间 <span class="m">[a, b]</span> 的任何开覆盖都有有限子覆盖。</li>
</ul>
<p>其中 Cauchy 准则最像「完备性」的本义：不用事先知道极限是谁，也能判断收敛。第 6 部分的完备空间定义，就是把这条性质从 <span class="m">R</span> 搬到任意度量空间上。</p>
<div class="quiz" data-explain="1 − 1/n 始终小于 1，且 n → ∞ 时趋于 1；对任意 ε > 0，取 n > 1/ε 就有 1 − 1/n > 1 − ε，所以 1 是最小上界。S 中没有最大元，但上确界存在且等于 1。">
  <p class="q"><span class="mark">小测</span>集合 <span class="m">S = {1 − 1/n : n = 1, 2, …}</span> 的上确界 <span class="m">sup S</span> 是？</p>
  <div class="opts">
    <button type="button" data-ok="0">0</button>
    <button type="button" data-ok="1">1</button>
    <button type="button" data-ok="0">不存在</button>
    <button type="button" data-ok="0">1/2</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="supinf"]'), { xmin: -0.05, xmax: 2.08, ymin: -0.55, ymax: 1.15 });
    var p = v.plot;
    var state = { M: 1.15, eps: 0.12 };
    var S = [];
    for (var k = 1; k <= 60; k++) S.push(1 - 1 / k);
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '候选上界 M', min: 0.5, max: 1.6, step: 0.01, value: 1.15, onInput: function(x){ state.M = x; draw(); } });
    var row2 = sliderRow(v.ctrl);
    addSlider(row2, { label: '间隙 ε', min: 0.02, max: 0.45, step: 0.01, value: 0.12, onInput: function(x){ state.eps = x; draw(); } });
    function draw(){
      var M = state.M, e = state.eps;
      var isUB = S.every(function(s){ return s <= M + 1e-12; });
      var near = S.some(function(s){ return s > M - e && s <= M + 1e-12; });
      p.setDraw(function(){
        p.hline(0, { color: __rgba('--ink', .5), dash: [], width: 1.2 });
        p.bandX(M - e, M, { color: __c('--accent', '#f1d84a'), alpha: .28 });
        p.vline(M, { color: '#a04b2c', dash: [5, 4], width: 1.6 });
        p.text(M, 0.62, 'M = ' + num(M), { color: '#a04b2c', align: 'center', dy: 0, italic: false, size: 12 });
        p.vline(1, { color: __c('--curve', '#2f6b4f'), dash: [6, 3], width: 1.8 });
        p.text(1, 0.84, 'sup S = 1', { color: __c('--curve', '#2f6b4f'), align: 'right', dx: -6, italic: false, size: 12 });
        S.forEach(function(s){ p.dot(s, 0, { color: __c('--ink', '#17251f'), r: 2.6 }); });
        p.dot(1, 0, { open: true, color: __c('--curve', '#2f6b4f'), r: 3.5 });
        var verdict = !isUB ? 'M 不是上界（有 s ∈ S 超过 M）'
          : (near ? 'M 是上界，且 (M−ε, M] 内有 S 的点' : 'M 是上界，但 (M−ε, M] 内没有 S 的点');
        v.read.textContent = 'M = ' + num(M) + '   ε = ' + num(e) + '   ' + verdict + '   ；真 sup S = 1（1 ∉ S）';
      });
    }
    draw();
  }
});

/* 5.4 上下极限 */
addSection({
  id: '5-4', part: '五 · 泛函分析预备', title: '上下极限：limsup 与 liminf',
  html: `
<p>有界数列不一定收敛：<span class="m">(−1)ⁿ</span> 在 <span class="m">±1</span> 之间跳。但它显然有「最高的聚点」和「最低的聚点」——<strong>上下极限</strong>就是把这两个数用确界写出来。有了它们，「极限不存在」也能量化成一句话：<span class="m">limsup ≠ liminf</span>。</p>
<div class="def"><span class="label">定义（上极限 · 下极限）</span>对数列 <span class="m">(aₙ)</span>，令 <span class="m">u<sub>N</sub> = sup{ aₖ : k ≥ N }</span>（前 <span class="m">N − 1</span> 项不管，只看尾巴）。<span class="m">u<sub>N</sub></span> 随 N 减小而不增，若它收敛，称其极限为<strong>上极限</strong> <span class="m">limsup aₙ</span>；把 sup 换成 inf 得<strong>下极限</strong> <span class="m">liminf aₙ</span>。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &\\limsup_{n\\to\\infty}a_n=\\lim_{N\\to\\infty}\\sup_{k\\ge N}a_k=\\inf_{N\\ge1}\\sup_{k\\ge N}a_k\\\\ &\\liminf_{n\\to\\infty}a_n=\\lim_{N\\to\\infty}\\inf_{k\\ge N}a_k=\\sup_{N\\ge1}\\inf_{k\\ge N}a_k\\\\ &\\liminf a_n\\le\\limsup a_n,\\qquad \\lim a_n\\ \\text{存在}\\iff\\liminf a_n=\\limsup a_n \\end{aligned}"></span> <span class="tag">上下极限</span></div>
<p>几个等价的解读，用哪个顺手用哪个：</p>
<ul>
  <li><span class="m">limsup aₙ</span> 是<strong>最大的子列极限</strong>（包含 ±∞ 的推广），<span class="m">liminf</span> 是最小的子列极限。</li>
  <li><span class="m">limsup aₙ &lt; M</span> ⇔ 存在 <span class="m">N</span> 使 <span class="m">n &gt; N</span> 后一律 <span class="m">aₙ &lt; M</span>；<span class="m">limsup aₙ &gt; m</span> ⇔ 有无穷多项 <span class="m">aₙ &gt; m</span>。即「最终的上界」与「反复出现的值」。</li>
  <li>有界性的用处：<span class="m">(aₙ)</span> 有界 ⇒ <span class="m">u<sub>N</sub></span> 单调有界 ⇒ 极限存在；无界时允许 <span class="m">limsup = +∞</span> 或 <span class="m">liminf = −∞</span>。</li>
</ul>
<p>看例子 <span class="m">aₙ = 1 + (−1)ⁿ(1 + 1/n)</span>：偶数项 <span class="m">2 + 1/n → 2</span>，奇数项 <span class="m">−1/n → 0</span>，所以 <span class="m">limsup = 2</span>、<span class="m">liminf = 0</span>，数列本身发散。下图画出尾巴的上确界（绿色阶梯）与下确界（蓝色阶梯），拖动 N 看它们各自怎样逼近 2 与 0。</p>
<div class="viz" data-viz="limsup"></div>
<h3>运算性质（常用来直接读结论）</h3>
<ul>
  <li><span class="m">limsup(aₙ + bₙ) ≤ limsup aₙ + limsup bₙ</span>，<span class="m">liminf(aₙ + bₙ) ≥ liminf aₙ + liminf bₙ</span>；<span class="m">c &gt; 0</span> 时 <span class="m">limsup(c aₙ) = c·limsup aₙ</span>。</li>
  <li>Bolzano–Weierstrass 的再证：有界数列有有限 <span class="m">limsup</span>，取子列逐项逼近它即得收敛子列。</li>
  <li>级数的根值判别法其实是 <span class="m">limsup |aₖ|<sup>1/k</sup> &lt; 1</span>：上下极限让「比值/根值极限不存在」的级数也能判。</li>
  <li>第 6 部分里，<span class="m">limsup</span> 用来定义一致收敛的失败与 Lᵖ 空间中的控制收敛，思路相同：先管住尾巴的最坏情况。</li>
</ul>
<div class="quiz" data-explain="偶数子列 a₂ₖ = 1 + 1/(2k) → 1，奇数子列 a₂ₖ₋₁ = −1 + 1/(2k−1) → −1。子列极限只有 1 与 −1 两个，最大的就是上极限 1；下极限是 −1，两者不等所以数列发散。">
  <p class="q"><span class="mark">小测</span>数列 <span class="m">aₙ = (−1)ⁿ + 1/n</span> 的上极限 <span class="m">limsup aₙ</span> 是？</p>
  <div class="opts">
    <button type="button" data-ok="1">1</button>
    <button type="button" data-ok="0">−1</button>
    <button type="button" data-ok="0">0</button>
    <button type="button" data-ok="0">不存在</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="limsup"]'), { xmin: 0, xmax: 41, ymin: -0.45, ymax: 2.55 });
    var p = v.plot;
    var a = function(n){ return 1 + Math.pow(-1, n) * (1 + 1 / n); };
    var state = { N: 8 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '只看尾巴 n ≥ N', min: 1, max: 30, step: 1, value: 8, fmt: function(t){ return String(Math.round(t)); }, onInput: function(t){ state.N = Math.round(t); draw(); } });
    function draw(){
      var N = state.N;
      var U = {}, Lw = {};
      var mx = -Infinity, mn = Infinity;
      for (var n = 40; n >= 1; n--){
        mx = Math.max(mx, a(n)); mn = Math.min(mn, a(n));
        U[n] = mx; Lw[n] = mn;
      }
      p.setDraw(function(){
        p.hline(2, { color: __c('--curve', '#2f6b4f'), dash: [6, 4], width: 1.4 });
        p.text(22, 2.18, 'limsup = 2', { color: __c('--curve', '#2f6b4f'), align: 'center', dy: 0, italic: false, size: 12 });
        p.hline(0, { color: '#3a5f8a', dash: [6, 4], width: 1.4 });
        p.text(22, 0.3, 'liminf = 0', { color: '#3a5f8a', align: 'center', dy: 0, italic: false, size: 12 });
        for (var n = 1; n <= 40; n++){
          var inTail = n >= N;
          p.dot(n, a(n), { color: inTail ? __c('--ink', '#17251f') : __rgba('--ink', .28), r: inTail ? 3 : 2.2 });
        }
        for (var k = N; k < 40; k++){
          p.seg(k, U[k], k + 1, U[k], { color: __c('--curve', '#2f6b4f'), width: 1.8 });
          p.seg(k, Lw[k], k + 1, Lw[k], { color: '#3a5f8a', width: 1.8 });
        }
        p.vline(N - 0.5, { color: '#a04b2c', dash: [5, 4], width: 1.3 });
        p.text(N - 0.5, 2.45, 'N = ' + N, { color: '#a04b2c', align: 'center', dy: 0, italic: false, size: 12 });
        v.read.textContent = 'N = ' + N + '   sup{aₖ: k ≥ N} = ' + num(U[N]) + '   inf{aₖ: k ≥ N} = ' + num(Lw[N]) + '   → limsup = 2, liminf = 0（数列发散）';
      });
    }
    draw();
  }
});

/* 5.5 常用不等式 */
addSection({
  id: '5-5', part: '五 · 泛函分析预备', title: '常用不等式：三角、AM–GM、Cauchy–Schwarz、Minkowski 与 Jensen',
  html: `
<p>分析里的估计，最后几乎都落在几条不等式上。它们不是彼此无关的技巧：三角不等式是 Minkowski 的特例，Cauchy–Schwarz 是内积里的「夹角 ≤ 1」，Jensen 是凸性的直接翻译。先把它们放在一起，后面用起来才顺手。</p>
<h3>1. 三角不等式</h3>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &|a+b|\\le|a|+|b|,\\qquad \\big|\\|x\\|-\\|y\\|\\big|\\le\\|x-y\\|\\\\ &\\|x+y\\|_p\\le\\|x\\|_p+\\|y\\|_p\\quad(p\\ge1) \\end{aligned}"></span> <span class="tag">三角不等式</span></div>
<p>数轴上的版本来自「两点之间直线最短」；向量与函数的版本是范数公理的第三条。反向形式 <span class="m">|‖x‖ − ‖y‖| ≤ ‖x − y‖</span> 常用来估计范数之差。</p>
<h3>2. AM–GM 与四个均值</h3>
<div class="eq"><span class="tex" data-tex="\\frac{2ab}{a+b}\\le\\sqrt{ab}\\le\\frac{a+b}{2}\\le\\sqrt{\\frac{a^2+b^2}{2}}\\qquad(a,b>0)"></span> <span class="tag">HM ≤ GM ≤ AM ≤ QM</span></div>
<p>一般 <span class="m">n</span> 元形式 <span class="m">(a₁ + ⋯ + aₙ)/n ≥ (a₁⋯aₙ)<sup>1/n</sup></span>，等号当且仅当所有 <span class="m">aᵢ</span> 相等。下面是 <span class="m">a + b = 2</span> 时的四个均值：拖动 <span class="m">a</span>，只有 <span class="m">a = b = 1</span> 时四条曲线碰到一起。</p>
<div class="viz" data-viz="means"></div>
<h3>3. Cauchy–Schwarz 不等式</h3>
<div class="eq"><span class="tex" data-tex="\\Big(\\sum_{i=1}^n a_i b_i\\Big)^2\\le\\Big(\\sum_{i=1}^n a_i^2\\Big)\\Big(\\sum_{i=1}^n b_i^2\\Big),\\qquad\\Big(\\int f g\\Big)^2\\le\\int f^2\\int g^2"></span> <span class="tag">Cauchy–Schwarz</span></div>
<p>证明只有两行：对任意 <span class="m">t ∈ R</span>，</p>
<div class="eq"><span class="tex" data-tex="0\\le\\sum_i(a_i+tb_i)^2=\\Big(\\sum_i b_i^2\\Big)t^2+2\\Big(\\sum_i a_i b_i\\Big)t+\\Big(\\sum_i a_i^2\\Big)"></span></div>
<p>右边是关于 <span class="m">t</span> 的非负二次式，判别式 <span class="m">Δ ≤ 0</span> 正是所求。等号成立 ⇔ 两组数成比例（<span class="m">a = λb</span>）。第 6 部分会把它写成 <span class="m">|⟨x, y⟩| ≤ ‖x‖‖y‖</span>，是一切内积空间的起点。</p>
<h3>4. Minkowski 不等式</h3>
<div class="eq"><span class="tex" data-tex="\\Big(\\sum_{i=1}^n|x_i+y_i|^p\\Big)^{1/p}\\le\\Big(\\sum_{i=1}^n|x_i|^p\\Big)^{1/p}+\\Big(\\sum_{i=1}^n|y_i|^p\\Big)^{1/p},\\quad p\\ge1"></span> <span class="tag">Minkowski</span></div>
<p>它就是 <span class="m">‖x + y‖<sub>p</sub> ≤ ‖x‖<sub>p</sub> + ‖y‖<sub>p</sub></span>，说明 <span class="m">‖·‖<sub>p</sub></span> 满足三角不等式、确实是范数（<span class="m">p = 2</span> 由 Cauchy–Schwarz 推出，一般的 <span class="m">p</span> 要用 Hölder 不等式）。这也解释了 6-2 节为什么坚持 <span class="m">p ≥ 1</span>：<span class="m">p &lt; 1</span> 时三角不等式失效。</p>
<h3>5. Jensen 不等式</h3>
<div class="eq"><span class="tex" data-tex="f\\ \\text{凸}\\ \\Rightarrow\\ f\\!\\left(\\frac{x_1+\\cdots+x_n}{n}\\right)\\le\\frac{f(x_1)+\\cdots+f(x_n)}{n}"></span> <span class="tag">Jensen</span></div>
<p>在 <span class="m">R</span> 上，<span class="m">f</span> 凸 ⇔ <span class="m">f″ ≥ 0</span>；直观是「弦在图像上方」，所以把加权平均点的函数值压在函数值的平均之下。取 <span class="m">f(x) = eˣ</span> 得 <span class="m">e<sup>(x+y)/2</sup> ≤ (eˣ + eʸ)/2</span>；取 <span class="m">f(x) = −ln x</span> 就还原出 AM–GM。带权重 <span class="m">λᵢ</span> 的版本同样成立。</p>
<div class="quiz" data-explain="由 AM–GM，√(xy) ≤ (x+y)/2 = 2，所以 xy ≤ 4；等号在 x = y = 2 时取到。此时 GM = AM = 2，正是四条均值曲线相碰的点。">
  <p class="q"><span class="mark">小测</span>正数 <span class="m">x, y</span> 满足 <span class="m">x + y = 4</span>，则 <span class="m">xy</span> 的最大值是？</p>
  <div class="opts">
    <button type="button" data-ok="1">4</button>
    <button type="button" data-ok="0">2</button>
    <button type="button" data-ok="0">8</button>
    <button type="button" data-ok="0">16</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="means"]'), { xmin: -0.05, xmax: 2.05, ymin: -0.06, ymax: 1.5 });
    var p = v.plot;
    var state = { a: 0.35 };
    var HM = function(x){ var b = 2 - x; return 2 * x * b / 2; };
    var GM = function(x){ var b = 2 - x; return Math.sqrt(x * b); };
    var AM = function(x){ return 1; };
    var QM = function(x){ var b = 2 - x; return Math.sqrt((x * x + b * b) / 2); };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: 'a（b = 2 − a）', min: 0.05, max: 1.95, step: 0.01, value: 0.35, onInput: function(t){ state.a = t; draw(); } });
    function draw(){
      var a = state.a, b = 2 - a;
      p.setDraw(function(){
        p.curve(HM, { a: 0.01, b: 1.99, color: '#a04b2c', width: 1.8 });
        p.curve(GM, { a: 0.01, b: 1.99, color: __c('--curve', '#2f6b4f'), width: 1.8 });
        p.curve(AM, { a: 0.01, b: 1.99, color: __rgba('--ink', .55), dash: [5, 4], width: 1.5 });
        p.curve(QM, { a: 0.01, b: 1.99, color: '#3a5f8a', width: 1.8 });
        p.text(0.06, HM(0.06) + 0.02, 'HM', { color: '#a04b2c', italic: false, size: 11 });
        p.text(0.06, GM(0.06) + 0.02, 'GM', { color: __c('--curve', '#2f6b4f'), italic: false, size: 11 });
        p.text(0.06, 1.02, 'AM', { color: __rgba('--ink', .55), italic: false, size: 11 });
        p.text(0.06, QM(0.06) + 0.02, 'QM', { color: '#3a5f8a', italic: false, size: 11 });
        p.vline(a, { color: __rgba('--ink', .4), dash: [4, 3], width: 1.1 });
        var cols = ['#a04b2c', __c('--curve', '#2f6b4f'), __c('--ink', '#17251f'), '#3a5f8a'];
        var vals = [HM(a), GM(a), AM(a), QM(a)];
        vals.forEach(function(val, i){
          p.dot(a, val, { color: cols[i], r: 4 });
        });
        v.read.textContent = 'a = ' + num(a) + '   b = ' + num(b) + '   HM = ' + num(vals[0]) + ' ≤ GM = ' + num(vals[1]) + ' ≤ AM = ' + num(vals[2]) + ' ≤ QM = ' + num(vals[3]);
      });
    }
    draw();
  }
});

/* 5.6 实数的构造：有理数 Cauchy 列的完备化 */
addSection({
  id: '5-6', part: '五 · 泛函分析预备', title: '实数的构造：有理数 Cauchy 列的完备化',
  html: `
<p>5-3 节把「实数完备」当成公理用；但实数本身是从有理数造出来的。有理数轴上有洞：<span class="m">1, 1.4, 1.41, 1.414, …</span> 是一个有理 Cauchy 列，却在 <span class="m">Q</span> 中停不下来（没有有理数能当它的极限）。Cantor 的办法非常直接：<strong>把这些「想收敛的列」本身当作那个极限。</strong></p>
<div class="def"><span class="label">构造（Cantor 完备化）</span>记 <span class="m">C</span> 为一切有理 Cauchy 列的集合，在 <span class="m">C</span> 上定义关系
<div class="eq"><span class="tex" data-tex="(a_n)\\sim(b_n)\\iff \\forall\\varepsilon>0\\ \\exists N\\ \\forall n>N:\\ |a_n-b_n|<\\varepsilon"></span></div>
它确实是等价关系（自反、对称、传递都用三角不等式）。把实数定义为等价类的集合 <span class="m">R := C/∼</span>，<span class="m">[aₙ]</span> 表示 <span class="m">(aₙ)</span> 所在的类。</div>
<ul>
  <li><strong>嵌入</strong>：有理数 <span class="m">q</span> 对应常数列 <span class="m">[(q, q, q, …)]</span>，所以 <span class="m">Q ⊆ R</span>。两个不同有理数对应的类不同（常数列之差是常数）。</li>
  <li><strong>等价关系不涉及极限</strong>：定义里只出现「距离小于 ε」，完全在 <span class="m">Q</span> 内部说得清，没有循环论证。</li>
  <li><strong>运算与序</strong>：加法、乘法按项逐项做（<span class="m">[a] + [b] = [aₙ + bₙ]</span>），要验证与代表元选取无关；序定义为「最终且有间隙地小于」：<span class="m">[a] &lt; [b]</span> 当存在 <span class="m">ε &gt; 0</span> 和 <span class="m">N</span> 使 <span class="m">n &gt; N</span> 时 <span class="m">aₙ &lt; bₙ − ε</span>。</li>
  <li><strong>完备性</strong>：设 <span class="m">([a⁽ᵏ⁾])<sub>k</sub></span> 是 <span class="m">R</span> 中的 Cauchy 列。对每个 <span class="m">k</span> 取代表元 <span class="m">a⁽ᵏ⁾ ∈ Q<sup>N</sup></span>，再对角线地选一个有理数 <span class="m">bₖ</span> 满足 <span class="m">bₖ</span> 与 <span class="m">a⁽ᵏ⁾</span> 的后半段相差 <span class="m">1/k</span>。则 <span class="m">(bₖ)</span> 是 <span class="m">Q</span> 中的 Cauchy 列，<span class="m">[bₖ]</span> 就是那列实数的极限。</li>
</ul>
<div class="note"><b>另一种做法（对照着看）：</b>Dedekind 分割把每个实数看成 <span class="m">Q</span> 的一个下闭分划 <span class="m">A | A<sup>c</sup></span>（<span class="m">A</span> 无最大元），实数就是这个分割的边界。两种构造给出同一个对象：<strong>R 是唯一的完备有序域</strong>（差一个保序同构）。</div>
<p>为什么不能直接用 <span class="m">Q</span>？因为 <span class="m">Q</span> 不完备：Cauchy 准则成立要求极限还在空间里。构造之后，<span class="m">Q</span> 在 <span class="m">R</span> 中稠密（每个实数都是有理数列的极限），而 <span class="m">R</span> 里「Cauchy ⇔ 收敛」无条件成立。第 6 部分的完备空间定义，就是把这一节的做法推广到任意度量空间上。</p>
<h3>例：牛顿迭代为什么会逼近无理数</h3>
<p>用 <span class="m">x<sub>n+1</sub> = (xₙ + 2/xₙ)/2</span> 从 <span class="m">x₀ = 2</span> 出发求 <span class="m">√2</span>，每一步都是有理数（<span class="m">2, 3/2, 17/12, 577/408, …</span>），但它们是一个 Cauchy 列，收敛到不在 <span class="m">Q</span> 里的 <span class="m">√2</span>。在 Cantor 构造的眼光下，这个数列定义的类 <span class="m">[xₙ]</span> 就是 <span class="m">√2</span> 本身。拖动步数看误差平方级地缩小。</p>
<div class="viz" data-viz="newton"></div>
<div class="quiz" data-explain="在 C/∼ 中，两个 Cauchy 列代表同一个实数，当且仅当它们的差趋于 0，也就是对任意 ε > 0 最终 |aₙ − bₙ| < ε。逐项相等太强（不同代表元可以逐项不同），趋于 0 恰好刻画「同一个极限」。">
  <p class="q"><span class="mark">小测</span>在 Cantor 构造中，两个有理 Cauchy 列 <span class="m">(aₙ)</span> 与 <span class="m">(bₙ)</span> 定义同一个实数，当且仅当？</p>
  <div class="opts">
    <button type="button" data-ok="1"><span class="m">|aₙ − bₙ| → 0</span></button>
    <button type="button" data-ok="0"><span class="m">aₙ = bₙ</span> 对所有 <span class="m">n</span></button>
    <button type="button" data-ok="0"><span class="m">aₙ → 0</span> 且 <span class="m">bₙ → 0</span></button>
    <button type="button" data-ok="0">两者都有界</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="newton"]'), { xmin: 0.4, xmax: 2.3, ymin: -2.3, ymax: 2.4 });
    var p = v.plot;
    var f = function(x){ return x * x - 2; };
    var xs = [2];
    for (var i = 0; i < 10; i++) xs.push((xs[i] + 2 / xs[i]) / 2);
    var state = { n: 0 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '迭代步数 n', min: 0, max: 6, step: 1, value: 0, fmt: function(t){ return String(Math.round(t)); }, onInput: function(t){ state.n = Math.round(t); draw(); } });
    function draw(){
      var n = state.n;
      var xn = xs[n], x1 = xs[n + 1];
      p.setDraw(function(){
        p.hline(0, { color: __rgba('--ink', .45), dash: [], width: 1.2 });
        p.curve(f, { a: 0.4, b: 2.3, color: __rgba('--ink', .55), width: 2 });
        for (var k = 0; k <= n; k++){
          p.dot(xs[k], 0, { color: k === n ? '#a04b2c' : __rgba('--ink', .45), r: k === n ? 4.5 : 3 });
        }
        p.seg(xn, f(xn), x1, 0, { color: '#3a5f8a', width: 1.6, dash: [6, 4] });
        p.dot(xn, f(xn), { color: '#3a5f8a', r: 4 });
        p.text(xn, f(xn), '(xₙ, f(xₙ)) ', { color: '#3a5f8a', align: 'right', dx: -8, dy: -8, italic: false, size: 11 });
        p.dot(x1, 0, { color: '#a04b2c', r: 4.5 });
        p.vline(x1, { color: '#a04b2c', dash: [4, 4], width: 1.1 });
        p.text(x1, 0.28, 'x' + (n + 1), { color: '#a04b2c', align: 'center', italic: false, size: 12 });
        v.read.textContent = 'x' + n + ' = ' + xn.toFixed(9) + '   x' + (n + 1) + ' = ' + x1.toFixed(9) + '   |x' + (n + 1) + ' − √2| ≈ ' + Math.abs(x1 - Math.SQRT2).toExponential(2) + '   （全部是有理数）';
      });
    }
    draw();
  }
});

/* 5.7 数列与级数回顾 */
addSection({
  id: '5-7', part: '五 · 泛函分析预备', title: '数列与级数回顾：绝对收敛与条件收敛',
  html: `
<p>级数就是把数列的项累加起来，收敛与否归结为<strong>部分和数列</strong>是否收敛。这一节把第 3 部分末尾的「简单级数与收敛」补成能用的工具。</p>
<div class="def"><span class="label">定义（级数收敛）</span>给定数列 <span class="m">(aₖ)</span>，令部分和 <span class="m">Sₙ = a₁ + ⋯ + aₙ</span>。若 <span class="m">lim Sₙ = S</span> 存在，称级数 <span class="m">Σ aₖ</span> 收敛，和为 <span class="m">S</span>；否则称发散。由 Cauchy 准则，<span class="m">Σ aₖ</span> 收敛 ⇔ 对任意 <span class="m">ε &gt; 0</span> 存在 <span class="m">N</span>，使 <span class="m">n &gt; N</span> 时对一切 <span class="m">p ≥ 1</span> 都有 <span class="m">|a<sub>n+1</sub> + ⋯ + a<sub>n+p</sub>| &lt; ε</span>。</div>
<div class="eq"><span class="tex" data-tex="\\sum_{k=1}^{\\infty}\\frac{1}{k^p}\\ \\text{收敛}\\iff p>1,\\qquad \\sum_{k=1}^{\\infty}\\frac{1}{k}\\ \\text{发散}"></span> <span class="tag">p-级数</span></div>
<p>两个直接推论：收敛级数的通项必须 <span class="m">aₖ → 0</span>（反过来不成立，调和级数就是反例）；<strong>绝对收敛</strong>（<span class="m">Σ|aₖ| &lt; ∞</span>）一定推出收敛，因为 <span class="m">|a<sub>n+1</sub> + ⋯ + a<sub>n+p</sub>| ≤ |a<sub>n+1</sub>| + ⋯ + |a<sub>n+p</sub>|</span> 被绝对收敛的尾和压住。反过来不对：<span class="m">Σ (−1)<sup>k+1</sup>/k = 1 − 1/2 + 1/3 − ⋯ = ln 2</span> 收敛，但 <span class="m">Σ 1/k</span> 发散，这叫<strong>条件收敛</strong>。</p>
<p>常用判别法：<strong>比较判别法</strong>（<span class="m">|aₖ| ≤ bₖ</span> 且 <span class="m">Σ bₖ</span> 收敛 ⇒ <span class="m">Σ aₖ</span> 绝对收敛）、<strong>比值判别法</strong>（<span class="m">|a<sub>k+1</sub>/aₖ| → ρ &lt; 1</span> 收敛，<span class="m">ρ &gt; 1</span> 发散）、<strong>根值判别法</strong>（<span class="m">|aₖ|<sup>1/k</sup> → ρ</span>）与 <strong>Leibniz 交错级数判别法</strong>。第 6 部分的 Weierstrass M 判别法，就是比较判别法的「一致版」。</p>
<div class="viz" data-viz="series"></div>
<p>下图画出部分和 <span class="m">Sₙ</span>：<span class="m">Σ 1/k<sup>p</sup></span> 在 <span class="m">p &gt; 1</span> 时越跑越平（单调有界），<span class="m">p ≤ 1</span> 时一路爬升；交错调和级数则在 <span class="m">ln 2 ≈ 0.693</span> 上下摆动，振幅越来越小。拖动 <span class="m">p</span> 与项数 <span class="m">n</span> 看差别。</p>
<div class="note"><b>重排会改变和：</b>Riemann 重排定理说，条件收敛级数经过适当重排可以收敛到任意实数，甚至发散；而绝对收敛级数无论如何重排，和都不变。所以「绝对收敛」不只是判别法方便，它保证了求和与顺序无关。</div>
<div class="quiz" data-explain="Σ (−1)^(k+1)/k 由 Leibniz 判别法收敛（和为 ln 2），但取绝对值后是调和级数 Σ 1/k，发散；因此它条件收敛。">
  <p class="q"><span class="mark">小测</span>级数 <span class="m">Σ (−1)<sup>k+1</sup>/k</span> 属于？</p>
  <div class="opts">
    <button type="button" data-ok="0">绝对收敛</button>
    <button type="button" data-ok="1">条件收敛</button>
    <button type="button" data-ok="0">发散</button>
    <button type="button" data-ok="0">通项不趋于 0，故发散</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="series"]'), { xmin: 0, xmax: 21, ymin: -0.25, ymax: 5.2 });
    var p = v.plot;
    var state = { tab: 0, p: 2, n: 8 };
    addTabs(v.ctrl, [
      { label: 'Σ 1/kᵖ', value: 0 },
      { label: 'Σ (−1)ᵏ⁺¹/k', value: 1 }
    ], 0, function(val){ state.tab = Number(val); draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '指数 p（仅 Σ1/kᵖ）', min: 0.9, max: 3, step: 0.05, value: 2, onInput: function(x){ state.p = x; draw(); } });
    var row2 = sliderRow(v.ctrl);
    addSlider(row2, { label: '项数 n', min: 1, max: 20, step: 1, value: 8, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function S(n, pp, tab){
      var s = 0;
      for (var k = 1; k <= n; k++) s += tab === 0 ? Math.pow(k, -pp) : ((k % 2 ? 1 : -1) / k);
      return s;
    }
    function draw(){
      var tab = state.tab, pp = state.p, n = state.n;
      p.ymin = tab === 0 ? -0.25 : -0.05;
      p.ymax = tab === 0 ? 5.2 : 1.0;
      p.setDraw(function(){
        if (tab === 1){
          p.hline(Math.LN2, { color: '#3a5f8a', dash: [6, 4], width: 1.4 });
          p.text(20.7, Math.LN2, 'ln 2 ≈ 0.693', { color: '#3a5f8a', align: 'right', dy: -6, italic: false, size: 12 });
        }
        var prev = null;
        for (var k = 1; k <= n; k++){
          var sk = S(k, pp, tab);
          if (prev !== null) p.seg(k - 1, prev, k, sk, { color: __rgba('--curve', .45), width: 1.4 });
          p.dot(k, sk, { color: k === n ? '#a04b2c' : __c('--curve', '#2f6b4f'), r: k === n ? 4.5 : 3 });
          prev = sk;
        }
        var sn = S(n, pp, tab);
        if (tab === 0){
          v.read.textContent = 'p = ' + num(pp) + '   n = ' + n + '   Sₙ = ' + sn.toFixed(4) + '   ' + (pp > 1 ? 'p > 1 ⇒ 收敛' : 'p ≤ 1 ⇒ 发散（部分和无界）');
        } else {
          v.read.textContent = '交错调和级数   n = ' + n + '   Sₙ = ' + sn.toFixed(4) + '   |Sₙ − ln 2| = ' + Math.abs(sn - Math.LN2).toFixed(4) + '   （条件收敛）';
        }
      });
    }
    draw();
  }
});

/* 5.8 函数列与函数项级数的一致收敛 */
addSection({
  id: '5-8', part: '五 · 泛函分析预备', title: '函数列与函数项级数：逐点收敛与一致收敛',
  html: `
<p>前面讨论的是「一个数列」的收敛。现在让每个 <span class="m">n</span> 领到一个函数 <span class="m">fₙ : X → R</span>，问这一列函数何时「靠近」某个函数 <span class="m">f</span>。这里有两种强度不同的收敛，它们的区别是分析学里最容易被忽略的一处。</p>
<div class="def"><span class="label">定义（逐点收敛 · 一致收敛）</span>(1) 若对每个 <span class="m">x ∈ X</span> 都有 <span class="m">fₙ(x) → f(x)</span>，称 <span class="m">fₙ</span> <strong>逐点收敛</strong>到 <span class="m">f</span>。(2) 若 <span class="m">‖fₙ − f‖<sub>∞</sub> := sup<sub>x∈X</sub> |fₙ(x) − f(x)| → 0</span>，称 <span class="m">fₙ</span> <strong>一致收敛</strong>到 <span class="m">f</span>。</div>
<div class="eq"><span class="tex" data-tex="f_n\\rightrightarrows f:\\quad \\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n>N,\\ \\forall x\\in X:\\quad |f_n(x)-f(x)|<\\varepsilon"></span> <span class="tag">一致收敛：N 与 x 无关</span></div>
<p>差别只在量词顺序：逐点收敛允许 <span class="m">N</span> 依赖 <span class="m">x</span>，一致收敛要求同一个 <span class="m">N</span> 对所有 <span class="m">x</span> 同时有效。一致收敛当然推出逐点收敛，反过来不成立。</p>
<h3>一个标准反例</h3>
<p>在 <span class="m">[0, 1]</span> 上取 <span class="m">fₙ(x) = x<sup>n</sup></span>。对每个 <span class="m">x &lt; 1</span> 有 <span class="m">x<sup>n</sup> → 0</span>，而 <span class="m">fₙ(1) = 1</span>，所以极限函数是 <span class="m">f(x) = 0</span>（<span class="m">x &lt; 1</span>）、<span class="m">f(1) = 1</span>，它在 <span class="m">x = 1</span> 处不连续。并且 <span class="m">‖fₙ − f‖<sub>∞</sub> = sup<sub>x∈[0,1]</sub> |x<sup>n</sup> − f(x)| = 1</span>（在 <span class="m">x = 1</span> 取到），不趋于 0——不一致收敛。若把区间换成 <span class="m">[0, r]</span>（<span class="m">r &lt; 1</span>），则 <span class="m">‖fₙ‖<sub>∞</sub> = r<sup>n</sup> → 0</span>，一致收敛成立。</p>
<div class="viz" data-viz="uniform"></div>
<p>拖动 <span class="m">n</span>：在 <span class="m">[0,1]</span> 上曲线在右端永远翘到 1，任何水平带都关不住它；把区间右端收到 <span class="m">r &lt; 1</span>，高度 <span class="m">r<sup>n</sup></span> 就随 <span class="m">n</span> 指数衰减。</p>
<h3>一致收敛能带过来什么</h3>
<ul>
  <li><strong>连续性</strong>：<span class="m">fₙ</span> 都连续且一致收敛到 <span class="m">f</span>，则 <span class="m">f</span> 连续。上面的 <span class="m">x<sup>n</sup></span> 说明逐点收敛不够。</li>
  <li><strong>积分</strong>：<span class="m">∫<sub>a</sub><sup>b</sup> fₙ → ∫<sub>a</sub><sup>b</sup> f</span>，并且 <span class="m">|∫<sub>a</sub><sup>b</sup> fₙ − ∫<sub>a</sub><sup>b</sup> f| ≤ (b − a)‖fₙ − f‖<sub>∞</sub></span>。</li>
  <li><strong>求导</strong>：要先有 <span class="m">fₙ′</span> 一致收敛。反例 <span class="m">fₙ(x) = sin(nx)/n</span>：<span class="m">‖fₙ‖<sub>∞</sub> ≤ 1/n → 0</span>，但 <span class="m">fₙ′(x) = cos(nx)</span> 并不一致收敛；更极端地，<span class="m">fₙ(x) = sin(n²x)/n → 0</span> 一致，而 <span class="m">fₙ′(0) = n → ∞</span>，极限函数的导数与导数的极限可以毫无关系。</li>
</ul>
<div class="def"><span class="label">Weierstrass M 判别法</span>设 <span class="m">|fₖ(x)| ≤ Mₖ</span> 对一切 <span class="m">x</span> 成立，且数项级数 <span class="m">Σ Mₖ &lt; ∞</span>，则函数项级数 <span class="m">Σ fₖ(x)</span> 一致收敛。</div>
<div class="eq"><span class="tex" data-tex="\\sum_{k=1}^{\\infty} x^k\\ \\text{在 } [0,r]\\ (r<1)\\ \\text{上一致收敛},\\qquad M_k=r^k,\\quad \\sum_{k=1}^{\\infty} r^k<\\infty"></span></div>
<p>最后，<strong>Weierstrass 逼近定理</strong>说：闭区间上任何连续函数都能被多项式<strong>一致</strong>逼近（<span class="m">‖f − pₙ‖<sub>∞</sub> → 0</span>）。用下一节的话说，多项式全体在 <span class="m">(C[a,b], ‖·‖<sub>∞</sub>)</span> 中稠密。</p>
<div class="quiz" data-explain="x < 1 时 xⁿ → 0，x = 1 时 xⁿ = 1，所以极限函数 f(1) = 1、其余为 0。它在 x = 1 处不连续，而 ‖fₙ − f‖∞ 恒等于 1，故只是逐点收敛、不一致收敛。">
  <p class="q"><span class="mark">小测</span>在 <span class="m">[0,1]</span> 上，<span class="m">fₙ(x) = x<sup>n</sup></span> 的极限函数是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">f(x) ≡ 0</span></button>
    <button type="button" data-ok="1"><span class="m">f(x) = 0</span>（<span class="m">x &lt; 1</span>），<span class="m">f(1) = 1</span></button>
    <button type="button" data-ok="0"><span class="m">f(x) ≡ 1</span></button>
    <button type="button" data-ok="0">极限函数不存在</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="uniform"]'), { xmin: -0.04, xmax: 1.04, ymin: -0.06, ymax: 1.14 });
    var p = v.plot;
    var state = { tab: 0, n: 8, r: 0.8 };
    addTabs(v.ctrl, [
      { label: 'xⁿ 在 [0,1]', value: 0 },
      { label: 'xⁿ 在 [0,r]', value: 1 }
    ], 0, function(val){ state.tab = Number(val); draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '指数 n', min: 1, max: 40, step: 1, value: 8, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    var row2 = sliderRow(v.ctrl);
    addSlider(row2, { label: '区间右端 r', min: 0.3, max: 0.95, step: 0.01, value: 0.8, onInput: function(x){ state.r = x; draw(); } });
    function fn(x){ return Math.pow(x, state.n); }
    function draw(){
      var n = state.n, tab = state.tab, r = state.r;
      p.setDraw(function(){
        if (tab === 0){
          p.curve(fn, { a: 0, b: 1, color: __c('--curve', '#2f6b4f'), width: 2.4 });
          p.hline(1, { color: '#3a5f8a', dash: [5, 4], width: 1.2 });
          p.seg(1, 0, 1, 1, { color: '#a04b2c', dash: [3, 3], width: 1.4 });
          p.dot(1, 1, { color: '#a04b2c', r: 4.5 });
          p.dot(0, 0, { color: __c('--ink', '#17251f'), r: 3.5 });
          v.read.textContent = 'fₙ(x) = xⁿ 在 [0,1]   n = ' + n + '   ‖fₙ − f‖∞ = sup|xⁿ − f(x)| = 1（x = 1 处）   不会 → 0 ⇒ 不一致收敛';
        } else {
          p.bandX(0, r, { color: __c('--accent', '#f1d84a'), alpha: .18 });
          p.vline(r, { color: __rgba('--ink', .45), dash: [4, 3], width: 1.3 });
          p.curve(fn, { a: 0, b: r, color: __c('--curve', '#2f6b4f'), width: 2.4 });
          var m = Math.pow(r, n);
          p.seg(0, m, r, m, { color: '#a04b2c', width: 1.5, dash: [5, 4] });
          p.dot(r, m, { color: '#a04b2c', r: 4 });
          p.text(r, m, ' rⁿ = ' + m.toFixed(4), { color: '#a04b2c', dx: 5, dy: -4, italic: false, size: 12 });
          v.read.textContent = 'fₙ(x) = xⁿ 在 [0, r]   r = ' + num(r) + '   n = ' + n + '   ‖fₙ‖∞ = rⁿ = ' + m.toFixed(4) + ' → 0  ⇒ 一致收敛';
        }
      });
    }
    draw();
  }
});

/* 5.9 连续性与一致连续 */
addSection({
  id: '5-9', part: '五 · 泛函分析预备', title: '连续性与一致连续：Heine–Cantor 定理',
  html: `
<p>回看 5-2 节的 ε-δ 定义：<span class="m">δ</span> 一般<strong>既依赖 ε 也依赖点 x₀</strong>。有些函数在整段区间上能对同一个 ε 选出一个「通用 δ」，有些不能。前者叫一致连续；在闭区间（更一般地紧集）上，连续自动升级为一致连续——这就是 Heine–Cantor 定理，也是闭区间如此好用的根源。</p>
<div class="def"><span class="label">定义（连续 · 一致连续）</span>设 <span class="m">f : E → R</span>，<span class="m">E ⊆ R</span>。
<p><strong>逐点连续</strong>：<span class="m">∀x₀ ∈ E\ ∀ε &gt; 0\ ∃δ &gt; 0\ ∀x ∈ E: |x − x₀| &lt; δ ⇒ |f(x) − f(x₀)| &lt; ε</span>。</p>
<p><strong>一致连续</strong>：<span class="m">∀ε &gt; 0\ ∃δ &gt; 0\ ∀x, x₀ ∈ E: |x − x₀| &lt; δ ⇒ |f(x) − f(x₀)| &lt; ε</span>。</p>
唯一差别是 <span class="m">∃δ</span> 与 <span class="m">∀x₀</span> 交换了位置：δ 不再允许随 x₀ 变。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &\\text{不一致连续：}\\quad \\exists\\varepsilon_0>0\\ \\forall\\delta>0\\ \\exists x,y\\in E:\\ |x-y|<\\delta\\ \\text{且}\\ |f(x)-f(y)|\\ge\\varepsilon_0\\\\ &\\text{Lipschitz：}\\quad |f(x)-f(y)|\\le L|x-y|\\ \\Rightarrow\\ \\text{一致连续} \\end{aligned}"></span> <span class="tag">否定形式与充分条件</span></div>
<p>要证明<strong>不一致</strong>连续，只需找到两列点 <span class="m">xₙ, yₙ</span>，它们距离趋于 0，函数值之差却始终 <span class="m">≥ ε₀</span>：</p>
<ul>
  <li><span class="m">f(x) = x²</span> 在 <span class="m">R</span> 上：取 <span class="m">x = n,\ y = n + 1/n</span>，<span class="m">|x − y| = 1/n → 0</span>，但 <span class="m">|x² − y²| = 2 + 1/n² ≥ 2</span>。所以不一致连续；在 <span class="m">[0, 2]</span> 上它却一致连续（导数有界）。</li>
  <li><span class="m">f(x) = 1/x</span> 在 <span class="m">(0, 1)</span> 上：取 <span class="m">x = 1/n,\ y = 1/(n+1)</span>，距离 <span class="m">1/(n(n+1)) → 0</span>，但 <span class="m">|1/x − 1/y| = 1</span>。靠近 0 时斜率爆破，δ 被迫缩到 0。</li>
  <li><span class="m">f(x) = √x</span> 在 <span class="m">[0, 1]</span> 上一致连续（Heine–Cantor / 直接估计 <span class="m">|√x − √y| ≤ √|x − y|</span>），却不是 Lipschitz（在 0 附近无界导数）：一致连续不要求导数有界。</li>
</ul>
<p>下图切换两种情形，拖动 <span class="m">x₀</span> 与 <span class="m">ε</span>：绿带是值的容差 <span class="m">B(f(x₀), ε)</span>，黄带是程序算出的最大 <span class="m">δ(x₀)</span>。看着 <span class="m">δ(x₀)</span> 怎样随 <span class="m">x₀</span> 缩到 0。</p>
<div class="viz" data-viz="uniform"></div>
<h3>Heine–Cantor 定理</h3>
<p><strong>定理</strong>：若 <span class="m">f</span> 在紧致度量空间 <span class="m">(K, d)</span> 上连续，则 <span class="m">f</span> 在 <span class="m">K</span> 上一致连续。特别地，闭区间 <span class="m">[a, b]</span> 上的连续函数都一致连续。</p>
<p><strong>证明（列紧性版本）</strong>：反设不一致连续，则存在 <span class="m">ε₀ &gt; 0</span> 及两列点 <span class="m">xₙ, yₙ ∈ K</span>，使 <span class="m">d(xₙ, yₙ) &lt; 1/n</span> 而 <span class="m">|f(xₙ) − f(yₙ)| ≥ ε₀</span>。由 <span class="m">K</span> 紧，<span class="m">(xₙ)</span> 有子列 <span class="m">x<sub>nₖ</sub> → x*</span>；夹逼得 <span class="m">y<sub>nₖ</sub> → x*</span>。连续性给出 <span class="m">f(x<sub>nₖ</sub>) → f(x*)</span> 与 <span class="m">f(y<sub>nₖ</sub>) → f(x*)</span>，与差 <span class="m">≥ ε₀</span> 矛盾。</p>
<div class="note"><b>为什么闭区间不能换成开区间：</b>定理的证明两处用到紧性——收敛子列存在（点列不跑到外面），且极限点仍在 <span class="m">K</span> 里（闭）。<span class="m">(0,1)</span> 上 <span class="m">1/x</span> 的第 2 条反例正是把点列赶向了端点 0，而 0 不在区间内。第 6 部分把紧集上的连续函数一致连续作为基本工具，用来证明 Picard–Lindelöf 与 Arzelà–Ascoli。</div>
<div class="quiz" data-explain="1/x 在 (0,1) 上：取 xₙ = 1/n, yₙ = 1/(n+1)，|xₙ−yₙ| → 0 但 |f(xₙ)−f(yₙ)| = 1。x² 在闭区间 [0,2]、sin x 在 R、√x 在 [0,1] 都一致连续（分别由 Heine–Cantor / Lipschitz / 平方根估计）。">
  <p class="q"><span class="mark">小测</span>下列函数在指定区间上<strong>不</strong>一致连续的是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">x²</span> 在 <span class="m">[0, 2]</span></button>
    <button type="button" data-ok="1"><span class="m">1/x</span> 在 <span class="m">(0, 1)</span></button>
    <button type="button" data-ok="0"><span class="m">sin x</span> 在 <span class="m">R</span></button>
    <button type="button" data-ok="0"><span class="m">√x</span> 在 <span class="m">[0, 1]</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="uniform"]'), { xmin: -0.1, xmax: 3.4, ymin: -0.4, ymax: 12 });
    var p = v.plot;
    var state = { tab: 0, x0: 1.6, eps: 0.8 };
    addTabs(v.ctrl, [
      { label: 'x² 在 [0, ∞)', value: 0 },
      { label: '1/x 在 (0, 1)', value: 1 }
    ], 0, function(val){
      state.tab = Number(val);
      if (state.tab === 0){ p.xmin = -0.1; p.xmax = 3.4; p.ymin = -0.4; p.ymax = 12; state.x0 = 1.6; state.eps = 0.8; }
      else { p.xmin = 0; p.xmax = 1.35; p.ymin = -0.4; p.ymax = 10.5; state.x0 = 0.45; state.eps = 0.4; }
      if (sx && sx.input){ sx.input.min = state.tab === 0 ? '0.05' : '0.1'; sx.input.max = state.tab === 0 ? '3.2' : '1.2'; }
      sx.set(state.tab === 0 ? 1.6 : 0.45);
      se.set(state.eps);
      draw();
    });
    var row = sliderRow(v.ctrl);
    var sx = addSlider(row, { label: '中心 x₀', min: 0.05, max: 3.2, step: 0.01, value: 1.6, onInput: function(t){ state.x0 = t; draw(); } });
    var row2 = sliderRow(v.ctrl);
    var se = addSlider(row2, { label: '容差 ε', min: 0.08, max: 2, step: 0.02, value: 0.8, onInput: function(t){ state.eps = t; draw(); } });
    function draw(){
      var x0 = state.x0, e = state.eps;
      if (state.tab === 0){
        var f = function(x){ return x * x; };
        var y0 = f(x0);
        var up = Math.sqrt(y0 + e) - x0;
        var down = (y0 - e <= 0) ? x0 : x0 - Math.sqrt(y0 - e);
        var d = Math.min(up, down);
        p.setDraw(function(){
          p.bandY(Math.max(0, y0 - e), y0 + e, { color: __c('--curve', '#2f6b4f'), alpha: .14 });
          p.bandX(x0 - d, x0 + d, { color: __c('--accent', '#f1d84a'), alpha: .3 });
          p.curve(f, { a: 0, b: 3.4, color: __c('--ink', '#17251f'), width: 2.2 });
          p.hline(y0, { color: __rgba('--ink', .35), dash: [4, 4], width: 1 });
          p.dot(x0, y0, { color: '#a04b2c', r: 4.5 });
          p.dot(x0 - d, f(x0 - d), { color: '#a04b2c', r: 3.5, open: true });
          p.dot(x0 + d, f(x0 + d), { color: '#a04b2c', r: 3.5, open: true });
          v.read.textContent = 'f(x) = x²   x₀ = ' + num(x0) + '   ε = ' + num(e) + '   最大 δ = ' + num(d) + ' ≈ ε/(2x₀)   x₀ 越大 δ 越小，找不到通用的 δ';
        });
      } else {
        x0 = Math.min(x0, 1.2);
        var g = function(x){ return 1 / x; };
        var gy = g(x0);
        var dl = x0 - x0 / (1 + e * x0);
        var dr = (e * x0 < 0.95) ? x0 / (1 - e * x0) - x0 : 1.35 - x0;
        var dd = Math.min(dl, dr, x0);
        p.setDraw(function(){
          p.bandY(Math.max(0, gy - e), gy + e, { color: __c('--curve', '#2f6b4f'), alpha: .14 });
          p.bandX(Math.max(0, x0 - dd), x0 + dd, { color: __c('--accent', '#f1d84a'), alpha: .3 });
          p.curve(g, { a: 0.08, b: 1.35, color: __c('--ink', '#17251f'), width: 2.2 });
          p.hline(gy, { color: __rgba('--ink', .35), dash: [4, 4], width: 1 });
          p.dot(x0, gy, { color: '#a04b2c', r: 4.5 });
          p.dot(Math.max(0.01, x0 - dd), g(Math.max(0.01, x0 - dd)), { color: '#a04b2c', r: 3.5, open: true });
          p.dot(x0 + dd, g(x0 + dd), { color: '#a04b2c', r: 3.5, open: true });
          v.read.textContent = 'f(x) = 1/x   x₀ = ' + num(x0) + '   ε = ' + num(e) + '   最大 δ ≈ ' + num(dd) + '   x₀ → 0 时 δ → 0，不存在统一的 δ';
        });
      }
    }
    draw();
  }
});

/* 5.10 点集拓扑初步 */
addSection({
  id: '5-10', part: '五 · 泛函分析预备', title: '点集拓扑初步：开集、闭集、闭包与连续性',
  html: `
<p>度量空间里已经有了距离，可以用它定义「靠近一点」；把这层意思抽象出来只需要<strong>开集</strong>——开集就像不带边界的邻域。有了开集，连续、收敛、紧致都可以脱离坐标和距离来描述。</p>
<div class="def"><span class="label">定义（开集 · 闭集）</span>设 <span class="m">(X, d)</span> 是度量空间。子集 <span class="m">A ⊆ X</span> 称为<strong>开集</strong>，若对每个 <span class="m">x ∈ A</span> 都存在 <span class="m">r &gt; 0</span> 使开球 <span class="m">B(x, r) ⊆ A</span>。若补集 <span class="m">A<sup>c</sup></span> 是开集，则称 <span class="m">A</span> 为<strong>闭集</strong>。</div>
<p>开球本身是开集；任意多个开集之并是开集，有限多个开集之交是开集；闭集反过来：任意多个闭集之交是闭集，有限多个闭集之并是闭集。空集与全空间 <span class="m">X</span> 既开又闭——「既开又闭」并不矛盾。</p>
<div class="eq"><span class="tex" data-tex="A\\ \\text{开}\\iff \\forall x\\in A,\\ \\exists r>0:\\ B(x,r)\\subseteq A"></span> <span class="tag">开集</span></div>
<p>由开集又长出四个基本概念：<strong>内部</strong> <span class="m">A°</span>（含于 <span class="m">A</span> 的最大开集，即内点全体）、<strong>闭包</strong> <span class="m">A&#772;</span>（包含 <span class="m">A</span> 的最小闭集，<span class="m">A</span> 加上全部聚点）、<strong>边界</strong> <span class="m">∂A = A&#772; ∩ (A°)<sup>c</sup></span> 与<strong>稠密</strong>（<span class="m">A&#772; = X</span>，等价于每个非空开集都与 <span class="m">A</span> 相交）。有理数 <span class="m">Q</span> 在 <span class="m">R</span> 中稠密；多项式在 <span class="m">(C[a,b], ‖·‖<sub>∞</sub>)</span> 中稠密（Weierstrass 逼近定理），所以 <span class="m">C[0,1]</span> 有可数稠密子集；<span class="m">C[0,1]</span> 虽没有可数基，却有可数稠密子集（有理系数多项式），这类空间叫<strong>可分</strong>空间。</p>
<p>下图取 <span class="m">A = [0, 1] ∪ {2}</span>，拖动试探点 <span class="m">x</span> 与开球半径 <span class="m">r</span>，看三种点的区别：<span class="m">B(x, r) ⊆ A</span> 时 <span class="m">x</span> 是内点；球既碰到 <span class="m">A</span> 又碰到 <span class="m">A<sup>c</sup></span> 时是边界点；完全落在 <span class="m">A<sup>c</sup></span> 里是外点。</p>
<div class="viz" data-viz="topology"></div>
<h3>R² 中的具体例子</h3>
<p>把语言搬到平面上，判断开闭仍然靠开球（现在是圆盘）：</p>
<ul>
  <li><strong>开集</strong>：开圆盘 <span class="m">B(a, r)</span>、开半平面 <span class="m">{x &gt; 0}</span>、两个开圆盘之并（任意并仍开）。</li>
  <li><strong>闭集</strong>：闭圆盘 <span class="m">{‖x − a‖ ≤ r}</span>、坐标轴 <span class="m">{xy = 0}</span>、曲线 <span class="m">{ (x, y) : xy ≥ 1 }</span>、点列 <span class="m">{0} ∪ {1/n : n ≥ 1}</span>（在平面里是一条轴上的点集）；闭集对任意交、有限并封闭。</li>
  <li><strong>既不开口又不闭</strong>：半开方块 <span class="m">[0,1) × [0,1]</span>；<span class="m">Q²</span> 既不开（内部为空）也不闭（闭包是整个 <span class="m">R²</span>）。</li>
  <li><strong>序列刻画</strong>：在度量空间里 <span class="m">F</span> 闭 ⇔ 任何收敛的点列 <span class="m">xₖ ∈ F</span> 的极限仍属于 <span class="m">F</span>。这条判定比「补集是开集」更好用。</li>
</ul>
<p>注意「开/闭」是<strong>相对于所在空间</strong>说的：<span class="m">[0, 1)</span> 在 <span class="m">R</span> 中既不开口又不闭，但作为子空间 <span class="m">[0, 1]</span> 的子集，它又开又闭（它是 <span class="m">B(0, 1.5) ∩ [0,1]</span>）。</p>
<h3>连续映射的开集刻画</h3>
<p>在度量空间之间，<span class="m">f : X → Y</span> 连续当且仅当：</p>
<div class="eq"><span class="tex" data-tex="\\forall V\\subseteq Y\\ \\text{开}:\\quad f^{-1}(V)\\subseteq X\\ \\text{开},\\qquad \\text{等价地：}\\ \\forall F\\ \\text{闭},\\ f^{-1}(F)\\ \\text{闭}"></span></div>
<p>注意是「<strong>原像</strong>」保持开集，不是像。证明只用 <span class="m">ε-δ</span> 翻译：若 <span class="m">f</span> 连续、<span class="m">V</span> 开且 <span class="m">x₀ ∈ f<sup>−1</sup>(V)</span>，取 <span class="m">B(f(x₀), ε) ⊆ V</span>，连续性给出 <span class="m">δ</span> 使 <span class="m">f(B(x₀, δ)) ⊆ B(f(x₀), ε)</span>，即 <span class="m">B(x₀, δ) ⊆ f<sup>−1</sup>(V)</span>；反过来对 <span class="m">V = B(f(x₀), ε)</span> 用定义即得 <span class="m">ε-δ</span>。第 6 部分「把开球换成开集」的推广，就是从这条等式开始的。</p>
<div class="quiz" data-explain="A = (0,1) ∪ {2} 中，点 2 是孤立点：任何开球 B(2, r) 都含有不属于 A 的点，所以 2 不在内部；端点 0、1 也不在 A 中。内部的定义是包含于 A 的最大开集，即 (0,1)。">
  <p class="q"><span class="mark">小测</span>在 <span class="m">R</span> 中，集合 <span class="m">A = (0, 1) ∪ {2}</span> 的内部 <span class="m">A°</span> 是？</p>
  <div class="opts">
    <button type="button" data-ok="1"><span class="m">(0, 1)</span></button>
    <button type="button" data-ok="0"><span class="m">(0, 1) ∪ {2}</span></button>
    <button type="button" data-ok="0"><span class="m">[0, 1]</span></button>
    <button type="button" data-ok="0"><span class="m">R</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="topology"]'), { xmin: -0.5, xmax: 3.12, ymin: -0.75, ymax: 0.95 });
    var p = v.plot;
    var state = { x: 0.6, r: 0.35 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '试探点 x', min: -0.35, max: 2.75, step: 0.01, value: 0.6, onInput: function(t){ state.x = t; draw(); } });
    var row2 = sliderRow(v.ctrl);
    addSlider(row2, { label: '开球半径 r', min: 0.05, max: 0.6, step: 0.01, value: 0.35, onInput: function(t){ state.r = t; draw(); } });
    var E = 1e-9;
    function status(x, r){
      var lo = x - r, hi = x + r;
      var allIn = (lo >= -E && hi <= 1 + E);
      var hits = (hi > -E && lo < 1 + E) || (lo < 2 && hi > 2);
      if (allIn) return { k: '内点', txt: 'B(x,r) ⊆ A（球整个落在 [0,1] 里）' };
      if (!hits) return { k: '外点', txt: 'B(x,r) ∩ A = ∅（球在 Aᶜ 里）' };
      return { k: '边界点', txt: '球既碰到 A 又碰到 Aᶜ' };
    }
    function draw(){
      var x = state.x, r = state.r;
      var st = status(x, r);
      p.setDraw(function(){
        p.hline(0, { color: __rgba('--ink', .5), dash: [], width: 1.2 });
        p.rect(0, -0.17, 1, 0.17, { fill: __rgba('--curve', .22), stroke: __rgba('--curve', .55) });
        p.dot(2, 0, { color: __c('--curve', '#2f6b4f'), r: 4.5 });
        p.text(2, 0.28, '孤立点 2', { color: __c('--curve', '#2f6b4f'), align: 'center', italic: false, size: 12 });
        p.text(0, 0.28, '0', { align: 'center', italic: false, size: 12 });
        p.text(1, 0.28, '1', { align: 'center', italic: false, size: 12 });
        p.bandX(x - r, x + r, { color: __c('--accent', '#f1d84a'), alpha: .3 });
        p.vline(x - r, { color: '#a04b2c', dash: [4, 3], width: 1.2 });
        p.vline(x + r, { color: '#a04b2c', dash: [4, 3], width: 1.2 });
        p.dot(x, 0, { color: '#a04b2c', r: 4.5 });
        p.text(x, -0.42, 'x = ' + num(x) + '   r = ' + num(r), { color: '#a04b2c', align: 'center', dy: -4, italic: false, size: 12 });
        v.read.textContent = 'A = [0,1] ∪ {2}   x = ' + num(x) + '   r = ' + num(r) + '   x 是 ' + st.k + '：' + st.txt;
      });
    }
    draw();
  }
});

/* 5.11 紧致与连通 */
addSection({
  id: '5-11', part: '五 · 泛函分析预备', title: '紧致与连通：最值定理与介值定理的根源',
  html: `
<p>紧致说的是「集合不大、不漏、不拖尾」；连通说的是「它是一整块」。两者都由开集定义，并且在连续映射下都保持不变。</p>
<div class="def"><span class="label">定义（紧致）</span>设 <span class="m">K ⊆ X</span>。若 <span class="m">K</span> 的每个开覆盖（一族开集 <span class="m">{U<sub>i</sub>}</span>，并起来包含 <span class="m">K</span>）都有有限子覆盖，称 <span class="m">K</span> 紧致。在度量空间中，紧致 ⇔ <strong>列紧</strong>：<span class="m">K</span> 中任意点列都有收敛子列，且极限仍落在 <span class="m">K</span> 中。</div>
<div class="eq"><span class="tex" data-tex="K\\subseteq\\mathbb{R}^n\\ \\text{紧}\\iff K\\ \\text{有界且闭}"></span> <span class="tag">Heine–Borel</span></div>
<p>在 <span class="m">R</span> 中 <span class="m">[a, b]</span> 有界闭，因而是紧的；<span class="m">(0,1)</span> 丢掉了端点，开覆盖 <span class="m">{(1/n, 1)}</span> 没有有限子覆盖，不紧；<span class="m">[0, ∞)</span> 缺少有界性，也不紧。紧集上连续函数有两条金律：<strong>取到最值</strong>（<span class="m">K</span> 紧、<span class="m">f</span> 连续 ⇒ <span class="m">f(K)</span> 紧 ⇒ <span class="m">f</span> 在 <span class="m">K</span> 上有最大值与最小值，并且一致连续）。这才是微积分最值定理的真正原因。</p>
<div class="def"><span class="label">定义（连通）</span>若 <span class="m">E</span> 不能写成两个不相交非空开集之并，称 <span class="m">E</span> <strong>连通</strong>。<span class="m">R</span> 中连通集恰好是区间；等价地，<span class="m">E</span> 连通 ⇔ 不存在连续满射 <span class="m">E → {0, 1}</span>。</div>
<p>连续映射保持紧致与连通：<span class="m">f(K)</span> 紧、<span class="m">f(E)</span> 连通。连通性的直接推论是<strong>介值定理</strong>：<span class="m">f</span> 在 <span class="m">[a,b]</span> 上连续，若 <span class="m">c</span> 介于 <span class="m">f(a)</span> 与 <span class="m">f(b)</span> 之间，则存在 <span class="m">ξ ∈ (a,b)</span> 使 <span class="m">f(ξ) = c</span>——因为 <span class="m">f([a,b])</span> 既连通又紧，只能是闭区间 <span class="m">[m, M]</span>。</p>
<p>下面的交互把两个定理放在一起看：<span class="m">f(x) = x³ − 4x + 1</span> 在闭区间 <span class="m">[a, b]</span> 上连续，而 <span class="m">[a,b]</span> 紧，所以 <span class="m">f</span> 一定取到最大值 <span class="m">M</span> 与最小值 <span class="m">m</span>；把 <span class="m">c</span> 拖到 <span class="m">[m, M]</span> 之内，方程 <span class="m">f(x) = c</span> 在 <span class="m">[a,b]</span> 内必有解。</p>
<div class="viz" data-viz="compact"></div>
<h3>Rⁿ 中的紧集：Heine–Borel 的具体例子</h3>
<p>Heine–Borel 说：<span class="m">K ⊆ Rⁿ</span> 紧 ⇔ <span class="m">K</span> 有界且闭。在平面上对照几条：</p>
<ul>
  <li><strong>紧</strong>：闭方块 <span class="m">[0,1]²</span>、闭圆盘 <span class="m">D̄(0,1)</span>、闭线段与圆周、<span class="m">[0,1]² ∪ {(2,0)}</span>（有限并仍紧）。</li>
  <li><strong>不紧</strong>（有界但不闭）：开圆盘 <span class="m">B(0,1)</span>——开覆盖 <span class="m">{B(0, 1 − 1/k) : k ≥ 2}</span> 没有有限子覆盖，因为半径越选越大才能碰到靠近边界的点，任何有限个都漏掉一圈；<span class="m">{ (x, y) : 0 &lt; x² + y² ≤ 1 }</span> 挖去了原点，也不闭。</li>
  <li><strong>不紧</strong>（闭但无界）：整条 <span class="m">x</span> 轴、闭第一象限 <span class="m">{x ≥ 0, y ≥ 0}</span>；也可直接看覆盖：取 <span class="m">Uₖ = B(0, k)</span>，并起来盖住全平面，但有限个永远盖不住。</li>
  <li><strong>开覆盖的有限子覆盖长什么样</strong>：闭圆盘被一族开圆盘盖住时，由 Lebesgue 数引理，存在 <span class="m">δ &gt; 0</span>，使得任何半径 <span class="m">δ</span> 的小圆盘都整只落在某个覆盖元里——于是有限个 <span class="m">δ</span> 圆盘（网格取点）就足以覆盖，只留出有限那么多覆盖元。</li>
</ul>
<p>紧性在无穷维失效（6-9 节）：<span class="m">R²</span> 的闭单位圆盘紧，是因为每个有界点列都有收敛子列；而 <span class="m">ℓ²</span> 中标准基 <span class="m">e₁, e₂, …</span> 两两距离 <span class="m">√2</span>，全部落在闭单位球里却没有任何收敛子列。</p>
<p>把区间缩成开区间或半开区间，让端点贴着极值点，最值就会「跑出区间」，这时最大值可能取不到。无穷维时更糟：闭单位球 <span class="m">B̄(0,1)</span> 有界且闭，却永远不紧（Riesz 引理，见第 6 部分）。</p>
<div class="quiz" data-explain="Heine–Borel 定理：R 中子集紧致 ⇔ 有界且闭。[0,1] 有界闭，所以紧致；(0,1) 不闭；(0, ∞) 无界；{1/n : n ≥ 1} 有界但聚点 0 不在集合内，故不闭、不紧。">
  <p class="q"><span class="mark">小测</span>下列 <span class="m">R</span> 的子集中，<strong>紧致</strong>的是？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">(0, 1)</span></button>
    <button type="button" data-ok="1"><span class="m">[0, 1]</span></button>
    <button type="button" data-ok="0"><span class="m">(0, ∞)</span></button>
    <button type="button" data-ok="0"><span class="m">{1/n : n ≥ 1}</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="compact"]'), { xmin: -2.3, xmax: 2.3, ymin: -6.0, ymax: 8.2 });
    var p = v.plot;
    var state = { a: -1.8, b: 2.0, c: 1.0 };
    var f = function(x){ return x * x * x - 4 * x + 1; };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '左端 a', min: -2.2, max: 0.4, step: 0.02, value: -1.8, onInput: function(t){ state.a = t; draw(); } });
    var row2 = sliderRow(v.ctrl);
    addSlider(row2, { label: '右端 b', min: 0.6, max: 2.2, step: 0.02, value: 2.0, onInput: function(t){ state.b = t; draw(); } });
    var row3 = sliderRow(v.ctrl);
    addSlider(row3, { label: '水平线 c', min: -4, max: 6, step: 0.05, value: 1.0, onInput: function(t){ state.c = t; draw(); } });
    function rootsOf(c, a, b){
      var out = [], prevX = a, prevY = f(a) - c;
      for (var i = 1; i <= 700; i++){
        var x = a + (b - a) * i / 700, y = f(x) - c;
        if (prevY * y < 0){
          var lo = prevX, hi = x, ylo = prevY;
          for (var j = 0; j < 40; j++){
            var mid = (lo + hi) / 2, ym = f(mid) - c;
            if (ylo * ym <= 0) hi = mid; else { lo = mid; ylo = ym; }
          }
          out.push((lo + hi) / 2);
        }
        prevX = x; prevY = y;
      }
      return out;
    }
    function draw(){
      var a = state.a, b = state.b, c = state.c;
      var crit = [-2 / Math.sqrt(3), 2 / Math.sqrt(3)];
      var cand = [a, b].concat(crit.filter(function(t){ return t > a && t < b; }));
      var M = -Infinity, m = Infinity, xM = a, xm = a;
      cand.forEach(function(t){
        var y = f(t);
        if (y > M){ M = y; xM = t; }
        if (y < m){ m = y; xm = t; }
      });
      var rs = rootsOf(c, a, b);
      var inRange = (c >= m - 1e-9 && c <= M + 1e-9);
      if (rs.length === 0 && inRange) rs.push(Math.abs(M - c) < Math.abs(m - c) ? xM : xm);
      p.setDraw(function(){
        p.bandX(a, b, { color: __c('--accent', '#f1d84a'), alpha: .14 });
        p.vline(a, { color: __rgba('--ink', .4), dash: [], width: 1.2 });
        p.vline(b, { color: __rgba('--ink', .4), dash: [], width: 1.2 });
        p.curve(f, { color: __rgba('--ink', .22), width: 1.6 });
        p.curve(f, { a: a, b: b, color: __c('--curve', '#2f6b4f'), width: 2.4 });
        p.hline(M, { color: __c('--curve', '#2f6b4f'), dash: [6, 4], width: 1.3 });
        p.hline(m, { color: __c('--curve', '#2f6b4f'), dash: [6, 4], width: 1.3 });
        p.dot(xM, M, { color: __c('--curve', '#2f6b4f'), r: 4.5 });
        p.dot(xm, m, { color: __c('--curve', '#2f6b4f'), r: 4.5 });
        p.text(2.25, M, 'M = ' + num(M), { color: __c('--curve', '#2f6b4f'), align: 'right', dy: -5, italic: false, size: 12 });
        p.text(2.25, m, 'm = ' + num(m), { color: __c('--curve', '#2f6b4f'), align: 'right', dy: 14, italic: false, size: 12 });
        p.hline(c, { color: '#a04b2c', dash: [], width: 1.3 });
        p.text(-2.25, c, 'c = ' + num(c), { color: '#a04b2c', dy: -5, italic: false, size: 12 });
        rs.forEach(function(x){ p.dot(x, c, { color: '#a04b2c', r: 4 }); });
        var msg = inRange ? 'c 在 [m, M] 内 ⇒ 至少有 1 个解' : 'c 在 [m, M] 外 ⇒ 无解';
        v.read.textContent = '[a,b] = [' + num(a) + ', ' + num(b) + ']   M = ' + num(M) + '   m = ' + num(m) + '   c = ' + num(c) + '   解个数 = ' + rs.length + '   ' + msg;
      });
    }
    draw();
  }
});

/* 5.12 域、线性空间与内积 */
addSection({
  id: '5-12', part: '五 · 泛函分析预备', title: '代数预备：域、线性空间、基与内积',
  html: `
<p>第 6 部分研究「无穷维的线性代数」。这里先把底子补齐：数域、线性空间、内积三条公理。</p>
<div class="def"><span class="label">定义（域）</span>集合 <span class="m">K</span> 上定义加法与乘法，满足交换律、结合律、分配律，存在加法零元 <span class="m">0</span> 与乘法单位元 <span class="m">1</span>（<span class="m">0 ≠ 1</span>），每个元素有加法逆元、每个非零元素有乘法逆元，称 <span class="m">K</span> 为<strong>域</strong>。本书只用两个数域：实数域 <span class="m">R</span> 与复数域 <span class="m">C</span>（<span class="m">Q</span> 也是域），统称数域 <span class="m">K</span>。</div>
<div class="def"><span class="label">定义（线性空间）</span>设 <span class="m">V</span> 是非空集合，<span class="m">K</span> 是数域。若 <span class="m">V</span> 上有加法 <span class="m">V × V → V</span> 与数乘 <span class="m">K × V → V</span>，满足八条公理——加法的交换律、结合律、零元、负元；数乘对向量与对数量的两条分配律；<span class="m">(λμ)x = λ(μx)</span>；<span class="m">1x = x</span>——则称 <span class="m">V</span> 是 <span class="m">K</span> 上的<strong>线性空间</strong>（向量空间）。</div>
<p>例子从有限维到无穷维：<span class="m">K<sup>n</sup></span>（<span class="m">n &lt; ∞</span>）、矩阵空间 <span class="m">M<sub>m×n</sub>(K)</span>、多项式空间 <span class="m">K[x]</span>（基 <span class="m">1, x, x², …</span>，无穷维）、闭区间上的连续函数 <span class="m">C[a,b]</span>、平方可和数列 <span class="m">ℓ²</span>。子空间 <span class="m">U ⊆ V</span> 要求非空且对加法与数乘封闭；<span class="m">span S</span> 是含 <span class="m">S</span> 的最小子空间（<span class="m">S</span> 的全体有限线性组合）。若 <span class="m">v₁, …, vₙ</span> 满足 <span class="m">λ₁v₁ + ⋯ + λₙvₙ = 0</span> 只有零解，称它们<strong>线性无关</strong>；一组既无关又张成 <span class="m">V</span> 的向量叫<strong>基</strong>，基中向量的个数是<strong>维数</strong> <span class="m">dim V</span>（无穷维时用基数）。</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &\\text{线性无关}:\\quad \\lambda_1 v_1+\\cdots+\\lambda_n v_n=0\\implies \\lambda_1=\\cdots=\\lambda_n=0\\\\ &\\text{内积}:\\quad \\langle\\cdot,\\cdot\\rangle:V\\times V\\to\\mathbb{K}\\quad \\text{线性、对称（共轭对称）、正定} \\end{aligned}"></span></div>
<p><strong>内积</strong>把「长度」和「夹角」带到线性空间上。实空间里它是双线性、对称、正定的二元函数 <span class="m">〈u, v〉</span>（正定指 <span class="m">〈x,x〉 ≥ 0</span>，等号仅当 <span class="m">x = 0</span>）；复空间里对称换成共轭对称：<span class="m">〈u,v〉</span> 等于 <span class="m">〈v,u〉</span> 的共轭。三个标准例子：<span class="m">R<sup>n</sup></span> 的点积 <span class="m">Σ uᵢvᵢ</span>；<span class="m">ℓ²</span> 的 <span class="m">Σ uᵢvᵢ</span>；<span class="m">L²[a,b]</span> 的 <span class="m">∫<sub>a</sub><sup>b</sup> u(t)v(t) dt</span>。内积诱导范数 <span class="m">‖x‖ = √〈x,x〉</span>，于是有距离 <span class="m">d(x,y) = ‖x − y‖</span>。四层结构就这样串成一条链：</p>
<div class="eq"><span class="tex" data-tex="\\text{内积空间}\\ \\subseteq\\ \\text{赋范空间}\\ \\subseteq\\ \\text{度量空间},\\qquad \\text{完备的内积空间}=\\text{Hilbert 空间}"></span></div>
<p>下图在 <span class="m">R²</span> 里看两个向量 <span class="m">u, v</span> 张成的子空间：拖动 <span class="m">v</span> 的方向 <span class="m">θ</span>，当 <span class="m">u</span> 与 <span class="m">v</span> 共线（行列式为 0）时它们线性相关，<span class="m">span{u,v}</span> 塌成一条直线，维数从 2 降到 1。</p>
<div class="viz" data-viz="linspan"></div>
<div class="quiz" data-explain="基要求线性无关且张成整个空间。{(1,1), (1,−1)} 的行列式 = −2 ≠ 0，线性无关，两个向量即张成 R²；{(1,0),(2,0)} 与 {(1,2),(2,4)} 成比例、线性相关，{(0,0),(1,0)} 含零向量，都不可能无关。">
  <p class="q"><span class="mark">小测</span>下列哪组向量构成 <span class="m">R²</span> 的一组基？</p>
  <div class="opts">
    <button type="button" data-ok="0"><span class="m">{(1,0), (2,0)}</span></button>
    <button type="button" data-ok="1"><span class="m">{(1,1), (1,−1)}</span></button>
    <button type="button" data-ok="0"><span class="m">{(1,2), (2,4)}</span></button>
    <button type="button" data-ok="0"><span class="m">{(0,0), (1,0)}</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="linspan"]'), { xmin: -4.2, xmax: 4.2, ymin: -2.6, ymax: 2.6 });
    var p = v.plot;
    var u = { x: 2, y: 1 }, L = 1.5;
    var state = { th: 70, al: 0.8, be: 0.7 };
    var r1 = sliderRow(v.ctrl);
    addSlider(r1, { label: 'v 的方向 θ（°）', min: 0, max: 180, step: 1, value: 70, fmt: function(t){ return String(Math.round(t)); }, onInput: function(t){ state.th = t; draw(); } });
    var r2 = sliderRow(v.ctrl);
    addSlider(r2, { label: '系数 α（u 的倍数）', min: -1.5, max: 1.5, step: 0.05, value: 0.8, onInput: function(t){ state.al = t; draw(); } });
    var r3 = sliderRow(v.ctrl);
    addSlider(r3, { label: '系数 β（v 的倍数）', min: -1.5, max: 1.5, step: 0.05, value: 0.7, onInput: function(t){ state.be = t; draw(); } });
    function draw(){
      var th = state.th * Math.PI / 180, al = state.al, be = state.be;
      var vx = L * Math.cos(th), vy = L * Math.sin(th);
      var det = u.x * vy - u.y * vx;
      var indep = Math.abs(det) > 0.02;
      var wx = al * u.x + be * vx, wy = al * u.y + be * vy;
      p.setDraw(function(){
        var k1 = 4 / Math.sqrt(u.x * u.x + u.y * u.y);
        p.seg(-k1 * u.x, -k1 * u.y, k1 * u.x, k1 * u.y, { color: __rgba('--ink', .3), width: 1.3, dash: [5, 4] });
        var kv = 4 / L;
        p.seg(-kv * vx, -kv * vy, kv * vx, kv * vy, { color: __rgba('--ink', .3), width: 1.3, dash: [5, 4] });
        p.seg(0, 0, al * u.x, al * u.y, { color: '#a04b2c', width: 1.6 });
        p.seg(0, 0, be * vx, be * vy, { color: '#3a5f8a', width: 1.6 });
        p.seg(al * u.x, al * u.y, wx, wy, { color: __rgba('--ink', .35), width: 1.2, dash: [3, 3] });
        p.seg(be * vx, be * vy, wx, wy, { color: __rgba('--ink', .35), width: 1.2, dash: [3, 3] });
        p.seg(0, 0, u.x, u.y, { color: '#a04b2c', width: 2.4 });
        p.dot(u.x, u.y, { color: '#a04b2c', r: 4 });
        p.text(u.x, u.y, ' u', { color: '#a04b2c', dx: 5, dy: -6, italic: false, size: 12 });
        p.seg(0, 0, vx, vy, { color: '#3a5f8a', width: 2.4 });
        p.dot(vx, vy, { color: '#3a5f8a', r: 4 });
        p.text(vx, vy, ' v', { color: '#3a5f8a', dx: 5, dy: -6, italic: false, size: 12 });
        p.dot(wx, wy, { color: __c('--ink', '#17251f'), r: 4.5 });
        p.text(wx, wy, ' αu + βv', { color: __c('--ink', '#17251f'), dx: 5, dy: 8, italic: false, size: 12 });
        v.read.textContent = 'det(u,v) = ' + num(det) + (indep ? ' ⇒ u, v 线性无关，dim span{u,v} = 2' : ' ≈ 0 ⇒ u, v 线性相关，dim span{u,v} = 1') + '   αu + βv = (' + num(wx) + ', ' + num(wy) + ')';
      });
    }
    draw();
  }
});

/* ============================================================
   Part 6 —— 泛函分析初步
   ============================================================ */

/* 6.1 从函数到映射：度量空间、开球、连续 */
addSection({
  id: '6-1', part: '六 · 泛函分析初步', title: '从函数到映射：度量空间、开球、连续',
  html: `
<div class="note"><b>动机 / 直观：</b>R² 中两点距离是 <span class="m">√((x₁ − y₁)² + (x₂ − y₂)²)</span>，开球是圆盘；把两个坐标换成 <span class="m">n</span> 个坐标，甚至换成函数在无穷多个点上的值，距离还能这样定义吗？「收敛」「连续」到底用到了距离的哪几条性质？把答案抽出来，就是度量公理。</div>
<p>前面十几节里，函数是「把数变成数」的规则。数学分析往后走，输入和输出都会从数变成向量、数列甚至函数本身——这时需要一套能谈「靠近」和「距离」的语言。<strong>度量空间</strong>只保留一件东西：点与点之间的距离。</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;d(x,y)\\ge 0,\\\\ &amp;d(x,y)=0\\iff x=y,\\\\ &amp;d(x,y)=d(y,x),\\\\ &amp;d(x,z)\\le d(x,y)+d(y,z) \\end{aligned}"></span> <span class="tag">度量公理</span></div>
<p>任何满足这四条的非负函数 <span class="m">d</span> 都把集合 <span class="m">X</span> 变成度量空间 <span class="m">(X, d)</span>。欧氏空间 <span class="m">R<sup>n</sup></span> 用 <span class="m">d(x,y) = ‖x − y‖</span>；函数空间 <span class="m">C[0,1]</span> 可以用一致距离 <span class="m">d(f,g) = sup<sub>t∈[0,1]</sub> |f(t) − g(t)|</span>。以 <span class="m">x</span> 为心、<span class="m">r</span> 为半径的<strong>开球</strong>是</p>
<div class="eq"><span class="tex" data-tex="B(x,r)=\\{y\\in X:\\ d(x,y)&lt;r\\}"></span> <span class="tag">开球</span></div>
<p>有了开球，「连续」就可以不写 <span class="m">ε-δ</span> 而说成：<span class="m">f</span> 在 <span class="m">x₀</span> 连续，当且仅当对任意 <span class="m">ε &gt; 0</span>，存在 <span class="m">δ &gt; 0</span> 使 <span class="m">f(B(x₀, δ)) ⊆ B(f(x₀), ε)</span>——定义域的球被整只送进值域的球里。</p>
<div class="viz" data-viz="metriccontinuity"></div>
<p>下图取 <span class="m">f(x) = x²</span>，拖动 <span class="m">x₀</span> 与 <span class="m">ε</span>：黄色带是 <span class="m">B(x₀, δ)</span>，绿色带是 <span class="m">B(f(x₀), ε)</span>，程序自动算出满足条件的最大的 <span class="m">δ</span>。这与 3-1 节的 ε-δ 是同一件事，只是现在定义域和值域都可以是任何度量空间。</p>
<div class="note"><b>别把度量当成唯一：</b>同一个集合可以装很多种度量（离散度量、欧氏度量、sup 度量），开球变了，「收敛」的含义也就变了。所以提到收敛时要说清在哪种度量下。</div>
<div class="quiz" data-explain="离散度量中 d(x,y) = 1（y ≠ x），条件 d(x,y) < 1 只有 y = x 满足，所以开球退化成单点集 {x}。">
  <p class="q"><span class="mark">小测</span>在离散度量空间 <span class="m">d(x,y) = 1</span>（<span class="m">x ≠ y</span>）中，开球 <span class="m">B(x, 1)</span> 等于？</p>
  <div class="opts">
    <button type="button" data-ok="1">单点集 <span class="m">{x}</span></button>
    <button type="button" data-ok="0">整个空间 <span class="m">X</span></button>
    <button type="button" data-ok="0">空集</button>
    <button type="button" data-ok="0">所有与 <span class="m">x</span> 不同的点</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="metriccontinuity"]'), { xmin: -0.2, xmax: 3.2, ymin: -0.6, ymax: 11 });
    var p = v.plot;
    var state = { x0: 1.4, eps: 1.6 };
    var f = function(x){ return x * x; };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '中心 x₀', min: 0.3, max: 2.6, step: 0.05, value: 1.4, onInput: function(x){ state.x0 = x; draw(); } });
    addSlider(row, { label: '半径 ε', min: 0.2, max: 3, step: 0.05, value: 1.6, onInput: function(x){ state.eps = x; draw(); } });
    function draw(){
      var x0 = state.x0, e = state.eps, y0 = f(x0);
      var up = Math.sqrt(y0 + e) - x0;
      var lo = (y0 - e <= 0) ? x0 : x0 - Math.sqrt(y0 - e);
      var d = Math.max(0, Math.min(up, lo));
      p.setDraw(function(){
        p.bandY(y0 - e, y0 + e, { color: __c('--curve','#2f6b4f'), alpha: .14 });
        p.bandX(x0 - d, x0 + d, { color: __c('--accent','#f1d84a'), alpha: .3 });
        p.hline(y0 + e, { color: __c('--curve','#2f6b4f'), dash: [6, 4], width: 1.3 });
        p.hline(y0 - e, { color: __c('--curve','#2f6b4f'), dash: [6, 4], width: 1.3 });
        p.vline(x0 - d, { color: __rgba('--ink',.55), dash: [4, 3], width: 1.3 });
        p.vline(x0 + d, { color: __rgba('--ink',.55), dash: [4, 3], width: 1.3 });
        p.curve(f, { color: __c('--ink','#17251f'), width: 2.2 });
        p.dot(x0, y0, { color: '#a04b2c', r: 4.5 });
        p.dot(x0 + d, f(x0 + d), { color: '#a04b2c', r: 3.5, open: true });
        p.dot(x0 - d, f(x0 - d), { color: '#a04b2c', r: 3.5, open: true });
        v.read.textContent = 'x₀ = ' + num(x0) + '   f(x₀) = ' + num(y0) + '   ε = ' + num(e) + '   δ = ' + num(d) + '   f(B(x₀, δ)) ⊆ B(f(x₀), ε)';
      });
    }
    draw();
  }
});

/* 6.2 赋范空间与范数 */
addSection({
  id: '6-2', part: '六 · 泛函分析初步', title: '赋范空间与范数',
  html: `
<div class="note"><b>动机 / 直观：</b>R² 中向量长度 <span class="m">‖v‖ = √(v₁² + v₂²)</span>：非负、只为零于零向量、缩放 <span class="m">|λ|</span> 倍、相加不超过长度之和。把这三条从平面搬到函数空间（比如 <span class="m">‖f‖ = max|f|</span>），就得到范数；不同的长度定义会给出不同形状的单位球。</div>
<p>度量只管「远近」，不管加法与数乘。要在向量甚至函数空间里做线性代数，还需要一个量长度的东西——<strong>范数</strong>。</p>
<div class="def"><span class="label">定义（范数）</span>设 X 是实线性空间。函数 ‖·‖ : X → [0, ∞) 若满足三条公理：(1) 正定 <span class="m">‖x‖ = 0 ⇔ x = 0</span>；(2) 齐次 <span class="m">‖λx‖ = |λ|‖x‖</span>；(3) 三角不等式 <span class="m">‖x + y‖ ≤ ‖x‖ + ‖y‖</span>，则称 X 为赋范空间，‖x‖ 是 x 的范数。</div>
<p>范数自动给出度量 <span class="m">d(x,y) = ‖x − y‖</span>，所以赋范空间一定是度量空间。反过来，度量未必来自范数。最常见的范数族是在 <span class="m">R<sup>n</sup></span> 上：</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\|x\\|_p=\\Big(\\sum_{i=1}^n |x_i|^p\\Big)^{1/p},\\quad p\\ge 1,\\\\ &amp;\\|x\\|_\\infty=\\max_{1\\le i\\le n}|x_i| \\end{aligned}"></span> <span class="tag">Lᵖ 与 L∞ 范数</span></div>
<p>它们之间有 <span class="m">‖x‖<sub>∞</sub> ≤ ‖x‖<sub>1</sub> ≤ n‖x‖<sub>∞</sub></span>、<span class="m">‖x‖<sub>∞</sub> ≤ ‖x‖<sub>2</sub> ≤ √n·‖x‖<sub>∞</sub></span> 的等价关系，但单位球 <span class="m">B(0,1)</span> 的形状各不相同。下面切换 <span class="m">p</span> 并拖动半径来比较。</p>
<div class="viz" data-viz="normball"></div>
<p>为什么要求 <span class="m">p ≥ 1</span>？因为 <span class="m">p &lt; 1</span> 时三角不等式失效：<span class="m">p = 1/2</span> 时 <span class="m">(1,0)</span> 与 <span class="m">(0,1)</span> 的范数都是 1，但和的范数是 4 &gt; 2，单位球会变成凹的。这正是「范数」而不是「随便一种长度」的关键。</p>
<div class="quiz" data-explain="‖(x,y)‖∞ = max(|x|, |y|) ≤ 1 等价于 |x| ≤ 1 且 |y| ≤ 1，所以单位球是边长 2 的正方形。">
  <p class="q"><span class="mark">小测</span>在 <span class="m">R²</span> 中，<span class="m">L∞</span> 范数的单位球 <span class="m">B(0,1)</span> 的形状是？</p>
  <div class="opts">
    <button type="button" data-ok="1">正方形</button>
    <button type="button" data-ok="0">圆</button>
    <button type="button" data-ok="0">菱形</button>
    <button type="button" data-ok="0">椭圆</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="normball"]'), { xmin: -4.16, xmax: 4.16, ymin: -2.6, ymax: 2.6 });
    var p = v.plot;
    var state = { tab: 0, r: 1.2 };
    addTabs(v.ctrl, [
      { label: 'L1 范数', value: 0 },
      { label: 'L2 范数', value: 1 },
      { label: 'L∞ 范数', value: 2 }
    ], 0, function(val){ state.tab = Number(val); draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '半径 r', min: 0.5, max: 2.2, step: 0.05, value: 1.2, onInput: function(x){ state.r = x; draw(); } });
    function draw(){
      var t = state.tab, r = state.r;
      var area = t === 0 ? 2 * r * r : (t === 1 ? Math.PI * r * r : 4 * r * r);
      var name = t === 0 ? 'L1' : (t === 1 ? 'L2' : 'L∞');
      p.setDraw(function(){
        var ctx = p.ctx;
        var N = 240;
        // 用参数方程画边界
        ctx.save();
        p.clip();
        ctx.beginPath();
        for (var j = 0; j <= N; j++){
          var a = j / N * Math.PI * 2;
          var cc = Math.cos(a), ss = Math.sin(a), pt;
          if (t === 2){
            var m = Math.max(Math.abs(cc), Math.abs(ss));
            pt = [r * cc / m, r * ss / m];
          } else if (t === 1){
            pt = [r * cc, r * ss];
          } else {
            // L1 球是菱形 |x| + |y| = r，用极坐标 r / (|cos|+|sin|)
            var den = Math.abs(cc) + Math.abs(ss);
            pt = [r * cc / den, r * ss / den];
          }
          if (j === 0) ctx.moveTo(p.X(pt[0]), p.Y(pt[1]));
          else ctx.lineTo(p.X(pt[0]), p.Y(pt[1]));
        }
        ctx.closePath();
        ctx.fillStyle = __rgba('--curve', .16);
        ctx.fill();
        ctx.strokeStyle = __c('--curve', '#2f6b4f');
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
        p.dot(r, 0, { color: __c('--ink','#17251f'), r: 3.5 });
        p.text(r, 0, ' r', { color: __c('--ink','#17251f'), dx: 4, dy: -6, italic: false, size: 12 });
        v.read.textContent = name + ' 单位球: 半径 r = ' + num(r) + '   面积 = ' + num(area) + '   （L1 菱形 / L2 圆 / L∞ 正方形）';
      });
    }
    draw();
  }
});

/* 6.3 内积空间与 Cauchy–Schwarz 不等式 */
addSection({
  id: '6-3', part: '六 · 泛函分析初步', title: '内积空间与 Cauchy–Schwarz 不等式',
  html: `
<div class="note"><b>动机 / 直观：</b>R² 里 <span class="m">u · v = u₁v₁ + u₂v₂ = ‖u‖‖v‖cos θ</span>，它给出夹角和正交，也给出勾股定理与投影。把点积换成函数积分 <span class="m">∫ f g</span>，长度、夹角、正交投影都能照搬——这就是内积空间。</div>
<p>范数告诉了我们长度，但还没告诉我们<strong>夹角</strong>。长度加上夹角，就是内积。</p>
<div class="def"><span class="label">定义（内积）</span>实线性空间 X 上的内积是二元函数 <span class="m">〈·,·〉 : X × X → R</span>，满足：对第一个变量线性（双线性）；对称 <span class="m">〈u,v〉 = 〈v,u〉</span>；正定 <span class="m">〈x,x〉 ≥ 0</span>，且等号仅当 <span class="m">x = 0</span>。内积诱导范数 <span class="m">‖x‖ = √〈x,x〉</span>。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\langle u,v\\rangle = \\sum_{i=1}^n u_i v_i,\\\\ &amp;\\cos\\theta = \\frac{\\langle u,v\\rangle}{\\|u\\|\\,\\|v\\|} \\end{aligned}"></span></div>
<p>要让它有意义，必须先证明 <span class="m">|cos θ| ≤ 1</span>，这就是 <strong>Cauchy–Schwarz 不等式</strong>：</p>
<div class="eq"><span class="tex" data-tex="|\\langle u,v\\rangle|\\le \\|u\\|\\,\\|v\\|"></span> <span class="tag">Cauchy–Schwarz</span></div>
<p>它是全部内积几何的起点：由此立刻得到三角不等式 <span class="m">‖u + v‖ ≤ ‖u‖ + ‖v‖</span>，以及内积范数特有的<strong>平行四边形恒等式</strong> <span class="m">‖u+v‖² + ‖u−v‖² = 2‖u‖² + 2‖v‖²</span>（用它可以判断一个范数是否来自内积，例如 sup 范数就不是）。</p>
<p>把 <span class="m">v</span> 沿 <span class="m">u</span> 的方向分解：<span class="m">v = (〈v,u〉/‖u‖²)u + (v − 投影)</span>，第二块与 <span class="m">u</span> 正交，其长度是 <span class="m">v</span> 到直线 <span class="m">span{u}</span> 的最短距离。拖动下方夹角与长度，看 <span class="m">〈u,v〉</span>、<span class="m">cos θ</span> 与垂距怎样变化。</p>
<div class="viz" data-viz="innerprod"></div>
<div class="quiz" data-explain="Cauchy–Schwarz 取等号当且仅当 u、v 线性相关（一个是另一个的常数倍，包括零向量）；几何上就是两向量平行或反平行，夹角为 0 或 π。">
  <p class="q"><span class="mark">小测</span>Cauchy–Schwarz 不等式 <span class="m">|〈u,v〉| ≤ ‖u‖‖v‖</span> 取等号的条件是？</p>
  <div class="opts">
    <button type="button" data-ok="1"><span class="m">u</span> 与 <span class="m">v</span> 线性相关</button>
    <button type="button" data-ok="0"><span class="m">u ⊥ v</span></button>
    <button type="button" data-ok="0"><span class="m">‖u‖ = ‖v‖</span></button>
    <button type="button" data-ok="0">两者都非零</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="innerprod"]'), { xmin: -2.8, xmax: 2.8, ymin: -2.8, ymax: 2.8 });
    var p = v.plot;
    var u = { x: 1.7, y: 0.8 };
    var state = { theta: 55, len: 1.6 };
    var row1 = sliderRow(v.ctrl);
    addSlider(row1, { label: 'v 的长度', min: 0.4, max: 2.4, step: 0.05, value: 1.6, onInput: function(x){ state.len = x; draw(); } });
    var row2 = sliderRow(v.ctrl);
    addSlider(row2, { label: 'v 的方向 θ（°）', min: 0, max: 360, step: 2, value: 55, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.theta = x; draw(); } });
    function draw(){
      var th = state.theta * Math.PI / 180;
      var vx = state.len * Math.cos(th), vy = state.len * Math.sin(th);
      var nu2 = u.x * u.x + u.y * u.y, nu = Math.sqrt(nu2), nv = state.len;
      var dot = u.x * vx + u.y * vy;
      var t = dot / nu2;
      var px = t * u.x, py = t * u.y;
      var res = Math.sqrt((vx - px) * (vx - px) + (vy - py) * (vy - py));
      var cosv = Math.max(-1, Math.min(1, dot / (nu * nv)));
      p.setDraw(function(){
        var L = 3.2 / nu;
        p.seg(-L * u.x, -L * u.y, L * u.x, L * u.y, { color: __rgba('--ink',.35), width: 1.4, dash: [5, 4] });
        p.seg(0, 0, u.x, u.y, { color: '#3a5f8a', width: 2.4 });
        p.dot(u.x, u.y, { color: '#3a5f8a', r: 4 });
        p.text(u.x, u.y, ' u', { color: '#3a5f8a', dx: 5, dy: -6, italic: false, size: 12 });
        p.seg(0, 0, vx, vy, { color: __c('--curve','#2f6b4f'), width: 2.4 });
        p.dot(vx, vy, { color: __c('--curve','#2f6b4f'), r: 4 });
        p.text(vx, vy, ' v', { color: __c('--curve','#2f6b4f'), dx: 5, dy: -6, italic: false, size: 12 });
        p.dot(px, py, { color: '#a04b2c', r: 4.5 });
        p.seg(vx, vy, px, py, { color: '#a04b2c', width: 1.6, dash: [5, 4] });
        p.seg(0, 0, px, py, { color: '#a04b2c', width: 1.4 });
        v.read.textContent = '〈u,v〉 = ' + num(dot) + '   ‖u‖‖v‖ = ' + num(nu * nv) + '   cos θ = ' + num(cosv) + '   投影 t* = ' + num(t) + '   垂距 = ' + num(res);
      });
    }
    draw();
  }
});

/* 6.4 收敛、Cauchy 列与完备性 */
addSection({
  id: '6-4', part: '六 · 泛函分析初步', title: '收敛、Cauchy 列与完备性',
  html: `
<div class="note"><b>动机 / 直观：</b>实数里「Cauchy 列必收敛」你已经用过很多次；但换到 Q 或 <span class="m">(0,1)</span> 就有序列越靠越近却停不下来。度量空间有没有「洞」，决定了后面不动点定理与最佳逼近能否使用。</div>
<p>在度量空间里，点列收敛到 <span class="m">x</span> 的意思只是 <span class="m">d(x<sub>n</sub>, x) → 0</span>。但判断收敛时，我们往往并不事先知道极限是谁：只要充分靠后的项彼此越来越近，就足以「锁定」某个极限。</p>
<div class="def"><span class="label">定义（Cauchy 列）</span>对任意 <span class="m">ε &gt; 0</span>，存在 <span class="m">N</span>，当 <span class="m">m, n &gt; N</span> 时 <span class="m">d(x<sub>m</sub>, x<sub>n</sub>) &lt; ε</span>，称 <span class="m">(x<sub>n</sub>)</span> 为 Cauchy 列。任何收敛列都是 Cauchy 列；反过来不一定。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;x_n\\to x \\iff d(x_n,x)\\to 0\\\\ &amp;\\text{完备：每个 Cauchy 列都收敛} \\end{aligned}"></span></div>
<p>有理数集 <span class="m">Q</span> 不完备：<span class="m">1, 1.4, 1.41, 1.414, …</span> 是把 <span class="m">√2</span> 逐位截断得到的有理数列，它是 Cauchy 列，但在 <span class="m">Q</span> 中没有极限（极限 <span class="m">√2</span> 不是有理数）。把这类「缺口」全部补上就得到实数 <span class="m">R</span>。类似地，平方可和数列空间</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\ell^2=\\Big\\{(x_n):\\ \\sum_{n=1}^\\infty |x_n|^2&lt;\\infty\\Big\\},\\\\ &amp;\\|x\\|_{\\ell^2}=\\Big(\\sum_{n=1}^\\infty |x_n|^2\\Big)^{1/2} \\end{aligned}"></span></div>
<p>也是完备的。完备的赋范空间叫 <strong>Banach 空间</strong>：<span class="m">R<sup>n</sup></span> 配任意范数、<span class="m">C[0,1]</span> 配 sup 范数、<span class="m">ℓ¹</span>、<span class="m">ℓ²</span> 都是；<span class="m">C[0,1]</span> 配 <span class="m">L¹</span> 范数不完备，它的完备化就是 <span class="m">L¹</span> 积分空间。</p>
<p>下图给出三条单调递增、越走越慢的 Cauchy 列：<span class="m">a<sub>n</sub> = (1 + 1/n)<sup>n</sup> → e</span>，部分和 <span class="m">Σ 1/k² → π²/6</span>，以及 <span class="m">√2</span> 的十进制截断。拖动 <span class="m">n</span> 看前 <span class="m">n</span> 项以及尾项直径 <span class="m">sup<sub>m ≥ n</sub> |a<sub>m</sub> − a<sub>n</sub>|</span> 怎样趋近 0。</p>
<div class="viz" data-viz="cauchy"></div>
<div class="quiz" data-explain="Q 中 √2 的截断列是 Cauchy 列却不在 Q 中收敛；R、R² 与配 sup 范数的 C[0,1] 都是完备的 Banach 空间。">
  <p class="q"><span class="mark">小测</span>下列哪个度量空间<strong>不完备</strong>？</p>
  <div class="opts">
    <button type="button" data-ok="1">有理数集 <span class="m">Q</span>（通常度量）</button>
    <button type="button" data-ok="0"><span class="m">R</span></button>
    <button type="button" data-ok="0"><span class="m">R²</span></button>
    <button type="button" data-ok="0"><span class="m">C[0,1]</span> 配 sup 范数</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="cauchy"]'), { xmin: 0, xmax: 13, ymin: 1.4, ymax: 3 });
    var p = v.plot;
    var state = { tab: 0, n: 5 };
    addTabs(v.ctrl, [
      { label: '(1+1/n)ⁿ → e', value: 0 },
      { label: 'Σ 1/k² → π²/6', value: 1 },
      { label: '√2 截断', value: 2 }
    ], 0, function(val){ state.tab = Number(val); draw(); });
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '项数 n', min: 1, max: 12, step: 1, value: 5, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function term(t, n){
      if (t === 0) return Math.pow(1 + 1 / n, n);
      if (t === 1){ var s = 0; for (var k = 1; k <= n; k++) s += 1 / (k * k); return s; }
      var q = Math.pow(10, n);
      return Math.floor(Math.sqrt(2) * q) / q;
    }
    function show(x){ return x.toFixed(6); }
    function draw(){
      var t = state.tab, n = state.n;
      var L = t === 0 ? Math.E : (t === 1 ? Math.PI * Math.PI / 6 : Math.SQRT2);
      var name = t === 0 ? 'a(n) = (1+1/n)ⁿ' : (t === 1 ? 'a(n) = Σ 1/k²（k=1..n）' : 'a(n) = √2 的第 n 位截断');
      if (t === 0){ p.ymin = 1.4; p.ymax = 3.0; }
      else if (t === 1){ p.ymin = 0.8; p.ymax = 1.8; }
      else { p.ymin = 1.38; p.ymax = 1.44; }
      var an = term(t, n);
      var tail = L - an;
      p.setDraw(function(){
        p.hline(L, { color: '#3a5f8a', dash: [6, 4], width: 1.5 });
        p.text(12.8, L, ' L', { color: '#3a5f8a', align: 'right', dy: -6, italic: false, size: 12 });
        p.vline(n, { color: __rgba('--ink',.3), dash: [3, 3] });
        var prev = null;
        for (var k = 1; k <= n; k++){
          var ak = term(t, k);
          if (prev !== null) p.seg(k - 1, prev, k, ak, { color: __rgba('--curve',.45), width: 1.4 });
          p.dot(k, ak, { color: k === n ? '#a04b2c' : __c('--curve','#2f6b4f'), r: k === n ? 4.5 : 3 });
          prev = ak;
        }
        p.seg(n, 0, n, an, { color: 'rgba(160,75,44,.4)', dash: [3, 3] });
        v.read.textContent = name + '   n = ' + n + '   aₙ = ' + show(an) + '   极限 L = ' + show(L) + '   尾项直径 ≈ ' + show(tail);
      });
    }
    draw();
  }
});

/* 6.5 Hilbert 空间与正交投影 */
addSection({
  id: '6-5', part: '六 · 泛函分析初步', title: 'Hilbert 空间与正交投影',
  html: `
<div class="note"><b>动机 / 直观：</b>三维空间里，给定一个平面和一点 v，垂足 <span class="m">Pv</span> 是平面上离 v 最近的点，勾股定理 <span class="m">‖v‖² = ‖Pv‖² + ‖v − Pv‖²</span>。把平面换成闭子空间、三维换成无穷维（如 <span class="m">L²[0,1]</span>），这套「正交分解」还成立吗？</div>
<p>把完备性和内积合在一起，就得到泛函分析的主舞台。</p>
<div class="def"><span class="label">定义（Hilbert 空间）</span>完备的内积空间称为 Hilbert 空间。例：<span class="m">R<sup>n</sup></span>、<span class="m">ℓ²</span>、<span class="m">L²[a,b]</span>（<span class="m">〈f,g〉 = ∫<sub>a</sub><sup>b</sup> f g dx</span>）。<span class="m">ℓ¹</span> 与配 sup 范数的 <span class="m">C[0,1]</span> 不是 Hilbert 空间：它们的范数不满足下面的平行四边形恒等式，不能由任何内积诱导。</div>
<div class="eq"><span class="tex" data-tex="\\|u+v\\|^2+\\|u-v\\|^2=2\\|u\\|^2+2\\|v\\|^2"></span> <span class="tag">平行四边形恒等式</span></div>
<p>Hilbert 空间里，最优逼近问题有非常干净的答案。设 <span class="m">M</span> 是闭线性子空间（例如一条过原点的直线或一个平面），对任意 <span class="m">v</span>，存在唯一的 <span class="m">Pv ∈ M</span>，使</p>
<div class="eq"><span class="tex" data-tex="\\|v-Pv\\|=\\min_{u\\in M}\\|v-u\\|,\\qquad v-Pv\\perp M"></span></div>
<p>称 <span class="m">Pv</span> 为 <span class="m">v</span> 到 <span class="m">M</span> 的<strong>正交投影</strong>：残差 <span class="m">v − Pv</span> 与 <span class="m">M</span> 中每个向量正交。证明只要一行——对 <span class="m">u ∈ M</span> 与 <span class="m">t ∈ R</span>，</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} \\|v-(Pv+tu)\\|^2 &amp;= \\|v-Pv\\|^2+t^2\\|u\\|^2\\\\ &amp;\\quad -2t\\langle v-Pv,u\\rangle \\end{aligned}"></span></div>
<p>右边关于 <span class="m">t</span> 是二次函数，当 <span class="m">〈v−Pv, u〉 = 0</span> 时取最小值。<span class="m">M</span> 是无穷维时，把 <span class="m">M</span> 取成由一个正交系张成的闭子空间，投影就是傅里叶级数的部分和——这是第 3 部分泰勒展开的几何版本。</p>
<div class="viz" data-viz="projection"></div>
<p>拖动直线方向观察投影点的移动；再拖动试探点 <span class="m">w</span> 沿直线滑动，它与 <span class="m">v</span> 的距离永远不小于残差长度 <span class="m">‖v − Pv‖</span>。</p>
<div class="quiz" data-explain="正交投影的特征正是残差与子空间 M 正交：v − P_M(v) ⊥ M。这是「最短距离」的一阶条件。">
  <p class="q"><span class="mark">小测</span>正交投影 <span class="m">P<sub>M</sub>(v)</span> 满足下列哪条性质？</p>
  <div class="opts">
    <button type="button" data-ok="1"><span class="m">v − P<sub>M</sub>(v) ⊥ M</span></button>
    <button type="button" data-ok="0"><span class="m">v − P<sub>M</sub>(v) ∈ M</span></button>
    <button type="button" data-ok="0"><span class="m">P<sub>M</sub>(v) ⊥ M</span></button>
    <button type="button" data-ok="0"><span class="m">v ∈ M</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="projection"]'), { xmin: -2.8, xmax: 2.8, ymin: -2.8, ymax: 2.8 });
    var p = v.plot;
    var vx = 1.8, vy = 1.5;
    var state = { phi: 35, tw: 0.5 };
    var r1 = sliderRow(v.ctrl);
    addSlider(r1, { label: '直线方向 φ（°）', min: 0, max: 180, step: 2, value: 35, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.phi = x; draw(); } });
    var r2 = sliderRow(v.ctrl);
    addSlider(r2, { label: '试探点 w 的位置', min: -2.2, max: 2.2, step: 0.05, value: 0.5, onInput: function(x){ state.tw = x; draw(); } });
    function draw(){
      var ph = state.phi * Math.PI / 180;
      var ux = Math.cos(ph), uy = Math.sin(ph);
      var ts = vx * ux + vy * uy;
      var px = ts * ux, py = ts * uy;
      var distP = Math.sqrt((vx - px) * (vx - px) + (vy - py) * (vy - py));
      var wx = state.tw * ux, wy = state.tw * uy;
      var distW = Math.sqrt((vx - wx) * (vx - wx) + (vy - wy) * (vy - wy));
      p.setDraw(function(){
        p.seg(-3.4 * ux, -3.4 * uy, 3.4 * ux, 3.4 * uy, { color: __rgba('--ink',.4), width: 1.6 });
        p.text(2.9 * ux, 2.9 * uy, ' M', { color: __rgba('--ink',.65), dx: 4, dy: -4, italic: false, size: 13 });
        p.seg(0, 0, vx, vy, { color: __c('--curve','#2f6b4f'), width: 2.4 });
        p.dot(vx, vy, { color: __c('--curve','#2f6b4f'), r: 4.5 });
        p.text(vx, vy, ' v', { color: __c('--curve','#2f6b4f'), dx: 5, dy: -6, italic: false, size: 12 });
        p.seg(vx, vy, px, py, { color: '#a04b2c', width: 1.8, dash: [5, 4] });
        p.seg(0, 0, px, py, { color: '#a04b2c', width: 1.5 });
        p.dot(px, py, { color: '#a04b2c', r: 4.5 });
        p.text(px, py, ' Pv', { color: '#a04b2c', dx: 5, dy: 6, italic: false, size: 12 });
        p.dot(wx, wy, { color: '#3a5f8a', r: 4 });
        p.seg(vx, vy, wx, wy, { color: '#3a5f8a', width: 1.4, dash: [3, 3] });
        p.text(wx, wy, ' w', { color: '#3a5f8a', dx: 4, dy: 10, italic: false, size: 12 });
        v.read.textContent = 't* = ' + num(ts) + '   Pv = (' + num(px) + ', ' + num(py) + ')   ‖v − Pv‖ = ' + num(distP) + '   ‖v − w‖ = ' + num(distW) + (distW >= distP - 1e-9 ? '  ✓' : '');
      });
    }
    draw();
  }
});

/* 6.6 压缩映射原理 */
addSection({
  id: '6-6', part: '六 · 泛函分析初步', title: '压缩映射原理',
  html: `
<div class="note"><b>动机 / 直观：</b>数轴上的映射 <span class="m">T(x) = (x + 2)/2</span> 把距离缩为一半，不管从 0 还是 100 出发，反复迭代都冲向同一个不动点 2，误差每步减半。把这个直觉搬到完备空间，就是解微分方程、积分方程的迭代法。</div>
<p>完备性最有用的一条推论，是不动点存在定理。</p>
<div class="def"><span class="label">定义（压缩映射）</span>设 <span class="m">(X, d)</span> 完备，<span class="m">T : X → X</span>。若存在常数 <span class="m">q ∈ [0, 1)</span> 使 <span class="m">d(Tx, Ty) ≤ q·d(x, y)</span> 对一切 <span class="m">x, y</span> 成立，称 <span class="m">T</span> 为压缩映射，<span class="m">q</span> 为压缩系数。</div>
<div class="eq"><span class="tex" data-tex="x_{n+1}=Tx_n,\\qquad d(x_n,x^*)\\le \\frac{q^n}{1-q}\\,d(x_1,x_0)"></span> <span class="tag">迭代与误差估计</span></div>
<p><strong>Banach 不动点定理</strong>：完备度量空间上的压缩映射有且仅有一个不动点 <span class="m">x* = Tx*</span>，且从任意 <span class="m">x₀</span> 出发的迭代都收敛到它。证明只用三行：相邻两项的距离按 <span class="m">q<sup>n</sup></span> 衰减，故 <span class="m">(x<sub>n</sub>)</span> 是 Cauchy 列；完备性给出极限；<span class="m">T</span> 连续把极限传过去。上面的误差估计就是几何级数的余项，它顺便告诉我们迭代多少步能达到什么精度。</p>
<p>这条定理把「解方程」变成「做迭代」：常微分方程的存在唯一性（Picard 迭代）、线性方程组的迭代解法、分形图形的自相似生成，本质上都是在找压缩映射的不动点。</p>
<div class="viz" data-viz="contraction"></div>
<p>下图取 <span class="m">T(x) = q cos x + 1</span>。因为 <span class="m">|T′(x)| = q|sin x| ≤ q &lt; 1</span>，它是 <span class="m">R</span> 上的压缩映射。从 <span class="m">x₀</span> 出发，在曲线与对角线之间画出「阶梯」：每走一步就是把当前 <span class="m">x</span> 送到曲线上的 <span class="m">T(x)</span>，再水平移到对角线。拖动 <span class="m">q</span> 看收敛快慢，拖动步数 <span class="m">n</span> 看前 <span class="m">n</span> 个落点。</p>
<div class="quiz" data-explain="压缩映射在完备度量空间上恰有一个不动点，并且迭代从任何起点都收敛到它；唯一性来自：若 x ≠ y 都是不动点，则 d(x,y) ≤ q d(x,y) 迫使 d(x,y) = 0。">
  <p class="q"><span class="mark">小测</span>完备度量空间上压缩映射 <span class="m">T</span> 的不动点个数是？</p>
  <div class="opts">
    <button type="button" data-ok="1">恰有一个</button>
    <button type="button" data-ok="0">至少一个，可能多个</button>
    <button type="button" data-ok="0">可以没有</button>
    <button type="button" data-ok="0">无穷多个</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="contraction"]'), { xmin: -0.8, xmax: 3, ymin: -0.8, ymax: 2.8 });
    var p = v.plot;
    var state = { q: 0.7, x0: 0.2, n: 4 };
    var r1 = sliderRow(v.ctrl);
    addSlider(r1, { label: '压缩系数 q', min: 0.15, max: 0.92, step: 0.01, value: 0.7, onInput: function(x){ state.q = x; draw(); } });
    var r2 = sliderRow(v.ctrl);
    addSlider(r2, { label: '起点 x₀', min: -0.6, max: 2.6, step: 0.05, value: 0.2, onInput: function(x){ state.x0 = x; draw(); } });
    var r3 = sliderRow(v.ctrl);
    addSlider(r3, { label: '迭代步数 n', min: 0, max: 14, step: 1, value: 4, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function draw(){
      var q = state.q, x0 = state.x0, n = state.n;
      var f = function(x){ return q * Math.cos(x) + 1; };
      var xs = [x0];
      for (var k = 0; k < n; k++) xs.push(f(xs[xs.length - 1]));
      var xf = 1.5;
      for (var i = 0; i < 120; i++) xf = f(xf);
      var xn = xs[xs.length - 1];
      var bound = Math.pow(q, n) / (1 - q) * Math.abs(f(x0) - x0);
      p.setDraw(function(){
        p.seg(-0.8, -0.8, 3, 3, { color: '#3a5f8a', width: 1.5 });
        p.text(2.75, 2.75, ' y = x', { color: '#3a5f8a', dx: 0, dy: -8, italic: false, size: 12 });
        p.curve(f, { a: -0.6, b: 2.8, color: __c('--curve','#2f6b4f'), width: 2.2 });
        for (var j = 0; j < xs.length - 1; j++){
          p.seg(xs[j], xs[j], xs[j], xs[j + 1], { color: '#a04b2c', width: 1.6 });
          p.seg(xs[j], xs[j + 1], xs[j + 1], xs[j + 1], { color: '#a04b2c', width: 1.6 });
        }
        for (var m = 0; m < xs.length; m++) p.dot(xs[m], xs[m], { color: __c('--ink','#17251f'), r: 3 });
        p.dot(xf, xf, { color: __c('--accent','#f1d84a'), r: 5.5 });
        p.dot(xf, xf, { color: __c('--ink','#17251f'), r: 2 });
        p.text(xf, xf, ' x*', { color: __c('--ink','#17251f'), dx: 5, dy: -8, italic: false, size: 12 });
        v.read.textContent = 'q = ' + num(q) + '   x(' + n + ') = ' + num(xn) + '   |x(' + n + ') − x*| = ' + num(Math.abs(xn - xf)) + '   理论界 qⁿ/(1−q)·|Tx₀−x₀| = ' + num(bound);
      });
    }
    draw();
  }
});

/* 6.7 有界线性算子与算子范数 */
addSection({
  id: '6-7', part: '六 · 泛函分析初步', title: '有界线性算子与算子范数',
  html: `
<div class="note"><b>动机 / 直观：</b>2×2 矩阵 <span class="m">A</span> 把平面向量映成向量，它的「最大放大倍数」<span class="m">max ‖Ax‖/‖x‖</span> 总是有限的（等于最大奇异值）。把矩阵换成求导 <span class="m">f ↦ f′</span>，<span class="m">sin(nx)</span> 被放大 <span class="m">n</span> 倍，这个倍数可以无界——有界与无界算子的分界就在这里。</div>
<p>泛函分析研究空间之间保持线性的映射。有限维时线性映射都能写成矩阵；无穷维时，线性映射可能是求导、积分、平移。</p>
<div class="def"><span class="label">定义（有界线性算子）</span>设 <span class="m">T : X → Y</span> 是赋范空间之间的线性映射。若存在常数 <span class="m">C</span> 使 <span class="m">‖Tx‖ ≤ C‖x‖</span> 对一切 <span class="m">x</span> 成立，称 <span class="m">T</span> 有界；最小的这样的 <span class="m">C</span> 称为算子范数。</div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} \\|T\\|&amp;=\\sup_{x\\ne 0}\\frac{\\|Tx\\|}{\\|x\\|}\\\\ &amp;=\\sup_{\\|x\\|\\le 1}\\|Tx\\| \\end{aligned}"></span> <span class="tag">算子范数</span></div>
<p>线性映射有界 ⇔ 连续：把 <span class="m">ε-δ</span> 翻译过来就是 <span class="m">‖x − x₀‖ &lt; δ ⇒ ‖Tx − Tx₀‖ = ‖T(x − x₀)‖ &lt; ε</span>。有限维赋范空间上每个线性算子都有界；无穷维时不然。在 <span class="m">(C¹[0,1], ‖·‖<sub>∞</sub>)</span> 上，求导算子 <span class="m">D</span> 作用在 <span class="m">sin(nx)/n</span>（范数 <span class="m">1/n</span>）上得到 <span class="m">cos(nx)</span>（范数 1），所以 <span class="m">‖D‖ ≥ n</span> 对任意 <span class="m">n</span> 成立——无界。积分算子则相反：<span class="m">|∫₀ˣ f| ≤ ‖f‖<sub>∞</sub></span>，范数恰为 1。</p>
<p>矩阵的算子范数依赖于向量范数：以 <span class="m">‖·‖₂</span> 计，单位圆经 <span class="m">A</span> 的像是椭圆，<span class="m">‖A‖₂</span> 就是椭圆最长的半轴，也叫 <span class="m">A</span> 的最大奇异值。拖动参数 <span class="m">t</span> 观察剪切矩阵把单位圆拉成椭圆。</p>
<div class="viz" data-viz="opnorm"></div>
<div class="quiz" data-explain="在 sup 范数下 ‖f′‖∞ 不能被 C‖f‖∞ 控制：取 f(x) = sin(nx)/n，‖f‖∞ = 1/n → 0 而 ‖f′‖∞ = 1，所以求导算子无界。其余三个算子范数都有限。">
  <p class="q"><span class="mark">小测</span>在 sup 范数下，下列哪个线性算子<strong>无界</strong>？</p>
  <div class="opts">
    <button type="button" data-ok="1">求导 <span class="m">Df = f′</span></button>
    <button type="button" data-ok="0">积分 <span class="m">If = ∫<sub>0</sub><sup>x</sup> f</span></button>
    <button type="button" data-ok="0">恒等 <span class="m">Tf = f</span></button>
    <button type="button" data-ok="0">乘法 <span class="m">Mf = xf</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="opnorm"]'), { xmin: -4.5, xmax: 4.5, ymin: -2.8, ymax: 2.8 });
    var p = v.plot;
    var state = { t: 1 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '剪切参数 t', min: -2, max: 2, step: 0.05, value: 1, onInput: function(x){ state.t = x; draw(); } });
    function draw(){
      var t = state.t;
      var nrm = Math.sqrt((t * t + 2 + Math.sqrt(t * t * t * t + 4 * t * t)) / 2);
      p.setDraw(function(){
        var ctx = p.ctx, N = 200, i, a;
        ctx.save();
        p.clip();
        // 单位圆（定义域）
        ctx.beginPath();
        for (i = 0; i <= N; i++){
          a = i / N * Math.PI * 2;
          var px = p.X(Math.cos(a)), py = p.Y(Math.sin(a));
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = __rgba('--ink',.45);
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
        // 像（椭圆）
        ctx.beginPath();
        for (i = 0; i <= N; i++){
          a = i / N * Math.PI * 2;
          var cx = Math.cos(a), sy = Math.sin(a);
          var x2 = cx + t * sy, y2 = sy;
          var qx = p.X(x2), qy = p.Y(y2);
          if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
        }
        ctx.closePath();
        ctx.fillStyle = __rgba('--curve', .16);
        ctx.fill();
        ctx.strokeStyle = __c('--curve', '#2f6b4f');
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
        // 基向量像
        p.seg(0, 0, 1, 0, { color: '#a04b2c', width: 2 });
        p.dot(1, 0, { color: '#a04b2c', r: 4 });
        p.text(1, 0, ' Ae₁', { color: '#a04b2c', dx: 4, dy: -6, italic: false, size: 12 });
        p.seg(0, 0, t, 1, { color: '#3a5f8a', width: 2 });
        p.dot(t, 1, { color: '#3a5f8a', r: 4 });
        p.text(t, 1, ' Ae₂', { color: '#3a5f8a', dx: 4, dy: -6, italic: false, size: 12 });
        v.read.textContent = 't = ' + num(t) + '   A = [[1, ' + num(t) + '], [0, 1]]   ‖A‖₂ = ' + num(nrm) + '（最大奇异值）   ‖Ae₂‖ = ' + num(Math.sqrt(1 + t * t));
      });
    }
    draw();
  }
});

/* 6.8 有界线性泛函、Hahn–Banach 与对偶空间 */
addSection({
  id: '6-8', part: '六 · 泛函分析初步', title: '有界线性泛函与对偶空间',
  html: `
<div class="note"><b>动机 / 直观：</b>R² 中每个向量 <span class="m">a</span> 都给出一个线性函数 <span class="m">x ↦ a · x</span>，反过来每个线性泛函都来自某个向量 <span class="m">a</span>，所以 <span class="m">(R²)* ≈ R²</span>。到了无穷维，<span class="m">f ↦ ∫ f</span>、<span class="m">f ↦ f(0)</span> 是「广义向量」；对偶空间不再是同一个空间。</div>
<p>把值域取成一维数域（<span class="m">R</span> 或 <span class="m">C</span>），有界线性算子就叫做<strong>有界线性泛函</strong>。空间 <span class="m">X</span> 上全体有界线性泛函在算子范数下构成<strong>对偶空间</strong> <span class="m">X*</span>。</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\|f\\|_{X^*}=\\sup_{\\|x\\|\\le 1}|f(x)|,\\\\ &amp;X^*=\\mathcal{B}(X,\\mathbb{K}) \\end{aligned}"></span></div>
<p><strong>Hahn–Banach 定理</strong>（陈述，证明用 Zorn 引理）：设 <span class="m">M</span> 是赋范空间 <span class="m">X</span> 的子空间，<span class="m">f</span> 是 <span class="m">M</span> 上的有界线性泛函，则存在 <span class="m">F ∈ X*</span> 使 <span class="m">F|<sub>M</sub> = f</span> 且 <span class="m">‖F‖ = ‖f‖</span>。也就是说，子空间上的线性泛函总能保范地扩张到全空间；它的几何形式是「超平面分离定理」：两个不相交的凸集可以被一张超平面分开。这条定理保证对偶空间足够大，能区分不同的点。</p>
<p>Hilbert 空间的对偶是它自己：若 <span class="m">H</span> 是 Hilbert 空间，则每个 <span class="m">f ∈ H*</span> 都可唯一写成 <span class="m">f(x) = 〈x, y〉</span>，且 <span class="m">‖f‖ = ‖y‖</span>（Riesz 表示定理）。在 <span class="m">ℓ²</span> 上，「取第 <span class="m">n</span> 项」的泛函范数为 1；在 <span class="m">C[0,1]</span> 上，赋值泛函 <span class="m">f → f(1/2)</span> 的范数是 1，而 <span class="m">f → f′(1/2)</span> 不是有界的。</p>
<p>下图把泛函 <span class="m">u = (cos θ, sin θ)</span> 的等值线 <span class="m">ℓ(x) = c</span>（即 <span class="m">〈u, x〉 = c</span>）画在单位圆上：当直线与圆相切时 <span class="m">c</span> 达到最大值 <span class="m">1 = ‖u‖</span>，切点正是 <span class="m">u</span>。这就是 <span class="m">H* ≅ H</span> 的几何内容。</p>
<div class="viz" data-viz="functional"></div>
<div class="quiz" data-explain="Riesz 表示定理：Hilbert 空间 H 上每个有界线性泛函 f 都存在唯一的 y ∈ H 使 f(x) = 〈x, y〉 对一切 x 成立，并且 ‖f‖ = ‖y‖。">
  <p class="q"><span class="mark">小测</span>Hilbert 空间中每个有界线性泛函都可写成？</p>
  <div class="opts">
    <button type="button" data-ok="1"><span class="m">f(x) = 〈x, y〉</span>（某个 <span class="m">y</span>）</button>
    <button type="button" data-ok="0"><span class="m">f(x) = ‖x‖</span></button>
    <button type="button" data-ok="0">一个多项式</button>
    <button type="button" data-ok="0"><span class="m">f(x) = lim x<sub>n</sub></span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="functional"]'), { xmin: -3.85, xmax: 3.85, ymin: -2.4, ymax: 2.4 });
    var p = v.plot;
    var state = { th: 40, c: 0.6 };
    var r1 = sliderRow(v.ctrl);
    addSlider(r1, { label: '法向方向 θ（°）', min: 0, max: 360, step: 2, value: 40, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.th = x; draw(); } });
    var r2 = sliderRow(v.ctrl);
    addSlider(r2, { label: '等值线高度 c', min: -1.5, max: 1.5, step: 0.05, value: 0.6, onInput: function(x){ state.c = x; draw(); } });
    function draw(){
      var a = state.th * Math.PI / 180, c = state.c;
      var ux = Math.cos(a), uy = Math.sin(a);
      var dx = -uy, dy = ux;
      p.setDraw(function(){
        var ctx = p.ctx, N = 160, i, ang;
        ctx.save();
        p.clip();
        ctx.beginPath();
        for (i = 0; i <= N; i++){
          ang = i / N * Math.PI * 2;
          var qx = p.X(Math.cos(ang)), qy = p.Y(Math.sin(ang));
          if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
        }
        ctx.closePath();
        ctx.fillStyle = __rgba('--accent', .12);
        ctx.fill();
        ctx.strokeStyle = __c('--curve', '#2f6b4f');
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
        // 切线与当前等值线
        p.seg(dx * 2.2, dy * 2.2, -dx * 2.2, -dy * 2.2, { color: __rgba('--ink',.18), width: 1.2, dash: [4, 4] });
        p.seg(c * ux + dx * 2.2, c * uy + dy * 2.2, c * ux - dx * 2.2, c * uy - dy * 2.2, { color: '#a04b2c', width: 2 });
        p.seg(0, 0, ux, uy, { color: '#3a5f8a', width: 2.2 });
        p.dot(ux, uy, { color: '#3a5f8a', r: 4 });
        p.text(ux, uy, ' u', { color: '#3a5f8a', dx: 5, dy: -6, italic: false, size: 12 });
        p.dot(c * ux, c * uy, { color: '#a04b2c', r: 4 });
        v.read.textContent = 'u = (' + num(ux) + ', ' + num(uy) + ')   c = ' + num(c) + '   等值线 〈u,x〉 = c   max‖x‖≤1 〈u,x〉 = 1（在 x = u 处取到）';
      });
    }
    draw();
  }
});

/* 6.9 紧性与有限维、无穷维的区别 */
addSection({
  id: '6-9', part: '六 · 泛函分析初步', title: '紧性与有限维、无穷维的区别',
  html: `
<div class="note"><b>动机 / 直观：</b>一维里 <span class="m">[a, b]</span> 有界闭就是紧；二维里闭圆盘、闭方块紧，开圆盘和整条直线不紧。为什么「有界闭 ⇒ 紧」到了无穷维就失效？因为闭单位球里能塞进一列彼此相距很远的点，没有收敛子列，有限个球永远盖不住。</div>
<p>有限维空间里，「有界闭集」等价于「紧集」（Heine–Borel）。紧集上的连续函数有最值、一致连续——这是微积分里最值定理的根基。到了无穷维，情况彻底改变。</p>
<div class="def"><span class="label">定义（紧）</span>度量空间 X 的子集 K 紧，若每个开覆盖都有有限子覆盖；在度量空间中这等价于列紧：每个点列都有收敛子列，且极限仍在 K 内。</div>
<p><strong>Riesz 引理</strong>：设 <span class="m">M</span> 是赋范空间 <span class="m">X</span> 的真闭子空间，则对任意 <span class="m">ε &gt; 0</span>，存在单位向量 <span class="m">x</span> 使 <span class="m">dist(x, M) ≥ 1 − ε</span>。不断取这样的向量，就得到一列彼此距离至少 <span class="m">1 − ε</span> 的点——它不可能有收敛子列。因此在无穷维赋范空间中，闭单位球永远不紧。</p>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;\\text{有限维：闭有界}\\implies\\text{紧};\\\\ &amp;\\text{无穷维：}\\overline{B(0,1)} \\text{ 不紧} \\end{aligned}"></span></div>
<p>那么无穷维时什么集合紧？在连续函数空间 <span class="m">C(K)</span>（<span class="m">K</span> 紧）里，<strong>Arzelà–Ascoli 定理</strong>给出完整答案：函数族 <span class="m">F</span> 相对紧，当且仅当它<strong>一致有界</strong>（存在 <span class="m">M</span> 使 <span class="m">|f| ≤ M</span> 对一切 <span class="m">f ∈ F</span>）且<strong>等度连续</strong>（对任意 <span class="m">ε &gt; 0</span> 有同一个 <span class="m">δ</span>，对所有 <span class="m">f ∈ F</span> 同时有效）。少了等度连续，就会有「无限陡」的函数堆在一起而没有收敛子列。这一定理是常微分方程 Peano 存在定理与紧算子理论的入口。</p>
<p>看一条有界却不收敛的数列：<span class="m">x<sub>n</sub> = (−1)<sup>n</sup> + 1/n</span>。它有界，当然不收敛，却有一堆收敛子列——偶数项趋于 <span class="m">1</span>，奇数项趋于 <span class="m">−1</span>。拖动 <span class="m">n</span> 看前 <span class="m">n</span> 项的分布与两个聚点。</p>
<div class="viz" data-viz="compact"></div>
<div class="quiz" data-explain="Riesz 引理说明无穷维赋范空间中单位球面上可以取到彼此距离 ≥ 1 的点列，它没有收敛子列，所以闭单位球不紧；这正是与有限维的本质差别。">
  <p class="q"><span class="mark">小测</span>在无穷维 Hilbert 空间中，闭单位球是？</p>
  <div class="opts">
    <button type="button" data-ok="1">不紧</button>
    <button type="button" data-ok="0">紧</button>
    <button type="button" data-ok="0">只在有界时紧</button>
    <button type="button" data-ok="0">没有界</button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="compact"]'), { xmin: 0, xmax: 23, ymin: -1.6, ymax: 1.6 });
    var p = v.plot;
    var state = { n: 12 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '项数 n', min: 2, max: 22, step: 1, value: 12, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function a(k){ return (k % 2 === 0 ? 1 : -1) + 1 / k; }
    function draw(){
      var n = state.n;
      p.setDraw(function(){
        p.hline(1, { color: '#3a5f8a', dash: [6, 4], width: 1.4 });
        p.hline(-1, { color: '#a04b2c', dash: [6, 4], width: 1.4 });
        p.text(22.6, 1, ' +1（偶子列）', { color: '#3a5f8a', align: 'right', dx: -4, dy: -6, italic: false, size: 12 });
        p.text(22.6, -1, ' −1（奇子列）', { color: '#a04b2c', align: 'right', dx: -4, dy: 14, italic: false, size: 12 });
        var prev = null;
        for (var k = 1; k <= n; k++){
          var y = a(k);
          if (prev !== null) p.seg(k - 1, prev, k, y, { color: __rgba('--ink',.22), width: 1.2 });
          var col = k % 2 === 0 ? '#3a5f8a' : '#a04b2c';
          p.dot(k, y, { color: col, r: k === n ? 5 : 3.2 });
          prev = y;
        }
        v.read.textContent = 'n = ' + n + '   x(' + n + ') = ' + num(a(n)) + '   有界（|x(n)| ≤ 2）却不收敛；取偶数项得收敛子列 → +1，取奇数项 → −1';
      });
    }
    draw();
  }
});

/* 6.10 谱与特征值：从矩阵到微分算子 */
addSection({
  id: '6-10', part: '六 · 泛函分析初步', title: '谱与特征值：从矩阵到微分算子',
  html: `
<div class="note"><b>动机 / 直观：</b>有限维中 <span class="m">Ax = λx</span> 的解给出有限个特征值，矩阵可对角化时空间分解成特征子空间直和。到了无穷维，求导算子 <span class="m">d/dx</span> 在 <span class="m">L²</span> 里没有特征向量（<span class="m">e^{λx}</span> 不在空间里），可 λ 仍以「连续谱」的身份留在谱中。</div>
<p>线性代数里，方阵 <span class="m">A</span> 的特征值是满足 <span class="m">Ax = λx</span> 的 <span class="m">λ</span>；它们构成有限集合，而且对方阵来说「谱」与「特征值」是同一个东西。到了无穷维，这个等同破裂。</p>
<div class="def"><span class="label">定义（谱）</span>设 <span class="m">T ∈ B(X)</span>。若 <span class="m">T − λI</span> 有有界逆，称 <span class="m">λ</span> 属于预解集 <span class="m">ρ(T)</span>；其余 <span class="m">λ</span> 组成<strong>谱</strong> <span class="m">σ(T)</span>。σ(T) 非空、紧，含于闭圆盘 <span class="m">|λ| ≤ ‖T‖</span>。</div>
<p>谱里包含三类点：特征值（<span class="m">Tx = λx</span> 有非零解）；连续谱（<span class="m">λ</span> 不是特征值，<span class="m">T − λI</span> 单射但不映满，像稠密）；剩余谱。例如 <span class="m">ℓ²</span> 上的右移算子 <span class="m">S(x₁, x₂, …) = (0, x₁, x₂, …)</span>：<span class="m">‖S‖ = 1</span>，没有特征值，谱却是整个闭单位圆盘。</p>
<p>对紧算子，谱要整齐得多：非零谱点都是有限重特征值，且唯一可能的聚点是 <span class="m">0</span>。最经典的例子是 <span class="m">[0,1]</span> 上带 Dirichlet 边界条件 <span class="m">u(0) = u(1) = 0</span> 的二阶微分算子 <span class="m">−d²/dx²</span>，它的特征问题是</p>
<div class="eq"><span class="tex" data-tex="-u''=\\lambda u,\\qquad u(0)=u(1)=0"></span></div>
<div class="eq"><span class="tex" data-tex="\\begin{aligned} &amp;u_n(x)=\\sin(n\\pi x),\\\\ &amp;\\lambda_n=(n\\pi)^2,\\quad n=1,2,\\dots \\end{aligned}"></span></div>
<p>这些正弦函数在 <span class="m">L²[0,1]</span> 上两两正交，构成完备正交系，任意 <span class="m">f ∈ L²[0,1]</span> 都可以展开成傅里叶正弦级数 <span class="m">f = Σ 〈f, e<sub>n</sub>〉 e<sub>n</sub></span>，其中 <span class="m">e<sub>n</sub> = √2 sin(nπx)</span>。这是第 3 部分泰勒展开的算子版本，也是<strong>谱定理</strong>最简单的样子：Hilbert 空间上的自伴紧算子都能被一组正交特征向量「对角化」，只是对角线上有可数多个数，且唯一可能的聚点是 <span class="m">0</span>。</p>
<p>拖动 <span class="m">n</span> 观察第 <span class="m">n</span> 个特征函数：它在 <span class="m">(0,1)</span> 内有 <span class="m">n − 1</span> 个零点，振荡越来越快，而特征值 <span class="m">(nπ)²</span> 快速增长——这正是 <span class="m">−d²/dx²</span> 的预解算子是紧算子的原因。</p>
<div class="viz" data-viz="spectrum"></div>
<div class="quiz" data-explain="u_n(x) = sin(nπx) 满足 u(0) = u(1) = 0，且 −u_n'' = n²π² u_n，所以特征值是 (nπ)²，n = 1, 2, 3, …；它们按 n² 增长，趋于无穷。">
  <p class="q"><span class="mark">小测</span><span class="m">−d²/dx²</span> 在 <span class="m">[0,1]</span> 上带 Dirichlet 边界条件的特征值是？</p>
  <div class="opts">
    <button type="button" data-ok="1"><span class="m">(nπ)²</span></button>
    <button type="button" data-ok="0"><span class="m">n²</span></button>
    <button type="button" data-ok="0"><span class="m">nπ</span></button>
    <button type="button" data-ok="0"><span class="m">1/n²</span></button>
  </div>
  <p class="fb"></p>
</div>
`,
  init: function(root){
    var v = buildViz(root.querySelector('[data-viz="spectrum"]'), { xmin: -0.05, xmax: 1.05, ymin: -1.35, ymax: 1.35 });
    var p = v.plot;
    var state = { n: 1 };
    var row = sliderRow(v.ctrl);
    addSlider(row, { label: '特征函数序号 n', min: 1, max: 6, step: 1, value: 1, fmt: function(x){ return String(Math.round(x)); }, onInput: function(x){ state.n = Math.round(x); draw(); } });
    function draw(){
      var n = state.n;
      p.setDraw(function(){
        for (var k = 1; k <= 5; k++){
          if (k === n) continue;
          p.curve(function(x){ return Math.sin(k * Math.PI * x); }, { a: 0, b: 1, color: __rgba('--ink',.13), width: 1.4 });
        }
        p.curve(function(x){ return Math.sin(n * Math.PI * x); }, { a: 0, b: 1, color: __c('--curve','#2f6b4f'), width: 2.4 });
        p.vline(0, { color: __rgba('--ink',.3), dash: [], width: 1 });
        p.vline(1, { color: __rgba('--ink',.3), dash: [], width: 1 });
        p.dot(0, 0, { color: '#3a5f8a', r: 3.5 });
        p.dot(1, 0, { color: '#3a5f8a', r: 3.5 });
        v.read.textContent = 'n = ' + n + '   u(x) = sin(' + n + 'πx)   零点 ' + (n - 1) + ' 个   特征值 λ = (nπ)² = ' + num(n * n * Math.PI * Math.PI);
      });
    }
    draw();
  }
});
