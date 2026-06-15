import React from 'react'

const Badge = ({children,variant="success"}) => {
    const types = {
        success: {background: "#dcfce7", color: "#166534"},
        warning:    { background: "#fee2e2", color: "#991b1b" },
        error:   { background: "#dbeafe", color: "#1e40af" },
        info:   { background: "#f3f4f6", color: "#374151" },
    }
  return (
     <span style={{
            ...types[variant],
            padding: "2px 8px",
            borderRadius: 9999,
            fontSize: 12,
            fontWeight: 500,
        }}>
            {children}
        </span>
  )
}

export default Badge
