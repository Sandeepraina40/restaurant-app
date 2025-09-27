import React from "react";

function Sidebar() {
  const sidebarStyle = {
    width: "300px",
    backgroundColor: "#1c1c1c",
    padding: "20px",
  };

  const logoStyle = {
    textAlign: "center",
    marginBottom: "20px",
  };

  const headingStyle = {
    fontWeight: "bold",
    margin: "5px 0",
  };

  const listStyle = {
    listStyle: "none",
    padding: 0,
    lineHeight: "2.8em",
  };

  return (
    <div style={sidebarStyle}>
      <div style={logoStyle}>
        <img
          src="/images/Logo.png"
          alt="Logo"
          style={{ width: "100px", borderRadius: "50%",height:"100px" }}
        />
        <h3>Your Restaurant Menu</h3>
        <p style={{ color: "red" }}>Your Slogan</p>
      </div>

      <h4 style={headingStyle}>Quick Links</h4>
      <ul style={listStyle}>
        <li>1. Home</li>
        <li>2. Your Orders</li>
        <li>3. Wallet</li>
        <li>4. Profile</li>
        <li>5. Logout</li>
      </ul>

      <h4 style={headingStyle}>More About Us</h4>
      <ul style={listStyle}>
        <li>1. Our blog</li>
        <li>2. Upcoming Dishes</li>
        <li>3. Our Story</li>
        <li>4. Social Media Links</li>
      </ul>
    </div>
  );
}

export default Sidebar;
