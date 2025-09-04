"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Shield, CheckCircle, AlertCircle } from "lucide-react";

interface ChapaPaymentProps {
  bookTitle: string;
  price: number;
  onPaymentSuccess?: () => void;
  onPaymentError?: (error: string) => void;
}

export default function ChapaPayment({ 
  bookTitle, 
  price, 
  onPaymentSuccess, 
  onPaymentError 
}: ChapaPaymentProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const handlePayment = async () => {
    if (!customerInfo.firstName || !customerInfo.lastName || !customerInfo.email || !customerInfo.phone) {
      onPaymentError?.('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      // In a real implementation, you would:
      // 1. Send customer info and payment details to your backend
      // 2. Your backend would create a Chapa payment session
      // 3. Redirect user to Chapa's payment page or handle the payment flow
      
      // For demo purposes, we'll simulate the payment process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful payment (in real app, this would come from Chapa webhook)
      setPaymentStatus('success');
      onPaymentSuccess?.();
      
    } catch (error) {
      setPaymentStatus('error');
      onPaymentError?.('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetPayment = () => {
    setPaymentStatus('idle');
    setCustomerInfo({ firstName: '', lastName: '', email: '', phone: '' });
  };

  if (paymentStatus === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-2xl shadow-lg border border-green-200 text-center"
      >
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h3>
        <p className="text-gray-600 mb-6">
          Thank you for purchasing "{bookTitle}". You will receive a download link via email shortly.
        </p>
        <button
          onClick={resetPayment}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Make Another Purchase
        </button>
      </motion.div>
    );
  }

  if (paymentStatus === 'error') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-2xl shadow-lg border border-red-200 text-center"
      >
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Payment Failed</h3>
        <p className="text-gray-600 mb-6">
          We couldn't process your payment. Please check your information and try again.
        </p>
        <button
          onClick={resetPayment}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100">
      <div className="flex items-center gap-3 mb-6">
        <CreditCard className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-bold text-gray-800">Secure Payment with Chapa</h3>
      </div>

      <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-gray-800 mb-2">Order Summary</h4>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">{bookTitle}</span>
          <span className="font-bold text-blue-600">{price} ETB</span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First Name *
            </label>
            <input
              type="text"
              value={customerInfo.firstName}
              onChange={(e) => setCustomerInfo(prev => ({ ...prev, firstName: e.target.value }))}
              className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your first name"
              disabled={isProcessing}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name *
            </label>
            <input
              type="text"
              value={customerInfo.lastName}
              onChange={(e) => setCustomerInfo(prev => ({ ...prev, lastName: e.target.value }))}
              className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your last name"
              disabled={isProcessing}
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            value={customerInfo.email}
            onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
            className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your email address"
            disabled={isProcessing}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={customerInfo.phone}
            onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
            className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="+251 9XX XXX XXX"
            disabled={isProcessing}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
        <Shield className="w-4 h-4 text-green-500" />
        <span>Secured by Chapa - Ethiopia's trusted payment gateway</span>
      </div>

      <button
        onClick={handlePayment}
        disabled={isProcessing || paymentStatus === 'processing'}
        className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold"
      >
        {isProcessing ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Processing Payment...
          </div>
        ) : (
          `Pay ${price} ETB with Chapa`
        )}
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        By proceeding, you agree to our terms of service and privacy policy.
        You will receive your digital book via email after successful payment.
      </p>
    </div>
  );
}