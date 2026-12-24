import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import type { Product } from "../../data/products";
import type { Category } from "../../types/api";
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProducts,
} from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";

const EMPTY: ProductInput = {
  name: "",
  price: 0,
  stock: 0,
  categoryId: 0,
  image: "",
  description: "",
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductInput>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = () => {
    setLoading(true);
    getProducts({ limit: 50 })
      .then((res) => setProducts(res.items))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  const resetForm = () => {
    setForm(EMPTY);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);
    try {
      await createProduct(form);
      setMessage("Đã thêm sản phẩm");
      resetForm();
      setShowAddModal(false);
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const closeAddModal = () => {
    if (saving) return;
    setShowAddModal(false);
    setError("");
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Xóa "${p.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteProduct(p.id);
      setMessage("Đã xóa sản phẩm");
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container">
      <header className="admin-products-heading">
        <div>
          <span className="section-kicker">QUẢN LÝ CỬA HÀNG</span>
          <h1>Quản trị sản phẩm</h1>
          <p>Thêm mới, cập nhật và quản lý hàng hóa trong cửa hàng.</p>
        </div>
        <button
          className="admin-add-button"
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setError("");
            setShowAddModal(true);
          }}
        >
          <span aria-hidden="true">＋</span> Thêm sản phẩm
        </button>
      </header>

      {message && <p className="admin-product-message" role="status">{message}</p>}

      {showAddModal && (
        <div className="admin-modal-backdrop" onMouseDown={closeAddModal}>
          <section
            className="admin-add-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-product-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <header className="admin-add-modal-heading">
              <div>
                <span className="section-kicker">KHO SẢN PHẨM</span>
                <h2 id="add-product-title">Thêm sản phẩm mới</h2>
                <p>Nhập thông tin mặt hàng để đăng bán trong cửa hàng.</p>
              </div>
              <button className="admin-modal-close" type="button" onClick={closeAddModal} aria-label="Đóng cửa sổ" disabled={saving}>×</button>
            </header>

            <form className="admin-add-form" onSubmit={handleSubmit}>
              <label>
                Tên sản phẩm
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={180}
                  autoFocus
                  required
                />
              </label>
              <div className="admin-add-form-row">
                <label>
                  Giá bán (VNĐ)
                  <input
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    required
                  />
                </label>
                <label>
                  Tồn kho
                  <input
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                    required
                  />
                </label>
                <label>
                  Danh mục
                  <select
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })}
                    required
                  >
                    <option value={0} disabled>Chọn danh mục</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Link ảnh (không bắt buộc)
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://..."
                />
              </label>
              <label>
                Mô tả sản phẩm
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </label>

              {error && <p className="error" role="alert">{error}</p>}

              <footer className="admin-add-modal-actions">
                <button className="admin-modal-cancel" type="button" onClick={closeAddModal} disabled={saving}>Hủy</button>
                <button className="admin-add-button" type="submit" disabled={saving}>
                  {saving ? "Đang thêm..." : "Thêm sản phẩm"}
                </button>
              </footer>
            </form>
          </section>
        </div>
      )}

      {loading ? (
        <p className="status">Đang tải danh sách...</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Tồn kho</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{formatPrice(p.price)}</td>
                <td>{p.stock}</td>
                <td className="admin-actions">
                  <Link className="admin-edit-link" to={`/admin/products/${p.id}/edit`}>Sửa</Link>
                  <button type="button" onClick={() => handleDelete(p)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}