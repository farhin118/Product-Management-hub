import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { addProduct, updateProduct } from "../redux/productActions";

const ProductForm = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const existingProduct = useSelector(state => 
    state.products.products.find(p => p.id === id)
  );

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    image: ""
  });

  useEffect(() => {
    if (isEditMode && existingProduct) {
      setProduct({
        title: existingProduct.title,
        price: existingProduct.price,
        category: existingProduct.category,
        image: existingProduct.image
      });
    }
  }, [isEditMode, existingProduct]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product.title || !product.price || !product.category) {
      alert("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      const productData = {
        title: product.title.trim(),
        price: Number(product.price),
        category: product.category,
        image: product.image.trim() || `https://dummyimage.com/300x200/cccccc/000000&text=${encodeURIComponent(product.title)}`
      };

      if (isEditMode) {
        await dispatch(updateProduct({ id, productData })).unwrap();
      } else {
        await dispatch(addProduct(productData)).unwrap();
      }
      navigate("/products");
    } catch (err) {
      console.error("Add Product Error:", err);
      const isNetworkError = err.message === "Network Error" || !err.response;
      
      const errorMessage = isNetworkError 
        ? "Network Error: Cannot connect to server." 
        : (err.response?.data?.message || err.message);

      alert(
        `❌ Error adding product: ${errorMessage}\n\n` +
        `Please ensure:\n` +
        `1. RESTART your React terminal (Press Ctrl+C and run 'npm run dev' again).\n` +
        `2. Ensure 'npm run server' is running in a SECOND terminal.\n` +
        `3. Check if 127.0.0.1:3001 is accessible in your browser.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-5 py-4">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border border-success border-2 rounded-4 overflow-hidden">
            <div className="card-header bg-success bg-opacity-10 border-0 pt-4 pb-0">
              <h2 className="text-center mb-0 fw-bold text-success">{isEditMode ? "Edit Product" : "Add New Product"}</h2>
              <p className="text-center text-muted mt-2 small">{isEditMode ? "Modify product details below" : "Fill in the details to list a new item"}</p>
            </div>
            <div className="card-body p-4 p-md-5">
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label fw-bold text-secondary small text-uppercase tracking-wider">Product Title *</label>
                  <input
                    required
                    className="form-control form-control-lg bg-light border-0 shadow-sm focus-ring focus-ring-success"
                    style={{ fontSize: "1rem" }}
                    placeholder="e.g. Premium Wireless Headphones"
                    value={product.title}
                    onChange={e => setProduct({ ...product, title: e.target.value })}
                  />
                </div>
                
                <div className="row mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-bold text-secondary small text-uppercase tracking-wider">Price (₹) *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0 text-success fw-bold">₹</span>
                      <input
                        required
                        type="number"
                        className="form-control form-control-lg bg-light border-0 shadow-sm focus-ring focus-ring-success"
                        style={{ fontSize: "1rem" }}
                        placeholder="0.00"
                        value={product.price}
                        onChange={e => setProduct({ ...product, price: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="col-md-6 mt-4 mt-md-0">
                    <label className="form-label fw-bold text-secondary small text-uppercase tracking-wider">Category *</label>
                    <select 
                      required
                      className="form-select form-select-lg bg-light border-0 shadow-sm focus-ring focus-ring-success"
                      style={{ fontSize: "1rem" }}
                      value={product.category}
                      onChange={e => setProduct({ ...product, category: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Furniture">Furniture</option>
                      <option value="Clothing">Clothing</option>
                    </select>
                  </div>
                </div>

                <div className="mb-5">
                  <label className="form-label fw-bold text-secondary small text-uppercase tracking-wider">Image URL (Optional)</label>
                  <input
                    className="form-control form-control-lg bg-light border-0 shadow-sm focus-ring focus-ring-success"
                    style={{ fontSize: "1rem" }}
                    placeholder="https://example.com/image.jpg"
                    value={product.image}
                    onChange={e => setProduct({ ...product, image: e.target.value })}
                  />
                  <div className="form-text small opacity-75 mt-2">Leave blank to use a dynamic placeholder image</div>
                </div>

                <button 
                  disabled={isSubmitting}
                  className="btn btn-success btn-lg w-100 fw-bold py-3 shadow transition-all hover-up"
                  type="submit"
                  style={{ borderRadius: "12px", letterSpacing: "0.5px" }}
                >
                  {isSubmitting ? (
                    <><span className="spinner-border spinner-border-sm me-2"></span> Processing...</>
                  ) : (
                    <><i className={`bi ${isEditMode ? "bi-check-circle" : "bi-plus-circle"} me-2`}></i> {isEditMode ? "Save Changes" : "Create Product"}</>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
