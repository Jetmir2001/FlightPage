document.addEventListener("DOMContentLoaded", () => {

  const avatar = document.getElementById("userAvatar");
  const userMenu = document.querySelector(".user-menu");
  const logoutBtn = document.querySelector(".logout-btn");
  const signinBtn = document.querySelector(".btn-login");
  const signupBtn = document.querySelector(".btn-signup");

  function isLoggedIn() {
    return localStorage.getItem("flynowLoggedIn") === "true";
  }

  function getUser() {
    return JSON.parse(localStorage.getItem("flynowUser"));
  }

  function renderAuthState() {
    if (isLoggedIn() && userMenu) {
      const user = getUser();

      if (avatar && user) {
        avatar.textContent = user.name.charAt(0).toUpperCase();
        avatar.style.display = "flex";
      }

      userMenu.style.display = "block";
      signinBtn && (signinBtn.style.display = "none");
      signupBtn && (signupBtn.style.display = "none");

    } else {
      userMenu && (userMenu.style.display = "none");
      avatar && (avatar.style.display = "none");
      signinBtn && (signinBtn.style.display = "inline-flex");
      signupBtn && (signupBtn.style.display = "inline-flex");
    }
  }

  /* Avatar dropdown */
  if (avatar && userMenu) {
    avatar.addEventListener("click", (e) => {
      e.stopPropagation();
      userMenu.classList.toggle("active");
    });
  }

  /* Logout */
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      avatar && (avatar.style.opacity = "0.5");

      setTimeout(() => {
        localStorage.removeItem("flynowLoggedIn");
        localStorage.removeItem("flynowUser");

        userMenu && userMenu.classList.remove("active");
        avatar && (avatar.style.opacity = "1");

        renderAuthState();
      }, 400);
    });
  }

  /* Click outside */
  document.addEventListener("click", () => {
    userMenu && userMenu.classList.remove("active");
  });

  renderAuthState();
});





















let luggagePrice = 0;
let insurancePrice = 0;


function updateTotal() {
  const totalEl = document.getElementById("totalPrice");
  const basePrice = (outbound?.price || 0) + (ret?.price || 0);
  const total = basePrice + luggagePrice + insurancePrice;
  if (totalEl) totalEl.textContent = `Total: €${total.toFixed(2)}`;
}
















document.addEventListener("DOMContentLoaded", () => {

  /* ========================= FLIGHT SUMMARY ========================= */
  const outbound = JSON.parse(sessionStorage.getItem("selectedOutbound"));
  const ret = JSON.parse(sessionStorage.getItem("selectedReturn"));

  const outboundContainer = document.getElementById("outboundDetails");
  const returnContainer = document.getElementById("returnDetails");
  const totalPriceEl = document.getElementById("totalPrice");

  let total = 0;

  function renderFlight(flight, container, title) {
    if (!flight || !container) return;
    total += flight.price;
    container.innerHTML = `
      <h3>${title}</h3>
      <p><strong>${flight.airline}</strong> ${flight.flightNo}</p>
      <p>${flight.from} → ${flight.to}</p>
      <p>${flight.dep} - ${flight.arr}</p>
      <p>Duration: ${flight.duration}</p>
      <p>Stops: ${flight.stops}</p>
      <p>Price: €${flight.price}</p>
    `;
  }

  renderFlight(outbound, outboundContainer, "Outbound Flight");
  renderFlight(ret, returnContainer, "Return Flight");
  totalPriceEl && (totalPriceEl.textContent = `Total: €${total}`);

  /* ========================= PASSENGERS ========================= */
  const passengerContainer = document.getElementById("passengerContainer");
  const addPassengerBtn = document.getElementById("addPassengerBtn");
  let passengerCount = 0;

  function createPassengerCard(id) {
    const card = document.createElement("div");
    card.classList.add("passenger-card");
    card.innerHTML = `
      <div class="passenger-header">
        <h3>Passenger ${id}</h3>
        <button type="button" class="remove-passenger">Remove</button>
      </div>
      <div class="passenger-fields">
        <input type="text" name="fullName${id}" placeholder="Full Name" required>
        <input type="date" name="dob${id}" required>
        <select name="gender${id}" required>
          <option value="">Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
        <input type="text" name="passport${id}" placeholder="Passport No." required>
        <input type="email" name="email${id}" placeholder="Email Address" required>
        <input type="tel" name="phone${id}" placeholder="Phone Number" required>
        <input type="text" name="nationality${id}" placeholder="Nationality" required>
      </div>
    `;
    card.querySelector(".remove-passenger").addEventListener("click", () => card.remove());
    return card;
  }

  addPassengerBtn && addPassengerBtn.addEventListener("click", () => {
    passengerCount++;
    passengerContainer.appendChild(createPassengerCard(passengerCount));
  });

  /* ========================= SEAT MAP ========================= */
  const seatMap = document.getElementById("seatMap");
  const selectedSeatInfo = document.getElementById("selectedSeatInfo");
  const occupiedSeats = [5, 7, 15, 22, 26, 33];

  function renderSeats() {
    if (!seatMap || !selectedSeatInfo) return;
    seatMap.innerHTML = "";
    for (let i = 1; i <= 42; i++) {
      const seat = document.createElement("div");
      seat.className = "seat";
      seat.textContent = i;

      if (i <= 12) seat.classList.add("business");
      if (occupiedSeats.includes(i)) seat.classList.add("occupied");

      const seatType = i % 7 === 1 || i % 7 === 7 ? "Window" : i % 7 === 3 || i % 7 === 5 ? "Aisle" : "Middle";
      const seatClass = i <= 12 ? "Business" : "Economy";
      seat.title = `${seatClass} - ${seatType} Seat`;

      seat.addEventListener("click", () => {
        if (seat.classList.contains("occupied")) return;
        document.querySelectorAll(".seat.selected").forEach(s => s.classList.remove("selected"));
        seat.classList.add("selected");
        selectedSeatInfo.textContent = `Seat ${i} selected — ${seatClass} (${seatType})`;
      });

      seatMap.appendChild(seat);
    }
  }

  renderSeats();

  /* ========================= LUGGAGE ========================= */
  const luggageItems = document.querySelectorAll(".luggage-item");
  luggageItems.forEach(item => {
    item.addEventListener("click", () => {
      luggageItems.forEach(i => i.classList.remove("selected"));
      item.classList.add("selected");
    });
  });

  /* ========================= PAYMENT METHODS ========================= */
  const methods = document.querySelectorAll(".method");
  const cardForm = document.getElementById("payment-form");
  const paypalForm = document.getElementById("paypalForm");
  const appleForm = document.getElementById("appleForm");

  methods.forEach(btn => {
    btn.addEventListener("click", () => {
      [cardForm, paypalForm, appleForm].forEach(f => f.classList.add("hidden"));

      if (btn.dataset.method === "card") cardForm.classList.remove("hidden");
      if (btn.dataset.method === "paypal") paypalForm.classList.remove("hidden");
      if (btn.dataset.method === "apple") appleForm.classList.remove("hidden");

      methods.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });



  

//old code
  if (cardForm) {
    const cardNumberInput = document.getElementById('card-number');
    const cardNameInput = document.getElementById('card-name');
    const cardExpiryInput = document.getElementById('card-expiry');
    const cardCvvInput = document.getElementById('card-cvv');

    const cardNumberPreview = document.getElementById('card-number-preview');
    const cardNamePreview = document.getElementById('card-name-preview');
    const cardExpiryPreview = document.getElementById('card-expiry-preview');
    const cardCvvPreview = document.getElementById('card-cvv-preview');

    const cardPreview = document.getElementById('card-preview');

    const nameError = document.getElementById('name-error');
    const numberError = document.getElementById('number-error');
    const expiryError = document.getElementById('expiry-error');
    const cvvError = document.getElementById('cvv-error');

    cardNumberInput && cardNumberInput.addEventListener('input', () => {
      let val = cardNumberInput.value.replace(/\D/g, '').match(/.{1,4}/g)?.join(' ') || '';
      cardNumberInput.value = val;
      cardNumberPreview.textContent = val || '#### #### #### ####';
    });

    cardNameInput && cardNameInput.addEventListener('input', () => {
      cardNamePreview.textContent = cardNameInput.value.toUpperCase() || 'FULL NAME';
    });

    cardExpiryInput && cardExpiryInput.addEventListener('input', () => {
      let val = cardExpiryInput.value.replace(/\D/g, '');
      if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2, 4);
      cardExpiryInput.value = val;
      cardExpiryPreview.textContent = val || 'MM/YY';
    });

    cardCvvInput && cardCvvInput.addEventListener('input', () => {
      cardCvvPreview.textContent = cardCvvInput.value || '###';
    });

    cardCvvInput && cardCvvInput.addEventListener('focus', () => cardPreview.classList.add('flipped'));
    cardCvvInput && cardCvvInput.addEventListener('blur', () => cardPreview.classList.remove('flipped'));

    cardForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      if (cardNameInput.value.trim().length < 3) { nameError.textContent = "Enter a valid name"; valid = false; } else nameError.textContent = '';
      if (!/^\d{16}$/.test(cardNumberInput.value.replace(/\s/g, ''))) { numberError.textContent = "Enter 16-digit card number"; valid = false; } else numberError.textContent = '';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiryInput.value)) { expiryError.textContent = "Enter MM/YY"; valid = false; } else expiryError.textContent = '';
      if (!/^\d{3}$/.test(cardCvvInput.value)) { cvvError.textContent = "Enter 3-digit CVV"; valid = false; } else cvvError.textContent = '';

     if (valid) {
  // Create a modal to show payment confirmation
  const modal = document.createElement('div');
  modal.classList.add('payment-modal');
  modal.innerHTML = `
    <div class="payment-modal-content">
      <h2>✅ Payment Successful!</h2>
      <p>Thank you for your booking. Your payment of ${totalPriceEl.textContent} has been processed.</p>
      <button id="closeModal">Close</button>
    </div>
  `;
  document.body.appendChild(modal);

  // Close modal functionality
  document.getElementById('closeModal').addEventListener('click', () => {
    modal.remove();
    cardForm.reset();
    cardNumberPreview.textContent = '#### #### #### ####';
    cardNamePreview.textContent = 'FULL NAME';
    cardExpiryPreview.textContent = 'MM/YY';
    cardCvvPreview.textContent = '###';
  });
}

    });
  }








  /* ========================= TRAVEL INSURANCE ========================= */
  const planButtons = document.querySelectorAll(".select-plan-btn");
  const selectedBox = document.getElementById("insuranceSelected");
  const insuranceName = document.getElementById("insuranceName");
  const insurancePrice = document.getElementById("insurancePrice");
  const removeInsurance = document.getElementById("removeInsurance");

  let selectedInsurance = null;

  planButtons.forEach(btn => {
    btn.addEventListener("click", e => {
      const card = e.target.closest(".insurance-card");
      const plan = card.querySelector(".plan-title").textContent;
      const price = card.getAttribute("data-price");

      selectedInsurance = { plan, price };

      insuranceName.textContent = plan;
      insurancePrice.textContent = price;
      selectedBox.classList.remove("hidden");

      updateTotalPrice();
    });
  });

  removeInsurance && removeInsurance.addEventListener("click", () => {
    selectedInsurance = null;
    selectedBox.classList.add("hidden");
    updateTotalPrice();
  });

  function updateTotalPrice() {
    let base = total; // flights total
    if (selectedInsurance) base += Number(selectedInsurance.price);
    totalPriceEl.textContent = `Total: €${base}`;
  }

  /* ========================= NAVBAR ========================= */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger && hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

});
