export class CheckoutOverviewPage {

    constructor(page) {
        this.page = page;
        this.orderItems = page.getByTestId("inventory-item");
        this.orderItemNames = page.getByTestId("inventory-item-name");
        this.subtotalLabel = page.getByTestId("subtotal-label");
        this.taxLabel = page.getByTestId("tax-label");
        this.totalLabel = page.getByTestId("total-label");
        this.finishButton = page.getByRole("button", { name: "Finish" });
        this.confirmationMessage = page.getByText("Thank you for your order!");

    }
}