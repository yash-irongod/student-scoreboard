function Footer({ studentCount, sessionAdded }) {
  const year = new Date().getFullYear();
  return (
    <footer className="glass-panel app-footer">
      <span className="footer-brand">
        <span style={{ color: 'var(--holo-dim)', marginRight: '0.4rem' }}>◆</span>
        NEXUS ACADEMY · {year}
      </span>
      <div className="footer-status">
        <span className="footer-stat">
          RECORDS <span>{studentCount}</span>
        </span>
        <span className="footer-stat" style={{ opacity: 0.35 }}>│</span>
        <span className="footer-stat">
          SESSION <span>+{sessionAdded}</span>
        </span>
        <span className="footer-stat" style={{ opacity: 0.35 }}>│</span>
        <span className="footer-stat">
          STORAGE <span>LOCAL</span>
        </span>
        <span className="footer-stat" style={{ opacity: 0.35 }}>│</span>
        <span className="footer-stat">
          ENGINE <span>REACT 19</span>
        </span>
        <span className="footer-stat" style={{ opacity: 0.35 }}>│</span>
        <span className="footer-stat">
          BUILD <span>v3.0.0</span>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
