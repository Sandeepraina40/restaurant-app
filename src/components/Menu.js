import React from "react";
import MenuCard from "./MenuCard";

function Menu() {
  const menuStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
  };

  // Fake burger data
  const burgers = [
    { id: 1, name: "Burger", price: "$5.99/-" },
    { id: 2, name: "Burger", price: "$5.99/-" },
    { id: 3, name: "Burger", price: "$5.99/-" },
    { id: 4, name: "Burger", price: "$5.99/-" },
    { id: 5, name: "Burger", price: "$5.99/-" },
    { id: 6, name: "Burger", price: "$5.99/-" },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: "10px" }}>Menu</h2>
      <div style={menuStyle}>
        {burgers.map((burger) => (
          <MenuCard key={burger.id} name={burger.name} price={burger.price} />
        ))}
      </div>
    </div>
  );
}

export default Menu;
