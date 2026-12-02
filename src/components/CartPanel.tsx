import type { CartItem } from "../utils/cart";
import { calcTotal } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClose: () => void;
};

export default function CartPanel({ items, onChangeQuantity, onRemove, onClose }: Props) {
  return (
    <aside className="cart-panel">
      <div className="cart-head">
        <div>
          <span className="cart-kicker">Đơn hàng của bạn</span>
          <h2>Giỏ hàng</h2>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Đóng giỏ hàng">
          ×
        </button>
      </div>

      <div className="cart-content">
        {items.length === 0 ? (
          <div className="cart-empty">
            <span>🛍️</span>
            <h3>Giỏ hàng đang trống</h3>
            <p>Hãy chọn một vài món bạn thích nhé.</p>
          </div>
        ) : (
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <img src={product.image} alt="" />
                <div className="cart-item-info">
                  <strong>{product.name}</strong>
                  <p>{formatPrice(product.price)}</p>
                  <div className="qty">
                    <button
                      onClick={() => onChangeQuantity(product.id, quantity - 1)}
                      aria-label="Giảm số lượng"
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      onClick={() => onChangeQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      aria-label="Tăng số lượng"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => onRemove(product.id)}
                  aria-label={`Xóa ${product.name}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          <span>Tạm tính</span>
          <strong>{formatPrice(calcTotal(items))}</strong>
        </div>
        <button className="checkout-btn" disabled={items.length === 0}>
          Thanh toán
        </button>
      </div>
    </aside>
  );
}
