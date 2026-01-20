# Reflection on Refactoring: From Procedural to Module Pattern

### 1. Challenges Faced During Refactoring
The primary challenge during refactoring was shifting my mindset from "doing things sequentially" to "organizing behavior." In the procedural version, I could simply declare a variable and modify it anywhere. When moving to the Module Pattern, I had to carefully decide which variables should remain private (like the `cart` array) and which functions should be exposed as public methods. Determining the correct scope using the Immediately Invoked Function Expression (IIFE) syntax required paying close attention to closure rules to ensure the state persisted between function calls.

### 2. How the Design Pattern Improved the Code
The Module Pattern significantly improved the code’s safety and organization.

* **Encapsulation:** In the procedural code, the `cart` array was a global variable. Any part of a larger application could accidentally overwrite it (e.g., `cart = []`). In the Module pattern, `cart` is private; it can only be modified by the specific methods I exposed (`addItem`, `removeItem`).
* **Namespace Management:** The procedural version polluted the global namespace with five different names (`cart`, `addItem`, etc.). The refactored version uses only one global name: `ShoppingCart`. This reduces the risk of naming collisions.

### 3. When to Choose a Design Pattern
I would choose a design pattern over procedural code whenever an application grows beyond a simple script. Procedural code is fine for quick prototypes or very small tasks (under 100 lines). However, as soon as a project involves multiple developers or complex state management (like a real e-commerce app), design patterns are essential. They provide a predictable structure, making the code easier to debug, test, and scale without breaking existing functionality.
