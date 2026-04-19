import { LoginForm } from "../components/auth/LoginForm";
import { HeroSlider } from "../components/ui/HeroSlider";
import "./page.css";

export default function Home() {
  return (
    <main className="split-layout">
      {/* Left Side: Login Form Block (Libre y menos amplio) */}
      <section className="login-section">
        <div className="login-block">
          <div className="login-brand-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="badge-icon">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
            <span className="badge-text">TALLERES UCV</span>
          </div>
          
          <div className="login-titles">
            <h1>Bienvenido de nuevo</h1>
            <p>Por favor, ingrese sus credenciales corporativas para acceder al sistema.</p>
          </div>
          
          <LoginForm />
        </div>
      </section>

      {/* Right Side: Interactive Hero Slider */}
      <HeroSlider />
    </main>
  );
}
