import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getOrderById } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import type { Order } from "../types/api";
import { formatPrice } from "../utils/format";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getOrderById(Number(id))
      .then((data) => {
        setOrder(data);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải thông tin đơn hàng...</p>;

  if (error || !order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy đơn hàng"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="container order-success">
      <h2>Đặt hàng thành công · Mã đơn #{order.id}</h2>
      <div className="order-info">
        <p><strong>Người nhận:</strong> {order.customerName}</p>
        <p><strong>Số điện thoại:</strong> {order.phone}</p>
        <p><strong>Địa chỉ:</strong> {order.address}</p>
        <p><strong>Trạng thái:</strong> {order.status}</p>
        <p><strong>Ngày đặt:</strong> {new Date(order.createdAt).toLocaleString("vi-VN")}</p>
      </div>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Đơn giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.productId}>
              <td>{item.name}</td>
              <td>{formatPrice(item.unitPrice)}</td>
              <td>{item.quantity}</td>
              <td>{formatPrice(item.unitPrice * item.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="order-total">
        Tổng cộng: <strong>{formatPrice(order.total)}</strong>
      </p>
      <Link to="/" className="btn">← Tiếp tục mua sắm</Link>
    </div>
  );
}