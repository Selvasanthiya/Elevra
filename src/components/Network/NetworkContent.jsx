// import React, { useState } from 'react'
// import UserAvatar from '../shared/UserAvatar'

// export default function NetworkContent({ userData }) {
//   // Suggested people data
//   const peopleYouMayKnow = [
//     {
//       name: 'Aarav Mehta',
//       role: 'Frontend Developer at Infosys',
//       mutual: 4,
//       bio: 'Loves building scalable web apps with React.',
//     },
//     {
//       name: 'Sneha Reddy',
//       role: 'Data Analyst at Accenture',
//       mutual: 6,
//       bio: 'Passionate about turning data into insights.',
//     },
//     {
//       name: 'Karan Patel',
//       role: 'UI/UX Designer at Zoho',
//       mutual: 3,
//       bio: 'Design thinker with a love for minimal interfaces.',
//     },
//     {
//       name: 'Divya Sharma',
//       role: 'Full Stack Developer at TCS',
//       mutual: 5,
//       bio: 'MERN stack developer creating impactful solutions.',
//     },
//     {
//       name: 'Rohan Verma',
//       role: 'AI/ML Engineer at Wipro',
//       mutual: 2,
//       bio: 'Exploring deep learning and automation.',
//     },
//   ]

//   // Track connection status
//   const [connections, setConnections] = useState({})

//   const handleConnect = (name) => {
//     setConnections((prev) => ({ ...prev, [name]: true }))
//   }

//   return (
//     <div
//       style={{
//         padding: '2rem',
//         background: '#f3f2ef',
//         minHeight: '100vh',
//         fontFamily: 'Segoe UI, sans-serif',
//       }}
//     >
//       {/* Header Section */}
//       <div
//         style={{
//           background: '#fff',
//           padding: '1.2rem 1.5rem',
//           borderRadius: '10px',
//           boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
//           marginBottom: '1.5rem',
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//         }}
//       >
//         <div>
//           <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#111827' }}>
//             Your Network
//           </h2>
//           <p style={{ color: '#4B5563', margin: '0.2rem 0 0' }}>
//             Connections: {userData.connections}
//           </p>
//         </div>
//         <button
//           style={{
//             background: '#0A66C2',
//             color: '#fff',
//             border: 'none',
//             padding: '0.5rem 1rem',
//             borderRadius: '25px',
//             cursor: 'pointer',
//             fontWeight: '600',
//           }}
//           onMouseEnter={(e) => (e.target.style.background = '#004182')}
//           onMouseLeave={(e) => (e.target.style.background = '#0A66C2')}
//         >
//           Manage my network
//         </button>
//       </div>

//       {/* People You May Know Section */}
//       <h3
//         style={{
//           marginBottom: '1rem',
//           color: '#111827',
//           fontWeight: '600',
//           fontSize: '1.2rem',
//         }}
//       >
//         People You May Know
//       </h3>

//       <div
//         style={{
//           display: 'flex',
//           flexWrap: 'wrap',
//           gap: '1.5rem',
//           justifyContent: 'flex-start',
//         }}
//       >
//         {peopleYouMayKnow.map((person, i) => {
//           const isPending = connections[person.name]

//           return (
//             <div
//               key={i}
//               style={{
//                 background: '#fff',
//                 width: '280px',
//                 borderRadius: '10px',
//                 boxShadow: '0 3px 8px rgba(0,0,0,0.08)',
//                 textAlign: 'center',
//                 padding: '1.5rem 1rem',
//                 transition: 'transform 0.25s ease, box-shadow 0.25s ease',
//                 cursor: 'pointer',
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = 'translateY(-5px)'
//                 e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.12)'
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = 'translateY(0)'
//                 e.currentTarget.style.boxShadow = '0 3px 8px rgba(0,0,0,0.08)'
//               }}
//             >
//               <div style={{ display: 'flex', justifyContent: 'center' }}>
//                 <UserAvatar initials={person.name.charAt(0)} />
//               </div>
//               <h3
//                 style={{
//                   margin: '0.8rem 0 0.2rem',
//                   color: '#111827',
//                   fontSize: '1.1rem',
//                 }}
//               >
//                 {person.name}
//               </h3>
//               <p style={{ color: '#4B5563', fontSize: '0.9rem', margin: 0 }}>
//                 {person.role}
//               </p>
//               <p style={{ color: '#6B7280', fontSize: '0.85rem', marginTop: '0.6rem' }}>
//                 {person.mutual} mutual connections
//               </p>
//               <p
//                 style={{
//                   color: '#374151',
//                   fontSize: '0.85rem',
//                   margin: '0.4rem 0 0.8rem',
//                   fontStyle: 'italic',
//                 }}
//               >
//                 “{person.bio}”
//               </p>

//               {/* Connect / Pending Button */}
//               <button
//                 onClick={() => handleConnect(person.name)}
//                 disabled={isPending}
//                 style={{
//                   background: isPending ? '#E5E7EB' : '#0A66C2',
//                   color: isPending ? '#374151' : '#fff',
//                   border: 'none',
//                   padding: '0.5rem 1.2rem',
//                   borderRadius: '25px',
//                   cursor: isPending ? 'default' : 'pointer',
//                   fontWeight: '600',
//                   transition: 'all 0.25s ease',
//                 }}
//                 onMouseEnter={(e) => {
//                   if (!isPending) e.target.style.background = '#004182'
//                 }}
//                 onMouseLeave={(e) => {
//                   if (!isPending) e.target.style.background = '#0A66C2'
//                 }}
//               >
//                 {isPending ? 'Pending' : 'Connect'}
//               </button>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }



import React, { useState } from "react";
import UserAvatar from "../shared/UserAvatar";

export default function NetworkContent({ userData }) {
  // Static PYMK data (you can later replace with API)
  const peopleYouMayKnow = [
    {
      name: "Aarav Mehta",
      role: "Frontend Developer at Infosys",
      mutual: 4,
      bio: "Loves building scalable web apps with React.",
    },
    {
      name: "Sneha Reddy",
      role: "Data Analyst at Accenture",
      mutual: 6,
      bio: "Passionate about turning data into insights.",
    },
    {
      name: "Karan Patel",
      role: "UI/UX Designer at Zoho",
      mutual: 3,
      bio: "Design thinker with a love for minimal interfaces.",
    },
    {
      name: "Divya Sharma",
      role: "Full Stack Developer at TCS",
      mutual: 5,
      bio: "MERN stack developer creating impactful solutions.",
    },
    {
      name: "Rohan Verma",
      role: "AI/ML Engineer at Wipro",
      mutual: 2,
      bio: "Exploring deep learning and automation.",
    },
  ];

  // Store connection status (who you clicked)
  const [connections, setConnections] = useState({});

  const handleConnect = (name) => {
    setConnections((prev) => ({ ...prev, [name]: true }));
  };

  return (
    <div
      style={{
        padding: "2rem",
        background: "#f3f2ef",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#fff",
          padding: "1.2rem 1.5rem",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          marginBottom: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: "1.4rem", color: "#111827" }}>
            Your Network
          </h2>
          <p style={{ color: "#4B5563", margin: "0.2rem 0 0" }}>
            Connections: {userData.connections}
          </p>
        </div>

        <button
          style={{
            background: "#0A66C2",
            color: "#fff",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "25px",
            cursor: "pointer",
            fontWeight: "600",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#004182")}
          onMouseLeave={(e) => (e.target.style.background = "#0A66C2")}
        >
          Manage my network
        </button>
      </div>

      {/* PYMK Title */}
      <h3
        style={{
          marginBottom: "1rem",
          color: "#111827",
          fontWeight: "600",
          fontSize: "1.2rem",
        }}
      >
        People You May Know
      </h3>

      {/* Cards Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          justifyContent: "flex-start",
        }}
      >
        {peopleYouMayKnow.map((person, i) => {
          const isPending = connections[person.name];

          return (
            <div
              key={i}
              style={{
                background: "#fff",
                width: "280px",
                borderRadius: "10px",
                boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
                textAlign: "center",
                padding: "1.5rem 1rem",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 16px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 3px 8px rgba(0,0,0,0.08)";
              }}
            >
              {/* Avatar */}
              <div style={{ display: "flex", justifyContent: "center" }}>
                <UserAvatar initials={person.name.charAt(0)} />
              </div>

              {/* Name */}
              <h3
                style={{
                  margin: "0.8rem 0 0.2rem",
                  color: "#111827",
                  fontSize: "1.1rem",
                }}
              >
                {person.name}
              </h3>

              {/* Role */}
              <p
                style={{
                  color: "#4B5563",
                  fontSize: "0.9rem",
                  margin: 0,
                }}
              >
                {person.role}
              </p>

              {/* Mutual connections */}
              <p
                style={{
                  color: "#6B7280",
                  fontSize: "0.85rem",
                  marginTop: "0.6rem",
                }}
              >
                {person.mutual} mutual connections
              </p>

              {/* Bio */}
              <p
                style={{
                  color: "#374151",
                  fontSize: "0.85rem",
                  margin: "0.4rem 0 0.8rem",
                  fontStyle: "italic",
                }}
              >
                “{person.bio}”
              </p>

              {/* Connect Button */}
              <button
                onClick={() => handleConnect(person.name)}
                disabled={isPending}
                style={{
                  background: isPending ? "#E5E7EB" : "#0A66C2",
                  color: isPending ? "#374151" : "#fff",
                  border: "none",
                  padding: "0.5rem 1.2rem",
                  borderRadius: "25px",
                  cursor: isPending ? "default" : "pointer",
                  fontWeight: "600",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isPending) e.target.style.background = "#004182";
                }}
                onMouseLeave={(e) => {
                  if (!isPending) e.target.style.background = "#0A66C2";
                }}
              >
                {isPending ? "Pending" : "Connect"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
