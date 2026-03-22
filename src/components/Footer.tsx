export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'white',
      borderTop: '1px solid var(--border)',
      padding: 'var(--spacing-3xl) 0',
      marginTop: 'auto'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--spacing-xl)' }}>
        <div style={{ flex: '1 1 300px' }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: 'var(--spacing-md)' }}>SankalpEd</h3>
          <p className="text-muted">
            Empowering Class 10 and 12 students across India to make confident, research-backed career decisions.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--spacing-3xl)', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ marginBottom: 'var(--spacing-md)' }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
              <li><a href="#" className="text-muted">About Us</a></li>
              <li><a href="#" className="text-muted">Contact</a></li>
              <li><a href="#" className="text-muted">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: 'var(--spacing-md)' }}>Assessments</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
              <li><a href="/dashboard" className="text-muted">Class 10 Stream Predictor</a></li>
              <li><a href="/dashboard" className="text-muted">Class 12 Course Predictor</a></li>
              <li><a href="#" className="text-muted">Holland Codes (RIASEC)</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container text-center text-muted" style={{ marginTop: 'var(--spacing-2xl)', borderTop: '1px solid var(--border)', paddingTop: 'var(--spacing-lg)' }}>
        &copy; {new Date().getFullYear()} SankalpEd Career Counselling. All rights reserved.
      </div>
    </footer>
  );
}
