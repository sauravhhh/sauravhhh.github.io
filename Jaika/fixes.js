/* Jaika fixes. Load just before </body>: <script src="fixes.js"></script> */
(() => {
  // Set to false ONLY if every restaurant, rating and review count is real.
  const SAMPLE_DATA = true;
  const $ = id => document.getElementById(id);

  // 1. Duck Curry showed a chicken curry photo: fall back to the duck emoji.
  if (typeof FOOD_IMG !== 'undefined') delete FOOD_IMG.duck;

  // 2. Hide sign-in options that are not set up yet.
  if (/coming soon/i.test($('gNote')?.textContent || '')) {
    $('gBtnWrap')?.remove();
    $('gNote').remove();
  }
  if (/coming soon/i.test($('fbNote')?.textContent || '')) {
    $('fbBtn')?.remove();
    $('fbNote').remove();
  }

  // 3. Use the X logo on the X button.
  const x = $('xBtn');
  if (x) x.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>Continue with X';

  // 4. Fuller privacy text.
  const p = document.querySelector('#privacy p');
  if (p) p.textContent = 'Jaika collects your name, mobile number, delivery address and order details to deliver food. If you create an account or sign in with X, we also keep your account details. Some data, such as your cart, recent orders and sign-in session, is stored in your browser. Order tracking sends the delivery address to Google Maps to show the route. We do not sell personal data. Contact mail@sauravhhh.com.';

  // 5. Label sample listings.
  if (SAMPLE_DATA && $('restHeading')) {
    $('restHeading').insertAdjacentHTML('afterend',
      '<p style="color:#6b6f7b;font-size:.9rem;margin:-8px 0 12px">Preview: restaurants, prices and ratings shown are samples.</p>');
  }
})();
