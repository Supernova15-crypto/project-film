// Harga tiket per kursi
const ticketPrice = 50000;

// Modal Info Film
const filmModal = document.getElementById('filmModal');
filmModal.addEventListener('show.bs.modal', event => {
  const card = event.relatedTarget;
  const title = card.getAttribute('data-title');
  const rating = card.getAttribute('data-rating');
  const synopsis = card.getAttribute('data-synopsis');
  const jadwal = card.getAttribute('data-jadwal');

  document.getElementById('filmTitle').textContent = title;
  document.getElementById('filmRating').textContent = rating;
  document.getElementById('filmSynopsis').textContent = synopsis;
  document.getElementById('filmJadwal').textContent = jadwal;

  generateSeats();
});

// Generate kursi bioskop
function generateSeats() {
  const seatContainer = document.getElementById('seatContainer');
  seatContainer.innerHTML = "";
  let rows = 5, cols = 8;

  for (let r = 0; r < rows; r++) {
    const rowDiv = document.createElement('div');
    rowDiv.classList.add("d-flex");
    for (let c = 0; c < cols; c++) {
      const seat = document.createElement('div');
      seat.classList.add("seat");
      seat.textContent = String.fromCharCode(65 + r) + (c + 1);

      if (Math.random() < 0.2) seat.classList.add("occupied"); // kursi random terisi

      seat.addEventListener("click", () => selectSeat(seat));
      rowDiv.appendChild(seat);
    }
    seatContainer.appendChild(rowDiv);
  }

  updateTotal();
}

function selectSeat(seat) {
  if (seat.classList.contains("occupied")) return;
  seat.classList.toggle("selected");
  updateTotal();
}

function updateTotal() {
  const selectedSeats = document.querySelectorAll(".seat.selected");
  const total = selectedSeats.length * ticketPrice;
  document.getElementById("totalPrice").textContent = total.toLocaleString();
}

// Konfirmasi pesanan
document.getElementById("confirmBtn").addEventListener("click", () => {
  const selectedSeats = document.querySelectorAll(".seat.selected");
  const method = document.getElementById("paymentMethod").value;

  if (selectedSeats.length === 0) {
    alert("⚠️ Silakan pilih kursi terlebih dahulu!");
    return;
  }
  if (!method) {
    alert("⚠️ Silakan pilih metode pembayaran!");
    return;
  }

  let seats = [];
  selectedSeats.forEach(s => seats.push(s.textContent));
  alert(`✅ Pemesanan berhasil!\nKursi: ${seats.join(", ")}\nTotal: Rp ${(seats.length * ticketPrice).toLocaleString()}\nMetode: ${method}`);
});

// Search Film
document.getElementById('searchFilm').addEventListener('keyup', function() {
  let filter = this.value.toLowerCase();
  let films = document.querySelectorAll('#filmList .card');
  films.forEach(card => {
    let title = card.querySelector('.card-title').textContent.toLowerCase();
    card.parentElement.style.display = title.includes(filter) ? "" : "none";
  });
});

// Dark/Light Mode Toggle - Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Check for saved user preference, if any, on load - APPLY TO ALL PAGES
  const savedMode = localStorage.getItem('darkMode');
  if (savedMode === 'true') {
    document.body.classList.add('dark-mode');
  }

  // Check if the toggle exists and set its state
  const modeToggle = document.getElementById('modeToggle');
  if (modeToggle) {
    modeToggle.checked = savedMode === 'true';

    // Add event listener for toggle switch (only on index.html)
    modeToggle.addEventListener('change', function() {
      if (this.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'true');
      } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'false');
      }
    });
  }
});
