import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  SECTIONS,
  partGroups,
  getProgressSet,
  onProgressChange,
  resetProgress,
} from '../engine';

const THEME_EVENT = 'study-theme-change';

function readTheme(): 'light' | 'dark' {
  try {
    const t = localStorage.getItem('study-theme');
    if (t === 'dark' || t === 'light') return t;
  } catch {
    /* ignore */
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [navOpen, setNavOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(readTheme);
  const [, setProgressTick] = useState(0);

  // 进度（localStorage）变化时重画侧栏
  useEffect(() => onProgressChange(() => setProgressTick((t) => t + 1)), []);

  // 路由切换后强制重算（首屏子组件 markRead 早于本订阅）
  useEffect(() => {
    setProgressTick((t) => t + 1);
  }, [location.pathname]);

  // 主题：写 data-theme + localStorage，并通知 canvas 重画
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    try {
      localStorage.setItem('study-theme', theme);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, [theme]);

  // 移动端抽屉：body.nav-open（原 CSS 依赖）
  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen);
    return () => document.body.classList.remove('nav-open');
  }, [navOpen]);

  // Esc 关抽屉；左右方向键翻节（与原版一致）
  useEffect(() => {
    const currentId = decodeURIComponent(location.pathname.replace(/^\//, ''));
    const idx = SECTIONS.findIndex((s) => s.id === currentId);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false);
      const tag = ((e.target as HTMLElement | null)?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
      if (e.key === 'ArrowLeft' && idx > 0) navigate('/' + SECTIONS[idx - 1].id);
      if (e.key === 'ArrowRight' && idx >= 0 && idx < SECTIONS.length - 1) navigate('/' + SECTIONS[idx + 1].id);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [location.pathname, navigate]);

  const progress = getProgressSet();
  const doneCount = SECTIONS.filter((s) => progress.has(s.id)).length;
  const total = SECTIONS.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const currentId = decodeURIComponent(location.pathname.replace(/^\//, '')) || SECTIONS[0]?.id;
  const atHome = location.pathname === '/';
  const dark = theme === 'dark';

  return (
    <div className="shell">
      <aside className="side" id="side" aria-label="课程目录">
        <div className="side-top">
          <a href="/">← study.kafe11.cn</a>
          <button
            className="theme-btn"
            id="themeBtn"
            type="button"
            aria-label={dark ? '切换到浅色' : '切换到深色'}
            title={dark ? '切换到浅色' : '切换到深色'}
            onClick={() => setTheme(dark ? 'light' : 'dark')}
          >
            <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z" />
            </svg>
            <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 9c-1.65 0-3 1.35-3 3s1.35 3 3 3 3-1.35 3-3-1.35-3-3-3zM12 7c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1s-1 .45-1 1v3c0 .55.45 1 1 1zm0 12c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1s1-.45 1-1v-3c0-.55-.45-1-1-1zm8.36-9h-3c-.55 0-1 .45-1 1s.45 1 1 1h3c.55 0 1-.45 1-1s-.45-1-1-1zm-14 0h-3c-.55 0-1 .45-1 1s.45 1 1 1h3c.55 0 1-.45 1-1s-.45-1-1-1zM18.31 6.11c-.39-.39-1.02-.39-1.41 0s-.39 1.02 0 1.41l2.12 2.12c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41l-2.12-2.12zM5.64 5.61L3.52 7.73c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l2.12-2.12c.39-.39.39-1.02 0-1.41s-1.02-.39-1.41 0zM4.93 17.66c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l2.12-2.12c.39-.39.39-1.02 0-1.41s-1.02-.39-1.41 0l-2.12 2.12zm12.73-2.12c-.39-.39-1.02-.39-1.41 0s-.39 1.02 0 1.41l2.12 2.12c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41l-2.12-2.12z" />
            </svg>
          </button>
        </div>
        <h1 className="course-name">函数</h1>
        <p className="course-sub">从图像直觉走到数学分析</p>
        <div className="prog" aria-hidden="true">
          <i style={{ width: pct + '%' }} />
        </div>
        <div className="prog-txt">
          已读 {doneCount} / {total} 节 · {pct}%
        </div>
        <nav id="toc" aria-label="章节目录">
          <button
            type="button"
            className={'toc-link' + (atHome ? ' at-home' : '')}
            aria-current={atHome ? 'true' : undefined}
            onClick={() => {
              navigate('/');
              setNavOpen(false);
            }}
          >
            <span className="no" />
            <span className="tt">首页</span>
          </button>
          {partGroups().map((g) => (
            <div className="toc-group" key={g.name}>
              <h2>{g.name}</h2>
              <ol>
                {g.items.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      className={'toc-link' + (progress.has(s.id) ? ' done' : '')}
                      data-id={s.id}
                      aria-current={s.id === currentId && !atHome ? 'true' : undefined}
                      onClick={() => {
                        navigate('/' + s.id);
                        setNavOpen(false);
                      }}
                    >
                      <span className="no">{s.id}</span>
                      <span className="tt">{s.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>
        <div className="side-foot">
          <span>进度存在本机浏览器。 </span>
          <button type="button" onClick={() => resetProgress()}>
            清除进度
          </button>
        </div>
      </aside>
      <div className="scrim" onClick={() => setNavOpen(false)} />

      <div className="main">
        <div className="mobile-bar">
          <button type="button" aria-label="打开目录" onClick={() => setNavOpen(true)}>
            目录
          </button>
          <span>函数</span>
        </div>
        <div className="page">
          <main id="content">{children}</main>
          <footer>
            <span>kafe11.cn · study · 函数</span>
            <span>拖动滑块、看图像、做小题</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
