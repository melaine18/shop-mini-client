import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-wrap">
      <div className="search-bar">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            type="text"
            placeholder="Tìm sản phẩm bạn yêu thích..."
            value={props.keyword}
            onChange={(e) => props.onKeywordChange(e.target.value)}
          />
        </label>
        <select
          value={props.category}
          onChange={(e) => props.onCategoryChange(e.target.value)}
          aria-label="Danh mục"
        >
          <option value="">Tất cả danh mục</option>
          {props.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
          aria-label="Sắp xếp"
        >
          <option value="">Sắp xếp mặc định</option>
          <option value="asc">Giá tăng dần</option>
          <option value="desc">Giá giảm dần</option>
        </select>
      </div>
    </div>
  );
}
