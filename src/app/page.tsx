import "./landing.css";

export default function Home() {
  return (
    <>
      {/* ===== HEADER ===== */}
      <header className="landing-header">
        <div className="container">
          <nav className="landing-nav">
            <a href="/" className="landing-logo">
              <span className="landing-logo-icon">🔔</span>
              QuieroUnPoco
            </a>
            <div className="landing-nav-links">
              <a href="#features">Funciones</a>
              <a href="#how-it-works">Cómo funciona</a>
            </div>
            <div className="landing-nav-cta">
              <a href="/dashboard" className="btn btn-primary" id="nav-dashboard">
                🔔 Mi Dashboard
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="hero section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text animate-fade-up">
              <span className="badge hero-badge">
                🚀 Tu radar de chollos 24/7
              </span>
              <h1 className="hero-title">
                Encuentra el{" "}
                <span className="highlight">mejor precio</span> sin perder
                tiempo buscando
              </h1>
              <p className="hero-description">
                QuieroUnPoco busca automáticamente en Amazon, AliExpress y más
                tiendas. Configura una alerta y te avisamos cuando el precio
                baja. Así de fácil.
              </p>
              <div className="hero-cta">
                <a
                  href="/dashboard"
                  className="btn btn-primary btn-lg"
                  id="hero-cta-primary"
                >
                  🔔 Ir al Dashboard
                </a>
                <a
                  href="#how-it-works"
                  className="btn btn-secondary btn-lg"
                  id="hero-cta-secondary"
                >
                  Ver cómo funciona →
                </a>
              </div>
              <div className="hero-stats animate-fade-up animate-fade-up-delay-3">
                <div>
                  <div className="hero-stat-value">50+</div>
                  <div className="hero-stat-label">Tiendas</div>
                </div>
                <div>
                  <div className="hero-stat-value">24/7</div>
                  <div className="hero-stat-label">Monitorización</div>
                </div>
                <div>
                  <div className="hero-stat-value">~30%</div>
                  <div className="hero-stat-label">Ahorro medio</div>
                </div>
              </div>
            </div>

            <div className="hero-visual animate-fade-up animate-fade-up-delay-2">
              <div className="hero-mockup">
                <div className="floating-alert">
                  🔔 ¡Precio bajó un 35%!
                </div>
                <div className="mockup-card">
                  <div className="mockup-header">
                    <span className="mockup-product-name">
                      Poco F8
                    </span>
                    <span className="badge badge-success">En seguimiento</span>
                  </div>
                  <div className="mockup-product-image">📱</div>
                  <div className="mockup-prices">
                    <span className="mockup-price-current">249€</span>
                    <span className="mockup-price-original">389€</span>
                    <span className="mockup-price-discount">-35%</span>
                  </div>
                  <div className="mockup-stores">
                    <div className="mockup-store">
                      <span className="mockup-store-name">Amazon.es</span>
                      <span className="mockup-store-price best">249€ ⭐</span>
                    </div>
                    <div className="mockup-store">
                      <span className="mockup-store-name">AliExpress</span>
                      <span className="mockup-store-price">269€</span>
                    </div>
                    <div className="mockup-store">
                      <span className="mockup-store-name">PcComponentes</span>
                      <span className="mockup-store-price">289€</span>
                    </div>
                    <div className="mockup-store">
                      <span className="mockup-store-name">MediaMarkt</span>
                      <span className="mockup-store-price">309€</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section" id="features">
        <div className="container">
          <span className="badge section-title animate-fade-up">
            ✨ Funcionalidades
          </span>
          <h2 className="section-title animate-fade-up animate-fade-up-delay-1">
            Todo lo que necesitas para cazar chollos
          </h2>
          <p className="section-subtitle animate-fade-up animate-fade-up-delay-2">
            Deja de perder horas visitando páginas. Nuestro sistema trabaja por
            ti mientras duermes.
          </p>
          <div className="features-grid">
            <div className="card feature-card animate-fade-up animate-fade-up-delay-1">
              <div className="feature-icon">🔍</div>
              <h3 className="feature-title">Multi-búsqueda</h3>
              <p className="feature-description">
                Busca simultáneamente en Amazon, AliExpress, PcComponentes,
                MediaMarkt y muchas más tiendas con una sola búsqueda.
              </p>
            </div>
            <div className="card feature-card animate-fade-up animate-fade-up-delay-2">
              <div className="feature-icon">🔔</div>
              <h3 className="feature-title">Alertas inteligentes</h3>
              <p className="feature-description">
                Configura tu precio objetivo y recibe alertas por email,
                Telegram o push cuando se alcance. Sin spam, solo chollos.
              </p>
            </div>
            <div className="card feature-card animate-fade-up animate-fade-up-delay-3">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Historial de precios</h3>
              <p className="feature-description">
                Visualiza la evolución del precio con gráficas interactivas.
                Compra siempre en el momento perfecto.
              </p>
            </div>
            <div className="card feature-card animate-fade-up animate-fade-up-delay-4">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Checks cada hora</h3>
              <p className="feature-description">
                Los precios se actualizan cada hora para usuarios Pro. No te
                perderás ningún chollo flash.
              </p>
            </div>
            <div className="card feature-card animate-fade-up animate-fade-up-delay-4">
              <div className="feature-icon">💰</div>
              <h3 className="feature-title">Comparador de precios</h3>
              <p className="feature-description">
                Ve el precio del mismo producto en diferentes tiendas al
                instante. Encuentra siempre la opción más barata.
              </p>
            </div>
            <div className="card feature-card animate-fade-up animate-fade-up-delay-5">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">Detección de chollos</h3>
              <p className="feature-description">
                Nuestro sistema detecta bajadas de precio inusuales y te avisa
                antes de que se agoten. IA al servicio del ahorro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section" id="how-it-works">
        <div className="container">
          <span className="badge section-title animate-fade-up">
            🎯 Así de fácil
          </span>
          <h2 className="section-title animate-fade-up animate-fade-up-delay-1">
            Cómo funciona
          </h2>
          <p className="section-subtitle animate-fade-up animate-fade-up-delay-2">
            En 3 pasos ya estarás ahorrando en tus compras online.
          </p>
          <div className="steps-grid">
            <div className="step-card animate-fade-up animate-fade-up-delay-1">
              <div className="step-number">1</div>
              <h3 className="step-title">Busca tu producto</h3>
              <p className="step-description">
                Escribe el nombre del producto que buscas. Nosotros buscamos en
                todas las tiendas por ti.
              </p>
            </div>
            <div className="step-card animate-fade-up animate-fade-up-delay-2">
              <div className="step-number">2</div>
              <h3 className="step-title">Configura tu alerta</h3>
              <p className="step-description">
                Define el precio al que quieres comprar y elige cómo quieres que
                te avisemos.
              </p>
            </div>
            <div className="step-card animate-fade-up animate-fade-up-delay-3">
              <div className="step-number">3</div>
              <h3 className="step-title">¡Compra al mejor precio!</h3>
              <p className="step-description">
                Cuando el precio baje, recibirás una alerta con el enlace
                directo para comprar.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box animate-fade-up">
            <h2 className="cta-title">
              ¿Listo para cazar chollos?
            </h2>
            <p className="cta-description">
              Configura tu primera alerta y empieza a ahorrar.
            </p>
            <a
              href="/dashboard"
              className="btn btn-accent btn-lg"
              id="cta-final"
            >
              🚀 Ir al Dashboard
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <span className="landing-logo" style={{ fontSize: "1.1rem" }}>
              <span className="landing-logo-icon" style={{ width: 28, height: 28, fontSize: "0.85rem" }}>
                🔔
              </span>
              QuieroUnPoco
            </span>
            <div className="footer-links">
              <a href="#">Términos</a>
              <a href="#">Privacidad</a>
              <a href="#">Contacto</a>
              <a href="#">Blog</a>
            </div>
            <span className="footer-copy">
              © 2026 QuieroUnPoco. Todos los derechos reservados.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
