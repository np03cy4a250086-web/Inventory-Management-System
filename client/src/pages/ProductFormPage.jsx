import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { createProduct, updateProduct, getProductById, getCategories } from '../services/productService';
import { getSuppliers } from '../services/supplierService';
import { useToast } from '../context/ToastContext';

export default function ProductFormPage({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [suppliers, setSuppliers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [supplierList, categoryList, existingProduct] = await Promise.all([
          getSuppliers(),
          getCategories(),
          mode === 'edit' ? getProductById(id) : Promise.resolve(null),
        ]);
        if (!active) return;
        setSuppliers(supplierList);
        setCategories(categoryList);
        setProduct(existingProduct);
      } catch {
        showToast('Failed to load form data', 'error');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [id, mode, showToast]);

  async function handleSubmit(values) {
    setSubmitting(true);
    try {
      if (mode === 'edit') {
        await updateProduct(id, values);
        showToast('Product updated successfully', 'success');
      } else {
        await createProduct(values);
        showToast('Product added successfully', 'success');
      }
      navigate('/products');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save product', 'error');
      throw err;
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingSpinner fullPage label="Loading" />;
  if (suppliers.length === 0) {
    return (
      <div className="card">
        <h3>Add a supplier first</h3>
        <p>You need at least one supplier before you can add a bakery product.</p>
        <button className="btn btn-primary" onClick={() => navigate('/suppliers/new')}>+ Add Supplier</button>
      </div>
    );
  }

  return (
    <div>
      <h1>{mode === 'edit' ? 'Edit Bakery Product' : 'Add Bakery Product'}</h1>
      <div className="card" style={{ maxWidth: 560, marginTop: 18 }}>
        <ProductForm
          initialValues={product || undefined}
          suppliers={suppliers}
          categories={categories}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel={mode === 'edit' ? 'Save Changes' : 'Add Product'}
        />
      </div>
    </div>
  );
}
