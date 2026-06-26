import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function ProjectDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const project = state?.project;
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!project) {
    return <div style={{padding: '100px', textAlign: 'center', color: '#fff'}}>数据丢失，<button onClick={() => navigate('/')}>请返回首页</button></div>;
  }

  // 只要有 gallery 就轮播，没有就只显示封面
  const images = project.gallery || [project.img];

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(-1)} style={styles.backBtn}>← 返回作品集</button>
      
      <div style={styles.header}>
        <p style={styles.category}>{project.category}</p>
        <h1 style={styles.title}>{project.title}</h1>
      </div>

      <div style={styles.carouselContainer}>
        <img src={images[currentIndex]} alt="展示图" style={styles.mainImage} />
        {images.length > 1 && (
          <>
            <button onClick={prevImage} style={{ ...styles.arrowBtn, left: '20px' }}>❮</button>
            <button onClick={nextImage} style={{ ...styles.arrowBtn, right: '20px' }}>❯</button>
          </>
        )}
      </div>

      <div style={styles.infoSection}>
        {/* 自动判断：有 games 数据就显示按钮，没有就显示描述 */}
        {project.games ? (
          <div style={styles.gameChoiceContainer}>
            <h3 style={styles.infoTitle}>选择要体验的游戏</h3>
            <div style={styles.btnGroup}>
              {project.games.map((game, index) => (
                <button key={index} style={styles.gameBtn} onClick={() => window.open(game.url, '_blank')}>
                  {game.name}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <h3 style={styles.infoTitle}>项目描述</h3>
            <p style={styles.desc}>{project.desc}</p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { backgroundColor: '#0a0a0a', color: '#fff', minHeight: '100vh', padding: '60px 5%' },
  backBtn: { background: 'none', border: '1px solid #333', color: '#fff', padding: '10px 24px', borderRadius: '30px', cursor: 'pointer', marginBottom: '40px' },
  header: { textAlign: 'center', marginBottom: '50px' },
  category: { color: '#888', letterSpacing: '0.1em', fontSize: '0.85rem', marginBottom: '12px' },
  title: { fontSize: '2.5rem', fontWeight: '600', margin: 0 },
  carouselContainer: { position: 'relative', maxWidth: '1000px', margin: '0 auto',height:'80vh', maxHeight: '80vh', minHeight: '400px', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#000' },
  mainImage: { width: '100%', height: '100%', objectFit: 'contain' },
  arrowBtn: { position: 'absolute', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', width: '50px', height: '80px', borderRadius: '50%', cursor: 'pointer' },
  infoSection: { maxWidth: '800px', margin: '80px auto', lineHeight: '1.8', textAlign: 'center' },
  infoTitle: { fontSize: '1.2rem', marginBottom: '20px', borderBottom: '1px solid #333', paddingBottom: '10px' },
  desc: { color: '#bbb', fontSize: '1.05rem', textAlign: 'left' },
  btnGroup: { display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '20px' },
  gameBtn: { padding: '15px 40px', borderRadius: '50px', border: '1px solid #fff', background: 'transparent', color: '#fff', cursor: 'pointer', fontSize: '1rem', transition: '0.3s' }
};