import { api, LightningElement } from "lwc";

export default class ShowAlertAction extends LightningElement {
    @api message;
    @api title;

    @api
    async invoke() {
        // eslint-disable-next-line no-alert
        window.alert(
            (this.title || "Alert") + "\n\n" + (this.message || "No message provided")
        );
    }
}
