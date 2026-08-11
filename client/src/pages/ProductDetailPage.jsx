import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { getProductById, deleteProduct } from '../services/productService';
import { API_ORIGIN } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    getProductById(id).then(setProduct).finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteProduct(id);
      showToast('Product deleted successfully', 'success');
      navigate('/products');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete product', 'error');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <LoadingSpinner fullPage label="Loading product" />;
  if (!product) return <p>Product not found.</p>;

  return (
    <div>
      <Link to="/products">&larr; Back to Products</Link>
      <div className="detail-layout">
        <img
          className="detail-image"
          src={product.image ? `${API_ORIGIN}/uploads/${product.image}` : 'https://placehold.co/400x400/EFE3D0/6B4A34?text=%F0%9F%A5%90'}
          alt={product.name}
        />
        <div>
          <div className="page-header" style={{ marginBottom: 12 }}>
            <h1>{product.name}</h1>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" onClick={() => navigate(`/products/${id}/edit`)}>Edit</button>
              <button className="btn btn-danger" onClick={() => setConfirmingDelete(true)}>Delete</button>
            </div>
          </div>

          {product.isLowStock && (
            <div className="low-stock-banner">⚠ This product is low on stock.</div>
          )}

          <p>{product.description || 'No description provided.'}</p>

          <dl className="detail-list">
            <div><dt>Category</dt><dd>{product.category}</dd></div>
            <div><dt>Supplier</dt><dd><Link to={`/suppliers/${product.supplier?.id}`}>{product.supplier?.companyName}</Link></dd></div>
            <div><dt>Price</dt><dd>${Number(product.price).toFixed(2)}</dd></div>
            <div><dt>Quantity</dt><dd>{product.quantity}</dd></div>
            <div><dt>Created</dt><dd>{new Date(product.createdAt).toLocaleDateString()}</dd></div>
            <div><dt>Last Updated</dt><dd>{new Date(product.updatedAt).toLocaleDateString()}</dd></div>
          </dl>
        </div>
      </div>

      {confirmingDelete && (
        <ConfirmDeleteModal
          itemLabel={product.name}
          onCancel={() => setConfirmingDelete(false)}
          onConfirm={handleDelete}
          isDeleting={deleting}
        />
      )}
    </div>
  );
}
