import React from 'react';

export default function Navbar() {
  // 精确匹配你要求的 4 个菜单内容
  const navItems = [
    { zh: '我的信息', en: 'ABOUT' },
    { zh: '作品展示', en: 'PROJECTS' },
    { zh: '能力图谱', en: 'SKILLS' },
    { zh: '联系我', en: 'CONTACT' }
  ];

  return (
    <nav style={styles.navbar}>
      {/* 极简高级感设计师 Logo */}
      <div style={styles.logo}>
        PEIYI<span style={styles.logoDot}>.Z</span>
      </div>

      {/* 右侧导航项 */}
      <div style={styles.navMenu}>
        {navItems.map((item, index) => (
          <a href={`#${item.en.toLowerCase()}`} key={index} style={styles.navLink} className="custom-nav-item">
            <span style={styles.enText}>{item.en}</span>
            <span style={styles.zhText}>{item.zh}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  navbar: { position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: '1300px', height: '65px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', backgroundColor: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '14px', zIndex: 1000, boxSizing: 'border-box' },
  logo: { fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.1em', fontFamily: 'monospace' },
  logoDot: { color: 'rgba(255, 255, 255, 0.3)' },
  navMenu: { display: 'flex', gap: '35px' },
  
  // 双语平滑滚动特效容器
  navLink: { display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', height: '30px', overflow: 'hidden', cursor: 'pointer' },
  enText: { fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)', letterSpacing: '0.15em', fontWeight: 500, fontFamily: 'monospace', lineHeight: '30px', transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)' },
  zhText: { fontSize: '0.8rem', color: '#ffffff', fontWeight: 400, fontFamily: 'sans-serif', lineHeight: '30px', transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }
};

// 注入动画 CSS：当鼠标移入时，英文滑上去，中文浮现上来
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    .custom-nav-item:hover span {
      transform: translateY(-30px);
    }
  `;
  document.head.appendChild(style);
}