import Link from "next/link";

export default function DashboardPage() {
  return (
    <div>
      {/* Stats Overview */}
      <div className="stats-grid animate-fade-up">
        <div className="stat-card">
          <div className="stat-icon">📌</div>
          <div className="stat-info">
            <div className="stat-value">0</div>
            <div className="stat-label">Productos seguidos</div>
          </div>
        </div>
        <div className="stat-card" style={{ animationDelay: "0.1s" }}>
          <div className="stat-icon" style={{ background: "rgba(16, 185, 129, 0.1)", color: "var(--color-success)" }}>📉</div>
          <div className="stat-info">
            <div className="stat-value">0</div>
            <div className="stat-label">Chollos encontrados</div>
          </div>
        </div>
        <div className="stat-card" style={{ animationDelay: "0.2s" }}>
          <div className="stat-icon" style={{ background: "rgba(59, 130, 246, 0.1)", color: "var(--color-info)" }}>⏱️</div>
          <div className="stat-info">
            <div className="stat-value">Activo</div>
            <div className="stat-label">Estado del radar</div>
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="product-list-header animate-fade-up animate-fade-up-delay-2">
        <h2>Tus alertas recientes</h2>
        <Link href="/dashboard/search" className="btn btn-primary">
          + Añadir producto
        </Link>
      </div>

      {/* Empty State */}
      <div className="empty-state animate-fade-up animate-fade-up-delay-3">
        <div className="empty-icon">🎯</div>
        <h3 className="empty-title">Aún no sigues ningún producto</h3>
        <p className="empty-desc">
          Empieza a seguir productos y nosotros nos encargaremos de vigilar su precio en todas las tiendas.
        </p>
        <Link href="/dashboard/search" className="btn btn-primary btn-lg">
          Buscar mi primer chollo
        </Link>
      </div>
    </div>
  );
}
