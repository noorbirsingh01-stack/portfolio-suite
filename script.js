// Dom Element Declarations
const reserveBtn = document.getElementById('reserve-btn');
const bookingModal = document.getElementById('booking-modal');
const closeModal = document.querySelector('.close-modal');
const resForm = document.getElementById('reservation-form');
const successMsg = document.getElementById('success-msg');

// Open Modal Interface
reserveBtn.addEventListener('click', () => {
    bookingModal.classList.add('active');
});

// Close Modal Interface
closeModal.addEventListener('click', () => {
    bookingModal.classList.remove('active');
    resForm.classList.remove('hidden');
    successMsg.classList.add('hidden');
});

// Close Modal by Clicking Outside Box
window.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
        bookingModal.classList.remove('active');
    }
});

// Handle Form Execution and Data Tracking
resForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page reload
    
    // Capture values from input streams
    const bookingData = {
        name: document.getElementById('cust-name').value,
        guests: document.getElementById('cust-guests').value,
        time: document.getElementById('cust-time').value,
        timestamp: new Date().toISOString()
    };

    // Store log inside client's local session storage
    localStorage.setItem('latest_reservation', JSON.stringify(bookingData));
    
    // UI Update Phase
    resForm.classList.add('hidden');
    successMsg.classList.remove('hidden');
    successMsg.className = "success";
    
    // Log data internally to confirm script integrity
    console.log("Data captured cleanly:", bookingData);
});