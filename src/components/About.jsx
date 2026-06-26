import React from 'react';
import img03 from '../assets/self01.jpg';

export default function About() {
  return (
    <section id="about" style={styles.aboutSection}>
      <div style={styles.container}>
        {/* ==================== 上半部分：主视觉与核心自述 ==================== */}
        <div style={styles.topProfileGrid}>
          {/* 左侧：照片/视觉模块 */}
          <div style={styles.photoColumn}>
            <div style={styles.photoWrapper}>
              <img
                src={img03}
                alt="Zhao Peiyi"
                style={styles.avatarImage}
              />
              <div style={styles.photoPlaceholderText}>
                [ PLACEHOLDER: YOUR PHOTO ]
              </div>
            </div>
          </div>

          {/* 右侧：专业 UI/UX 概述 */}
          <div style={styles.introColumn}>
            <div style={styles.metaBlock}>
              <span style={styles.faintLabel}>name/</span>
              <h2 style={styles.hugeName}>
                zhao peiyi <span style={styles.chineseName}>(赵培艺)</span>
              </h2>
              <p style={styles.subRoleTitle}>product & ui/ux designer</p>
            </div>

            <div style={{ ...styles.metaBlock, marginTop: '40px' }}>
              <span style={styles.faintLabel}>background/</span>
              <p style={styles.paragraphDescription}>
                数字媒体艺术背景，扎根于 UI/UX 体验设计与交互系统研究。
                擅长将细腻的视觉美学转化为逻辑严密、兼具情感共鸣的移动端界面。
                具备大厂用户体验设计实战经历，热衷于用产品策略与前沿交互技术（如设计系统、手势识别、动态数据可视化）赋能创意落地。
              </p>
            </div>
          </div>
        </div>

        {/* ==================== 下半部分：三列模块化履历（完全还原你的真实信息） ==================== */}
        <div style={styles.bottomInfoGrid}>
          {/* 第一列：工作与项目履历 */}
          <div style={styles.infoColumn}>
            <span style={styles.faintLabel}>experience / projects/</span>

            <div style={styles.contentItem}>
              <p style={styles.itemMainTitle}>北京乐我无限公司</p>
              <p style={styles.itemSubtitle}>用户体验设计实习生 (UX/UI)</p>
              <p style={styles.itemTimeTag}>2026.01 — 2026.04</p>
              <p style={styles.itemDescription}>
                • 主导 C 端健康恢复追踪 App（含 4
                个核心一级界面）的全链路体验设计。
                <br />•
                负责智能手环数据可视化、呼吸训练及手势识别系统等前沿交互产品的
                UI 架构。
              </p>
            </div>
          </div>

          {/* 第二列：教育背景与研究实验室 */}
          <div style={styles.infoColumn}>
            <span style={styles.faintLabel}>education / labs/</span>

            <div style={styles.contentItem}>
              <p style={styles.itemMainTitle}>湖南工业大学</p>
              <p style={styles.itemSubtitle}>数字媒体艺术专业 · 本科</p>
            </div>

            <div style={{ ...styles.contentItem, marginTop: '16px' }}>
              <p style={styles.itemMainTitle}>idl 实验室</p>
              <p style={styles.itemSubtitle}>UI/UX 体验设计与交互研究</p>
            </div>
          </div>

          {/* 第三列：获奖荣誉（保留你优雅的列表样式） */}
          <div style={styles.infoColumn}>
            <span style={styles.faintLabel}>awards & honors/</span>
            <div style={styles.awardList}>
              <div style={styles.awardRow}>
                <span style={styles.awardName}>米兰设计周 UI设计</span>
                <span style={styles.awardRank}>省三等奖</span>
              </div>
              <div style={styles.awardRow}>
                <span style={styles.awardName}>蓝桥杯 工业设计</span>
                <span style={styles.awardRank}>省三等奖</span>
              </div>
              <div style={styles.awardRow}>
                <span style={styles.awardName}>蓝桥杯 视觉UI设计</span>
                <span style={styles.awardRank}>省三等奖</span>
              </div>
              <div style={styles.awardRow}>
                <span style={styles.awardName}>校级一等奖学金</span>
                <span style={styles.awardRank}>斩获 2 次</span>
              </div>
              <div style={styles.awardRow}>
                <span style={styles.awardName}>校级三好学生</span>
                <span style={styles.awardRank}>斩获 2 次</span>
              </div>
            </div>
          </div>
        </div>

        {/* 底部装饰暗纹 */}
        <div style={styles.watermarkText}>{'visual & interactive'}</div>
      </div>
    </section>
  );
}

// 🎨 样式表配置，保持全透明与精细间距
const styles = {
  aboutSection: {
    backgroundColor: 'transparent',
    color: '#ffffff',
    padding: '140px 40px 180px 40px',
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1200px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    zIndex: 2,
  },
  topProfileGrid: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '60px',
    alignItems: 'start',
    width: '100%',
  },
  photoColumn: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  photoWrapper: {
    width: '260px',
    height: '340px',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: '4px',
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    filter: 'grayscale(100%) contrast(110%)',
    position: 'relative',
    zIndex: 2,
  },
  photoPlaceholderText: {
    position: 'absolute',
    fontFamily: 'monospace',
    color: 'rgba(255,255,255,0.15)',
    fontSize: '0.75rem',
    zIndex: 1,
  },
  introColumn: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingTop: '10px',
  },
  metaBlock: {
    width: '100%',
  },
  faintLabel: {
    fontFamily: '"Courier New", Courier, monospace',
    color: 'rgba(255, 255, 255, 0.25)',
    fontSize: '0.9rem',
    display: 'block',
    marginBottom: '12px',
    letterSpacing: '0.05em',
  },
  hugeName: {
    fontSize: 'clamp(2rem, 4vw, 2.8rem)',
    fontWeight: '700',
    margin: '0 0 8px 0',
    letterSpacing: '-0.02em',
    color: '#ffffff',
    textTransform: 'lowercase',
  },
  chineseName: {
    fontSize: '1.5rem',
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.4)',
    marginLeft: '10px',
  },
  subRoleTitle: {
    fontFamily: 'sans-serif',
    fontSize: '1.25rem',
    color: '#888888',
    margin: 0,
    fontWeight: '400',
    letterSpacing: '0.02em',
  },
  paragraphDescription: {
    fontSize: '1.05rem',
    lineHeight: '1.75',
    color: '#cccccc',
    maxWidth: '760px',
    margin: 0,
    fontWeight: '300',
  },
  bottomInfoGrid: {
    marginTop: '100px',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '50px',
    width: '100%',
    borderTop: '1px solid rgba(255,255,255,0.08)',
    paddingTop: '40px',
  },
  infoColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  contentItem: {
    marginBottom: '24px',
  },
  itemMainTitle: {
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 4px 0',
  },
  itemSubtitle: {
    fontSize: '0.9rem',
    color: '#888888',
    margin: 0,
  },
  itemTimeTag: {
    fontFamily: '"Courier New", Courier, monospace',
    fontSize: '0.8rem',
    color: '#555555',
    marginTop: '4px',
    marginBottom: '6px',
    display: 'block',
  },
  itemDescription: {
    fontSize: '0.85rem',
    color: '#888888',
    lineHeight: '1.7',
    margin: '8px 0 0 0',
  },
  awardList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  awardRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.95rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
    paddingBottom: '6px',
  },
  awardName: {
    color: '#bbbbbb',
  },
  awardRank: {
    color: '#ffffff',
    fontFamily: 'sans-serif',
    fontSize: '0.85rem',
  },
  watermarkText: {
    position: 'absolute',
    bottom: '-40px',
    left: '-20px',
    fontSize: 'clamp(4rem, 12vw, 10rem)',
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.025)',
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    letterSpacing: '-0.03em',
    pointerEvents: 'none',
    zIndex: 1,
    whiteSpace: 'nowrap',
    textTransform: 'lowercase',
  },
};
