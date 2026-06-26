import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import img01 from '../assets/a09.png';
import img02 from '../assets/c01.jpg';
import img04 from '../assets/d01.png';
import img05 from '../assets/b01.jpg';
import a01 from '../assets/a01.png';
import a02 from '../assets/a02.png';
import a03 from '../assets/a03.png';
import a04 from '../assets/a04.png';
import a05 from '../assets/a05.png';
import a06 from '../assets/a06.png';
import a07 from '../assets/a07.png';
import a08 from '../assets/a08.png';
import a10 from '../assets/a10.png';
import a11 from '../assets/a11.png';
import a21 from '../assets/a21.png';
import a22 from '../assets/a22.png';
import a23 from '../assets/a23.png';
import a24 from '../assets/a24.png';
import a25 from '../assets/a25.png';
import a31 from '../assets/a31.png';
import a32 from '../assets/a32.png';
import a33 from '../assets/a33.png';
import a41 from '../assets/a41.png';
import a42 from '../assets/a42.png';
import a44 from '../assets/a44.png';
import e01 from '../assets/e01.png';

export default function Projects() {

const [hoveredId, setHoveredId] = useState(null);



const projectData = [

{

id: '01',

title: 'AI文本图片绘本制作',

category: 'AIGC / 创新产品设计',

tags: ['大模型应用', '提示词工程', '全链路设计'],

desc: '基于人工智能的内容生成平台，打通文本大模型与图像扩散模型，为用户提供沉浸式的全自动、半托管式创意绘本生成交互体验。',

img: img01,
gallery: [a01, a02, a03,a04, a05, a06, a07, a08, a10, a11, a21, a22, a23, a24, a25, a31, a32, a33, a41, a42, a44],

},

{

id: '02',

title: '网页单机游戏搭建',

category: '前端开发 / 互动体验',

tags: ['React / WebGL', '独立交互', '动态粒子'],

desc: '运用前端敏捷架构搭建的网页轻量化游戏。融合了细腻的微交互动效与镜头运镜算法，在浏览器端实现低延迟、高响应的沉浸式娱乐。',

img: e01,
games: [                     // 必须要有这个 games 属性，且格式如下：
    { name: '进入游戏一', url: '/game1.html' },
    { name: '进入游戏二', url: '/game2.html' }
    ]

},

{

id: '03',

title: '产后损伤康复系统设计',

category: 'UI/UX / 医疗健康移动端',

tags: ['C端应用', '体验链路', '数据可视化'],

desc: '深度聚焦特定群体健康恢复追踪的移动端应用。全链路操盘 4 个核心一级界面的体验推演，用清晰的图表反哺康复进度，兼具理性与情感化设计。',

img: img04,

},

{

id: '04',

title: '银脉静息-缓解心律不齐手环设计',

category: '智能穿戴 / 软硬件协同',

tags: ['金属美学', '实时监测', '压力释放'],

desc: '一款具备实时心率可视化与物理压力释放机制的银色智能手环配套系统。主导极简的银色金属质感视觉体系与高精度的交互动态看板设计。',

img: img02,

},



{

id: '05',

title: '泊步智行——低碳服务设计',

category: '服务设计 / 可持续创新',

tags: ['服务蓝图', '绿色出行', '用户旅程地图'],

desc: '倡导低碳环保生活模式的系统性服务设计方案。通过深度触点拆解、服务蓝图绘制与双赢的激励机制，引导用户在日常出行中自然践行绿色碳中和。',

img: img05,

},

];



const navigate = useNavigate();
  const handleProjectClick = (project) => {
    navigate(`/project/${project.id}`, { state: { project } });
};



return (

<section id="projects" style={styles.projectsSection}>

<div style={styles.layoutContainer}>

{/* 🛤️ 左侧外层：现在它是充满全高的“滑动轨道” */}

<div style={styles.leftStickyPanel}>

{/* 📌 内层内容盒：这才是真正的“过山车”，在轨道内触发 sticky 吸附 */}

<div style={styles.stickyContent}>

<span style={styles.faintLabel}>PORTFOLIO OUTPUTS /</span>

<h2 style={styles.sectionTitle}>作品产出</h2>

<div style={styles.decoratorLine} />

<p style={styles.sectionSubDesc}>

聚焦于大模型内容生成、软硬件协同健康系统及架构级 B

端统一资产的设计推演与全链路落地。

</p>

</div>

</div>



{/* 📜 右侧滚动卡片流 */}

<div style={styles.rightScrollList}>

{projectData.map((project) => {

const isHovered = hoveredId === project.id;



return (

<div

key={project.id}

style={{

...styles.card,

borderColor: isHovered

? 'rgba(255, 255, 255, 0.45)'

: 'rgba(255, 255, 255, 0.06)',

backgroundColor: isHovered

? 'rgba(15, 15, 15, 0.95)'

: 'rgba(255, 255, 255, 0.01)',

transform: isHovered

? 'translateY(-8px) scale(1.005)'

: 'translateY(0) scale(1)',

boxShadow: isHovered

? '0 30px 60px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255,255,255,0.1)'

: 'none',

}}

onMouseEnter={() => setHoveredId(project.id)}

onMouseLeave={() => setHoveredId(null)}

onClick={() => handleProjectClick(project)}

>

<div

style={{

...styles.cardBgImage,

backgroundImage: `url(${project.img})`,

opacity: isHovered ? 0.55 : 0,

transform: isHovered ? 'scale(1.05)' : 'scale(1)',

}}

/>



<div

style={{

...styles.cardMask,

opacity: isHovered ? 1 : 0,

background:

'linear-gradient(90deg, rgba(10,10,10,0.98) 0%, rgba(10,10,10,0.85) 40%, rgba(10,10,10,0.1) 100%)',

}}

/>



<div style={styles.contentContainer}>

<div style={styles.cardHeader}>

<span

style={{

...styles.cardCategory,

color: isHovered

? '#ffffff'

: 'rgba(255, 255, 255, 0.4)',

fontWeight: isHovered ? '500' : '400',

}}

>

{project.category}

</span>

<span

style={{

...styles.cardNumber,

color: isHovered

? 'rgba(255, 255, 255, 0.4)'

: 'rgba(255, 255, 255, 0.12)',

}}

>

{project.id}

</span>

</div>



<div style={styles.cardBody}>

<h3

style={{

...styles.projectTitle,

textShadow: isHovered

? '0 2px 12px rgba(0,0,0,1)'

: 'none',

}}

>

{project.title}

</h3>

<p

style={{

...styles.projectDesc,

color: isHovered ? '#f0f0f0' : '#888888',

textShadow: isHovered

? '0 2px 8px rgba(0,0,0,1)'

: 'none',

}}

>

{project.desc}

</p>

</div>



<div style={styles.cardFooter}>

<div style={styles.tagWrapper}>

{project.tags.map((tag, idx) => (

<span

key={idx}

style={{

...styles.tagItem,

backgroundColor: isHovered

? 'rgba(255, 255, 255, 0.08)'

: 'rgba(255, 255, 255, 0.02)',

borderColor: isHovered

? 'rgba(255, 255, 255, 0.2)'

: 'rgba(255, 255, 255, 0.04)',

color: isHovered

? '#ffffff'

: 'rgba(255, 255, 255, 0.3)',

}}

>

{tag}

</span>

))}

</div>



<div style={styles.detailButton}>

<span

style={{

...styles.btnText,

opacity: isHovered ? 1 : 0.5,

color: isHovered ? '#ffffff' : '#888888',

}}

>

VIEW CASE

</span>

<svg

style={{

...styles.arrowSvg,

transform: isHovered

? 'translateX(8px)'

: 'translateX(0)',

color: isHovered ? '#ffffff' : '#666666',

}}

viewBox="0 0 24 24"

fill="none"

stroke="currentColor"

strokeWidth="2.5"

strokeLinecap="round"

strokeLinejoin="round"

>

<line x1="5" y1="12" x2="19" y2="12"></line>

<polyline points="12 5 19 12 12 19"></polyline>

</svg>

</div>

</div>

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

projectsSection: {

backgroundColor: 'transparent',

color: '#ffffff',

padding: '140px 40px 180px 40px',

width: '100%',

boxSizing: 'border-box',

display: 'flex',

justifyContent: 'center',

position: 'relative',

},

layoutContainer: {

maxWidth: '1240px',

width: '100%',

display: 'flex',

flexDirection: 'row',

alignItems:

'stretch' /* 🚀 核心改动 1：改为 stretch！强行让左右两栏等高，左栏化身为完美的长轨道 */,

gap: '64px',

position: 'relative',

},

/* 🛤️ 左侧轨道容器（静止不动，但高度拉满） */

leftStickyPanel: {

flex: '0 0 320px',

position: 'relative' /* 🚀 变回相对定位，作为内部粘性元素的参考系 */,

},

/* 📌 真正执行吸顶的内容盒 */

stickyContent: {

position: 'sticky' /* 🚀 核心改动 2：把真正的粘性定位钉在内容盒上 */,

top: '140px' /* 🚀 滚动到距离视口上方 140px（避开导航栏）时，牢牢咬死 */,

height: 'auto' /* 🚀 自身保持内容自适应高度 */,

display: 'flex',

flexDirection: 'column',

},

faintLabel: {

fontFamily: '"Courier New", Courier, monospace',

color: 'rgba(255, 255, 255, 0.25)',

fontSize: '0.85rem',

letterSpacing: '0.08em',

marginBottom: '12px',

},

sectionTitle: {

fontSize: '2.5rem',

fontWeight: '700',

margin: 0,

letterSpacing: '-0.02em',

color: '#ffffff',

},

decoratorLine: {

width: '40px',

height: '2px',

backgroundColor: 'rgba(255,255,255,0.15)',

marginTop: '24px',

},

sectionSubDesc: {

fontSize: '0.92rem',

lineHeight: '1.75',

color: '#666666',

marginTop: '20px',

fontWeight: '300',

},

rightScrollList: {

flex: '1',

display: 'flex',

flexDirection: 'column',

gap: '28px',

},

card: {

position: 'relative',

height: '240px',

borderRadius: '12px',

border: '1px solid',

overflow: 'hidden',

cursor: 'pointer',

boxSizing: 'border-box',

transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',

},

cardBgImage: {

position: 'absolute',

inset: 0,

backgroundSize: 'cover',

backgroundPosition: 'center',

zIndex: 1,

transition:

'opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',

},

cardMask: {

position: 'absolute',

inset: 0,

zIndex: 2,

transition: 'opacity 0.55s ease',

},

contentContainer: {

position: 'relative',

zIndex: 3,

height: '100%',

padding: '32px 38px',

display: 'flex',

flexDirection: 'column',

justifyContent: 'space-between',

boxSizing: 'border-box',

},

cardHeader: {

display: 'flex',

justifyContent: 'space-between',

alignItems: 'center',

},

cardCategory: {

fontSize: '0.75rem',

textTransform: 'uppercase',

letterSpacing: '0.06em',

transition: 'all 0.3s ease',

},

cardNumber: {

fontFamily: '"Courier New", Courier, monospace',

fontSize: '1.05rem',

fontWeight: '600',

transition: 'color 0.3s ease',

},

cardBody: {

flexGrow: 1,

marginTop: '12px',

marginBottom: '12px',

},

projectTitle: {

fontSize: '1.3rem',

fontWeight: '600',

margin: '0 0 8px 0',

color: '#ffffff',

transition: 'text-shadow 0.3s ease',

},

projectDesc: {

fontSize: '0.88rem',

lineHeight: '1.65',

margin: 0,

fontWeight: '300',

display: '-webkit-box',

WebkitLineClamp: 2,

WebkitBoxOrient: 'vertical',

overflow: 'hidden',

transition: 'all 0.3s ease',

},

cardFooter: {

display: 'flex',

justifyContent: 'space-between',

alignItems: 'flex-end',

},

tagWrapper: {

display: 'flex',

flexWrap: 'wrap',

gap: '6px',

},

tagItem: {

fontSize: '0.7rem',

border: '1px solid',

padding: '4px 10px',

borderRadius: '4px',

transition: 'all 0.3s ease',

},

detailButton: {

display: 'flex',

alignItems: 'center',

gap: '8px',

},

btnText: {

fontSize: '0.72rem',

fontFamily: 'sans-serif',

fontWeight: '600',

letterSpacing: '0.06em',

transition: 'all 0.3s ease',

},

arrowSvg: {

width: '14px',

height: '14px',

transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',

},

};