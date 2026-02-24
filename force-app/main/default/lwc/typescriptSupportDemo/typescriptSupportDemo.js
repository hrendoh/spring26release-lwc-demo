import { LightningElement } from 'lwc';
export default class TypescriptSupportDemo extends LightningElement {
    greeting = 'World';
    buttonLabel = 'Submit';
    comboboxOptions = [
        { label: 'Alice', value: 'Alice' },
        { label: 'Bob', value: 'Bob' },
        { label: 'Tom', value: 'Tom' },
    ];
    handleClick(event) {
        const input = this.template.querySelector('lightning-input');
        if (input) {
            this.greeting = input.value || 'World';
        }
    }
    handleComboboxChange(event) {
        const combobox = event.target;
        this.greeting = combobox.value || 'World';
    }
}
