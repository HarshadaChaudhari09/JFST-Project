import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { processRazorpayPayment } from '../utils/paymentUtils';
import { formatCurrency, formatDate, formatTime } from '../utils/helpers';
import api from '../services/api';

/**
 * Payment Checkout Page Component
 * Handles payment processing for bookings using Razorpay
 */
const PaymentCheckoutPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookingDetails();
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      setLoading(true);
      const response = await api.booking.getBookingById(bookingId);
      setBooking(response.data);
    } catch (err) {
      setError('Failed to load booking details');
      toast.error('Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const handleRazorpayPayment = async () => {
    try {
      setProcessingPayment(true);
      
      // Create order
      const orderResponse = await api.payment.createOrder(bookingId);
      const { orderId, amount, currency } = orderResponse.data;

      // Process Razorpay payment
      await processRazorpayPayment(
        {
          orderId,
          amount,
          currency,
          customerName: booking.user?.firstName + ' ' + booking.user?.lastName,
          customerEmail: booking.user?.email,
          customerPhone: booking.user?.phone
        },
        async (response) => {
          // Verify payment
          try {
            const verifyResponse = await api.payment.verifyPayment({
              orderId,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature
            });

            if (verifyResponse.data.success) {
              toast.success('Payment successful!');
              navigate(`/booking/${bookingId}`);
            } else {
              toast.error('Payment verification failed');
            }
          } catch (err) {
            toast.error('Error verifying payment');
          } finally {
            setProcessingPayment(false);
          }
        }
      );
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed');
      setProcessingPayment(false);
    }
  };

  const handleWalletPayment = async () => {
    try {
      setProcessingPayment(true);
      
      // Attempt wallet payment (backend will verify balance)
      const response = await api.payment.processWalletPayment(bookingId);
      
      if (response.data.success) {
        toast.success('Payment through wallet successful!');
        navigate(`/booking/${bookingId}`);
      } else {
        toast.error('Insufficient wallet balance');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Wallet payment failed');
    } finally {
      setProcessingPayment(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error || 'Booking not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Complete Payment</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Booking Summary */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-6">Booking Summary</h2>

            <div className="space-y-4">
              <div>
                <p className="text-gray-600 text-sm">Service</p>
                <p className="font-semibold">{booking.service?.name}</p>
              </div>

              <div>
                <p className="text-gray-600 text-sm">Provider</p>
                <p className="font-semibold">
                  {booking.provider?.firstName} {booking.provider?.lastName}
                </p>
              </div>

              <div>
                <p className="text-gray-600 text-sm">Service Date</p>
                <p className="font-semibold">{formatDate(booking.serviceDate)}</p>
              </div>

              <div>
                <p className="text-gray-600 text-sm">Time Slot</p>
                <p className="font-semibold">{booking.timeSlot}</p>
              </div>

              <div>
                <p className="text-gray-600 text-sm">Location</p>
                <p className="font-semibold">{booking.location}</p>
              </div>

              <hr />

              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-600">Base Price</span>
                <span>{formatCurrency(booking.service?.basePrice)}</span>
              </div>

              {booking.service?.dynamicPrice && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Dynamic Surge</span>
                  <span className="text-orange-600">
                    +{formatCurrency(booking.service?.dynamicPrice - booking.service?.basePrice)}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center font-bold text-lg bg-gray-50 p-3 rounded">
                <span>Total Amount</span>
                <span className="text-primary">
                  {formatCurrency(booking.amount || booking.service?.basePrice)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-6">Select Payment Method</h2>

            <div className="space-y-4">
              {/* Razorpay Option */}
              <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition"
                onClick={() => setPaymentMethod('razorpay')}>
                <input
                  type="radio"
                  name="payment"
                  value="razorpay"
                  checked={paymentMethod === 'razorpay'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4"
                />
                <div className="ml-4">
                  <p className="font-semibold">Credit/Debit Card</p>
                  <p className="text-sm text-gray-600">Via Razorpay Secure Gateway</p>
                </div>
              </label>

              {/* Wallet Option */}
              <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition"
                onClick={() => setPaymentMethod('wallet')}>
                <input
                  type="radio"
                  name="payment"
                  value="wallet"
                  checked={paymentMethod === 'wallet'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4"
                />
                <div className="ml-4">
                  <p className="font-semibold">ServiceHub Wallet</p>
                  <p className="text-sm text-gray-600">Quick & Secure</p>
                </div>
              </label>

              {/* Cash Option */}
              <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition opacity-50"
                onClick={() => setPaymentMethod('cash')}>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  disabled
                  className="w-4 h-4"
                />
                <div className="ml-4">
                  <p className="font-semibold">Pay at Location</p>
                  <p className="text-sm text-gray-600">Available at booking time</p>
                </div>
              </label>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                <p className="text-sm text-blue-800">
                  ✓ 100% secure payment gateway
                </p>
                <p className="text-sm text-blue-800">
                  ✓ Money-back guarantee if service not delivered
                </p>
              </div>

              <button
                onClick={paymentMethod === 'razorpay' ? handleRazorpayPayment : handleWalletPayment}
                disabled={processingPayment}
                className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processingPayment ? 'Processing...' : `Pay ${formatCurrency(booking.amount || booking.service?.basePrice)}`}
              </button>

              <p className="text-xs text-gray-500 text-center">
                By proceeding, you agree to ServiceHub's Terms & Conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCheckoutPage;
