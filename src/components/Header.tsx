import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="ShopMini trang chủ">
          shop<span>mini</span>
          <i>.</i>
        </Link>
        <nav className="nav" aria-label="Điều hướng chính">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
          <NavLink to="/cart">Giỏ hàng</NavLink>
        </nav>
        <Link
          to="/cart"
          className="cart-link"
          aria-label={`Giỏ hàng có ${count} sản phẩm`}
        >
          <span className="cart-icon" aria-hidden="true">
            🛍
          </span>
          <span className="cart-text">Giỏ hàng</span>
          <b>{count}</b>
        </Link>
      </div>
    </header>
  );
}
