import { LightningElement, track } from "lwc";

export default class DynamicEventListenerDemo extends LightningElement {
  @track message = "";

  get childEventHandlers() {
    return {
      loaded: this.handleLoaded,
      action: this.handleAction,
    };
  }

  handleLoaded = (event) => {
    const { name, age } = event.detail;
    this.message = `Child loaded: ${name} (age ${age})`;
  };

  handleAction = (event) => {
    const { name, age } = event.detail;
    this.message = `Hello, ${name}! You are ${age} years old.`;
  };
}
