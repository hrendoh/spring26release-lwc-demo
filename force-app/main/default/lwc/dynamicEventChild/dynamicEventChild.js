import { LightningElement, api } from "lwc";

export default class DynamicEventChild extends LightningElement {
  @api name;
  @api age;

  connectedCallback() {
    this.dispatchEvent(
      new CustomEvent("loaded", {
        detail: { name: this.name, age: this.age },
      })
    );
  }

  handleGreet() {
    this.dispatchEvent(
      new CustomEvent("action", {
        detail: { name: this.name, age: this.age },
      })
    );
  }
}
