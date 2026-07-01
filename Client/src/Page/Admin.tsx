import Navbar from "../Components/Navbar";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Wallet, Coffee, Users, ShoppingBag, Plus, Edit, Trash } from "lucide-react";
import axios from "axios";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

interface OrderItem {
  product: {
    _id: string;
    name: string;
    price: number;
    category: string;
  } | null;
  quantity: number;
}

interface Order {
  _id: string;
  sessionId: string;
  items: OrderItem[];
  totalPrice: number;
  customerDetails: {
    name: string;
    phone: string;
    address: string;
  };
  status: string;
  createdAt: string;
}

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"dashboard" | "products">("dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState("");

  // Login form states
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  
  // Dashboard states
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    bestSeller: "N/A"
  });

  // Product Management states
  const [products, setProducts] = useState<Product[]>([]);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Product Form states
  const [prodName, setProdName] = useState("");
  const [prodCategory, setProdCategory] = useState("coffee");
  const [prodPrice, setProdPrice] = useState("");
  const [prodImage, setProdImage] = useState("");
  const [prodDescription, setProdDescription] = useState("");

  // Check auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/auth/check");
        if (res.data.authenticated) {
          setIsAuthenticated(true);
          setUsername(res.data.username);
          // Fetch data after successful auth
          fetchDashboardData();
          fetchProductsData();
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await api.post("/auth/login", {
        username: loginUsername,
        password: loginPassword,
      });
      setIsAuthenticated(true);
      setUsername(res.data.username);
      fetchDashboardData();
      fetchProductsData();
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setLoginError(err.response.data.message);
      } else {
        setLoginError("An error occurred during login.");
      }
    }
  };

  const fetchDashboardData = async () => {
    try {
      const res = await api.get("/orders");
      const fetchedOrders: Order[] = res.data;
      setOrders(fetchedOrders);
      calculateStats(fetchedOrders);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  };

  const fetchProductsData = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const calculateStats = (allOrders: Order[]) => {
    const totalOrders = allOrders.length;
    
    // Total Revenue of non-cancelled orders
    const totalSales = allOrders
      .filter(o => o.status !== "Cancelled")
      .reduce((sum, o) => sum + o.totalPrice, 0);

    // Unique customers based on phone number
    const uniquePhones = new Set(allOrders.map(o => o.customerDetails.phone));
    const totalCustomers = uniquePhones.size;

    // Calculate Best Seller
    const productQuantities: { [key: string]: number } = {};
    allOrders.forEach(order => {
      order.items.forEach(item => {
        if (item.product) {
          const name = item.product.name;
          productQuantities[name] = (productQuantities[name] || 0) + item.quantity;
        }
      });
    });

    let bestSeller = "N/A";
    let maxQty = 0;
    Object.entries(productQuantities).forEach(([name, qty]) => {
      if (qty > maxQty) {
        maxQty = qty;
        bestSeller = name;
      }
    });

    setStats({
      totalSales,
      totalOrders,
      totalCustomers,
      bestSeller
    });
  };

  // Update Order Status
  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const res = await api.patch(`/orders/${orderId}/status`, { status: newStatus });
      console.log("Status updated successfully:", res.data);
      // Update local state
      setOrders(prev =>
        prev.map(o => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
      // Recalculate stats with the updated list
      const updatedOrders = orders.map(o => (o._id === orderId ? { ...o, status: newStatus } : o));
      calculateStats(updatedOrders);
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Failed to update order status.");
    }
  };

  // Open Modal to Add Product
  const openAddModal = () => {
    setEditingProduct(null);
    setProdName("");
    setProdCategory("coffee");
    setProdPrice("");
    setProdImage("");
    setProdDescription("");
    setIsProductModalOpen(true);
  };

  // Open Modal to Edit Product
  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setProdName(product.name);
    setProdCategory(product.category);
    setProdPrice(product.price.toString());
    setProdImage(product.image);
    setProdDescription(product.description);
    setIsProductModalOpen(true);
  };

  // Save Product (Create or Update)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice || !prodImage || !prodDescription) {
      alert("All fields are required.");
      return;
    }

    const priceNum = parseFloat(prodPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      alert("Price must be a valid positive number.");
      return;
    }

    const productData = {
      name: prodName.trim(),
      category: prodCategory,
      price: priceNum,
      image: prodImage.trim(),
      description: prodDescription.trim()
    };

    try {
      if (editingProduct) {
        // Edit existing product
        const res = await api.put(`/products/${editingProduct._id}`, productData);
        console.log("Product updated:", res.data);
        alert("Product updated successfully!");
        setProducts(prev => prev.map(p => (p._id === editingProduct._id ? res.data : p)));
      } else {
        // Create new product
        const res = await api.post("/products", productData);
        console.log("Product created:", res.data);
        alert("Product added successfully!");
        setProducts(prev => [...prev, res.data]);
      }
      setIsProductModalOpen(false);
    } catch (err) {
      console.error("Save product error:", err);
      if (axios.isAxiosError(err) && err.response) {
        alert(err.response.data.message);
      } else {
        alert("Failed to save product.");
      }
    }
  };

  // Delete Product
  const handleDeleteProduct = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await api.delete(`/products/${productId}`);
      console.log("Product deleted:", res.data);
      alert("Product deleted successfully.");
      setProducts(prev => prev.filter(p => p._id !== productId));
    } catch (err) {
      console.error("Delete product error:", err);
      alert("Failed to delete product.");
    }
  };

  // Generate charts data
  const getSalesChartData = () => {
    const weekdayMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dailySales: { [key: string]: number } = {
      Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0
    };

    orders.filter(o => o.status !== "Cancelled").forEach(order => {
      const date = new Date(order.createdAt);
      const dayName = weekdayMap[date.getDay()];
      dailySales[dayName] = (dailySales[dayName] || 0) + order.totalPrice;
    });

    return Object.entries(dailySales).map(([day, amount]) => ({
      day,
      Sales: amount
    }));
  };

  const getPopularDrinksData = () => {
    const productCounts: { [key: string]: number } = {};
    orders.filter(o => o.status !== "Cancelled").forEach(order => {
      order.items.forEach(item => {
        if (item.product) {
          productCounts[item.product.name] = (productCounts[item.product.name] || 0) + item.quantity;
        }
      });
    });

    const colors = ["#8B4513", "#F59E0B", "#22C55E", "#3B82F6", "#EC4899", "#A855F7"];
    return Object.entries(productCounts)
      .slice(0, 6)
      .map(([name, count], index) => ({
        name,
        value: count,
        color: colors[index % colors.length]
      }));
  };

  const salesChartData = getSalesChartData();
  const popularDrinksData = getPopularDrinksData();

  if (isAuthenticated === null) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-base-100">
        <span className="loading loading-spinner loading-lg text-amber-800"></span>
      </div>
    );
  }

  if (isAuthenticated === false) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-base-100 p-6">
        <Navbar />
        <div className="card w-96 bg-base-200 shadow-xl p-8 mt-20 border border-amber-800/20">
          <Coffee className="w-16 h-16 mx-auto text-amber-800" />
          <h2 className="text-2xl font-bold mt-4 text-amber-900 text-center">Admin Login</h2>

          {loginError && (
            <div className="alert alert-error mt-4 text-sm">
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-4 space-y-4">
            <div className="form-control">
              <input
                type="text"
                placeholder="Username"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                className="input input-bordered w-full rounded-xl"
                required
              />
            </div>
            <div className="form-control">
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="input input-bordered w-full rounded-xl"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-warning bg-amber-800 hover:bg-amber-950 text-white border-0 w-full rounded-xl"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 min-h-screen bg-base-50">
      <Navbar />

      {/* Admin header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pt-24 pb-6 px-4 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-amber-950">Bo's Coffee Admin Panel</h1>
          <p className="text-gray-500 mt-1 text-sm">Welcome back, Admin {username}! 👋 Manage orders and menu items.</p>
        </div>
        
        {/* Tab Selection */}
        <div className="tabs tabs-box bg-base-200 p-1 rounded-xl shadow-inner border border-base-300">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`tab rounded-lg px-6 py-2 transition-all font-semibold ${
              activeTab === "dashboard" ? "bg-amber-800 text-white shadow" : "text-gray-600 hover:text-amber-900"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`tab rounded-lg px-6 py-2 transition-all font-semibold ${
              activeTab === "products" ? "bg-amber-800 text-white shadow" : "text-gray-600 hover:text-amber-900"
            }`}
          >
            Manage Products
          </button>
        </div>
      </div>

      {activeTab === "dashboard" ? (
        <div className="px-4">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="flex items-center gap-5 p-6 bg-white shadow-lg rounded-2xl border border-gray-100 hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-emerald-100 rounded-xl text-emerald-800">
                <Wallet className="w-8 h-8" />
              </div>
              <div>
                <p className="text-gray-500 text-sm font-semibold">Total Revenue</p>
                <p className="text-xl font-black text-amber-950 mt-1">{stats.totalSales.toLocaleString()} MMK</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-6 bg-white shadow-lg rounded-2xl border border-gray-100 hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-amber-100 rounded-xl text-amber-800">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <p className="text-gray-500 text-sm font-semibold">Total Orders</p>
                <p className="text-2xl font-black text-amber-950 mt-1">{stats.totalOrders} Orders</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-6 bg-white shadow-lg rounded-2xl border border-gray-100 hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-blue-100 rounded-xl text-blue-800">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <p className="text-gray-500 text-sm font-semibold">Customers</p>
                <p className="text-2xl font-black text-amber-950 mt-1">{stats.totalCustomers} Unique</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-6 bg-white shadow-lg rounded-2xl border border-gray-100 hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-pink-100 rounded-xl text-pink-800">
                <Coffee className="w-8 h-8" />
              </div>
              <div>
                <p className="text-gray-500 text-sm font-semibold">Best Seller</p>
                <p className="text-lg font-black text-amber-900 mt-1 truncate max-w-[150px]">{stats.bestSeller}</p>
              </div>
            </div>
          </div>

          {/* Charts Area */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* Sales Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-2">Weekly Sales Overview</h2>
              <p className="text-gray-400 text-xs mb-4">Total revenue calculated day-by-day from active orders</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesChartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} MMK`, 'Sales']} />
                    <Line type="monotone" dataKey="Sales" stroke="#8B4513" strokeWidth={3} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Popular Drinks */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex flex-col md:flex-row items-center gap-6">
              <div className="w-full md:w-[60%] h-64 relative flex justify-center items-center">
                {popularDrinksData.length > 0 ? (
                  <>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={popularDrinksData}
                          dataKey="value"
                          innerRadius={60}
                          outerRadius={95}
                          paddingAngle={3}
                        >
                          {popularDrinksData.map((item, index) => (
                            <Cell key={index} fill={item.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col justify-center items-center">
                      <h1 className="text-3xl font-black text-amber-950">
                        {popularDrinksData.reduce((acc, curr) => acc + curr.value, 0)}
                      </h1>
                      <p className="text-gray-400 text-xs">Items Sold</p>
                    </div>
                  </>
                ) : (
                  <p className="text-gray-400 text-sm">No sales data available</p>
                )}
              </div>

              <div className="w-full md:w-[40%] space-y-3">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Popular Drinks</h3>
                {popularDrinksData.map((item) => (
                  <div key={item.name} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                      <span className="text-gray-700 font-semibold">{item.name}</span>
                    </div>
                    <span className="text-gray-500 font-bold">{item.value} sold</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-10 overflow-hidden">
            <h2 className="text-xl font-bold text-amber-950 mb-1">Recent Customer Orders</h2>
            <p className="text-gray-500 text-xs mb-6">Manage statuses and track orders dynamically from the database.</p>

            <div className="overflow-x-auto w-full">
              <table className="table table-zebra w-full text-sm">
                <thead>
                  <tr className="border-b text-gray-600 bg-amber-50">
                    <th className="py-3">Order ID</th>
                    <th>Customer Name</th>
                    <th>Items Ordered</th>
                    <th>Delivery Type / Table</th>
                    <th>Total Price</th>
                    <th>Order Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-10 text-gray-500 font-semibold">
                        No orders found in the database.
                      </td>
                    </tr>
                  ) : (
                    orders.map((order) => (
                      <tr key={order._id} className="hover:bg-amber-50/30 transition">
                        <td className="font-mono text-xs text-gray-500">#{order._id.substring(order._id.length - 6)}</td>
                        <td>
                          <div className="font-bold text-gray-800">{order.customerDetails.name}</div>
                          <div className="text-xs text-gray-400">{order.customerDetails.phone}</div>
                        </td>
                        <td>
                          <div className="max-w-[200px] truncate space-y-1">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="text-xs text-gray-700">
                                • {item.product?.name || "Deleted Product"} <span className="font-black text-amber-800">x{item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </td>
                        <td>
                          {order.customerDetails.address === "On-Shop Order" ? (
                            <span className="badge badge-warning text-xs font-semibold rounded-lg">On-Shop (Table)</span>
                          ) : (
                            <div>
                              <span className="badge badge-success text-xs font-semibold rounded-lg text-white mb-1">Online</span>
                              <p className="text-xs text-gray-500 max-w-[150px] truncate" title={order.customerDetails.address}>
                                {order.customerDetails.address}
                              </p>
                            </div>
                          )}
                        </td>
                        <td className="font-bold text-amber-800">{order.totalPrice.toLocaleString()} MMK</td>
                        <td>
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                            className={`select select-sm select-bordered font-semibold rounded-lg ${
                              order.status === "Delivered" ? "border-green-400 text-green-700 bg-green-50" :
                              order.status === "Cancelled" ? "border-red-400 text-red-700 bg-red-50" :
                              order.status === "Preparing" ? "border-blue-400 text-blue-700 bg-blue-50" :
                              "border-yellow-400 text-yellow-700 bg-yellow-50"
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Preparing">Preparing</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4">
          {/* Products List & Operations */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-amber-950">Store Menu Items</h2>
                <p className="text-gray-500 text-xs">Create, read, update, and delete menu items directly in MongoDB.</p>
              </div>

              <button
                onClick={openAddModal}
                className="btn btn-warning bg-amber-800 hover:bg-amber-900 text-white rounded-xl border-0 flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add New Product
              </button>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="card card-compact bg-base-100 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-44 w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500";
                    }}
                  />
                  <div className="card-body p-4 flex flex-col justify-between h-48 bg-white">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h3 className="card-title text-base font-bold text-gray-800 leading-tight">{product.name}</h3>
                        <span className="badge badge-sm badge-outline text-xs capitalize text-gray-500">{product.category}</span>
                      </div>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-3 leading-relaxed" title={product.description}>
                        {product.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-50">
                      <span className="font-extrabold text-amber-800 text-base">{product.price.toLocaleString()} MMK</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="btn btn-ghost btn-xs text-amber-800 hover:bg-amber-50 rounded-lg p-1"
                          title="Edit Product"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="btn btn-ghost btn-xs text-red-600 hover:bg-red-50 rounded-lg p-1"
                          title="Delete Product"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Product Edit/Create Modal (using DaisyUI modal structure or manual absolute overlay) */}
      {isProductModalOpen && (
        <div className="modal modal-open">
          <div className="modal-box bg-white max-w-md rounded-2xl shadow-2xl p-6 border border-gray-100">
            <h3 className="font-extrabold text-xl text-amber-950 mb-4">
              {editingProduct ? "Modify Product Details" : "Add New Menu Product"}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-bold text-gray-700">Product Name</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mocha Frappuccino"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="input input-bordered w-full rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-bold text-gray-700">Category</span>
                  </label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="select select-bordered w-full rounded-xl capitalize font-semibold"
                  >
                    <option value="coffee">Coffee</option>
                    <option value="IceCoffee">Ice Coffee</option>
                    <option value="TeaMatcha">Tea & Matcha</option>
                    <option value="Cake">Cake</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-bold text-gray-700">Price (MMK)</span>
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 15000"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="input input-bordered w-full rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-bold text-gray-700">Image URL</span>
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  className="input input-bordered w-full rounded-xl text-xs"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-bold text-gray-700">Description</span>
                </label>
                <textarea
                  placeholder="Detailed description of the taste and ingredients..."
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className="textarea textarea-bordered w-full rounded-xl h-24"
                  required
                />
              </div>

              <div className="modal-action flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="btn btn-outline border-gray-300 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-warning bg-amber-800 hover:bg-amber-900 text-white rounded-xl border-0 font-semibold"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;