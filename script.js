// ===== State =====
let currentPlan = 'lifetime';
let pendingPlan = null;

const plans = {
  year: { price: 10990, original: 14990, discount: 27 },
  lifetime: { price: 13990, original: 18990, discount: 26 }
};

// ===== Plan Selection =====
function selectPlan(plan) {
  if (plan === currentPlan) return;

  if (currentPlan === 'lifetime' && plan === 'year') {
    pendingPlan = plan;
    document.getElementById('planModal').classList.add('show');
    return;
  }

  applyPlan(plan);
}

function applyPlan(plan) {
  currentPlan = plan;
  const data = plans[plan];

  // Update desktop prices
  const currentPriceEl = document.getElementById('currentPrice');
  const originalPriceEl = document.getElementById('originalPrice');
  if (currentPriceEl) currentPriceEl.textContent = '₹' + data.price.toLocaleString('en-IN');
  if (originalPriceEl) originalPriceEl.textContent = '₹' + data.original.toLocaleString('en-IN');

  // Update mobile prices
  const mobileCurrentPrice = document.getElementById('mobileCurrentPrice');
  const mobileOriginalPrice = document.getElementById('mobileOriginalPrice');
  if (mobileCurrentPrice) mobileCurrentPrice.textContent = '₹' + data.price.toLocaleString('en-IN');
  if (mobileOriginalPrice) mobileOriginalPrice.textContent = '₹' + data.original.toLocaleString('en-IN');

  // Update discount badges
  document.querySelectorAll('.discount-badge').forEach(el => {
    el.textContent = 'Flat ' + data.discount + '% Off';
  });

  // Update summary
  const subtotal = document.getElementById('subtotalValue');
  const total = document.getElementById('totalValue');
  const payAmount = document.getElementById('payAmount');
  if (subtotal) subtotal.textContent = '₹' + data.price.toLocaleString('en-IN');
  if (total) total.textContent = '₹' + data.price.toLocaleString('en-IN');
  if (payAmount) payAmount.textContent = data.price.toLocaleString('en-IN');

  // Update tabs - both desktop and mobile
  updateTabs(plan);
}

function updateTabs(plan) {
  const allTabs = document.querySelectorAll('.plan-tab');
  allTabs.forEach(tab => tab.classList.remove('active'));

  if (plan === 'year') {
    document.getElementById('planYear')?.classList.add('active');
    document.getElementById('mobilePlanYear')?.classList.add('active');
  } else {
    document.getElementById('planLifetime')?.classList.add('active');
    document.getElementById('mobilePlanLifetime')?.classList.add('active');
  }
}

function confirmPlanChange() {
  if (pendingPlan) {
    applyPlan(pendingPlan);
    pendingPlan = null;
  }
  document.getElementById('planModal').classList.remove('show');
}

function cancelPlanChange() {
  pendingPlan = null;
  document.getElementById('planModal').classList.remove('show');
}

// ===== View More Details =====
function toggleDetails() {
  const expand = document.getElementById('detailsExpand');
  const chevron = document.getElementById('viewDetailsChevron');
  const text = document.getElementById('viewDetailsText');

  if (expand.classList.contains('open')) {
    expand.classList.remove('open');
    chevron.classList.remove('rotated');
    text.textContent = 'View more details';
  } else {
    expand.classList.add('open');
    chevron.classList.add('rotated');
    text.textContent = 'View less details';
  }
}

// ===== GST Toggle =====
function toggleGST() {
  const expand = document.getElementById('gstExpand');
  const plus = document.getElementById('gstPlusIcon');

  if (expand.classList.contains('open')) {
    expand.classList.remove('open');
    plus.classList.remove('rotated');
  } else {
    expand.classList.add('open');
    plus.classList.add('rotated');
  }
}

// ===== Coupon Toggle =====
function toggleCoupon() {
  const expand = document.getElementById('couponExpand');
  if (expand.classList.contains('open')) {
    expand.classList.remove('open');
  } else {
    expand.classList.add('open');
  }
}

// ===== Pay Button → Open Payment Method Modal =====
document.addEventListener('DOMContentLoaded', () => {
  const payBtn = document.getElementById('payBtn');
  if (payBtn) {
    payBtn.addEventListener('click', () => {
      showModal('paymentMethodModal');
    });
  }
});

// ===== Payment Method Selection =====
function selectPaymentMethod(method) {
  hideModal('paymentMethodModal');

  if (method === 'upi') {
    // Show UPI account selector
    setTimeout(() => showModal('upiAccountModal'), 200);
  } else {
    // Netbanking or Debit Card → Error
    setTimeout(() => showModal('errorModal'), 200);
  }
}

// ===== UPI Account Selection =====
function selectUpiAccount(type) {
  hideModal('upiAccountModal');

  if (type === 'previous') {
    // Previous account → Show discount summary
    const coursePrice = plans[currentPlan].price;
    const discount = 2000;
    const finalAmount = coursePrice - discount;

    // Update the success modal values
    setTimeout(() => {
      const origEl = document.getElementById('successOriginal');
      const finalEl = document.getElementById('successFinal');
      if (origEl) origEl.textContent = '₹' + coursePrice.toLocaleString('en-IN');
      if (finalEl) finalEl.textContent = '₹' + finalAmount.toLocaleString('en-IN');

      // Update pay button text
      const payFinalBtn = document.querySelector('.btn-pay-final');
      if (payFinalBtn) {
        payFinalBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Pay ₹${finalAmount.toLocaleString('en-IN')}
        `;
      }

      showModal('successModal');
    }, 200);
  } else {
    // New account → Error
    setTimeout(() => showModal('errorModal'), 200);
  }
}

// ===== Confirm Final Payment =====
function confirmFinalPayment() {
  hideModal('successModal');

  // Update confirmed modal amount
  const coursePrice = plans[currentPlan].price;
  const finalAmount = coursePrice - 2000;
  const confirmedAmountEl = document.getElementById('confirmedAmountText');
  if (confirmedAmountEl) {
    confirmedAmountEl.textContent = '₹' + finalAmount.toLocaleString('en-IN');
  }

  setTimeout(() => showModal('confirmedModal'), 200);
}

// ===== Modal Helpers =====
function showModal(id) {
  document.getElementById(id).classList.add('show');
  document.body.style.overflow = 'hidden';
}

function hideModal(id) {
  document.getElementById(id).classList.remove('show');
  document.body.style.overflow = '';
}

function hideAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('show'));
  document.body.style.overflow = '';
}

// ===== Modal Close Functions =====
function closePaymentModal() {
  hideModal('paymentMethodModal');
}

function closeUpiModal() {
  hideModal('upiAccountModal');
}

function closeErrorModal() {
  hideModal('errorModal');
}

function closeSuccessModal() {
  hideModal('successModal');
}

function closeConfirmedModal() {
  hideModal('confirmedModal');
}

function showInvoiceModal() {
  hideModal('confirmedModal');
  setTimeout(() => showModal('invoiceModal'), 200);
}

function closeInvoiceModal() {
  hideModal('invoiceModal');
}

function goBackToMethods() {
  hideAllModals();
  setTimeout(() => showModal('paymentMethodModal'), 200);
}

// ===== Close modals on outside click =====
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay') && e.target.classList.contains('show')) {
    // Check which modal it is
    const id = e.target.id;
    if (id === 'planModal') {
      cancelPlanChange();
    } else {
      hideModal(id);
    }
  }
});

// ===== Close modal on Escape =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideAllModals();
    pendingPlan = null;
  }
});
