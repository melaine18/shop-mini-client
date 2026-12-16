import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img
          src={product.image || "https://placehold.co/400x300?text=ShopMini"}
          alt={product.name}
        />
        {outOfStock ? (
          <span className="badge-out">Hết hàng</span>
        ) : (
          <span className="stock-dot">Còn {product.stock}</span>
        )}
      </Link>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <div className="product-action">
          <p className="product-price">{formatPrice(product.price)}</p>
          <button
            className="add-btn"
            disabled={outOfStock}
            onClick={() => add(product)}
            aria-label={`Thêm ${product.name} vào giỏ hàng`}
          >
            <span aria-hidden="true">＋</span>
            <span>{outOfStock ? "Hết hàng" : "Thêm giỏ hàng"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
