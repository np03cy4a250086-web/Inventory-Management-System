import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { getSupplierById, deleteSupplier } from '../services/supplierService';
import { API_ORIGIN } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function SupplierDetailPage() {
  const { id } = useParams();
  const [supplier, setSupplier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    getSupplierById(id)
      .then(setSupplier)
      .catch(() => showToast('Failed to load supplier', 'error'))
      .finally(() => setLoading(false));
  }, [id, showToast]);

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteSupplier(id);
      showToast('Supplier deleted successfully', 'success');
      navigate('/suppliers');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete supplier', 'error');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <LoadingSpinner fullPage label="Loading supplier" />;
  if (!supplier) return <p>Supplier not found.</p>;

  const products = supplier.products || [];

  return (
    <div>
      <Link to="/suppliers">&larr; Back to Suppliers</Link>

      <div className="page-header" style={{ marginTop: 12 }}>
        <h1>{supplier.companyName}</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={() => navigate(`/suppliers/${id}/edit`)}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={() => setConfirmingDelete(true)}>
            Delete
          </button>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 560 }}>
        <dl className="detail-list">
          <div>
            <dt>Contact Person</dt>
            <dd>{supplier.contactPerson}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{supplier.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{supplier.phone}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>{supplier.address || '—'}</dd>
          </div>
        </dl>
      </div>

      <h2 style={{ marginTop: 32 }}>Products supplied by this supplier</h2>
      {products.length === 0 ? (
        <EmptyState
          title="No products yet"
          message="This supplier doesn't have any bakery products linked to it yet."
          actionLabel="Add a Product"
          onAction={() => navigate('/products/new')}
        />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className={p.quantity < 5 ? 'low-stock-row' : ''}
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/products/${p.id}`)}
                >
                  <td>
                    <img
                      className="table-thumb"
                      src={
                        p.image
                          ? `${API_ORIGIN}/uploads/${p.image}`
                          : 'https://placehold.co/60x60/EFE3D0/6B4A34?text=%F0%9F%A5%90'
                      }
                      alt=""
                    />
                  </td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td>{p.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {confirmingDelete && (
        <ConfirmDeleteModal
          itemLabel={supplier.companyName}
          onCancel={() => setConfirmingDelete(false)}
          onConfirm={handleDelete}
          isDeleting={deleting}
        />
      )}
    </div>
  );
}
