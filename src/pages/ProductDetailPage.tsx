import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import { getErrorMessage } from "../services/api";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setProduct(null);
    getProductById(Number(id))
      .then((p) => {
        setProduct(p);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="container status status-card">
        <span className="loader" />
        Đang tải sản phẩm...
      </div>
    );
  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sản phẩm"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="container detail-page">
      <Link className="back-link" to="/">
        ← Tiếp tục mua sắm
      </Link>
      <div className="detail-card">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
          {product.stock === 0 && <span className="badge-out">Hết hàng</span>}
        </div>
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <div className="stock-line">
            <span className={product.stock > 0 ? "in-stock" : "out-stock"} />
            {product.stock > 0
              ? `Còn ${product.stock} sản phẩm`
              : "Tạm hết hàng"}
          </div>
          {product.stock > 0 ? (
            <div className="detail-actions">
              <div className="quantity-box">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                >
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Math.max(
                        1,
                        Math.min(product.stock, Number(e.target.value))
                      )
                    )
                  }
                />
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>
              <button className="buy-btn" onClick={handleBuy}>
                Thêm vào giỏ hàng <span>→</span>
              </button>
            </div>
          ) : (
            <button className="buy-btn" disabled>
              Hết hàng
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
