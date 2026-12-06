export class CartPage {
    
    constructor(page){
        this.page = page;
        this.cartItems = page.getByTestId("inventory-item")
        this.cartItemNames = this.cartItems.getByTestId("inventory-item-name");
        this.removeBackpackButton = page.getByTestId("remove-sauce-labs-backpack");
        this.cartBadge = page.getByTestId("shopping-cart-badge");
        this.checkoutButton = page.getByRole("button", { name: "Checkout" });
    }
}