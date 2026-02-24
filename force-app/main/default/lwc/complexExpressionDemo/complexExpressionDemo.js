import { LightningElement, track } from "lwc";

export default class ComplexExpressionDemo extends LightningElement {
  isLoggedIn = true;

  @track quantity = 0;

  toggleLogin() {
    this.isLoggedIn = !this.isLoggedIn;
  }
}
