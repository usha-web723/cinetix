
const movies = [
  {
    id: 1,
    title: "Pushpa 2: The Rule",
    genre: "Action",
    price: 180,
    poster: "images/pushpa2.jpg"
  },
  {
    id: 2,
    title: "Stree 2",
    genre: "Comedy",
    price: 150,
    poster: "images/stree2.jpg"
  },
  {
    id: 3,
    title: "Amaran",
    genre: "Drama",
    price: 170,
    poster: "images/amaran.jpg"
  },
  {
    id: 4,
    title: "Bhool Bhulaiyaa 3",
    genre: "Comedy",
    price: 160,
    poster: "images/bhool-bhulaiyaa3.jpg"
  },
  {
    id: 5,
    title: "Singham Again",
    genre: "Action",
    price: 180,
    poster: "images/singham-again.jpg"
  },
  {
    id: 6,
    title: "Yodha",
    genre: "Action",
    price: 140,
    poster: "images/yodha.jpg"
  },
  {
    id: 7,
    title: "Do Patti",
    genre: "Thriller",
    price: 150,
    poster: "images/do-patti.jpg"
  },
  {
    id: 8,
    title: "Laila Majnu",
    genre: "Drama",
    price: 130,
    poster: "images/laila-majnu.jpg"
  }
];

let cart = JSON.parse(localStorage.getItem("cinetixCart")) || [];
let selectedMovie = null;

const movieGrid = document.getElementById("movieGrid");
const bookingModal = document.getElementById("bookingModal");
const cartModal = document.getElementById("cartModal");

// Display movies
function displayMovies(list) {
  movieGrid.innerHTML = "";

  document.getElementById("movieCount").textContent =
    list.length + " Movies";

  document.getElementById("noMovies").hidden = list.length !== 0;

  list.forEach(movie => {
    movieGrid.innerHTML += `
      <div class="movie-card">
        <img
          src="${movie.poster}"
          alt="${movie.title}"
          onerror="this.onerror=null;this.src='https://placehold.co/400x600/650d1d/ffffff?text=Movie+Poster';"
        >
        <h3>${movie.title}</h3>
        <p>${movie.genre}</p>
        <p>Ticket Price: ₹${movie.price}</p>
        <button onclick="openBooking(${movie.id})">
          Book Tickets
        </button>
      </div>
    `;
  });
}

// Search movies
function filterMovies() {
  const search = document.getElementById("searchMovie")
    .value.toLowerCase();

  const genre = document.getElementById("genreFilter").value;

  const filtered = movies.filter(movie => {
    return (
      movie.title.toLowerCase().includes(search) &&
      (genre === "all" || movie.genre === genre)
    );
  });

  displayMovies(filtered);
}

document.getElementById("searchMovie")
  .addEventListener("input", filterMovies);

document.getElementById("genreFilter")
  .addEventListener("change", filterMovies);

// Open booking
function openBooking(id) {
  selectedMovie = movies.find(movie => movie.id === id);

  document.getElementById("bookingTitle").textContent =
    selectedMovie.title;

  document.getElementById("bookingPrice").textContent =
    "Ticket price: ₹" + selectedMovie.price;

  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  const dateInput = document.getElementById("bookingDate");
  dateInput.min = localDate;
  dateInput.value = localDate;

  document.getElementById("ticketQuantity").value = "1";

  bookingModal.classList.add("show");
}

// Add booking to cart
document.getElementById("addToCart").addEventListener("click", () => {
  if (!selectedMovie) return;

  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("showTime").value;
  const quantity = Number(
    document.getElementById("ticketQuantity").value
  );

  if (!date) {
    alert("Please select a date.");
    return;
  }

  cart.push({
    bookingId: Date.now(),
    title: selectedMovie.title,
    price: selectedMovie.price,
    date,
    time,
    quantity
  });

  saveCart();
  bookingModal.classList.remove("show");

  alert("Tickets added to your CineTix cart!");
});

// Save cart
function saveCart() {
  localStorage.setItem("cinetixCart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart count
function updateCartCount() {
  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;
}

// Open cart
document.getElementById("openCart").addEventListener("click", () => {
  displayCart();
  cartModal.classList.add("show");
});

// Display cart
function displayCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  }

  cart.forEach(item => {
    cartItems.innerHTML += `
      <div class="cart-row">
        <div>
          <strong>${item.title}</strong>
          <p>${item.date} | ${item.time}</p>
          <p>${item.quantity} ticket(s)</p>
        </div>

        <div>
          <strong>₹${item.price * item.quantity}</strong>
          <br>
          <button class="remove-btn"
            onclick="removeBooking(${item.bookingId})">
            Remove
          </button>
        </div>
      </div>
    `;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartTotal").textContent =
    "Total: ₹" + total;
}

// Remove booking
function removeBooking(id) {
  cart = cart.filter(item => item.bookingId !== id);
  saveCart();
  displayCart();
}

// Checkout
document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const history =
    JSON.parse(localStorage.getItem("cinetixBookings")) || [];

  history.push(...cart);

  localStorage.setItem(
    "cinetixBookings",
    JSON.stringify(history)
  );

  cart = [];
  saveCart();
  displayCart();

  alert("Your demo booking is confirmed. Thank you for choosing CineTix!");

  cartModal.classList.remove("show");
});

// Close popups
document.getElementById("closeBooking").addEventListener("click", () => {
  bookingModal.classList.remove("show");
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartModal.classList.remove("show");
});

// Close when clicking outside
[bookingModal, cartModal].forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

// Start website
displayMovies(movies);
updateCartCount();
