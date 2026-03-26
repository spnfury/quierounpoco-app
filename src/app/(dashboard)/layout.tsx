"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./dashboard.css";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <Link href="/" className="sidebar-logo">
            <span className="sidebar-logo-icon">🔔</span>
            QuieroUnPoco
          </Link>
        </div>

        <nav className="sidebar-nav">
          <Link
            href="/dashboard"
            className={`sidebar-link ${
              pathname === "/dashboard" ? "active" : ""
            }`}
          >
            <span className="sidebar-icon">📊</span>
            Panel de Control
          </Link>
          <Link
            href="/dashboard/search"
            className={`sidebar-link ${
              pathname === "/dashboard/search" ? "active" : ""
            }`}
          >
            <span className="sidebar-icon">🔍</span>
            Buscar Chollos
          </Link>
          <Link
            href="/dashboard/tracking"
            className={`sidebar-link ${
              pathname === "/dashboard/tracking" ? "active" : ""
            }`}
          >
            <span className="sidebar-icon">📌</span>
            En seguimiento
          </Link>
        </nav>

        <div className="sidebar-footer">
          <Link href="/" className="sidebar-link">
            <span className="sidebar-icon">⚙️</span>
            Configuración
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1 className="dashboard-title">
            {pathname === "/dashboard" && "Resumen"}
            {pathname === "/dashboard/search" && "Buscar Productos"}
            {pathname === "/dashboard/tracking" && "Mis Seguimientos"}
          </h1>
          <div className="user-profile">
            <div className="user-avatar">S</div>
          </div>
        </header>

        <div className="dashboard-content animate-fade-in">{children}</div>
      </main>
    </div>
  );
}
