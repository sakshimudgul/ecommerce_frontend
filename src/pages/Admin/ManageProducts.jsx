import React, { useState, useEffect } from 'react';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import ProductForm from '../../components/Admin/ProductForm';
import productService from '../../services/productService';
import toast from 'react-hot-toast';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => { const res = await productService.getAllProducts({ limit: 100 }); setProducts(res.products); };
  const handleDelete = async (id) => { if (window.confirm('Delete product?')) { await productService.deleteProduct(id); toast.success('Deleted'); loadProducts(); } };

  return (<div className="container mx-auto px-4 py-8"><div className="flex justify-between items-center mb-8"><h1 className="text-3xl font-bold">Manage Products</h1><button onClick={() => { setEditingProduct(null); setShowForm(true); }} className="btn-primary flex items-center gap-2"><FiPlus /> Add Product</button></div>
  {showForm && <ProductForm product={editingProduct} onClose={() => { setShowForm(false); setEditingProduct(null); loadProducts(); }} />}
  <div className="bg-white rounded-lg shadow overflow-hidden"><table className="w-full"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left">Product</th><th className="px-6 py-3 text-left">Price</th><th className="px-6 py-3 text-left">Stock</th><th className="px-6 py-3 text-left">Actions</th></tr></thead><tbody>{products.map(product => (<tr key={product.id} className="border-t"><td className="px-6 py-4"><div><p className="font-semibold">{product.name}</p><p className="text-sm text-gray-500">{product.category}</p></div></td><td className="px-6 py-4">${product.price}</td><td className="px-6 py-4">{product.stock}</td><td className="px-6 py-4"><div className="flex gap-2"><button onClick={() => { setEditingProduct(product); setShowForm(true); }} className="text-blue-600"><FiEdit /></button><button onClick={() => handleDelete(product.id)} className="text-red-600"><FiTrash2 /></button></div></td></tr>))}</tbody></table></div></div>);
};

export default ManageProducts;