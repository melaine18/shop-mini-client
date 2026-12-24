import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import type { Category, ProductPage, ProductSort } from "../types/api";
import { getCategories, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router";

export default function HomePage() {
  const { user } = useAuth();
  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState<ProductSort>("newest");
  const [page, setPage] = useState(1);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getProducts({
        keyword: keyword || undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
        sort,
        page,
        limit: 8,
      })
        .then((res) => {
          setData(res);
          setError("");
        })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setLoading(false));
    }, 350);

    return () => clearTimeout(timer);
  }, [keyword, categoryId, sort, page]);

  const changeFilter = (fn: () => void) => {
    fn();
    setPage(1);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Chào mừng đến Melaine Shopping</span>
            <h1>
              Mua sắm dễ dàng,
              <br />
              <span>chọn món yêu thích.</span>
            </h1>
            <p>
              Tìm kiếm sản phẩm, lọc theo danh mục và đặt hàng trong vài bước đơn
              giản.
            </p>
            <div className="hero-actions">
              <a className="hero-cta" href="#products">
                Khám phá sản phẩm <span aria-hidden="true">↓</span>
              </a>
              {user?.role === "admin" && (
                <Link className="hero-admin-cta" to="/admin/products">
                  Quản lý sản phẩm <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          </div>
          <div className="hero-badge" aria-hidden="true">
            <span>MELAINE</span>
            <strong>MelShop</strong>
            <small>Mỗi ngày</small>
          </div>
          <span
            className="hero-decoration hero-decoration-one"
            aria-hidden="true"
          />
          <span
            className="hero-decoration hero-decoration-two"
            aria-hidden="true"
          />
        </div>
      </section>

      <SearchBar
        keyword={keyword}
        categoryId={categoryId}
        sort={sort}
        categories={categories}
        onKeywordChange={(v) => changeFilter(() => setKeyword(v))}
        onCategoryChange={(v) => changeFilter(() => setCategoryId(v))}
        onSortChange={(v) => changeFilter(() => setSort(v))}
      />

      {error && (
        <div className="container api-alert" role="alert">
          <span aria-hidden="true">!</span>
          <div>
            <strong>Không tải được sản phẩm</strong>
            <p>{error}</p>
          </div>
        </div>
      )}
      {loading && !data && (
        <div className="container status status-card" role="status">
          <span className="loader" />
          Đang tải sản phẩm...
        </div>
      )}
      {data && (
        <div className={loading ? "loading-fade" : ""}>
          <ProductList title="Sản phẩm nổi bật" items={data.items} />
          {loading && (
            <p className="container refresh-status" role="status">
              Đang cập nhật danh sách…
            </p>
          )}
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={setPage}
          />
        </div>
      )}
    </>
  );
}