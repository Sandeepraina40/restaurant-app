import React from "react";

function MenuCard({ name, price }) {
  const cardStyle = {
    backgroundColor: "#1e1e1e",
    padding: "15px",
    borderRadius: "8px",
    textAlign: "center",
  };

  const imgStyle = {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "10px",
  };

  const buttonStyle = {
    marginTop: "5px",
    padding: "5px 10px",
    backgroundColor: "#333",
    border: "none",
    borderRadius: "5px",
    color: "#fff",
    cursor: "pointer",
  };

  return (
    <div style={cardStyle}>
      <img
        src="/images/Burger.png"
        alt={name}
        style={imgStyle}
      />
      <h4>{name}</h4>
      <p>{price}</p>
      <button style={buttonStyle}>+</button>
    </div>
  );
}

export default MenuCard;
