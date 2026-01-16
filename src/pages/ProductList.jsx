import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchProducts } from "../redux/productActions";
import ProductItem from "../components/ProductItem";

const ProductList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading, error } = useSelector(state => state.products);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filtered = (products || [])
    .filter(p => p.title?.toLowerCase().includes(search.toLowerCase()))
    .filter(p => (category ? p.category === category : true));

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);

  if (loading) return <div className="container mt-5 text-center"><h3>Loading products...</h3></div>;
  if (error) return <div className="container mt-5 text-center text-danger"><h3>Error: {error}</h3></div>;

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-5 gap-4">
        <div>
          <h1 className="fw-black text-dark mb-1">Exclusive Collection</h1>
          <p className="text-muted mb-0">Discover premium products curated just for you</p>
        </div>
        <button 
          className="btn btn-success btn-lg px-4 py-2 fw-bold rounded-pill shadow-sm transition"
          onClick={() => navigate("/add")}
        >
          <i className="bi bi-plus-lg me-2"></i> List New Product
        </button>
      </div>

      <div className="bg-white p-4 rounded-4 shadow-sm mb-5 border border-light">
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label small fw-bold text-uppercase text-muted ms-1">Search Products</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0"><i className="bi bi-search text-success"></i></span>
              <input
                className="form-control bg-light border-0"
                placeholder="Type to search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-4">
            <label className="form-label small fw-bold text-uppercase text-muted ms-1">Sort by Performance</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0"><i className="bi bi-sort-down text-success"></i></span>
              <select className="form-select bg-light border-0" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="">Default Sorting</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="col-md-4">
            <label className="form-label small fw-bold text-uppercase text-muted ms-1">Category Filter</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0"><i className="bi bi-funnel text-success"></i></span>
              <select className="form-select bg-light border-0" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Furniture">Furniture</option>
                <option value="Clothing">Clothing</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="d-flex align-items-center mb-4">
        <div className="h4 fw-bold text-dark mb-0 me-3">Featured Results</div>
        <span className="badge bg-light text-success border border-success-subtle rounded-pill px-3">{filtered.length} Items</span>
        <hr className="flex-grow-1 ms-3 opacity-10" />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center mt-5 py-5 bg-light rounded-4 border border-success border-opacity-25 shadow-sm">
          <i className="bi bi-box-seam display-1 text-success opacity-50 mb-3"></i>
          <h4 className="fw-bold text-success">No products found</h4>
          <p className="text-muted mb-4">Try adjusting your search or add a new product to get started.</p>
          <button className="btn btn-success px-5 py-2 fw-bold shadow-sm transition" onClick={() => navigate("/add")}>
            Add First Product
          </button>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {filtered.map(p => (
            <div className="col" key={p.id}>
              <ProductItem product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
