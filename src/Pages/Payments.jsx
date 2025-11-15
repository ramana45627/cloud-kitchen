import React from "react";
import "./Payments.css"; // optional, for custom styling

const Payments = () => {
  return (
    <div className="payments-page">
      <h1 className="payments-title">Payment Options</h1>
      <p className="payments-desc">
        Choose your preferred payment method to complete your order.
      </p>

      <div className="payment-cards">

        <div className="payment-card">
          <h3>Credit / Debit Card</h3>
          <p>Visa, MasterCard, American Express</p>
          <button className="pay-now-btn">Pay Now</button>
        </div>

        <div className="payment-card">
          <h3>UPI / Google Pay</h3>
          <p>Pay directly using UPI ID or QR code</p>
          <button className="pay-now-btn">Pay Now</button>
        </div>

        <div className="payment-card">
          <h3>Cash on Delivery</h3>
          <p>Pay with cash when your order arrives</p>
          <button className="pay-now-btn">Pay Now</button>
        </div>

      </div>
    </div>
  );
};

export default Payments;
