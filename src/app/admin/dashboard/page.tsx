"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Logo } from "@/features/ui/components/Logo";
import { LogOut, Package, Folder, LayoutDashboard, PlusCircle, ArrowLeft } from "lucide-react";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { isAuthenticated, clearToken } = useAuthStore();

  // Proteção simples de rota cliente
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin/login");
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    clearToken();
    router.push("/admin/login");
  };

  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: "100vh",
        backgroundColor: "#0a0a0b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontFamily: "var(--font-sans)",
      }}>
        <p>Redirecionando para o login...</p>
      </div>
    );
  }

  const statCards = [
    { title: "Produtos Cadastrados", value: "24", icon: <Package size={24} color="#EA580C" /> },
    { title: "Categorias", value: "5", icon: <Folder size={24} color="#F59E0B" /> },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0a0a0b",
      color: "#fff",
      fontFamily: "var(--font-sans)",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Top Navbar */}
      <header style={{
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        backgroundColor: "#0d0d0f",
        padding: "1rem 2.5rem",
      }}>
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Logo height={44} />
            <span style={{
              fontSize: "0.875rem",
              fontWeight: 700,
              backgroundColor: "rgba(234, 88, 12, 0.15)",
              color: "#EA580C",
              padding: "4px 10px",
              borderRadius: "4px",
              letterSpacing: "0.05em",
            }}>PAINEL ADMIN</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            <button
              onClick={() => router.push("/catalogo")}
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(255, 255, 255, 0.6)",
                cursor: "pointer",
                fontSize: "0.875rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
              onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)"}
            >
              <ArrowLeft size={16} /> Ver Catálogo
            </button>

            <button
              onClick={handleLogout}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                color: "#EF4444",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                borderRadius: "6px",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
              }}
            >
              <LogOut size={16} /> Sair
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid Content */}
      <main style={{
        flex: 1,
        maxWidth: "1400px",
        width: "100%",
        margin: "0 auto",
        padding: "3rem 2.5rem",
      }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "8px", letterSpacing: "-0.02em" }}>
            Bem-vindo de volta!
          </h1>
          <p style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "0.9375rem" }}>
            Gerencie os produtos exibidos na vitrine e controle o estoque de fogos.
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          marginBottom: "3rem",
        }}>
          {statCards.map((stat, i) => (
            <div key={i} style={{
              background: "#0d0d0f",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: "12px",
              padding: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <div>
                <p style={{ color: "rgba(255, 255, 255, 0.4)", fontSize: "0.8125rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  {stat.title}
                </p>
                <p style={{ fontSize: "2rem", fontWeight: 800 }}>{stat.value}</p>
              </div>
              <div style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Action Panel placeholder */}
        <div style={{
          backgroundColor: "#0d0d0f",
          border: "1px solid rgba(255, 255, 255, 0.06)",
          borderRadius: "16px",
          padding: "3rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
        }}>
          <LayoutDashboard size={48} color="rgba(255, 255, 255, 0.2)" style={{ marginBottom: "1.25rem" }} />
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "8px" }}>Módulo de Gestão de Catálogo</h2>
          <p style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "0.875rem", maxWidth: "480px", marginBottom: "2rem", lineHeight: 1.6 }}>
            Este painel administrativo permitirá em breve o cadastro de novos produtos, upload de fotos e alteração de preços com sincronização em tempo real.
          </p>
          <button style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 24px",
            backgroundColor: "#EA580C",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            fontSize: "0.9375rem",
            fontWeight: 700,
            cursor: "not-allowed",
            opacity: 0.6,
            boxShadow: "0 4px 14px rgba(234, 88, 12, 0.3)",
          }}>
            <PlusCircle size={18} /> Novo Produto
          </button>
        </div>
      </main>
    </div>
  );
}
