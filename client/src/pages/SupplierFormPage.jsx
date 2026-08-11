import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SupplierForm from '../components/SupplierForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { createSupplier, updateSupplier, getSupplierById } from '../services/supplierService';
import { useToast } from '../context/ToastContext';

export default function SupplierFormPage({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [supplier, setSupplier] = useState(null);
  const [loading, setLoading] = useState(mode === 'edit');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (mode !== 'edit') return;
    let active = true;
    getSupplierById(id)
      .then((data) => active && setSupplier(data))
      .catch(() => showToast('Failed to load supplier', 'error'))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id, mode, showToast]);

  async function handleSubmit(values) {
    setSubmitting(true);
    try {
      if (mode === 'edit') {
        await updateSupplier(id, values);
        showToast('Supplier updated successfully', 'success');
      } else {
        await createSupplier(values);
        showToast('Supplier added successfully', 'success');
      }
      navigate('/suppliers');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save supplier', 'error');
      throw err;
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingSpinner fullPage label="Loading supplier" />;

  return (
    <div>
      <h1>{mode === 'edit' ? 'Edit Supplier' : 'Add Supplier'}</h1>
      <div className="card" style={{ maxWidth: 560, marginTop: 18 }}>
        <SupplierForm
          initialValues={supplier || undefined}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel={mode === 'edit' ? 'Save Changes' : 'Add Supplier'}
        />
      </div>
    </div>
  );
}
