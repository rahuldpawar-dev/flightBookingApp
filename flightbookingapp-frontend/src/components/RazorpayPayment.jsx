import React from 'react';

const RazorpayPayment = ({ amount, onSuccess, onFailure }) => {
  const handlePayment = () => {
    // Simple mock payment for now
    setTimeout(() => {
      onSuccess({ paymentId: 'mock_payment_' + Date.now() });
    }, 1000);
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Payment Gateway</h3>
      <p className="mb-4">Amount: ₹{amount}</p>
      <button
        onClick={handlePayment}
        className="btn-primary w-full"
      >
        Pay Now
      </button>
    </div>
  );
};

export default RazorpayPayment;