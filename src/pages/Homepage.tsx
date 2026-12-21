import { useNavigate } from 'react-router-dom';
import { SECTIONS } from '../engine';
import '../content/sections';

export default function Homepage() {
  const navigate = useNavigate();
  const parts: { name: string; items: typeof SECTIONS; first: string }[] = [];
  for (const s of SECTIONS) {
    let p = parts.find((x) => x.name === s.part);
    if (!p) {
      p = { name: s.part, items: [], first: s.id };
      parts.push(p);
    }
    p.items.push(s);
  }
  const first = SECTIONS[0]?.id || '1-1';

  return (
    <div className="home">
      <header className="home-head">
        <h1>函数</h1>
        <p className="home-lead">
          从函数的图像直觉一路走到数学分析入门，再到泛函分析初步：40 节交互课程，每节带可拖的 Canvas 图像与一道小测。
        </p>
        <div className="home-actions">
          <button type="button" className="home-btn" onClick={() => navigate('/' + first)}>
            开始学习
          </button>
          <button type="button" className="home-link" onClick={() => navigate('/3-8')}>
            跳到定积分与牛顿–莱布尼茨公式
          </button>
        </div>
      </header>

      <section>
        <h2 className="home-h2">学习路径</h2>
        <ul className="home-parts">
          {parts.map((p) => (
            <li key={p.name}>
              <button type="button" onClick={() => navigate('/' + p.first)}>
                <span className="home-part-name">
                  {p.name} · {p.items.length} 节
                </span>
                <span className="home-part-desc">{p.items.map((s) => s.title).join('、')}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="home-h2">课程概览</h2>
        <ol className="home-list">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => navigate('/' + s.id)}>
                <span className="home-item-title">
                  <span className="home-item-no">{s.id}</span> {s.title}
                </span>
                <span className="home-item-part">{s.part}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
