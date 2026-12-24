import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container about-page">
      <div className="about-hero">
        <span className="eyebrow">Về Melaine Shopping</span>
        <h1>
          Chọn nhanh.
          <br />
          <span>Mua thật dễ.</span>
        </h1>
        <p>
          Melaine Shopping (MelShop) là cửa hàng demo với trải nghiệm mua sắm gọn gàng, tiện lợi và
          được xây dựng bằng React + TypeScript.
        </p>
        <Link className="primary-link" to="/">
          Khám phá sản phẩm
        </Link>
      </div>
      <div className="about-grid">
        <article>
          <span>01</span>
          <h2>Sản phẩm chọn lọc</h2>
          <p>
            Mỗi món đồ đều được sắp xếp rõ ràng theo danh mục và mức giá.
          </p>
        </article>
        <article>
          <span>02</span>
          <h2>Trải nghiệm mượt mà</h2>
          <p>
            Tìm kiếm, lọc và quản lý giỏ hàng nhanh chóng trên mọi thiết bị.
          </p>
        </article>
        <article>
          <span>03</span>
          <h2>Giá trị thực tế</h2>
          <p>
            Dự án phục vụ mục đích học tập Công nghệ lập trình hiện đại.
          </p>
        </article>
      </div>
    </div>
  );
}
