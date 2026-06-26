import React, { useState } from 'react';

export default function Skills() {
  const [hoveredId, setHoveredId] = useState(null);

  const skillsData = [
    {
      id: 1,
      title: '用户研究',
      desc: '深度访谈、可用性测试、用户旅程地图、A/B测试分析',
      tags: ['User Interview', 'Usability Test', 'Data Analysis'],
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      id: 2,
      title: '交互设计',
      desc: '信息架构梳理、交互流程优化、高保真原型制作',
      tags: ['Information Architecture', 'Prototyping', 'Micro-interaction'],
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      id: 3,
      title: '视觉设计',
      desc: '品牌视觉系统、界面视觉设计、动效设计与落地',
      tags: ['Visual System', 'Typography', 'Motion Design'],
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
          <line x1="19.07" y1="4.93" x2="14.83" y2="9.17" />
          <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
          <line x1="9.17" y1="14.83" x2="4.93" y2="19.07" />
        </svg>
      ),
    },
    {
      id: 4,
      title: '设计系统',
      desc: '组件库搭建、设计规范制定、跨团队设计协作',
      tags: ['Design System', 'Component Library', 'Figma'],
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
      ),
    },
    {
      id: 5,
      title: '前端协作',
      desc: '理解HTML/CSS/JS，能与开发团队高效协作落地设计',
      tags: ['HTML/CSS', 'Developer Handoff', 'Code Review'],
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      id: 6,
      title: '设计策略',
      desc: '产品策略思维、竞品分析、数据驱动的设计决策',
      tags: ['Product Strategy', 'Competitive Analysis', 'OKR'],
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
    },
  ];

  return (
    <section id="skills" style={styles.skillsSection}>
      <div style={styles.wrapper}>
        {/* 标题区域 */}
        <div style={styles.headerArea}>
          <span style={styles.faintLabel}>CORE COMPETENCIES /</span>
          <h2 style={styles.mainTitle}>能力图谱</h2>
          <div style={styles.line} />
        </div>

        {/* 严格对齐的 3 列网格 */}
        <div style={styles.gridContainer}>
          {skillsData.map((skill) => {
            const isHovered = hoveredId === skill.id;

            return (
              <div
                key={skill.id}
                style={styles.skillBlock}
                onMouseEnter={() => setHoveredId(skill.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* 优雅线性图标 */}
                <div
                  style={{
                    ...styles.iconStyle,
                    color: isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.22)',
                    transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                  }}
                >
                  {skill.icon}
                </div>

                {/* 模块标题 */}
                <h3
                  style={{
                    ...styles.blockTitle,
                    color: isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.95)',
                  }}
                >
                  {skill.title}
                </h3>

                {/* 核心叙述文字 */}
                <p
                  style={{
                    ...styles.blockDesc,
                    color: isHovered
                      ? 'rgba(255, 255, 255, 0.55)'
                      : 'rgba(255, 255, 255, 0.42)',
                  }}
                >
                  {skill.desc}
                </p>

                {/* 修复后的精细化标签流 */}
                <div style={styles.tagContainer}>
                  {skill.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      style={{
                        ...styles.tagItem,
                        color: isHovered
                          ? 'rgba(255, 255, 255, 0.65)'
                          : 'rgba(255, 255, 255, 0.32)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const styles = {
  skillsSection: {
    backgroundColor: 'transparent',
    color: '#ffffff',
    padding: '60px 40px 100px 40px',
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
  },
  wrapper: {
    maxWidth: '1240px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  headerArea: {
    display: 'flex',
    flexDirection: 'column',
  },
  faintLabel: {
    fontFamily: '"Courier New", Courier, monospace',
    color: 'rgba(255, 255, 255, 0.22)',
    fontSize: '0.85rem',
    letterSpacing: '0.08em',
    marginBottom: '8px',
  },
  mainTitle: {
    fontSize: '2.0rem',
    fontWeight: '700',
    margin: 0,
    letterSpacing: '-0.01em',
  },
  line: {
    width: '32px',
    height: '2px',
    backgroundColor: 'rgba(255,255,255,0.12)',
    marginTop: '14px',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    rowGap: '40px' /* 保持上下组之间紧凑而不失呼吸感 */,
    columnGap: '64px' /* 横向间距 */,
    width: '100%',
  },
  skillBlock: {
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
  },
  iconStyle: {
    width: '20px',
    height: '20px',
    marginBottom: '14px',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  blockTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    margin: '0 0 10px 0',
    letterSpacing: '0.01em',
    transition: 'color 0.25s ease',
  },
  blockDesc: {
    fontSize: '0.88rem',
    lineHeight: '1.65',
    margin: '0 0 14px 0',
    fontWeight: '300',
    transition: 'color 0.25s ease',
  },
  /* 🚀 核心修复：独立配置标签的横向与纵向间距 */
  tagContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    columnGap: '16px' /* 标签横向间距 */,
    rowGap:
      '6px' /* 标签换行后的纵向间距（之前是20px导致严重脱节，现在改回紧凑的6px） */,
    marginTop: 'auto' /* 确保底部完全对齐基线 */,
    alignItems: 'center',
  },
  tagItem: {
    fontSize: '0.8rem',
    fontWeight: '400',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    whiteSpace: 'nowrap',
    transition: 'color 0.25s ease',
  },
};
