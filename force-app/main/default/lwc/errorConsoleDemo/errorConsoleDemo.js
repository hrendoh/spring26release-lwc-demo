import { LightningElement } from "lwc";

export default class ErrorConsoleDemo extends LightningElement {
  throwTypeError() {
    const obj = undefined;
    // eslint-disable-next-line no-unused-expressions
    obj.property;
  }

  throwReferenceError() {
    // eslint-disable-next-line no-undef
    undeclaredVariable.doSomething();
  }

  throwCustomError() {
    throw new Error("This is a custom error thrown intentionally for demo purposes.");
  }
}
