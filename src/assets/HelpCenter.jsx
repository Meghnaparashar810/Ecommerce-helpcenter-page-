import React from "react";
import ContactUs from "../ContactUs";



export default function HelpCenter({showContent ,content
 ,
  searchQuery,
  setSearchQuery,
  handleSearch,
  clearSearch,
  searchResult
}) {
  
  
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Help Center</h1>
          <p>Find answers, how-tos, and browser troubleshooting tips.</p>
        </div>
        <div className="search-box">
          <input
            type="text"
            id="search"
            placeholder="Search for help — e.g. 'order', 'refund', 'login'..."
             value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
         
         <button onClick={handleSearch}>Search</button>
          <button onClick={clearSearch}>Clear</button>
           
        </div>
      </header>

                     {/* Search Results */}
          {searchResult && (
            <div className="card">
              <h2>Search Result</h2>
              {searchResult}
            </div>
          )}
      <main className="main">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="card">
            <h3>Categories</h3>
<div className="categories">
              <button className="active">All</button>
              <button className="topic" onClick={() => showContent("account")}>
        Account & Login
      </button>
      <button className="topic" onClick={() => showContent("orders")}>
        Orders & Shipping
      </button>
      <button className="topic" onClick={() => showContent("payments")}>
        Payments & Refunds
      </button>
      <button className="topic" onClick={() => showContent("technical")}>
        Technical Support
      </button> 
                  
                  {content}

             </div>
            <hr />
            <h4>Still need help?</h4>
            <p>Contact our support team and we'll get back within 24 hours.</p>
            <a href="mailto:support@parasharmeghna8@gmail.com" className="btn">
              Email Support
            </a>
          </div>

          <div className="card">
            <h3>Browser FAQ</h3>
            <p>
              Quick fixes for common browser issues — choose your browser below.
            </p>
            <details>
              <summary>Google Chrome</summary>
              <p>
                Clear cache: Settings → Privacy and security → Clear browsing
                data.
              </p>
            </details>
            <details>
              <summary>Mozilla Firefox</summary>
              <p>
                Refresh Firefox: Help → Troubleshooting Information → Refresh
                Firefox.
              </p>
            </details>
            <details>
              <summary>Microsoft Edge</summary>
              <p>
                Clear cookies: Settings → Privacy, search, and services → Choose
                what to clear.
              </p>
            </details>
            <details>
              <summary>Safari (macOS / iOS)</summary>
              <p>
                On iOS: Settings → Safari → Clear History and Website Data.
              </p>
            </details>
            <details>
              <summary>Opera</summary>
              <p>
                Try disabling extensions or whitelist site in built-in
                ad-blocker.
                          
              </p>
            </details>

          </div>
                        
             

        </aside>
             
             
        {/* FAQ Section */}
        <section className="faq">
          <div className="card">
            <h2>Top Questions</h2>
            <article className="faq-item">
              <h3>How do I place or track an order?</h3>
              <p className="answer">
                Go to Orders → Enter your order ID on the Track Order page.
              </p>
            </article>
            <article className="faq-item">
              <h3>How do I reset my password?</h3>
              <p className="answer">
                Click 'Forgot password' on the sign-in page to receive a reset
                link.
              </p>
            </article>
            <article className="faq-item">
              <h3>How to return or exchange a product?</h3>
              <p className="answer">
                Open your order, choose item → Return/Exchange → follow steps.
              </p>
            </article>
            <article className="faq-item">
              <h3>How do I log out?</h3>
              <p className="answer">
                Click profile → Sign out. On mobile: open menu → Log out.
              </p>
            </article>
          </div>

          <div className="card">
            <h3>Browser-specific known issues</h3>
            <ul className="issues">
              <li>
                <strong>Session doesn’t persist (Chrome):</strong> Enable cookies
                & clear site data.
              </li>
              <li>
                <strong>Buttons not clickable (Safari):</strong> Disable
                cross-site tracking, enable JS.
              </li>
              <li>
                <strong>Layout broken (Firefox):</strong> Try private mode or
                disable extensions.
              </li>
              <li>
                <strong>Checkout not loading (Edge):</strong> Ensure cookies are
                enabled.
              </li>
            </ul>
          </div>
                  <ContactUs />
                  
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Your Company — Help Center
      </footer>
    </div>
  );
}
