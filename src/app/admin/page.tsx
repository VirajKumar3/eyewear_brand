'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProducts, addProduct, updateProduct, deleteProduct, Product } from '@/lib/productService';
import './admin.css';

export default function AdminPage() {
  const [activeView, setActiveView] = useState('dashboard-view');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleViewChange = (viewId: string) => {
    setActiveView(viewId);
    if (viewId !== 'add-product-view') {
      setEditingProduct(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to remove this product from inventory?')) {
      try {
        const data = await deleteProduct(id);
        if (data.success) {
          loadProducts();
        }
      } catch (err) {
        console.error('Delete failed:', err);
        alert('Delete failed. Check console for details.');
      }
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setActiveView('add-product-view');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const productData: any = {};
    formData.forEach((value, key) => {
      if (key !== 'productId') {
        productData[key] = value;
      }
    });

    // Convert price and stock to numbers
    productData.price = parseFloat(productData.price);
    productData.stock = parseInt(productData.stock || '0');

    const productId = editingProduct?.id || editingProduct?._id;

    try {
      if (productId) {
        await updateProduct(productId, productData);
        alert('Changes saved successfully!');
      } else {
        await addProduct(productData);
        alert('Product added to inventory!');
      }
      loadProducts();
      setActiveView('manage-products-view');
    } catch (err: any) {
      alert('Operation failed: ' + err.message);
    }
  };

  return (
    <section className="py-4 bg-light" style={{ minHeight: '100vh' }}>
      <div className="container">
        <div className="row mb-5 pt-5">
          <div className="col-12 d-flex justify-content-between align-items-center">
            <div>
              <h2 className="fw-bold text-1000">OPTIX ADMIN</h2>
              <p className="text-700">Professional Inventory Management</p>
            </div>
            <Link className="btn btn-outline-dark rounded-pill" href="/">
              <i className="me-2" data-feather="home"></i>
              Back to Site
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="row mb-4">
          <div className="col-12">
            <ul className="nav nav-pills admin-nav gap-2">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeView === 'dashboard-view' ? 'active' : ''}`}
                  onClick={() => handleViewChange('dashboard-view')}
                >
                  <i className="me-2" data-feather="grid"></i>
                  Overview
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeView === 'add-product-view' ? 'active' : ''}`}
                  onClick={() => handleViewChange('add-product-view')}
                >
                  <i className="me-2" data-feather={editingProduct ? "edit" : "plus-square"}></i>
                  {editingProduct ? "Edit Product" : "Add Product"}
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeView === 'manage-products-view' ? 'active' : ''}`}
                  onClick={() => handleViewChange('manage-products-view')}
                >
                  <i className="me-2" data-feather="list"></i>
                  Manage Products
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div id="admin-views-container">
          {/* Dashboard Summary View */}
          {activeView === 'dashboard-view' && (
            <div id="dashboard-view" className="admin-view">
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="card shadow-sm border-0 p-4 rounded-3">
                    <h6 className="text-primary fw-bold mb-1">Total Products</h6>
                    <h2 className="fw-bold">{products.length}</h2>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card shadow-sm border-0 p-4 rounded-3">
                    <h6 className="text-success fw-bold mb-1">Active Categories</h6>
                    <h2 className="fw-bold">3</h2>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card shadow-sm border-0 p-4 rounded-3">
                    <h6 className="text-warning fw-bold mb-1">Low Stock Items</h6>
                    <h2 className="fw-bold">{products.filter(p => p.stock < 5).length}</h2>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Add/Edit Product Form View */}
          {activeView === 'add-product-view' && (
            <div id="add-product-view" className="admin-view">
              <div className="card shadow-sm border-0 p-4 p-lg-5 rounded-4">
                <h4 className="fw-bold mb-4">{editingProduct ? `Editing: ${editingProduct.name}` : 'Add New Eyewear'}</h4>
                <form id="product-form" onSubmit={handleSubmit}>
                  <input type="hidden" name="productId" value={editingProduct?._id || ''} />
                  <div className="row g-4">
                    <div className="col-md-4">
                      <label className="form-label fw-bold small">Product Name</label>
                      <input className="form-control form-optix" type="text" name="name" defaultValue={editingProduct?.name || ''} placeholder="e.g. Aviator Classic" required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-bold small">Brand</label>
                      <input className="form-control form-optix" type="text" name="brand" defaultValue={editingProduct?.brand || ''} placeholder="e.g. Ray-Ban" required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-bold small">Price (₹)</label>
                      <input className="form-control form-optix" type="number" name="price" defaultValue={editingProduct?.price || ''} placeholder="0.00" required />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label fw-bold small">Category</label>
                      <select className="form-select form-optix" name="category" defaultValue={editingProduct?.category || 'eyewear'} required>
                        <option value="eyewear">Eyewear</option>
                        <option value="sunglasses">Sunglasses</option>
                        <option value="contact-lens">Contact Lens</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label fw-bold small">Gender</label>
                      <select className="form-select form-optix" name="gender" defaultValue={editingProduct?.gender || 'male'} required>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="kids">Kids</option>
                        <option value="unisex">Unisex</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label fw-bold small">Frame Type</label>
                      <select className="form-select form-optix" name="frameType" defaultValue={editingProduct?.frameType || 'full-rim'}>
                        <option value="full-rim">Full Rim</option>
                        <option value="half-rim">Half Rim</option>
                        <option value="rimless">Rimless</option>
                      </select>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label fw-bold small">Shape</label>
                      <select className="form-select form-optix" name="shape" defaultValue={editingProduct?.shape || 'aviator'}>
                        <option value="aviator">Aviator</option>
                        <option value="wayfarer">Wayfarer</option>
                        <option value="round">Round</option>
                        <option value="square">Square</option>
                        <option value="rectangle">Rectangle</option>
                      </select>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label fw-bold small">Stock</label>
                      <input className="form-control form-optix" type="number" name="stock" defaultValue={editingProduct?.stock || '0'} placeholder="0" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold small">Description</label>
                      <textarea className="form-control form-optix" name="description" rows={3} defaultValue={editingProduct?.description || ''} placeholder="Tell something about this product..."></textarea>
                    </div>
                  </div>
                  
                  <div className="mt-5 d-flex gap-3">
                    <button className="btn btn-dark px-5 py-2 rounded-pill" type="submit">Save Product</button>
                    <button className="btn btn-outline-secondary px-5 py-2 rounded-pill" type="button" onClick={() => handleViewChange('manage-products-view')}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Manage Products View */}
          {activeView === 'manage-products-view' && (
            <div id="manage-products-view" className="admin-view">
              <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                <div className="card-header bg-white py-3 px-4 border-bottom">
                  <div className="row align-items-center">
                    <div className="col">
                      <h5 className="mb-0 fw-bold">Product List</h5>
                    </div>
                  </div>
                </div>
                
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th className="ps-4">Product</th>
                        <th>Category</th>
                        <th>Gender</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th className="text-end pe-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="border-top-0">
                      {products.map((product) => {
                        const productId = product.id || product._id || '';
                        return (
                          <tr key={productId}>
                            <td className="ps-4">
                              <div className="d-flex align-items-center gap-3">
                                <img 
                                  src={product.image ? (product.image.startsWith('/uploads') ? `http://localhost:8080${product.image}` : `/assets/img/gallery/${product.image}`) : '/assets/img/gallery/glasses-aviator.png'} 
                                  alt={product.name} 
                                  style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} 
                                />
                                <div>
                                  <span className="d-block fw-bold text-1000">{product.brand || 'No Brand'}</span>
                                  <span className="d-block text-700 small">{product.name}</span>
                                </div>
                              </div>
                            </td>
                            <td className="text-capitalize small">{product.category}</td>
                            <td className="text-capitalize small">{product.gender}</td>
                            <td className="fw-bold">₹{product.price}</td>
                            <td><span className={`badge ${product.stock > 5 ? 'bg-light text-dark' : 'bg-danger text-white'}`}>{product.stock || 0}</span></td>
                            <td className="text-end pe-4">
                              <button className="btn btn-sm btn-light border me-1" onClick={() => handleEdit(product)}>Edit</button>
                              <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(productId)}>Delete</button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

    </section>
  );
}
