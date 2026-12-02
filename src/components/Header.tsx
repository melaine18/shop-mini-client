type Props = {
  cartCount: number;
  onCartClick: () => void;
};

export default function Header({ cartCount, onCartClick }: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo" aria-label="ShopMini trang chủ">
          shop<span>mini</span>
          <i>.</i>
        </a>
        <nav className="nav" aria-label="Điều hướng chính">
          <a className="active" href="/">
            Trang chủ
          </a>
          <a href="#products">Sản phẩm</a>
          <a href="#footer">Liên hệ</a>
        </nav>
        <button
          className="cart-link"
          onClick={onCartClick}
          aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}
        >
          <span className="cart-icon" aria-hidden="true">
            🛍
          </span>
          <span className="cart-text">Giỏ hàng</span>
          <b>{cartCount}</b>
        </button>
      </div>
    </header>
  );
}
