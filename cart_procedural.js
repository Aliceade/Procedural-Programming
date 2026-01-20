// 1. Global Variable
let cart = [];

// 2. Function to add items
function addItem(itemName, quantity, price) {
  // Check if item already exists to update quantity (optional logic, but good for UX)
  const existingItem = cart.find(item => item.name === itemName);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      name: itemName,
      quantity: quantity,
      price: price
    });
  }
  console.log(`${quantity} ${itemName}(s) added to cart.`);
}

// 3. Function to remove an item by name
function removeItem(itemName) {
  const initialLength = cart.length;
  cart = cart.filter(item => item.name !== itemName);
  
  if (cart.length < initialLength) {
    console.log(`${itemName} removed from cart.`);
  } else {
    console.log(`${itemName} not found in cart.`);
  }
}

// 4. Function to clear the cart
function clearCart() {
  cart = [];
  console.log("Cart cleared.");
}

// 5. Function to view cart and total
function viewCart() {
  console.log("\n--- Your Cart ---");
  if (cart.length === 0) {
    console.log("Your cart is empty.");
    return;
  }

  let total = 0;
  cart.forEach(item => {
    const itemTotal = item.quantity * item.price;
    total += itemTotal;
    console.log(`${item.name} (x${item.quantity}) - ${itemTotal.toFixed(2)} TND`);
  });
  
  console.log(`Total: ${total.toFixed(2)} TND`);
  console.log("-----------------\n");
}

// --- TESTING THE CODE ---
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();

removeItem("Apple");
viewCart();

clearCart();
viewCart();