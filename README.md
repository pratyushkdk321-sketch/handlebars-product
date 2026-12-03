# Handlebars Product Card (React + Vite)

## Open in WebStorm
1. Extract `handlebars-product.zip`.
2. Open the extracted `handlebars-product` folder in WebStorm.
3. Open the built-in Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Assignment requirements
- Fetches one product from `https://dummyjson.com/products/1`.
- Registers `formatCurrency` with `Handlebars.registerHelper` before React renders.
- Formats the price to two decimal places (for this product: `$549.00`).
- Iterates through `tags` using `{{#each tags}}`.
- Applies `first-tag` only when Handlebars `@first` is true.
- Shows loading and error states, and does not compile the template until product data exists.
- Displays the product image using the API's `thumbnail` field.

The product image is loaded from the API response, so an internet connection is required while running the project.
