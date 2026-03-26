"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SearchResult {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  url: string;
  platform: string;
  rating?: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[] | null>(null);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("Error en la búsqueda");
      
      const data = await res.json();
      setResults(data.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const handleTrack = async (product: SearchResult) => {
    // Navigate to a tracking setup modal or page
    alert(`En el futuro, esto empezará a seguir: ${product.name}`);
  };

  return (
    <div>
      <div className="card-glass animate-fade-up">
        <h2 style={{ marginBottom: "var(--space-md)" }}>Buscar producto</h2>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
          <input
            type="text"
            className="form-input"
            placeholder="Introduce el nombre del producto (ej: poco f8 ultra) o pega una URL..."
            style={{ flex: 1, minWidth: "250px" }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !query.trim()}>
            {loading ? "Buscando... ⏳" : "Buscar Chollos 🔍"}
          </button>
        </form>
        
        <div style={{ marginTop: "var(--space-lg)", display: "flex", gap: "var(--space-md)", color: "var(--text-muted)", fontSize: "0.85rem", alignItems: "center" }}>
          <span>Tiendas soportadas:</span>
          <span className="badge">Amazon</span>
          <span className="badge">AliExpress</span>
          <span className="badge">PcComponentes</span>
          <span className="badge">Miravia</span>
        </div>
      </div>

      <div style={{ marginTop: "var(--space-2xl)" }} className="animate-fade-up animate-fade-up-delay-1">
        {error && (
          <div className="card" style={{ border: "1px solid var(--color-error)", background: "rgba(239, 68, 68, 0.05)" }}>
            <p style={{ color: "var(--color-error)", margin: 0 }}>❌ {error}</p>
          </div>
        )}

        {loading && (
          <div className="empty-state" style={{ padding: "var(--space-2xl)", background: "transparent", border: "none" }}>
            <div className="empty-icon animate-pulse" style={{ fontSize: "3rem" }}>📡</div>
            <h3 className="empty-title">Radar activado</h3>
            <p className="empty-desc">Buscando "{query}" en múltiples tiendas. Esto puede tardar unos segundos...</p>
          </div>
        )}

        {!loading && !error && results === null && (
          <div className="empty-state" style={{ padding: "var(--space-xl)", background: "transparent", border: "none" }}>
            <div className="empty-icon" style={{ fontSize: "2rem" }}>⌨️</div>
            <h3 className="empty-title" style={{ fontSize: "1rem" }}>Introduce un producto para empezar</h3>
            <p className="empty-desc" style={{ marginBottom: 0 }}>
              Buscaremos el precio actual y te permitiremos crear una alerta.
            </p>
          </div>
        )}

        {!loading && results !== null && results.length === 0 && (
          <div className="empty-state" style={{ padding: "var(--space-xl)", background: "transparent", border: "none" }}>
            <div className="empty-icon" style={{ fontSize: "2rem" }}>🤷‍♂️</div>
            <h3 className="empty-title" style={{ fontSize: "1rem" }}>Sin resultados</h3>
            <p className="empty-desc" style={{ marginBottom: 0 }}>
              No hemos encontrado nada para "{query}". Intenta buscar de otra forma.
            </p>
          </div>
        )}

        {!loading && results !== null && results.length > 0 && (
          <div>
            <h3 style={{ marginBottom: "var(--space-lg)" }}>Resultados para "{query}"</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "var(--space-lg)" }}>
              {results.map((product) => (
                <div key={product.id} className="card" style={{ display: "flex", flexDirection: "column", padding: "1rem" }}>
                  <div style={{ position: "relative", height: "180px", borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: "1rem", background: "white", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
                    <img 
                      src={product.imageUrl || "https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=500&h=500&fit=crop"} 
                      alt={product.name} 
                      style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} 
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=500&h=500&fit=crop";
                      }}
                    />
                    <span className="badge" style={{ 
                        position: "absolute", 
                        top: "8px", 
                        right: "8px", 
                        background: product.platform === "amazon" ? "#F59E0B" : 
                                    product.platform === "aliexpress" ? "#E11D48" : 
                                    product.platform === "pccomponentes" ? "#1F2937" : "#8B5CF6", 
                        color: "#fff" 
                      }}>
                      {product.platform.charAt(0).toUpperCase() + product.platform.slice(1)}
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: "0.95rem", lineHeight: "1.4", flex: 1, marginBottom: "0.5rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {product.name}
                  </h4>
                  
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "1rem" }}>
                    <div>
                      <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary-light)" }}>
                        {product.price.toFixed(2)}€
                      </div>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", textDecoration: "line-through" }}>
                          {product.originalPrice.toFixed(2)}€
                        </div>
                      )}
                    </div>
                    {product.rating && (
                      <div style={{ fontSize: "0.85rem", color: "#FBBF24" }}>★ {product.rating}</div>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => handleTrack(product)}
                    className="btn btn-secondary" 
                    style={{ width: "100%" }}
                  >
                    📌 Empezar a seguir
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
