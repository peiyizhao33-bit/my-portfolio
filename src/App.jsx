import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Grainient from './components/Grainient';
import ProjectDetail from './components/ProjectDetail'; 

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 首页：保留你原本精美的视差滚动效果 */}
        <Route path="/" element={
          <div style={styles.appContainer}>
            <Navbar />
            <Hero />
            <div style={styles.stickyTrackWrapper}>
              <div style={styles.stickyBackground}>
                <Grainient />
              </div>
              <div style={styles.contentLayer}>
                <About />
                <Projects />
                <Skills />
                <Contact />
                <Footer />
              </div>
            </div>
          </div>
        } />
        
        {/* 详情页：点击卡片后跳转到的独立新页面 */}
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </Router>
  );
}

const styles = {
  appContainer: { backgroundColor: '#0a0a0a', minHeight: '100vh', width: '100%', position: 'relative' },
  stickyTrackWrapper: { position: 'relative', width: '100%' },
  stickyBackground: { position: 'sticky', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, pointerEvents: 'none', overflow: 'hidden' },
  contentLayer: { position: 'relative', zIndex: 1, width: '100%', marginTop: '-100vh', overflowX: 'hidden' },
};