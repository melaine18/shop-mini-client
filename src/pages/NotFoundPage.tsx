import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="container page-message not-found">
      <span className="error-code">404</span>
      <span className="section-kicker">Trang không tồn tại</span>
      <h1>Oops! Bạn đã đi lạc rồi.</h1>
      <p>Trang bạn cần tìm không còn ở đây hoặc đã được thay đổi.</p>
      <Link className="primary-link" to="/">
        ← Về trang chủ
      </Link>
    </div>
  );
}
