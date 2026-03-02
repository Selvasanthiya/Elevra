// import React, { useState } from 'react'
// import { Lock, CreditCard, Trash2, Mail, Bell, Shield, UserX } from 'lucide-react'

// const SettingsItem = ({ Icon, title, description, actionText, onClick }) => (
//   <div onClick={onClick} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1rem 0', borderBottom:'1px solid #F3F4F6', cursor:'pointer' }}>
//     <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
//       <Icon />
//       <div>
//         <div style={{ fontWeight:700 }}>{title}</div>
//         <div style={{ color:'#6B7280' }}>{description}</div>
//       </div>
//     </div>
//     <div style={{ color:'#4F46E5' }}>{actionText}</div>
//   </div>
// )

// export default function SettingsContent({ onLogout }){
//   const [activeCategory, setActiveCategory] = useState('Account')
//   const renderCategory = ()=>{
//     if(activeCategory==='Account'){
//       return <>
//         <SettingsItem Icon={Lock} title="Sign In & Security" description="Change email and password" actionText="Manage" onClick={()=>alert('Navigate')} />
//         <SettingsItem Icon={CreditCard} title="Payments" description="Manage subscription" actionText="View" onClick={()=>alert('Navigate')} />
//         <SettingsItem Icon={Trash2} title="Close account" description="Close your account" actionText="Close" onClick={()=>onLogout()} />
//       </>
//     }
//     if(activeCategory==='Privacy'){
//       return <>
//         <SettingsItem Icon={Lock} title="Profile Visibility" description="Control who sees your profile" actionText="Customize" onClick={()=>alert('Navigate')} />
//         <SettingsItem Icon={Shield} title="Data & Privacy" description="Manage data usage" actionText="Review" onClick={()=>alert('Navigate')} />
//         <SettingsItem Icon={UserX} title="Blocked" description="Manage blocked users" actionText="Manage" onClick={()=>alert('Navigate')} />
//       </>
//     }
//     return <>
//       <SettingsItem Icon={Mail} title="Email notifications" description="Manage email prefs" actionText="Edit" onClick={()=>alert('Navigate')} />
//       <SettingsItem Icon={Bell} title="Push notifications" description="Manage push prefs" actionText="Edit" onClick={()=>alert('Navigate')} />
//     </>
//   }
//   return (
//     <div style={{ padding:'1rem' }}>
//       <div style={{ display:'flex', gap:'1rem' }}>
//         <div style={{ width:'220px' }}>
//           {['Account','Privacy','Communications'].map(c=>(
//             <button key={c} onClick={()=>setActiveCategory(c)} style={{ display:'block', width:'100%', padding:'0.6rem', marginBottom:'0.5rem', borderRadius:'8px', background: activeCategory===c ? '#E0E7FF' : 'transparent', border:'none' }}>{c}</button>
//           ))}
//         </div>
//         <div style={{ flexGrow:1, background:'#fff', padding:'1rem', borderRadius:'8px' }}>
//           <h3>{activeCategory} Settings</h3>
//           {renderCategory()}
//         </div>
//       </div>
//     </div>
//   )
// }

import React, { useState } from "react";
import {
  Lock,
  CreditCard,
  Trash2,
  Mail,
  Bell,
  Shield,
  UserX,
  User,
  Globe,
  KeyRound,
  Database,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";

const SettingItem = ({ Icon, title, description, actionText, onClick, darkMode }) => (
  <div
    onClick={onClick}
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 0.8rem",
      borderBottom: `1px solid ${darkMode ? "#374151" : "#E5E7EB"}`,
      borderRadius: "8px",
      cursor: "pointer",
      backgroundColor: darkMode ? "#1F2937" : "transparent",
      transition: "background 0.3s ease",
    }}
    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = darkMode ? "#374151" : "#F9FAFB")}
    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = darkMode ? "#1F2937" : "transparent")}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <Icon color="#6366F1" />
      <div>
        <div
          style={{
            fontWeight: 600,
            color: darkMode ? "#F3F4F6" : "#111827",
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: darkMode ? "#9CA3AF" : "#6B7280",
            fontSize: "0.9rem",
          }}
        >
          {description}
        </div>
      </div>
    </div>
    <div
      style={{
        color: darkMode ? "#A5B4FC" : "#4F46E5",
        fontWeight: 500,
      }}
    >
      {actionText}
    </div>
  </div>
);

export default function SettingsPage({ onLogout }) {
  const [activeCategory, setActiveCategory] = useState("Account");
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  const containerStyle = {
    minHeight: "100vh",
    padding: "1rem",
    backgroundColor: darkMode ? "#111827" : "#F3F4F6",
    color: darkMode ? "#F3F4F6" : "#111827",
    transition: "all 0.3s ease",
  };

  const cardStyle = {
    maxWidth: "1100px",
    margin: "auto",
    backgroundColor: darkMode ? "#1F2937" : "#FFFFFF",
    borderRadius: "16px",
    boxShadow: darkMode
      ? "0 2px 10px rgba(0,0,0,0.4)"
      : "0 2px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
  };

  const sidebarStyle = {
    flex: "0 0 240px",
    borderRight: `1px solid ${darkMode ? "#374151" : "#E5E7EB"}`,
    backgroundColor: darkMode ? "#111827" : "#F9FAFB",
    padding: "1rem",
  };

  const buttonStyle = (active) => ({
    display: "block",
    width: "100%",
    textAlign: "left",
    padding: "0.6rem 0.8rem",
    marginBottom: "0.5rem",
    borderRadius: "8px",
    fontWeight: 500,
    border: "none",
    cursor: "pointer",
    backgroundColor: active
      ? darkMode
        ? "#4338CA"
        : "#E0E7FF"
      : "transparent",
    color: active
      ? darkMode
        ? "#FFFFFF"
        : "#4338CA"
      : darkMode
      ? "#D1D5DB"
      : "#374151",
  });

  const contentStyle = {
    flexGrow: 1,
    padding: "1.5rem",
  };

  const categories = ["Account", "Privacy", "Security", "Notifications"];

  const renderCategory = () => {
    switch (activeCategory) {
      case "Account":
        return (
          <>
            <SettingItem
              Icon={User}
              title="Profile Info"
              description="Edit your profile information"
              actionText="Edit"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Profile Info")}
            />
            <SettingItem
              Icon={Lock}
              title="Sign-In & Security"
              description="Change password or enable 2FA"
              actionText="Manage"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Security")}
            />
            <SettingItem
              Icon={CreditCard}
              title="Payments"
              description="Manage your subscriptions and billing"
              actionText="View"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Payments")}
            />
            <SettingItem
              Icon={Trash2}
              title="Close Account"
              description="Permanently delete your account"
              actionText="Close"
              darkMode={darkMode}
              onClick={onLogout}
            />
          </>
        );

      case "Privacy":
        return (
          <>
            <SettingItem
              Icon={Shield}
              title="Data & Privacy"
              description="Control how your data is used"
              actionText="Review"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Data & Privacy")}
            />
            <SettingItem
              Icon={UserX}
              title="Blocked Users"
              description="Manage your blocked list"
              actionText="Manage"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Blocked Users")}
            />
            <SettingItem
              Icon={Globe}
              title="Profile Visibility"
              description="Choose who can see your profile"
              actionText="Customize"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Visibility")}
            />
          </>
        );

      case "Security":
        return (
          <>
            <SettingItem
              Icon={KeyRound}
              title="Password"
              description="Update your account password"
              actionText="Change"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Password Change")}
            />
            <SettingItem
              Icon={Database}
              title="Backup Data"
              description="Download a backup of your data"
              actionText="Download"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Backup")}
            />
            <SettingItem
              Icon={LogOut}
              title="Sign Out"
              description="Logout from your account"
              actionText="Logout"
              darkMode={darkMode}
              onClick={onLogout}
            />
          </>
        );

      case "Notifications":
        return (
          <>
            <SettingItem
              Icon={Mail}
              title="Email Notifications"
              description="Manage your email preferences"
              actionText="Edit"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Email Settings")}
            />
            <SettingItem
              Icon={Bell}
              title="Push Notifications"
              description="Customize push alerts and updates"
              actionText="Edit"
              darkMode={darkMode}
              onClick={() => alert("Navigate to Push Settings")}
            />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* Sidebar */}
        <div style={sidebarStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <h2 style={{ fontSize: "1.1rem", fontWeight: 600 }}>Settings</h2>
            <button
              onClick={toggleTheme}
              style={{
                border: "none",
                borderRadius: "50%",
                padding: "0.4rem",
                cursor: "pointer",
                backgroundColor: darkMode ? "#374151" : "#E5E7EB",
              }}
            >
              {darkMode ? (
                <Sun color="#FACC15" size={18} />
              ) : (
                <Moon color="#6366F1" size={18} />
              )}
            </button>
          </div>

          {categories.map((c) => (
            <button
              key={c}
              style={buttonStyle(activeCategory === c)}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div style={contentStyle}>
          <h3 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "1rem" }}>
            {activeCategory} Settings
          </h3>
          {renderCategory()}
        </div>
      </div>
    </div>
  );
}
