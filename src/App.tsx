import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import MyOrdersPage from "./pages/MyOrdersPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import EditProductPage from "./pages/admin/EditProductPage";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
<Route path="register" element={<RegisterPage />} />
<Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
<Route path="orders/:id" element={<ProtectedRoute><OrderSuccessPage /></ProtectedRoute>} />
<Route path="my-orders" element={<ProtectedRoute><MyOrdersPage /></ProtectedRoute>} />
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
<Route path="orders/:id" element={<OrderSuccessPage />} />
<Route path="login" element={<LoginPage />} />
<Route path="register" element={<RegisterPage />} />
<Route
  path="admin/products"
  element={
    <ProtectedRoute role="admin">
      <AdminProductsPage />
    </ProtectedRoute>
  }
/>
<Route
  path="admin/products/:id/edit"
  element={
    <ProtectedRoute role="admin">
      <EditProductPage />
    </ProtectedRoute>
  }
/>
      </Route>
    </Routes>
  );
}

export default App;
