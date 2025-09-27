import './App.css';
import { useEffect, useState } from "react";
import {
  getMenu,
  takeOrder,
  orderPrep,
  payOrder,
  thankyouFnc,
} from "./services/resturantServices";

// Import components
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MenuCard from "./components/MenuCard";

function App() {
  const [menu, setMenu] = useState([]);

  async function startProcess() {
    const menuData = await getMenu();
    setMenu(menuData);

    const order = await takeOrder(menuData);
    console.log("Order taken:", order);

    const orderStatus = await orderPrep();
    console.log("Order prepared:", orderStatus);

    const payment = await payOrder();
    console.log("Payment done:", payment);

    if (payment.paid) {
      thankyouFnc();
    }
  }

  useEffect(() => {
    startProcess();
  }, []);

  // Layout styles
  const appStyle = {
    display: "flex",
    backgroundColor: "#111",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  };

  const contentStyle = {
    flex: 1,
    padding: "10px",
  };

  const menuGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
  };

  return (
    <div style={appStyle}>
      {/* Sidebar stays fixed */}
      <Sidebar />

      {/* Right Side */}
      <div style={contentStyle}>
        <Header />
        <Banner />

        <h2 style={{ marginBottom: "10px" }}>Menu</h2>
        <div style={menuGrid}>
          {menu.map((item) => (
            <MenuCard key={item.id} name={item.name} price={`₹${item.price}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
