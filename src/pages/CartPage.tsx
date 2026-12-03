import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0)
    return (
      <div className="container page-message">
        <div className="message-icon">🛍</div>
        <span className="section-kicker">Giỏ hàng</span>
        <h1>Giỏ hàng đang trống</h1>
        <p>Hãy chọn một vài món bạn yêu thích.</p>
        <Link className="primary-link" to="/">
          Tiếp tục mua sắm
        </Link>
      </div>
    );

  return (
    <div className="container cart-page">
      <div className="cart-page-heading">
        <div>
          <span className="section-kicker">Đơn hàng của bạn</span>
          <h1>Giỏ hàng</h1>
        </div>
        <button className="clear-cart" onClick={clear}>
          Xóa tất cả
        </button>
      </div>
      <div className="cart-layout">
        <div className="cart-table-wrap">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Đơn giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map(({ product, quantity }) => (
                <tr key={product.id}>
                  <td>
                    <Link className="cart-product" to={`/products/${product.id}`}>
                      <img src={product.image} alt="" />
                      <strong>{product.name}</strong>
                    </Link>
                  </td>
                  <td>{formatPrice(product.price)}</td>
                  <td>
                    <div className="qty">
                      <button onClick={() => changeQuantity(product.id, quantity - 1)}>
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        onClick={() => changeQuantity(product.id, quantity + 1)}
                        disabled={quantity >= product.stock}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="line-total">{formatPrice(product.price * quantity)}</td>
                  <td>
                    <button
                      className="remove-btn"
                      onClick={() => remove(product.id)}
                      aria-label="Xóa sản phẩm"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside className="cart-summary">
          <span className="summary-kicker">Tóm tắt đơn hàng</span>
          <h2>Tổng thanh toán</h2>
          <div>
            <span>Tạm tính</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <div>
            <span>Phí giao hàng</span>
            <strong>Miễn phí</strong>
          </div>
          <hr />
          <div className="summary-total">
            <span>Tổng cộng</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button className="checkout-btn" disabled>
            Đặt hàng
          </button>
        </aside>
      </div>
    </div>
  );
}
