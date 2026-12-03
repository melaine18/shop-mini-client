import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
};

export default function ProductList({ title, items }: Props) {
  return (
    <section id="products" className="container products-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Dành cho bạn</span>
          <h2 className="section-title">{title}</h2>
        </div>
        <small>{items.length} sản phẩm</small>
      </div>
      {items.length === 0 ? (
        <div className="empty-state">
          <span>⌕</span>
          <h3>Không tìm thấy sản phẩm</h3>
          <p>Hãy thử từ khóa hoặc danh mục khác.</p>
        </div>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
