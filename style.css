:root {
  --bg: #F7F6F2;
  --surface: #FFFFFF;
  --border: #E5E1D8;
  --text: #1F1E1C;
  --muted: #6E6A61;
  --gold: #B89648;
  --gold-dark: #8F712E;
  --gold-soft: #F3ECDC;
  --danger: #B42318;
  --success: #1F6F4A;
  --radius: 12px;
  --shadow: 0 8px 30px rgba(31, 30, 28, 0.06);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.hidden {
  display: none !important;
}

/* ABERTURA & LOGIN */
.intro-overlay {
  position: fixed;
  inset: 0;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  z-index: 1000;
}

.intro-container {
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.logo-stage {
  position: relative;
  width: 170px;
  height: 145px;
  margin: 0 auto 10px;
}

.brand-svg {
  width: 100%;
  height: 100%;
}

.draw-path {
  stroke-dasharray: 600;
  stroke-dashoffset: 600;
  animation: drawLogo 1.4s ease forwards;
}

.path-m { animation-delay: 0.25s; }
.path-b { animation-delay: 0.55s; }

@keyframes drawLogo {
  to { stroke-dashoffset: 0; }
}

.butterfly-flight {
  position: absolute;
  top: 46px;
  right: 26px;
  width: 24px;
  height: 24px;
  opacity: 0;
  transform: translate(110px, -70px) rotate(-25deg) scale(0.85);
  animation: flyIn 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.9s forwards;
}

.butterfly-svg {
  width: 100%;
  height: 100%;
  animation: flap 0.22s ease-in-out 6;
}

@keyframes flyIn {
  0% {
    opacity: 0;
    transform: translate(110px, -70px) rotate(-25deg) scale(0.85);
  }
  20% { opacity: 1; }
  100% {
    opacity: 1;
    transform: translate(0, 0) rotate(12deg) scale(1);
  }
}

@keyframes flap {
  0%, 100% { transform: scaleX(1); }
  50% { transform: scaleX(0.45); }
}

.intro-title {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 500;
  font-size: 1.45rem;
  letter-spacing: 0.14em;
  color: var(--text);
  margin-bottom: 2px;
}

.intro-subtitle {
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-dark);
  margin-bottom: 22px;
}

.login-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px 24px;
  box-shadow: var(--shadow);
  text-align: left;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.login-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.login-welcome {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.35rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 18px;
}

.form-group {
  margin-bottom: 14px;
}

.form-group label {
  display: block;
  font-size: 0.82rem;
  color: var(--muted);
  margin-bottom: 5px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.92rem;
  background: #FCFBFA;
  color: var(--text);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--gold);
  background: var(--surface);
}

.login-error {
  color: var(--danger);
  font-size: 0.82rem;
  margin-bottom: 12px;
}

.login-hint {
  margin-top: 14px;
  font-size: 0.78rem;
  color: var(--muted);
  text-align: center;
}

/* BOTÕES */
.btn-primary {
  background: var(--text);
  color: #FFFFFF;
  border: 1px solid var(--text);
  padding: 10px 16px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.btn-primary:hover {
  background: var(--gold-dark);
  border-color: var(--gold-dark);
}

.btn-ghost {
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  padding: 8px 14px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}

.btn-ghost:hover {
  color: var(--text);
  border-color: var(--text);
}

.btn-link {
  background: none;
  border: none;
  color: var(--gold-dark);
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
}

.btn-wa {
  display: inline-block;
  text-decoration: none;
  background: var(--gold-soft);
  color: var(--gold-dark);
  border: 1px solid #E2D2AC;
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 500;
}

.btn-wa:hover {
  background: #E9D9B4;
}

.full-width { width: 100%; }

/* LAYOUT PRINCIPAL */
.app {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 230px;
  background: var(--surface);
  border-right: 1px solid var(--border);
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 8px 22px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 18px;
}

.sidebar-monogram {
  width: 36px;
  height: 36px;
  border-radius: 50% 50% 4px 4px;
  border: 1.5px solid var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 600;
  color: var(--gold-dark);
}

.sidebar-name {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 600;
  font-size: 1.05rem;
  line-height: 1.1;
}

.sidebar-role {
  font-size: 0.74rem;
  color: var(--muted);
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-item {
  text-align: left;
  background: transparent;
  border: none;
  padding: 10px 12px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.9rem;
  color: var(--muted);
  cursor: pointer;
}

.nav-item:hover {
  background: var(--bg);
  color: var(--text);
}

.nav-item.active {
  background: var(--gold-soft);
  color: var(--gold-dark);
  font-weight: 500;
}

.main {
  flex: 1;
  padding: 32px 36px;
  max-width: 1120px;
}

.view { display: none; }
.view.active { display: block; }

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.page-header h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.9rem;
  font-weight: 600;
  line-height: 1.15;
}

.muted {
  color: var(--muted);
  font-size: 0.9rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
}

.stat-label {
  display: block;
  font-size: 0.8rem;
  color: var(--muted);
  margin-bottom: 6px;
}

.stat-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.85rem;
  font-weight: 600;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.card-header h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.3rem;
  font-weight: 600;
}

.toolbar {
  margin-bottom: 14px;
}

.search-input {
  width: 100%;
  max-width: 320px;
  padding: 9px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.88rem;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

th, td {
  text-align: left;
  padding: 11px 10px;
  border-bottom: 1px solid var(--border);
}

th {
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
  font-weight: 500;
}

.badge {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.75rem;
  background: var(--bg);
  color: var(--muted);
  border: 1px solid var(--border);
}

.badge.ok {
  background: #EAF5EF;
  color: var(--success);
  border-color: #C7E3D2;
}

/* MODAL */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(31, 30, 28, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 2000;
}

.modal {
  width: 100%;
  max-width: 440px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
  box-shadow: var(--shadow);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.modal-header h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.4rem;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.4rem;
  color: var(--muted);
  cursor: pointer;
}

@media (max-width: 820px) {
  .app { flex-direction: column; }
  .sidebar { width: 100%; border-right: none; border-bottom: 1px solid var(--border); }
  .nav { flex-direction: row; flex-wrap: wrap; }
  .stats-grid { grid-template-columns: 1fr; }
  .main { padding: 20px; }
  .page-header { flex-direction: column; align-items: flex-start; }
}
