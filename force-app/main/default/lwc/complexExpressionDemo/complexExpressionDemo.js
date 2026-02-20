import { LightningElement, track } from "lwc";

export default class ComplexExpressionDemo extends LightningElement {
  // Ternary operator demo
  isLoggedIn = true;

  // Optional chaining demo
  user = {
    profile: {
      settings: {
        theme: "dark",
      },
    },
  };

  userWithoutTheme = {
    profile: {
      settings: {},
    },
  };

  // Array methods demo
  items = [
    { id: 1, name: "Laptop", inStock: true },
    { id: 2, name: "Phone", inStock: false },
    { id: 3, name: "Tablet", inStock: true },
    { id: 4, name: "Monitor", inStock: true },
    { id: 5, name: "Keyboard", inStock: false },
  ];

  // Inline event handler demo
  @track quantity = 0;

  toggleLogin() {
    this.isLoggedIn = !this.isLoggedIn;
  }
}
