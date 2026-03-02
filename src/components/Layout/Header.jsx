// import React from 'react'
// import UserAvatar from '../shared/UserAvatar'
// import { Settings, Bell } from 'lucide-react'

// export default function Header({ userData, onNavigate, onLogout }){
//   return (
//     <header style={{ backgroundColor: '#fff', borderBottom: '1px solid #E5E7EB', padding: '0.75rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//       <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }} onClick={() => onNavigate('Feed')}>
//         <div style={{ backgroundColor: '#4F46E5', color: '#fff', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontWeight: '800' }}>Elevra</div>
//       </div>
//       <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
//         <button onClick={() => onNavigate('Settings')} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><Settings /></button>
//         <button onClick={() => alert('Notifications')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative' }}><Bell /></button>
//         <div style={{ cursor: 'pointer' }} onClick={() => onNavigate('Profile')}>
//           <UserAvatar initials={userData.name.split(' ').map(n=>n[0]).join('').toUpperCase()} />
//         </div>
//         <button onClick={onLogout} style={{ marginLeft: '0.5rem', background: '#EF4444', color: '#fff', border: 'none', padding: '0.35rem 0.6rem', borderRadius: '6px' }}>Logout</button>
//       </div>
//     </header>
//   )
// }






import React from "react";
import UserAvatar from "../shared/UserAvatar";
import { Settings, Bell } from "lucide-react";

export default function Header({ userData, onNavigate, onLogout }) {
  const initials = userData?.name
    ? userData.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  const iconButtonStyle = {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0.4rem",
    borderRadius: "50%",
    transition: "background 0.2s ease, transform 0.2s ease",
  };

  const iconHover = (e, scale) => {
    e.currentTarget.style.background =
      scale === 1.1 ? "rgba(99,102,241,0.1)" : "transparent";
    e.currentTarget.style.transform = `scale(${scale})`;
  };

  return (
    <header
      style={{
        backgroundColor: "#fff",
        borderBottom: "1px solid #E5E7EB",
        padding: "0.75rem 1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Left: Brand */}
      <div
        onClick={() => onNavigate("Feed")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          cursor: "pointer",
          transition: "opacity 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = 0.8)}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = 1)}
      >
        <div
          style={{
            backgroundColor: "#4F46E5",
            color: "#fff",
            padding: "0.3rem 0.6rem",
            borderRadius: "0.4rem",
            fontWeight: 800,
            fontSize: "1rem",
            letterSpacing: "0.5px",
          }}
        >
          Elevra
        </div>
      </div>

      {/* Right: Icons + Avatar + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {/* Settings */}
        <button
          onClick={() => onNavigate("Settings")}
          onMouseEnter={(e) => iconHover(e, 1.1)}
          onMouseLeave={(e) => iconHover(e, 1)}
          title="Settings"
          style={iconButtonStyle}
        >
          <Settings color="#4F46E5" size={20} />
        </button>

        {/* Notifications */}
        <button
          onClick={() => alert("Notifications")}
          onMouseEnter={(e) => iconHover(e, 1.1)}
          onMouseLeave={(e) => iconHover(e, 1)}
          title="Notifications"
          style={iconButtonStyle}
        >
          <Bell color="#4F46E5" size={20} />
          {/* Notification Badge */}
          <span
            style={{
              position: "absolute",
              top: "6px",
              right: "6px",
              width: "8px",
              height: "8px",
              backgroundColor: "#EF4444",
              borderRadius: "50%",
            }}
          ></span>
        </button>

        {/* Avatar */}
        <div
          onClick={() => onNavigate("Profile")}
          title="View Profile"
          style={{
            cursor: "pointer",
            transition: "transform 0.2s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          <UserAvatar initials={initials} color="#4F46E5" size="2.2rem" />
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          style={{
            marginLeft: "0.5rem",
            background: "#EF4444",
            color: "#fff",
            border: "none",
            padding: "0.4rem 0.75rem",
            borderRadius: "6px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "background 0.2s ease, transform 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#DC2626";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#EF4444";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
