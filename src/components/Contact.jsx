import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Data:', formData);
    alert('消息已尝试发送！');
  };

  return (
    <section id="contact" style={styles.contactSection}>
      <div style={styles.wrapper}>
        {/* 左侧：信息叙述区域 */}
        <div style={styles.leftColumn}>
          <div>
            <span style={styles.faintLabel}>LET'S COOPERATE /</span>
            <h2 style={styles.mainTitle}>
              期待与你合作
              <br />
              Get in Touch
            </h2>
            <p style={styles.subtitle}>
              无论是挑战性的 UI/UX
              设计项目、全职机会合作，还是单纯的想法碰撞与技术交流，都欢迎随时建立连接。
            </p>
          </div>

          {/* 🚀 已修复：通过 marginTop: 'auto' 完美压低至右侧卡片底部对齐 */}
          <div style={styles.infoList}>
            {/* 邮箱 */}
            <div style={styles.infoItem}>
              <div style={styles.iconBox}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={styles.svgIcon}
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <a href="mailto:13526103239@163.com" style={styles.infoLink}>
                13526103239@163.com
              </a>
            </div>

            {/* 微信 */}
            <div style={styles.infoItem}>
              <div style={styles.iconBox}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={styles.svgIcon}
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <span style={styles.infoText}>微信：13526103239</span>
            </div>

            {/* 电话 */}
            <div style={styles.infoItem}>
              <div style={styles.iconBox}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={styles.svgIcon}
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <a href="tel:13526103239" style={styles.infoLink}>
                +86 135 2610 3239
              </a>
            </div>
          </div>
        </div>

        {/* 右侧：高保真暗黑悬浮卡片表单 */}
        <div style={styles.rightColumn}>
          <form onSubmit={handleSubmit} style={styles.contactCard}>
            <div style={styles.formGroup}>
              <label style={styles.inputLabel}>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter Your Full Name"
                value={formData.name}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                style={{
                  ...styles.inputElement,
                  borderColor:
                    focusedField === 'name'
                      ? 'rgba(255,255,255,0.6)'
                      : 'rgba(255,255,255,0.08)',
                  backgroundColor:
                    focusedField === 'name'
                      ? 'rgba(255,255,255,0.04)'
                      : 'rgba(255,255,255,0.02)',
                }}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.inputLabel}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email Address"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                style={{
                  ...styles.inputElement,
                  borderColor:
                    focusedField === 'email'
                      ? 'rgba(255,255,255,0.6)'
                      : 'rgba(255,255,255,0.08)',
                  backgroundColor:
                    focusedField === 'email'
                      ? 'rgba(255,255,255,0.04)'
                      : 'rgba(255,255,255,0.02)',
                }}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.inputLabel}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter Your Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
                style={{
                  ...styles.inputElement,
                  borderColor:
                    focusedField === 'phone'
                      ? 'rgba(255,255,255,0.6)'
                      : 'rgba(255,255,255,0.08)',
                  backgroundColor:
                    focusedField === 'phone'
                      ? 'rgba(255,255,255,0.04)'
                      : 'rgba(255,255,255,0.02)',
                }}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.inputLabel}>Message</label>
              <textarea
                name="message"
                placeholder="Write Your Message Here"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                style={{
                  ...styles.textareaElement,
                  borderColor:
                    focusedField === 'message'
                      ? 'rgba(255,255,255,0.6)'
                      : 'rgba(255,255,255,0.08)',
                  backgroundColor:
                    focusedField === 'message'
                      ? 'rgba(255,255,255,0.04)'
                      : 'rgba(255,255,255,0.02)',
                }}
                required
              />
            </div>

            <button
              type="submit"
              onMouseEnter={() => setIsBtnHovered(true)}
              onMouseLeave={() => setIsBtnHovered(false)}
              style={{
                ...styles.submitBtn,
                backgroundColor: isBtnHovered
                  ? '#ffffff'
                  : 'rgba(255, 255, 255, 0.92)',
                boxShadow: isBtnHovered
                  ? '0 8px 24px rgba(255,255,255,0.12)'
                  : 'none',
                transform: isBtnHovered ? 'translateY(-1px)' : 'translateY(0)',
              }}
            >
              <span style={styles.btnText}>Send Message</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={styles.btnArrow}
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

const styles = {
  contactSection: {
    backgroundColor: 'transparent',
    color: '#ffffff',
    padding: '100px 40px 140px 40px',
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
  },
  wrapper: {
    maxWidth: '1240px',
    width: '100%',
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '90px',
    alignItems:
      'stretch' /* 🚀 核心改动 1：拉伸使左右两栏在物理高度上完全等高 */,
  },
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between' /* 确保上下两块内容有拉伸空间 */,
  },
  faintLabel: {
    fontFamily: '"Courier New", Courier, monospace',
    color: 'rgba(255, 255, 255, 0.22)',
    fontSize: '0.85rem',
    letterSpacing: '0.08em',
    marginBottom: '16px',
  },
  mainTitle: {
    fontSize: '3.2rem',
    fontWeight: '700',
    lineHeight: '1.2',
    margin: 0,
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '1.0rem',
    lineHeight: '1.7',
    color: 'rgba(255, 255, 255, 0.45)',
    margin: '28px 0 0 0',
    maxWidth: '480px',
    fontWeight: '300',
  },
  /* 🚀 核心改动 2：利用 marginTop: 'auto' 强制将联络卡片压至最底部，实现与右侧卡片底端完美对齐 */
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: 'auto',
    paddingTop: '60px' /* 预留安全纵向缓冲间距 */,
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  iconBox: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svgIcon: {
    width: '16px',
    height: '16px',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  infoLink: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: '0.95rem',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    fontWeight: '400',
  },
  infoText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: '0.95rem',
    fontWeight: '400',
  },
  rightColumn: {
    width: '100%',
  },
  contactCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    boxShadow: '0 40px 80px rgba(0, 0, 0, 0.2)',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  inputLabel: {
    fontSize: '0.82rem',
    color: 'rgba(255, 255, 255, 0.55)',
    fontWeight: '500',
    letterSpacing: '0.01em',
  },
  inputElement: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '14px 16px',
    borderRadius: '10px',
    border: '1px solid transparent',
    color: '#ffffff',
    fontSize: '0.92rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  textareaElement: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '14px 16px',
    borderRadius: '10px',
    border: '1px solid transparent',
    color: '#ffffff',
    fontSize: '0.92rem',
    outline: 'none',
    fontFamily: 'inherit',
    resize: 'none',
    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  submitBtn: {
    alignSelf: 'flex-start',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 28px',
    borderRadius: '30px',
    border: 'none',
    color: '#0a0a0a',
    fontWeight: '600',
    fontSize: '0.9rem',
    cursor: 'pointer',
    marginTop: '8px',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  btnText: {
    letterSpacing: '-0.01em',
  },
  btnArrow: {
    width: '15px',
    height: '15px',
    transition: 'transform 0.25s ease',
  },
};
