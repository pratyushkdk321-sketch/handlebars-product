import { useEffect, useMemo, useState } from "react";
import Handlebars from "handlebars";

// Register the custom helper before the component renders.
Handlebars.registerHelper("formatCurrency", (price) => {
  const amount = Number(price);
  return Number.isFinite(amount)
    ? `$${amount.toFixed(2)}`
    : "$0.00";
});

const productTemplate = Handlebars.compile(`
  <section class="product-card">
    <div class="product-image-wrap">
      <img
        class="product-image"
        src="{{thumbnail}}"
        alt="{{title}}"
      />
      <span class="discount-badge">{{discountPercentage}}% OFF</span>
    </div>

    <div class="product-content">
      <p class="eyebrow">FEATURED PRODUCT</p>
      <h2 class="product-title">{{title}}</h2>
      <p class="description">{{description}}</p>

      <div class="price-row">
        <span class="price">{{formatCurrency price}}</span>
        <span class="discount-copy">{{discountPercentage}}% discount</span>
      </div>

      <div class="tag-section">
        <h3>Product tags</h3>
        <div class="tags">
          {{#each tags}}
            <span class="tag {{#if @first}}first-tag{{/if}}">{{this}}</span>
          {{/each}}
        </div>
      </div>
    </div>
  </section>
`);

export default function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://dummyjson.com/products/1", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load the product.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, []);

  // Handlebars is only invoked once valid product data exists.
  const renderedHtml = useMemo(() => {
    if (!product) return "";
    return productTemplate(product);
  }, [product]);

  if (loading) {
    return (
      <main className="page-shell">
        <div className="status-card">
          <div className="spinner" />
          <h1>Loading product…</h1>
          <p>Fetching product details from DummyJSON.</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-shell">
        <div className="status-card error-card">
          <h1>Could not load product</h1>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try again</button>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page-shell">
        <div className="status-card">
          <h1>No product data available</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <header className="page-header">
        <span className="course-label">REACT + HANDLEBARS</span>
        <h1>Product showcase</h1>
        <p>A single product fetched from the DummyJSON API.</p>
      </header>

      <div
        className="product-output"
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />

      <footer className="page-footer">
        Data source: <a href="https://dummyjson.com/products/1" target="_blank" rel="noreferrer">dummyjson.com/products/1</a>
      </footer>
    </main>
  );
}