const ShoppingCart = (function() {
  // --- PRIVATE VARIABLES (Not accessible from outside) ---
  let cart = [];

  // --- PRIVATE HELPER FUNCTIONS (Optional) ---
  function calculateTotal() {
    return cart.reduce((total, item) => total + (item.quantity * item.price), 0);
  }

  // --- PUBLIC API (The methods we expose to the world) ---
  return {
    addItem: function(itemName, quantity, price) {
      const existingItem = cart.find(item => item.name === itemName);
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({ name: itemName, quantity, price });
      }
      console.log(`${quantity} ${itemName}(s) added.`);
    },

    removeItem: function(itemName) {
      const index = cart.findIndex(item => item.name === itemName);
      if (index > -1) {
        cart.splice(index, 1);
        console.log(`${itemName} removed.`);
      } else {
        console.log(`${itemName} not found.`);
      }
    },

    clearCart: function() {
      cart = [];
      console.log("Cart cleared.");
    },

    viewCart: function() {
      console.log("\n--- Shopping Cart (Module) ---");
      if (cart.length === 0) {
        console.log("Cart is empty.");
        return;
      }

      cart.forEach(item => {
        console.log(`${item.name} (x${item.quantity}) - ${(item.quantity * item.price).toFixed(2)} TND`);
      });

      console.log(`Total: ${calculateTotal().toFixed(2)} TND`);
      console.log("------------------------------\n");
    }
  };
})();

// --- TESTING THE REFACTORED CODE ---
// Note: We now access methods through the 'ShoppingCart' object.
ShoppingCart.addItem("Apple", 2, 1.5);
ShoppingCart.addItem("Orange", 3, 2.0);
ShoppingCart.viewCart();

ShoppingCart.removeItem("Apple");
ShoppingCart.viewCart();

// Demonstration of protection:
// trying to access 'cart' directly will fail or return undefined
console.log("Trying to access private cart variable:", ShoppingCart.cart); // undefined