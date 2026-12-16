import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import type { Category, ProductPage, ProductSort } from "../types/api";
import { getCategories, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";

export default function HomePage() {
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
    }, 400);

    return () => clearTimeout(timer);
  }, [keyword, categoryId, sort, page]);

  const changeFilter = (fn: () => void) => {
    fn();
    setPage(1);
  };

  return (
    <>
      <SearchBar
        keyword={keyword}
        categoryId={categoryId}
        sort={sort}
        categories={categories}
        onKeywordChange={(v) => changeFilter(() => setKeyword(v))}
        onCategoryChange={(v) => changeFilter(() => setCategoryId(v))}
        onSortChange={(v) => changeFilter(() => setSort(v))}
      />
      {error && <p className="container status error">{error}</p>}
      {loading && !data && <p className="container status">Đang tải sản phẩm...</p>}
      {data && (
        <div className={loading ? "loading-fade" : ""}>
          <ProductList title="Sản phẩm" items={data.items} />
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </div>
      )}
    </>
  );
}