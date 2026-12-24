import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";

export default function Header() {
  const { count } = useCart();
const { user, logout } = useAuth();  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Melaine Shopping - MelShop, trang chủ">
          Mel<span>Shop</span>
          <i>.</i>
        </Link>
        <nav className="nav" aria-label="Điều hướng chính">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          {user && <NavLink to="/my-orders">Đơn của tôi</NavLink>}
{user?.role === "admin" && <NavLink to="/admin/products">Quản trị</NavLink>}
{user ? (
  <>
    <span className="hello">Chào, {user.fullName}</span>
    <button className="logout-btn" onClick={logout}>Đăng xuất</button>
  </>
) : (
  <NavLink to="/login">Đăng nhập</NavLink>
)}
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
