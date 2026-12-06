export class CheckoutInformationPage {

    constructor(page) {
        this.page = page;
        this.firstNameInput = page.getByPlaceholder("First Name");
        this.lastNameInput = page.getByPlaceholder("Last Name");
        this.zipCodeInput = page.getByPlaceholder("Zip/Postal Code");
        this.continueButton = page.getByTestId("continue");
        this.errorMessage = page.getByTestId("error");
    }

    async submitCheckoutInformation(firstName, lastName, zipCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.zipCodeInput.fill(zipCode);
        await this.continueButton.click();
    }
}