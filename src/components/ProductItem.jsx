import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteProduct } from "../redux/productActions";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden product-card transition-all">
      <div className="position-relative overflow-hidden bg-light">
        <img 
          src={product.image || `https://dummyimage.com/300x200/cccccc/000000&text=${encodeURIComponent(product.title || "Product")}`} 
          className="card-img-top p-3 product-image" 
          alt={product.title}
          style={{ height: "240px", objectFit: "contain", transition: "transform 0.5s ease" }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://placehold.co/300x200/cccccc/000000?text=${encodeURIComponent(product.title || "Product")}`;
          }}
        />
        <div className="position-absolute top-0 start-0 p-3">
          <span className="badge bg-success shadow-sm px-3 py-2 rounded-pill fw-bold">
            {product.category}
          </span>
        </div>
        <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient-dark-transparent">
          <span className="text-white small fw-bold">
            <i className="bi bi-truck me-1"></i> Free Delivery
          </span>
        </div>
      </div>
      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title fw-bold text-dark text-truncate mb-0" style={{ maxWidth: "80%" }}>{product.title}</h5>
          <div className="text-warning small">
            <i className="bi bi-star-fill"></i>
            <span className="text-muted ms-1 fw-bold">4.5</span>
          </div>
        </div>
        
        <p className="text-muted small mb-3">Premium quality guaranteed</p>
        
        <div className="d-flex align-items-center justify-content-between mt-auto">
          <div>
            <span className="text-muted small text-decoration-line-through me-2">₹{Math.round(product.price * 1.2)}</span>
            <p className="card-text fw-bold text-success fs-3 mb-0">₹{product.price}</p>
          </div>
          <div className="d-flex gap-2">
            <button 
              className="btn btn-outline-success btn-sm rounded-3 px-3 fw-bold"
              onClick={() => navigate(`/edit/${product.id}`)}
            >
              <i className="bi bi-pencil-square"></i>
            </button>
            <button
              className="btn btn-danger btn-sm rounded-3 px-3 shadow-sm"
              onClick={() => dispatch(deleteProduct(product.id))}
            >
              <i className="bi bi-trash-fill"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
