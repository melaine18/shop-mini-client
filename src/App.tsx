import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { filterProducts, getCategories } from "./utils/product";
import type { SortOrder } from "./utils/product";
import { addToCart, countItems, removeFromCart, updateQuantity } from "./utils/cart";
import type { CartItem } from "./utils/cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [showCart, setShowCart] = useState(false);
  const visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setShowCart(true);
  };

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  return (
    <div className="app-shell">
      <Header cartCount={countItems(cart)} onCartClick={() => setShowCart(!showCart)} />

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">Bộ sưu tập mới</span>
              <h1>Đồ dùng tốt,<br /><span>giá luôn vừa túi.</span></h1>
              <p>Khám phá những sản phẩm được chọn lọc cho cuộc sống hàng ngày.</p>
            </div>
            <div className="hero-badge" aria-hidden="true">
              <span>Ưu đãi</span>
              <strong>-25%</strong>
              <small>tuần này</small>
            </div>
          </div>
        </section>

        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          categories={getCategories(products)}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />

        <ProductList title="Sản phẩm nổi bật" items={visibleProducts} onAdd={handleAdd} />
      </main>

      {showCart && (
        <div className="cart-overlay" onMouseDown={(e) => {
          if (e.target === e.currentTarget) setShowCart(false);
        }}>
          <CartPanel
            items={cart}
            onChangeQuantity={handleChangeQuantity}
            onRemove={handleRemove}
            onClose={() => setShowCart(false)}
          />
        </div>
      )}
      <Footer />
    </div>
  );
}

export default App;
