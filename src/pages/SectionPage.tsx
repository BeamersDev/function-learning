import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  SECTIONS,
  findSection,
  bindInteractive,
  renderTex,
  markRead,
  disposePlots,
} from '../engine';

const THEME_EVENT = 'study-theme-change';

export default function SectionPage() {
  const { sectionId } = useParams();
  const sec = (sectionId && findSection(sectionId)) || SECTIONS[0];
  const idx = SECTIONS.findIndex((s) => s.id === sec.id);
  const prev = idx > 0 ? SECTIONS[idx - 1] : null;
  const next = idx >= 0 && idx < SECTIONS.length - 1 ? SECTIONS[idx + 1] : null;

  const bodyRef = useRef<HTMLDivElement>(null);
  const [themeTick, setThemeTick] = useState(0);

  // 主题切换后 canvas 颜色要按新 CSS 变量重画（原版是整节重 render）
  useEffect(() => {
    const onTheme = () => setThemeTick((t) => t + 1);
    window.addEventListener(THEME_EVENT, onTheme);
    return () => window.removeEventListener(THEME_EVENT, onTheme);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [sec.id]);

  useEffect(() => {
    markRead(sec.id);
    const body = bodyRef.current;
    if (!body) return;
    bindInteractive(body);
    renderTex(body);
    if (sec.init) {
      try {
        sec.init(body);
      } catch (e) {
        console.error('init ' + sec.id, e);
      }
    }
    return () => {
      disposePlots();
    };
  }, [sec.id, themeTick]);

  return (
    <>
      <div className="sec-head">
        <span className="sec-no">{sec.id}</span>
        <h1>{sec.title}</h1>
      </div>
      <div className="body" key={sec.id + '-' + themeTick} ref={bodyRef} dangerouslySetInnerHTML={{ __html: sec.html }} />
      <div className="pager">
        {prev ? (
          <Link className="prev" to={'/' + prev.id}>
            <small>上一节</small>
            {prev.id} {prev.title}
          </Link>
        ) : (
          <span className="spacer" />
        )}
        {next ? (
          <Link className="next" to={'/' + next.id}>
            <small>下一节</small>
            {next.id} {next.title} →
          </Link>
        ) : null}
      </div>
    </>
  );
}
