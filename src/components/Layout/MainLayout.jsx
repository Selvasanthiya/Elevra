// import React from 'react'
// import Header from './Header'
// import Sidebar from './Sidebar'

// export default function MainLayout({ userData, activePage, onNavigate, onLogout, children }){
//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
//       <Header userData={userData} onNavigate={onNavigate} onLogout={onLogout} />
//       <div style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
//         {activePage !== 'Settings' && <Sidebar activePage={activePage} onNavigate={onNavigate} />}
//         <main style={{ flexGrow: 1 }}>{children}</main>
//       </div>
//     </div>
//   )
// }
import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function MainLayout({
  userData,
  activePage,
  onNavigate,
  onLogout,
  children,
}) {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    backgroundColor: "#F9FAFB",
    fontFamily: "Inter, system-ui, sans-serif",
  };

  const contentWrapperStyle = {
    display: "flex",
    flexGrow: 1,
    gap: "1rem",
    padding: "1.25rem",
    transition: "all 0.3s ease",
  };

  const mainContentStyle = {
    flexGrow: 1,
    background: "#FFFFFF",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    padding: "1.5rem",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  const sidebarContainerStyle = {
    transition: "all 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      {/* Header Section */}
      <Header userData={userData} onNavigate={onNavigate} onLogout={onLogout} />

      {/* Main Section */}
      <div style={contentWrapperStyle}>
        {/* Sidebar (hidden in Settings page) */}
        {activePage !== "Settings" && (
          <div
            style={sidebarContainerStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Sidebar activePage={activePage} onNavigate={onNavigate} />
          </div>
        )}

        {/* Main Content Area */}
        <main
          style={mainContentStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
          }}
        >
          {children}
        </main>
      </div>

      {/* Footer (optional aesthetic touch) */}
      <footer
        style={{
          textAlign: "center",
          padding: "0.8rem",
          color: "#6B7280",
          fontSize: "0.85rem",
          borderTop: "1px solid #E5E7EB",
          backgroundColor: "#FFF",
          marginTop: "auto",
        }}
      >
        © {new Date().getFullYear()} Elevra · Crafted with 💜 by Santhiya
      </footer>
    </div>
  );
}
