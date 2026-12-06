export class InventoryPage {
    
    constructor(page){
        this.page = page;
        this.productsHeading = page.getByTestId("title").filter({ hasText: "Products" });
        this.sortDropdown = page.getByTestId("product-sort-container");
        this.itemPrices = page.getByTestId("inventory-item-price");
        this.addBackpackToCartButton = page.getByTestId("add-to-cart-sauce-labs-backpack");
        this.cartBadge = page.getByTestId("shopping-cart-badge");
        this.cartLink = page.getByTestId("shopping-cart-link");
        this.xFooterLink = page.getByTestId("social-x");
        this.openMenuButton = page.getByRole("button", { name: "Open Menu" });
        this.logoutButton = page.getByRole("button", { name: "Logout" });
      
    }
}
