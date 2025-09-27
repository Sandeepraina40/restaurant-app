export async function getMenu() {
  try {
    let res = await fetch("/food.json"); // fetching from public folder
    let data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching menu:", error);
    throw error;
  }
}

// takeOrder()
export function takeOrder(menu) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomItems = [];
      for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * menu.length);
        randomItems.push(menu[randomIndex]);
      }
      resolve({ burgers: randomItems });
    }, 2500);
  });
}

// orderPrep()
export function orderPrep() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

// payOrder()
export function payOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

// thankyouFnc()
export function thankyouFnc() {
  alert("Thank you for eating with us today! 🍽️");
}