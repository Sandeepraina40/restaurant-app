import React from "react";

function Header() {
  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  };

  const searchStyle = {
    padding: "8px",
    width: "300px",
    borderRadius: "5px",
    border: "none",
    outline: "none",
  };

  const buttonStyle = {
    padding: "8px 15px",
    marginLeft: "10px",
    backgroundColor: "red",
    border: "none",
    borderRadius: "5px",
    color: "#fff",
    cursor: "pointer",
  };

  return (
    <div style={headerStyle}>
      <input type="text" placeholder="Search Food Item" style={searchStyle} />
      <div>
        <button style={buttonStyle}>Signup</button>
        <button style={buttonStyle}>Login</button>
      </div>
    </div>
  );
}

export default Header;
