import { LightningElement, LightningHTMLElement } from 'lwc';
import LightningInput from 'lightning/input';
import LightningButton from 'lightning/button';
import LightningCombobox from 'lightning/combobox';

export default class TypescriptSupportDemo extends LightningElement {
    greeting = 'World';
    buttonLabel = 'Submit';

    comboboxOptions = [
        { label: 'Alice', value: 'Alice' },
        { label: 'Bob', value: 'Bob' },
        { label: 'Tom', value: 'Tom' },
    ];

    handleClick(event: CustomEvent) {
        const input = this.template.querySelector('lightning-input') as LightningHTMLElement<LightningInput> | null;
        if (input) {
            this.greeting = input.value || 'World';
        }
    }

    handleComboboxChange(event: Event): void {
        const combobox = event.target as LightningCombobox;
        this.greeting = combobox.value || 'World';
    }
}
