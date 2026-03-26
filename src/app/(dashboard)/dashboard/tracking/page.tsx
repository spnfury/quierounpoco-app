import Link from "next/link";

export default function TrackingPage() {
  return (
    <div>
      <div className="product-list-header animate-fade-up">
        <div>
          <h2>Productos en seguimiento</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Gestiona tus alertas activas</p>
        </div>
        <Link href="/dashboard/search" className="btn btn-primary">
          + Nuevo
        </Link>
      </div>

      <div className="card animate-fade-up animate-fade-up-delay-1" style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--border-subtle)", textAlign: "left", fontSize: "0.85rem", color: "var(--text-muted)", textTransform: "uppercase" }}>
            <tr>
              <th style={{ padding: "var(--space-md) var(--space-lg)", fontWeight: 600 }}>Producto</th>
              <th style={{ padding: "var(--space-md) var(--space-lg)", fontWeight: 600 }}>Precio Actual</th>
              <th style={{ padding: "var(--space-md) var(--space-lg)", fontWeight: 600 }}>Objetivo</th>
              <th style={{ padding: "var(--space-md) var(--space-lg)", fontWeight: 600 }}>Tienda</th>
              <th style={{ padding: "var(--space-md) var(--space-lg)", fontWeight: 600, textAlign: "right" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5}>
                <div className="empty-state" style={{ border: "none", background: "transparent", margin: "var(--space-xl) 0" }}>
                  <p className="empty-desc" style={{ marginBottom: 0 }}>No estás siguiendo ningún producto todavía</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
