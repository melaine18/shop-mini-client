import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Category } from "../../types/api";
import {
  getCategories,
  getProductById,
  updateProduct,
} from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { getErrorMessage } from "../../services/api";

const EMPTY_PRODUCT: ProductInput = {
  name: "",
  price: 0,
  stock: 0,
  categoryId: 0,
  image: "",
  description: "",
};

export default function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = Number(id);
  const [form, setForm] = useState<ProductInput>(EMPTY_PRODUCT);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!Number.isInteger(productId) || productId < 1) return;

    let cancelled = false;
    Promise.all([getProductById(productId), getCategories()])
      .then(([product, productCategories]) => {
        if (cancelled) return;
        setForm({
          name: product.name,
          price: product.price,
          stock: product.stock,
          categoryId: product.categoryId ?? 0,
          image: product.image || "",
          description: product.description || "",
        });
        setCategories(productCategories);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [productId]);

  const setField = <K extends keyof ProductInput>(key: K, value: ProductInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await updateProduct(productId, form);
      navigate("/admin/products", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (!Number.isInteger(productId) || productId < 1) {
    return (
      <div className="container admin-edit-page">
        <div className="admin-edit-card">
          <p className="error" role="alert">Mã sản phẩm không hợp lệ.</p>
          <Link className="btn-secondary" to="/admin/products">Quay lại danh sách</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="container admin-edit-page"><p className="status">Đang tải thông tin sản phẩm...</p></div>;
  }

  if (error && !form.name) {
    return (
      <div className="container admin-edit-page">
        <div className="admin-edit-card">
          <p className="error" role="alert">{error}</p>
          <Link className="btn-secondary" to="/admin/products">Quay lại danh sách</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container admin-edit-page">
      <header className="admin-edit-heading">
        <div>
          <span className="section-kicker">QUẢN LÝ CỬA HÀNG</span>
          <h1>Chỉnh sửa sản phẩm</h1>
          <p>Cập nhật thông tin và tồn kho của mặt hàng #{productId}.</p>
        </div>
        <Link className="btn-secondary" to="/admin/products">← Danh sách sản phẩm</Link>
      </header>

      <form className="form admin-edit-card" onSubmit={handleSubmit}>
        <label>
          Tên sản phẩm
          <input
            value={form.name}
            onChange={(event) => setField("name", event.target.value)}
            maxLength={180}
            required
          />
        </label>

        <div className="admin-edit-row">
          <label>
            Giá bán (VNĐ)
            <input
              type="number"
              min={0}
              step="1"
              value={form.price}
              onChange={(event) => setField("price", Number(event.target.value))}
              required
            />
          </label>
          <label>
            Số lượng tồn kho
            <input
              type="number"
              min={0}
              step="1"
              value={form.stock}
              onChange={(event) => setField("stock", Number(event.target.value))}
              required
            />
          </label>
          <label>
            Danh mục
            <select
              value={form.categoryId}
              onChange={(event) => setField("categoryId", Number(event.target.value))}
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
          Đường dẫn hình ảnh
          <input
            type="url"
            value={form.image}
            onChange={(event) => setField("image", event.target.value)}
            placeholder="https://..."
          />
        </label>

        {form.image && (
          <div className="admin-edit-preview">
            <img src={form.image} alt={`Ảnh xem trước: ${form.name}`} />
            <span>Xem trước hình ảnh</span>
          </div>
        )}

        <label>
          Mô tả sản phẩm
          <textarea
            rows={5}
            value={form.description}
            onChange={(event) => setField("description", event.target.value)}
          />
        </label>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="admin-edit-actions">
          <Link className="btn-secondary" to="/admin/products">Hủy</Link>
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      </form>
    </div>
  );
}