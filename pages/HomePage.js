class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.productNames = page.getByTestId('product-name');
  }

  async goto() {
    await this.page.goto('/');
  }

  async searchFor(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }
}

module.exports = { HomePage };
