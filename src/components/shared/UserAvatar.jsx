// import React from 'react'
// export default function UserAvatar({ initials, color = '#818CF8', size = '2.25rem' }){
//   const fontSize = typeof size === 'string' && size.endsWith('rem') ? parseFloat(size) * 0.4 + 'rem' : '0.9rem'
//   return (
//     <div style={{ width: size, height: size, backgroundColor: color, borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '700', fontSize }}>
//       {initials}
//     </div>
//   )
// }







import React from "react";

export default function UserAvatar({
  initials,
  name = "",
  image = "",
  color = "#6366F1", // default indigo
  size = "2.5rem",
  showTooltip = true,
}) {
  const fontSize =
    typeof size === "string" && size.endsWith("rem")
      ? parseFloat(size) * 0.4 + "rem"
      : "0.9rem";

  const baseStyle = {
    width: size,
    height: size,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize,
    color: "#FFFFFF",
    background: `linear-gradient(135deg, ${color}, ${shadeColor(color, -20)})`,
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.25)",
    cursor: "pointer",
    overflow: "hidden",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  const hoverEffect = (e, scale) => {
    e.currentTarget.style.transform = `scale(${scale})`;
    e.currentTarget.style.boxShadow =
      scale === 1.05
        ? "0 4px 12px rgba(0,0,0,0.35)"
        : "0 2px 6px rgba(0,0,0,0.25)";
  };

  return (
    <div
      title={showTooltip ? name || initials : ""}
      style={baseStyle}
      onMouseEnter={(e) => hoverEffect(e, 1.05)}
      onMouseLeave={(e) => hoverEffect(e, 1)}
    >
      {image ? (
        <img
          src={image}
          alt={name || "User"}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      ) : (
        initials
      )}
    </div>
  );
}

// Helper function to darken/lighten a color for gradient
function shadeColor(color, percent) {
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = Math.min(255, Math.max(0, R + (R * percent) / 100));
  G = Math.min(255, Math.max(0, G + (G * percent) / 100));
  B = Math.min(255, Math.max(0, B + (B * percent) / 100));

  return (
    "#" +
    [R, G, B]
      .map((x) => {
        const hex = Math.round(x).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
  );
}
