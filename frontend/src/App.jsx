import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BlogList from "./pages/BlogList.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import Home from "./pages/Home.jsx";
import SignIn from "./pages/auth/SignIn.jsx";
import SignUp from "./pages/auth/SignUp.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import CheckoutCustomer from "./pages/checkout/CheckoutCustomer.jsx";
import CheckoutShipping from "./pages/checkout/CheckoutShipping.jsx";
import CheckoutPayment from "./pages/checkout/CheckoutPayment.jsx";
import CheckoutSuccess from "./pages/checkout/CheckoutSuccess.jsx";
import MyOrders from "./pages/account/MyOrders.jsx";
import OrderDetail from "./pages/account/OrderDetail.jsx";
import TrackOrder from "./pages/account/TrackOrder.jsx";
import Events from "./pages/events/Events.jsx";
import EventDetail from "./pages/events/EventDetail.jsx";
import RequireAdmin from "./components/RequireAdmin.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/news" element={<BlogList />} />
      <Route path="/news/:id" element={<BlogDetail />} />
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <AdminPanel />
          </RequireAdmin>
        }
      />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/checkout" element={<CheckoutCustomer />} />
      <Route path="/checkout/shipping" element={<CheckoutShipping />} />
      <Route path="/checkout/payment" element={<CheckoutPayment />} />
      <Route path="/checkout/success" element={<CheckoutSuccess />} />
      <Route path="/account/orders" element={<MyOrders />} />
      <Route path="/account/orders/:id" element={<OrderDetail />} />
      <Route path="/track-order" element={<TrackOrder />} />
      <Route path="/events" element={<Events />} />
      <Route path="/events/:id" element={<EventDetail />} />
      <Route path="*" element={<Navigate to="/news" replace />} />

    </Routes>
  );
}
