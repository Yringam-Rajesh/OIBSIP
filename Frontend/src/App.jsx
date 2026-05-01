import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Tracking from "./pages/Tracking";
import CustomizePizza from "./pages/CustomizePizza";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import AdminDashboard from "./admin/AdminDashboard";
import ManageOrders from "./admin/ManageOrders";
import ManageStock from "./admin/ManageStock";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-slate-950 text-white">

            {/* Navbar */}
            <Navbar />

            {/* Routes */}
            <Routes>

              {/* Public Routes */}
              <Route
                path="/"
                element={<Home />}
              />

              <Route
                path="/login"
                element={<Login />}
              />

              <Route
                path="/register"
                element={<Register />}
              />

              {/* User Protected Routes */}
              <Route
                path="/cart"
                element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/tracking/:id"
                element={
                  <ProtectedRoute>
                    <Tracking />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/customize"
                element={
                  <ProtectedRoute>
                    <CustomizePizza />
                  </ProtectedRoute>
                }
              />
              <Route
               path="/forgot-password" 
               element={<ForgotPassword />
               } 
               />

              <Route 
              path="/reset-password/:token" 
              element={<ResetPassword />
              } 
              />

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />

              <Route
                path="/admin/orders"
                element={
                  <AdminRoute>
                    <ManageOrders />
                  </AdminRoute>
                }
              />

              <Route
                path="/admin/inventory"
                element={
                  <AdminRoute>
                    <ManageStock />
                  </AdminRoute>
                }
              />

              {/* 404 */}
              <Route
                path="*"
                element={
                  <div className="min-h-screen flex flex-col items-center justify-center gap-5">
                    <h1 className="text-6xl font-bold text-red-500">
                      404
                    </h1>

                    <p className="text-slate-300">
                      Page Not Found
                    </p>

                    <a
                      href="/"
                      className="btn-primary"
                    >
                      Go Home
                    </a>
                  </div>
                }
              />

            </Routes>
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}