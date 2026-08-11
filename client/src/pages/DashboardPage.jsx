import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SummaryCard from '../components/SummaryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getDashboardSummary } from '../services/dashboardService';
import { API_ORIGIN } from '../services/api';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value || 0);
}

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    getDashboardSummary()
      .then((res) => { if (active) setData(res); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) return <LoadingSpinner fullPage label="Loading dashboard" />;

  const { summary, recentProducts, recentSuppliers } = data;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>An overview of your bakery's current inventory.</p>
        </div>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <button className="btn btn-primary" onClick={() => navigate('/products/new')}>+ Add Product</button>
          <button className="btn btn-secondary" onClick={() => navigate('/suppliers/new')}>+ Add Supplier</button>
        </div>
      </div>

      <div className="summary-grid">
        <SummaryCard label="Total Bakery Products" value={summary.totalProducts} />
        <SummaryCard label="Total Suppliers" value={summary.totalSuppliers} />
        <SummaryCard label="Low Stock Products" value={summary.lowStockProducts} alert={summary.lowStockProducts > 0} />
        <SummaryCard label="Total Inventory Value" value={formatCurrency(summary.totalInventoryValue)} />
      </div>

      <div className="dashboard-columns">
        <section className="card">
          <h3>Recent Bakery Products</h3>
          {recentProducts.length === 0 ? (
            <p>No bakery products available. Add your first bakery product.</p>
          ) : (
            <ul className="recent-list">
              {recentProducts.map((p) => (
                <li key={p.id} className="recent-item" onClick={() => navigate(`/products/${p.id}`)}>
                  <img
                    className="table-thumb"
                    src={p.image ? `${API_ORIGIN}/uploads/${p.image}` : 'https://placehold.co/60x60/EFE3D0/6B4A34?text=%F0%9F%A5%90'}
                    alt=""
                  />
                  <div>
                    <div className="recent-item-title">{p.name}</div>
                    <div className="recent-item-sub">{p.supplier?.companyName || '—'} · {p.quantity} in stock</div>
                  </div>
                  {p.quantity < 5 && <span className="badge badge-low-stock">Low Stock</span>}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <h3>Recent Suppliers</h3>
          {recentSuppliers.length === 0 ? (
            <p>No suppliers available. Add your first supplier.</p>
          ) : (
            <ul className="recent-list">
              {recentSuppliers.map((s) => (
                <li key={s.id} className="recent-item" onClick={() => navigate(`/suppliers/${s.id}`)}>
                  <div className="recent-avatar">{s.companyName.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="recent-item-title">{s.companyName}</div>
                    <div className="recent-item-sub">{s.contactPerson}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
