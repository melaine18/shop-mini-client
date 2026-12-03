import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const visible = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Bộ sưu tập mới</span>
            <h1>
              Đồ dùng tốt,
              <br />
              <span>giá luôn vừa túi.</span>
            </h1>
            <p>
              Khám phá những sản phẩm được chọn lọc cho cuộc sống hàng ngày.
            </p>
          </div>
          <div className="hero-badge" aria-hidden="true">
            <span>Ưu đãi</span>
            <strong>-25%</strong>
            <small>tuần này</small>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="container status status-card">
          <span className="loader" />
          Đang tải sản phẩm...
        </div>
      ) : error ? (
        <div className="container status status-card error">
          <strong>Không thể tải dữ liệu</strong>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <SearchBar
            keyword={keyword}
            category={category}
            sort={sort}
            categories={getCategories(products)}
            onKeywordChange={setKeyword}
            onCategoryChange={setCategory}
            onSortChange={setSort}
          />
          <ProductList title="Sản phẩm nổi bật" items={visible} />
        </>
      )}
    </>
  );
}
