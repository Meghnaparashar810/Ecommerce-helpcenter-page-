import React, { useState } from "react";
import HelpCenter from "./assets/HelpCenter";
import "./App.css";

  function App() {
  const [content, setContent] = useState(<p>Please select a topic.</p>);
   const [searchQuery, setSearchQuery] = useState(""); // input track karega
  const [searchResult, setSearchResult] = useState(null);

  const showContent = (topic) => {
    switch (topic) {
      case "account":
        setContent(
          <>
            <h2>Account & Login</h2>
            <p>
              Q1. I forgot my password. How can I reset it? <br />
              Click on “Forgot Password?” on the login page. Enter your email
              address, and we’ll send you a link to reset your password.
              <br />
              <br />
              Q2. I’m having trouble logging in. What should I do?<br />
              Try checking your email/password for typos, reset password if
              needed, clear cache or try another device. Still issues? Contact
              support.
              <br />
              <br />
              Q3. I didn’t receive the verification email.<br />
              Check spam/junk. If not there, resend verification or contact
              support.
              <br />
              <br />
              Q4. How do I create an account?<br />
              Click “Sign Up”, fill details, confirm via email.
              <br />
              <br />
              Q5. Can I shop without an account?<br />
              Yes, Guest Checkout works. But an account lets you track orders,
              save addresses, and receive offers.
              <br />
              <br />
            </p>
          </>
        );
        break;

      case "orders":
        setContent(
          <>
            <h2>Orders & Shipping</h2>
            <p>
              Q1. How do I place an order?<br />
              Browse → Add to cart → Checkout → Fill shipping/payment details.
              <br />
              <br />
              Q2. Can I edit/cancel my order?<br />
              Yes, within 1–2 hours. Contact support quickly. Once shipped,
              changes aren’t possible.
              <br />
              <br />
              Q3. Where can I check status?<br />
              Login → My Orders → Track Order. Also, check email updates.
              <br />
              <br />
            </p>
          </>
        );
        break;

      case "payments":
        setContent(
          <>
            <h2>Payments & Refunds</h2>
            <p>
              • We accept cards, UPI, net banking, wallets.<br />
              • Refunds take 5–7 days.<br />
              • If payment fails but deducted, auto-refund in 2–5 days.<br />
              • For issues, contact support with transaction ID.
            </p>
          </>
        );
        break;

      case "technical":
        setContent(
          <>
            <h2>Technical Support</h2>
            <p>
              1. Site not loading? Refresh, clear cache, try another
              browser.<br />
              2. Can’t add to cart? Enable cookies, clear cache.<br />
              3. Checkout not working? Try another payment, disable
              extensions.<br />
              4. Didn’t get email? Check spam or request resend.<br />
            </p>
          </>
        );
        break;

      default:
        setContent(<p>Please select a topic.</p>);
    }
  };

  // Search function
  const handleSearch = () => {
    if (searchQuery.toLowerCase().includes("e commerce website")) {
      setSearchResult(
        <p>✅ Result found: Here is help for your E-commerce website issues.</p>
      );
    } else {
      setSearchResult(<p>❌ No results found for "{searchQuery}"</p>);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResult(null);
  };


   return (
    
   <div>
      <HelpCenter
        showContent={showContent}
        content={content}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleSearch={handleSearch}
        clearSearch={clearSearch}
        searchResult={searchResult}
      />
     
    </div>
  
 
      

  );
}

export default App;
