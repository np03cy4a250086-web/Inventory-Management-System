import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { getProducts, deleteProduct } from '../services/productService';
import { getSuppliers } from '../services/supplierService';
import { API_ORIGIN } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ProductsListPage() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [order, setOrder] = useState('ASC');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts({ search, supplierId: supplierFilter, sortBy, order });
      setProducts(data);
    } catch {
      showToast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, supplierFilter, sortBy, order, showToast]);

  useEffect(() => { loadProducts(); }, [loadProducts]);
  useEffect(() => { getSuppliers().then(setSuppliers).catch(() => {}); }, []);

  function toggleSort(field) {
    if (sortBy === field) {
      setOrder((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'));
    } else {
      setSortBy(field);
      setOrder('ASC');
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteProduct(pendingDelete.id);
      showToast('Product deleted successfully', 'success');
      setPendingDelete(null);
      loadProducts();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete product', 'error');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Bakery Products</h1>
          <p>Manage your bakery's product catalog.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/products/new')}>+ Add Product</button>
      </div>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by product name…" />
        <select className="form-select" style={{ maxWidth: 220 }} value={supplierFilter} onChange={(e) => setSupplierFilter(e.target.value)}>
          <option value="">All suppliers</option>
          {suppliers.map((s) => <option key={s.id} value={s.id}>{s.companyName}</option>)}
        </select>
      </div>

      {loading ? (
        <LoadingSpinner fullPage label="Loading products" />
      ) : products.length === 0 ? (
        <EmptyState
          title="No Bakery Products"
          message="There are currently no bakery products in your inventory."
          actionLabel="Add Your First Product"
          onAction={() => navigate('/products/new')}
        />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th></th>
                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('name')}>Name {sortBy === 'name' ? (order === 'ASC' ? '↑' : '↓') : ''}</th>
                <th>Category</th>
                <th>Supplier</th>
                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('price')}>Price {sortBy === 'price' ? (order === 'ASC' ? '↑' : '↓') : ''}</th>
                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('quantity')}>Quantity {sortBy === 'quantity' ? (order === 'ASC' ? '↑' : '↓') : ''}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className={p.isLowStock ? 'low-stock-row' : ''}>
                  <td>
                    <img
                      className="table-thumb"
                      src={p.image ? `${API_ORIGIN}/uploads/${p.image}` : 'https://placehold.co/60x60/EFE3D0/6B4A34?text=%F0%9F%A5%90'}
                      alt=""
                    />
                  </td>
                  <td>
                    {p.name}
                    {p.isLowStock && <span className="badge badge-low-stock" style={{ marginLeft: 8 }}>Low Stock</span>}
                  </td>
                  <td>{p.category}</td>
                  <td>{p.supplier?.companyName || '—'}</td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td>{p.quantity}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/products/${p.id}`)}>View</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/products/${p.id}/edit`)}>Edit</button>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--alert-red)' }} onClick={() => setPendingDelete(p)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pendingDelete && (
        <ConfirmDeleteModal
          itemLabel={pendingDelete.name}
          onCancel={() => setPendingDelete(null)}
          onConfirm={handleDelete}
          isDeleting={deleting}
        />
      )}
    </div>
  );
}
