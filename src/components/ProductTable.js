import React, { useState } from "react";
import "./ProductTable.css";

function ProductTable() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 60000, category: "Electronics" },
    { id: 2, name: "Mobile", price: 25000, category: "Electronics" },
    { id: 3, name: "Shoes", price: 2000, category: "Fashion" },
  ]);

  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", category: "" });

  // Add product
  const handleAdd = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) return;
    setProducts([...products, { id: Date.now(), ...newProduct }]);
    setNewProduct({ name: "", price: "", category: "" });
  };

  // Delete product
  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  // Save edit
  const handleSave = (id, updatedProduct) => {
    setProducts(products.map((p) => (p.id === id ? updatedProduct : p)));
    setEditingId(null);
  };

  return (
    <div className="container">
      <h2>B2Y Infy Solutions - Product Management</h2>
      
      {/* Add Product Form */}
      <div className="add-product">
        <input
          type="text"
          placeholder="Name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Category"
          value={newProduct.category}
          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
        />
        <button onClick={handleAdd}>Add Product</button>
      </div>

      {/* Table */}
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price (₹)</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) =>
            editingId === p.id ? (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>
                  <input
                    defaultValue={p.name}
                    onChange={(e) => (p.name = e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    defaultValue={p.price}
                    onChange={(e) => (p.price = e.target.value)}
                  />
                </td>
                <td>
                  <input
                    defaultValue={p.category}
                    onChange={(e) => (p.category = e.target.value)}
                  />
                </td>
                <td>
                  <button onClick={() => handleSave(p.id, p)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </td>
              </tr>
            ) : (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>{p.category}</td>
                <td>
                  <button onClick={() => setEditingId(p.id)}>Edit</button>
                  <button onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
