import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { getSuppliers, deleteSupplier } from '../services/supplierService';
import { useToast } from '../context/ToastContext';

export default function SuppliersListPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setSuppliers(await getSuppliers(search));
    } catch {
      showToast('Failed to load suppliers', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, showToast]);

  useEffect(() => { load(); }, [load]);

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteSupplier(pendingDelete.id);
      showToast('Supplier deleted successfully', 'success');
      setPendingDelete(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete supplier', 'error');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Suppliers</h1>
          <p>Manage the suppliers who provide your bakery's ingredients and goods.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/suppliers/new')}>+ Add Supplier</button>
      </div>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by company name…" />
      </div>

      {loading ? (
        <LoadingSpinner fullPage label="Loading suppliers" />
      ) : suppliers.length === 0 ? (
        <EmptyState
          title="No Suppliers"
          message="There are currently no suppliers registered."
          actionLabel="Add Your First Supplier"
          onAction={() => navigate('/suppliers/new')}
        />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Contact Person</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((s) => (
                <tr key={s.id}>
                  <td>{s.companyName}</td>
                  <td>{s.contactPerson}</td>
                  <td>{s.email}</td>
                  <td>{s.phone}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/suppliers/${s.id}`)}>View</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/suppliers/${s.id}/edit`)}>Edit</button>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--alert-red)' }} onClick={() => setPendingDelete(s)}>Delete</button>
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
          itemLabel={pendingDelete.companyName}
          onCancel={() => setPendingDelete(null)}
          onConfirm={handleDelete}
          isDeleting={deleting}
        />
      )}
    </div>
  );
}
