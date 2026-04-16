import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Auth Context
import { AuthProvider } from "./context/AuthContext";

// Layouts
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ServicesListPage from "./pages/ServicesListPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import ProviderDashboardPage from "./pages/ProviderDashboardPage";
import AddServicePage from "./pages/AddServicePage";
import EditServicePage from "./pages/EditServicePage";
import MyServicesPage from "./pages/MyServicesPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import MyReviewsPage from "./pages/MyReviewsPage";
import BookingDetailPage from "./pages/BookingDetailPage";
import PaymentCheckoutPage from "./pages/PaymentCheckoutPage";
import ReviewPage from "./pages/ReviewPage";

/**
 * App Component - Main Application Router
 */
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-white">
          <Header />

          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/services" element={<ServicesListPage />} />
              <Route
                path="/service/:serviceId"
                element={<ServiceDetailPage />}
              />

              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <UserDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/provider-dashboard"
                element={
                  <ProtectedRoute requiredRole="provider">
                    <ProviderDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-service"
                element={
                  <ProtectedRoute requiredRole="provider">
                    <AddServicePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-services"
                element={
                  <ProtectedRoute requiredRole="provider">
                    <MyServicesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/edit-service/:serviceId"
                element={
                  <ProtectedRoute requiredRole="provider">
                    <EditServicePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/bookings"
                element={
                  <ProtectedRoute requiredRole="user">
                    <MyBookingsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-bookings"
                element={
                  <ProtectedRoute requiredRole="user">
                    <MyBookingsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reviews"
                element={
                  <ProtectedRoute requiredRole="user">
                    <MyReviewsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-reviews"
                element={
                  <ProtectedRoute requiredRole="user">
                    <MyReviewsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/booking/:bookingId"
                element={
                  <ProtectedRoute>
                    <BookingDetailPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/payment/:bookingId"
                element={
                  <ProtectedRoute requiredRole="user">
                    <PaymentCheckoutPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/review/:bookingId"
                element={
                  <ProtectedRoute requiredRole="user">
                    <ReviewPage />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <Footer />
        </div>

        {/* Toast Notifications */}
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </Router>
    </AuthProvider>
  );
}

export default App;
