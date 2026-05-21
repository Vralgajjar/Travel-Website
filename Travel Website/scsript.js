// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');

  if(document.body.classList.contains('light')) {
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});

// BOOKING MODAL
const bookingBtns = document.querySelectorAll('.book-btn');
const bookingModal = document.getElementById('bookingModal');
const closeBooking = document.getElementById('closeBooking');
const bookingForm = document.getElementById('bookingForm');
const paymentModal = document.getElementById('paymentModal');
const payNow = document.getElementById('payNow');

bookingBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    bookingModal.classList.add('open');
  });
});

closeBooking.addEventListener('click', () => {
  bookingModal.classList.remove('open');
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  bookingModal.classList.remove('open');
  paymentModal.classList.add('open');
});

payNow.addEventListener('click', () => {

  payNow.innerHTML = 'Processing...';

  setTimeout(() => {

    payNow.innerHTML = 'Payment Successful';

    setTimeout(() => {
      alert('Trip Booked Successfully');

      paymentModal.classList.remove('open');

      location.reload();

    }, 1500);

  }, 2000);

});