import api from './api';

export async function getProducts({ search = '', supplierId = '', sortBy = '', order = 'ASC' } = {}) {
  const { data } = await api.get('/products', {
    params: { search, supplierId, sortBy, order },
  });
  return data.products;
}

export async function getProductById(id) {
  const { data } = await api.get(`/products/${id}`);
  return data.product;
}

export async function getCategories() {
  const { data } = await api.get('/products/categories');
  return data.categories;
}

function buildFormData(payload) {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (key === 'imageFile') {
      if (value) formData.append('image', value);
      return;
    }
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });
  return formData;
}

export async function createProduct(payload) {
  const { data } = await api.post('/products', buildFormData(payload), {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function updateProduct(id, payload) {
  const { data } = await api.put(`/products/${id}`, buildFormData(payload), {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function deleteProduct(id) {
  const { data } = await api.delete(`/products/${id}`);
  return data;
}
