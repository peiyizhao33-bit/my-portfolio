// src/components/Footer.jsx
import React, { useState } from 'react';

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState(null);

  const socialLinks = [
    { id: 'dribbble', name: 'Dribbble', url: 'https://dribbble.com/' },
    { id: 'behance', name: 'Behance', url: 'https://www.behance.net/' },
    { id: 'figma', name: 'Figma', url: 'https://www.figma.com/' },
    { id: 'github', name: 'GitHub', url: 'https://github.com/' },
  ];

  return (
    <footer style={styles.footerContainer}>
      {/* 上半部分：原有的标准页脚信息流 */}
      <div style={styles.footerWrapper}>
        {/* 左侧：版权与技术致谢 */}
        <div style={styles.leftBlock}>
          <p style={styles.copyright}>
            © {new Date().getFullYear()} PEIYI.Z. All rights reserved.
          </p>
          <p style={styles.techStack}>Designed & Coded with React</p>
        </div>

        {/* 右侧：极简社交链接 */}
        <div style={styles.rightBlock}>
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredLink(link.id)}
              onMouseLeave={() => setHoveredLink(null)}
              style={{
                ...styles.socialLink,
                color:
                  hoveredLink === link.id
                    ? '#ffffff'
                    : 'rgba(255, 255, 255, 0.35)',
              }}
            >
              {link.name}
              <span
                style={{
                  ...styles.underline,
                  transform:
                    hoveredLink === link.id ? 'scaleX(1)' : 'scaleX(0)',
                }}
              />
            </a>
          ))}
        </div>
      </div>

      {/* 🚀 下半部分：新增的巨型视觉磨砂字标 zhaopeiyi */}
      <div style={styles.signatureContainer}>
        <h1 style={styles.signatureText}>zhaopeiyi</h1>
      </div>
    </footer>
  );
}

const styles = {
  footerContainer: {
    width: '100%',
    backgroundColor: 'transparent',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxSizing: 'border-box',
    padding: '0 0 0 0' /* 清空底部 padding，允许巨型文字贴底或溢出裁切 */,
    position: 'relative',
    overflow:
      'hidden' /* 核心：防止巨型字体导致网页右侧或下方出现多余的滚动条 */,
  },
  footerWrapper: {
    maxWidth: '1240px',
    width: '100%',
    borderTop: '1px solid rgba(255, 255, 255, 0.42)',
    paddingTop: '40px',
    paddingLeft: '40px' /* 保持左右内边距对齐 */,
    paddingRight: '40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '24px',
    zIndex: 2 /* 确保标准文本层级在巨型字标之上 */,
  },
  leftBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  copyright: {
    margin: 0,
    fontSize: '0.85rem',
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '400',
    letterSpacing: '0.02em',
  },
  techStack: {
    margin: 0,
    fontSize: '0.75rem',
    fontFamily: '"Courier New", Courier, monospace',
    color: 'rgba(255, 255, 255, 0.2)',
  },
  rightBlock: {
    display: 'flex',
    gap: '32px',
  },
  socialLink: {
    fontSize: '0.88rem',
    fontWeight: '500',
    textDecoration: 'none',
    position: 'relative',
    paddingBottom: '4px',
    transition: 'color 0.25s ease',
  },
  underline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '1px',
    backgroundColor: '#ffffff',
    transformOrigin: 'right center',
    transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  },

  /* 🚀 巨型字标容器：控制文字的边缘咬合与跨度 */
  signatureContainer: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginTop: '10px' /* 调整字标与上方组件的纵向间距 */,
    lineHeight: 0.7 /* 极紧凑的行高，压低文字重心 */,
    pointerEvents: 'none' /* 鼠标穿透，不干扰任何点击事件 */,
    userSelect: 'none' /* 无法被用户框选，保持纯视觉属性 */,
  },

  /* 🚀 巨型字标文本核心：高保真磨砂半透明工艺 */
  signatureText: {
    margin: 0,
    padding: 0,
    fontSize: '15.5vw' /* 响应式巨型视口宽度字体，随屏幕大小完美缩放 */,
    fontWeight: '900' /* 极致粗体，增大半透明填充的受光面 */,
    letterSpacing: '-0.04em' /* 紧凑字距，营造高档的国际化版式 */,
    textTransform: 'lowercase',
    fontFamily: '"Inter", "Helvetica Neue", system-ui, sans-serif',
    whiteSpace: 'nowrap',

    /* 🌟 核心：磨砂玻璃渐变与半透明处理 */
    background:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 85%, rgba(255, 255, 255, 0.00) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',

    /* 🌟 辅助：通过微弱滤镜烘托暗黑网页的空气颗粒感与温润品质 */
    filter: 'blur(0.5px) drop-shadow(0px 4px 12px rgba(0, 0, 0, 0.2))',

    /* 让字母底部略微沉入网页最底端被物理裁切（复刻截图视觉差） */
    transform: 'translateY(1.8vw)',
  },
};
