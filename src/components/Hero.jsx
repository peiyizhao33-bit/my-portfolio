import React from 'react';
import Dither from './Dither';

export default function Hero() {
  return (
    <section style={styles.heroSection}>
      {/* 动态背景包裹层 */}
      <div style={styles.ditherBackground}>
        <Dither
          waveColor={[0.6, 0.6, 0.6]} // 提高波浪基色亮度
          disableAnimation={false}
          enableMouseInteraction={true} // 开启鼠标互动
          mouseRadius={0.4} // 鼠标排斥半径
          colorNum={3} // 3色阶梯，让黑白对比更强烈
          pixelSize={3} // 颗粒大小设为3，完美还原像素抖动感
          waveAmplitude={0.45} // 增大波浪幅度
          waveFrequency={2.5} // 波浪频率
          waveSpeed={0.03} // 流动速度
        />
        <div style={styles.ditherOverlay}></div>
      </div>

      {/* 核心内容区 */}
      <div style={styles.heroContent}>
        {/* 顶部微型状态标签 */}
        <div style={styles.badgeCapsule}>
          <span style={styles.badgeActive}>NEW</span>
          <span style={styles.badgeText}>ZHAO PEIYI PORTFOLIO v2.0</span>
        </div>

        {/* 主标题区域 */}
        <div style={styles.textContainer}>
          <h1 style={styles.mainTitle}>赵培艺的个人作品集</h1>

          {/* 🌟 修改点 1：替换原有的副标题，改为你想加的国际化全大写英文字体，增强排版呼吸感 */}
          <p style={styles.subtitleEnglish}>
            UI/UX DESIGN & DIGITAL PRODUCT INTERACTION PORTFOLIO
          </p>
        </div>

        {/* 底部功能按钮 */}
        <div style={styles.buttonGroup}>
          {/* 🌟 修改点 2：为按钮增加了 className，以便完美触发 index.css 里的 Hover 丝滑放大和呼吸动效 */}
          <a
            href="#projects"
            className="hero-btn-white"
            style={styles.primaryBtn}
          >
            浏览作品
          </a>
          <a
            href="#about"
            className="hero-btn-dark"
            style={styles.secondaryBtn}
          >
            关于我
          </a>
        </div>
      </div>
    </section>
  );
}

const styles = {
  heroSection: {
    height: '100vh',
    width: '100vw',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  ditherBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  ditherOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background:
      'radial-gradient(circle at center, transparent 10%, rgba(0,0,0,0.7) 100%)',
    pointerEvents: 'none',
  },
  heroContent: {
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '0 20px',
  },
  badgeCapsule: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '6px 14px 6px 6px',
    borderRadius: '20px',
    marginBottom: '28px',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  },
  badgeActive: {
    backgroundColor: '#ffffff',
    color: '#000000',
    fontSize: '0.75rem',
    fontWeight: 700,
    padding: '3px 10px',
    borderRadius: '12px',
    fontFamily: 'sans-serif',
  },
  badgeText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: '0.8rem',
    letterSpacing: '0.05em',
    fontFamily: 'monospace',
  },
  textContainer: { marginBottom: '35px' },
  mainTitle: {
    fontSize: 'clamp(2.2rem, 5vw, 4.2rem)',
    color: '#ffffff',
    fontWeight: 600,
    margin: '0 0 16px 0',
    letterSpacing: '-0.01em',
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  },
  /* 🌟 修改点 3：微调英文字体样式，大字距配合暗灰色，营造纯黑白质感下的高级视觉美学 */
  subtitleEnglish: {
    fontSize: 'clamp(0.75rem, 1.2vw, 0.9rem)',
    color: 'rgba(255, 255, 255, 0.4)',
    letterSpacing: '0.35em' /* 极致拉开字距 */,
    textTransform: 'uppercase' /* 强行大写 */,
    margin: 0,
    fontWeight: 400,
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  },
  buttonGroup: { display: 'flex', gap: '16px', alignItems: 'center' },
  primaryBtn: {
    display: 'inline-block',
    backgroundColor: '#ffffff',
    color: '#000000',
    padding: '14px 32px',
    borderRadius: '8px',
    fontSize: '0.95rem',
    fontWeight: 500,
    textDecoration: 'none',
    fontFamily: 'sans-serif',
  },
  secondaryBtn: {
    display: 'inline-block',
    backgroundColor: 'rgba(255,255,255,0.06)',
    color: '#ffffff',
    padding: '14px 32px',
    borderRadius: '8px',
    fontSize: '0.95rem',
    fontWeight: 500,
    textDecoration: 'none',
    border: '1px solid rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    fontFamily: 'sans-serif',
  },
};
