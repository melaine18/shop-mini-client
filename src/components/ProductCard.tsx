import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const outOfStock = product.stock === 0;
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {outOfStock ? (
          <span className="badge-out">Hết hàng</span>
        ) : (
          <span className="stock-dot">Còn {product.stock}</span>
        )}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="product-action">
          <p className="product-price">{formatPrice(product.price)}</p>
          <button className="add-btn" disabled={outOfStock} onClick={() => onAdd(product)}>
            <span aria-hidden="true">＋</span>
            <span>{outOfStock ? "Hết hàng" : "Thêm"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
