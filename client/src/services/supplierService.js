import api from './api';

export async function getSuppliers(search = '') {
  const { data } = await api.get('/suppliers', { params: { search } });
  return data.suppliers;
}

export async function getSupplierById(id) {
  const { data } = await api.get(`/suppliers/${id}`);
  return data.supplier;
}

export async function createSupplier(payload) {
  const { data } = await api.post('/suppliers', payload);
  return data;
}

export async function updateSupplier(id, payload) {
  const { data } = await api.put(`/suppliers/${id}`, payload);
  return data;
}

export async function deleteSupplier(id) {
  const { data } = await api.delete(`/suppliers/${id}`);
  return data;
}
