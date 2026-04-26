// Initialize mock database in localStorage if it doesn't exist
function initDB() {
    const dbVersion = localStorage.getItem('dbVersion');
    if (dbVersion !== '2.2') {
        const movies = {
            1: { title: 'Inception', time: 'Tomorrow, 7:00 PM', totalSeats: 40, bookedSeats: [], theater: 'PVR Cinemas', img: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Sci-Fi', duration: 148 },
            2: { title: 'The Dark Knight', time: 'Tomorrow, 8:30 PM', totalSeats: 40, bookedSeats: [], theater: 'Cinepolis', img: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 152 },
            3: { title: 'Interstellar', time: 'Sunday, 6:00 PM', totalSeats: 40, bookedSeats: [], theater: 'INOX', img: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Sci-Fi', duration: 169 },
            4: { title: 'Avengers: Endgame', time: 'Today, 9:00 PM', totalSeats: 40, bookedSeats: [], theater: 'PVR Cinemas', img: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 181 },
            5: { title: 'Avatar: The Way of Water', time: 'Friday, 5:00 PM', totalSeats: 40, bookedSeats: [], theater: 'Cinepolis', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Sci-Fi', duration: 192 },
            6: { title: 'Spider-Man: No Way Home', time: 'Tomorrow, 4:00 PM', totalSeats: 40, bookedSeats: [], theater: 'INOX', img: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 148 },
            7: { title: 'The Matrix', time: 'Sunday, 8:00 PM', totalSeats: 40, bookedSeats: [], theater: 'PVR Cinemas', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Sci-Fi', duration: 136 },
            8: { title: 'Dune: Part Two', time: 'Today, 7:30 PM', totalSeats: 40, bookedSeats: [], theater: 'Cinepolis', img: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Sci-Fi', duration: 166 },
            9: { title: 'Oppenheimer', time: 'Tomorrow, 6:00 PM', totalSeats: 40, bookedSeats: [], theater: 'INOX', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Drama', duration: 180 },
            10: { title: 'Barbie', time: 'Friday, 8:00 PM', totalSeats: 40, bookedSeats: [], theater: 'PVR Cinemas', img: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Comedy', duration: 114 },
            11: { title: 'John Wick: Chapter 4', time: 'Sunday, 9:30 PM', totalSeats: 40, bookedSeats: [], theater: 'Cinepolis', img: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 169 },
            12: { title: 'Top Gun: Maverick', time: 'Tomorrow, 5:30 PM', totalSeats: 40, bookedSeats: [], theater: 'INOX', img: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 130 },
            13: { title: 'Joker', time: 'Today, 10:00 PM', totalSeats: 40, bookedSeats: [], theater: 'PVR Cinemas', img: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Drama', duration: 122 },
            14: { title: 'The Batman', time: 'Friday, 9:00 PM', totalSeats: 40, bookedSeats: [], theater: 'Cinepolis', img: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 176 },
            15: { title: 'Parasite', time: 'Tomorrow, 7:00 PM', totalSeats: 40, bookedSeats: [], theater: 'INOX', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Thriller', duration: 132 },
            16: { title: 'Gladiator', time: 'Sunday, 5:00 PM', totalSeats: 40, bookedSeats: [], theater: 'PVR Cinemas', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 155 },
            17: { title: 'Mad Max: Fury Road', time: 'Today, 8:30 PM', totalSeats: 40, bookedSeats: [], theater: 'Cinepolis', img: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Action', duration: 120 },
            18: { title: 'Everything Everywhere', time: 'Friday, 7:30 PM', totalSeats: 40, bookedSeats: [], theater: 'INOX', img: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Sci-Fi', duration: 139 },
            19: { title: 'Titanic', time: 'Tomorrow, 4:30 PM', totalSeats: 40, bookedSeats: [], theater: 'PVR Cinemas', img: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Romance', duration: 195 },
            20: { title: 'Jurassic Park', time: 'Sunday, 6:30 PM', totalSeats: 40, bookedSeats: [], theater: 'Cinepolis', img: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', genre: 'Adventure', duration: 127 }
        };
        localStorage.setItem('moviesDB', JSON.stringify(movies));
        localStorage.setItem('dbVersion', '2.2'); // Bump version to force update
    }
    if (!localStorage.getItem('bookingsDB')) {
        localStorage.setItem('bookingsDB', JSON.stringify([]));
    }
}
initDB();

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === 'shivam' && password === 'shivam123') {
        localStorage.setItem('currentUser', 'shivam');
        showToast("Login Successful! Redirecting...", "success");
        setTimeout(() => { window.location.href = 'admin_dashboard.html'; }, 1000);
        return;
    } else if (username === 'shivam') {
        showToast("Incorrect admin password.", "error");
        return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('movieUsers')) || {};
    
    if (registeredUsers[username] && registeredUsers[username] === password) {
        localStorage.setItem('currentUser', username);
        showToast("Login Successful! Redirecting...", "success");
        setTimeout(() => { window.location.href = 'user_dashboard.html'; }, 1000);
    } else if (registeredUsers[username]) {
        showToast("Incorrect password!", "error");
    } else {
        showToast("User not found! Please register first.", "error");
    }
}

function handleRegister(event) {
    event.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    
    if (username === 'shivam') {
        showToast("Cannot register as admin!", "error");
        return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('movieUsers')) || {};
    if (registeredUsers[username]) {
        showToast("Username already exists! Please choose another.", "error");
        return;
    }

    registeredUsers[username] = password;
    localStorage.setItem('movieUsers', JSON.stringify(registeredUsers));

    showToast("Registration Successful! Redirecting to login...", "success");
    setTimeout(() => { window.location.href = 'login.html'; }, 1500);
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function bookShow(movieId) {
    window.location.href = 'booking.html?movie=' + movieId;
}

// ---- MOVIES PAGE LOGIC ----
function loadMovies(theaterFilter = 'All') {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;

    const moviesDB = JSON.parse(localStorage.getItem('moviesDB'));
    moviesGrid.innerHTML = ''; // Clear existing

    // Update active tab styling
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event && event.currentTarget ? event.currentTarget.classList.add('active') : document.querySelector('.tab-btn').classList.add('active');

    for (const [id, movie] of Object.entries(moviesDB)) {
        if (theaterFilter !== 'All' && movie.theater !== theaterFilter) {
            continue;
        }

        const card = document.createElement('div');
        card.className = 'glass-card movie-card';
        card.innerHTML = `
            <div class="badge">${movie.theater}</div>
            <img src="${movie.img}" alt="${movie.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
            <h3>${movie.title}</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.5rem;">${movie.genre} • ${movie.duration} mins</p>
            <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 1rem;"><i class="fa-regular fa-clock"></i> ${movie.time}</p>
            <button class="btn btn-gradient btn-animate" style="width: 100%; padding: 0.6rem;" onclick="bookShow(${id})">Book Ticket</button>
        `;
        moviesGrid.appendChild(card);
    }
}

// ---- BOOKING PAGE LOGIC ----
document.addEventListener('DOMContentLoaded', () => {
    // If on movies page, load movies
    const moviesGrid = document.getElementById('moviesGrid');
    if (moviesGrid) {
        loadMovies('All');
    }

    const seatsContainer = document.querySelector('.seats-container');
    if (seatsContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const movieId = urlParams.get('movie') || 1;
        
        const moviesDB = JSON.parse(localStorage.getItem('moviesDB'));
        const movie = moviesDB[movieId];
        
        if (movie) {
            document.getElementById('movieTitleTime').innerText = `${movie.title} - ${movie.time} @ ${movie.theater}`;
            let availableCount = movie.totalSeats - movie.bookedSeats.length;
            document.getElementById('availableSeatsCount').innerText = availableCount;
            
            for(let i = 0; i < movie.totalSeats; i++) {
                const seat = document.createElement('div');
                seat.classList.add('seat');
                seat.dataset.seatIndex = i;
                
                if(movie.bookedSeats.includes(i)) {
                    seat.classList.add('occupied');
                } else {
                    seat.addEventListener('click', (e) => {
                        if(!seat.classList.contains('occupied')) {
                            seat.classList.toggle('selected');
                            updatePrice();
                        }
                    });
                }
                seatsContainer.appendChild(seat);
            }
        }
    }

    // Initialize My Bookings Page
    const bookingsList = document.getElementById('bookingsList');
    if (bookingsList) {
        loadMyBookings();
    }
});

function updatePrice() {
    const selectedSeats = document.querySelectorAll('.seat.selected');
    const priceElement = document.getElementById('totalPrice');
    if(priceElement) {
        priceElement.innerText = selectedSeats.length * 10;
    }
}

// Show Payment Modal instead of direct booking
function confirmBooking(event) {
    event.preventDefault();
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        showToast("Please log in to book tickets.", "error");
        setTimeout(() => { window.location.href = 'login.html'; }, 1000);
        return;
    }

    const selectedSeats = document.querySelectorAll('.seat.selected');
    if(selectedSeats.length === 0) {
        showToast("Please select at least one seat.", "error");
        return;
    }
    
    document.getElementById('payAmount').innerText = selectedSeats.length * 10;
    document.getElementById('paymentModal').style.display = 'flex';
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

function processPayment(event) {
    event.preventDefault();
    const btn = document.getElementById('payBtn');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    setTimeout(() => {
        const selectedSeatsNodes = document.querySelectorAll('.seat.selected');
        const seatIndexes = Array.from(selectedSeatsNodes).map(s => parseInt(s.dataset.seatIndex));
        
        const urlParams = new URLSearchParams(window.location.search);
        const movieId = urlParams.get('movie') || 1;
        
        const moviesDB = JSON.parse(localStorage.getItem('moviesDB'));
        moviesDB[movieId].bookedSeats.push(...seatIndexes);
        localStorage.setItem('moviesDB', JSON.stringify(moviesDB));

        const bookingsDB = JSON.parse(localStorage.getItem('bookingsDB'));
        const newBooking = {
            id: 'BKG' + Math.floor(Math.random() * 1000000),
            user: localStorage.getItem('currentUser'),
            movieTitle: moviesDB[movieId].title,
            theater: moviesDB[movieId].theater,
            time: moviesDB[movieId].time,
            seatsCount: seatIndexes.length,
            seatNumbers: seatIndexes.map(s => s+1).join(', '),
            totalPaid: seatIndexes.length * 10,
            date: new Date().toLocaleDateString()
        };
        bookingsDB.push(newBooking);
        localStorage.setItem('bookingsDB', JSON.stringify(bookingsDB));

        showToast("Payment Successful! Ticket confirmed.", "success");
        setTimeout(() => { window.location.href = 'my_bookings.html'; }, 1000);
    }, 1500);
}

// ---- MY BOOKINGS LOGIC ----
function loadMyBookings() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    const bookingsDB = JSON.parse(localStorage.getItem('bookingsDB')) || [];
    const myBookings = bookingsDB.filter(b => b.user === currentUser);
    const container = document.getElementById('bookingsList');

    if (myBookings.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:var(--text-muted); margin-top:2rem;">No bookings found. Go book a movie!</p>';
        return;
    }

    container.innerHTML = myBookings.reverse().map(booking => `
        <div class="ticket-card">
            <div class="ticket-content">
                <div class="ticket-header">
                    <h3>${booking.movieTitle} <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: normal;">@ ${booking.theater || 'PVR Cinemas'}</span></h3>
                    <span class="status-badge"><i class="fa-solid fa-circle-check"></i> Confirmed</span>
                </div>
                <div class="ticket-details">
                    <p><i class="fa-regular fa-calendar"></i> ${booking.time}</p>
                    <p><i class="fa-solid fa-couch"></i> Seats: ${booking.seatsCount} (${booking.seatNumbers})</p>
                    <p><i class="fa-solid fa-hashtag"></i> ID: ${booking.id}</p>
                </div>
                <div class="ticket-footer">
                    <span class="price">Total: $${booking.totalPaid}</span>
                    <button class="btn-download" onclick="downloadTicket('${booking.id}')">
                        <i class="fa-solid fa-download"></i> Download
                    </button>
                </div>
            </div>
            <div class="ticket-stub">
                <div class="barcode">|| |||| | ||| || |||</div>
            </div>
        </div>
    `).join('');
}

function downloadTicket(bookingId) {
    const bookingsDB = JSON.parse(localStorage.getItem('bookingsDB'));
    const booking = bookingsDB.find(b => b.id === bookingId);
    
    if(!booking) return;

    const ticketContent = `
========================================
           MOVIE TICKET RECEIPT         
========================================
Booking ID   : ${booking.id}
Status       : CONFIRMED
Date Booked  : ${booking.date}

Movie Title  : ${booking.movieTitle}
Theater      : ${booking.theater || 'PVR Cinemas'}
Show Time    : ${booking.time}
Seats Booked : ${booking.seatsCount} (Seats: ${booking.seatNumbers})
Total Paid   : $${booking.totalPaid}.00

Enjoy your movie! 
========================================
    `;

    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ticket_${booking.id}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// ---- HOME DASHBOARD LOGIC ----
function loadHomeDashboard() {
    const moviesDB = JSON.parse(localStorage.getItem('moviesDB'));
    if (!moviesDB) return;

    const moviesArray = Object.entries(moviesDB).map(([id, movie]) => ({ id, ...movie }));
    
    // 1. Featured Movie (Random)
    const featuredMovie = moviesArray[Math.floor(Math.random() * moviesArray.length)];
    const heroSection = document.getElementById('heroSection');
    if (heroSection) {
        heroSection.style.backgroundImage = `url('${featuredMovie.img}')`;
        document.getElementById('heroTitle').innerText = featuredMovie.title;
        document.getElementById('heroRating').innerHTML = `⭐ ${(Math.random() * 1 + 4).toFixed(1)}/5`;
        document.getElementById('heroMeta').innerText = `${featuredMovie.genre} • ${featuredMovie.duration} mins`;
        document.getElementById('heroDesc').innerText = `Experience the magic of ${featuredMovie.title} playing now at ${featuredMovie.theater}. Book your tickets today and don't miss out on the most anticipated release of the year!`;
        document.getElementById('heroBtn').setAttribute('onclick', `bookShow(${featuredMovie.id})`);
    }

    // 2. Stats
    const bookingsDB = JSON.parse(localStorage.getItem('bookingsDB')) || [];
    const statBookings = document.getElementById('statBookings');
    if (statBookings) {
        statBookings.innerText = 1500 + bookingsDB.length + "+";
    }

    // 3. Now Showing (First 4)
    const nowShowingContainer = document.getElementById('nowShowingPreview');
    if (nowShowingContainer) {
        nowShowingContainer.innerHTML = moviesArray.slice(0, 4).map(movie => `
            <div class="glass-card movie-card">
                <div class="badge" style="font-size: 0.7rem; padding: 0.2rem 0.5rem;">${movie.theater}</div>
                <img src="${movie.img}" alt="${movie.title}" style="width: 100%; height: 280px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
                <h3 style="font-size: 1.1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${movie.title}</h3>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem;">${movie.genre} • ${movie.duration}m</p>
                <button class="btn btn-gradient btn-animate" style="width: 100%; padding: 0.5rem;" onclick="bookShow(${movie.id})">Book</button>
            </div>
        `).join('');
    }

    // 4. Trending Movies (Next 6)
    const trendingContainer = document.getElementById('trendingMovies');
    if (trendingContainer) {
        trendingContainer.innerHTML = moviesArray.slice(4, 10).map(movie => `
            <div class="movie-card" style="cursor: pointer; transition: transform 0.3s;" onclick="bookShow(${movie.id})" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                <div style="position: relative; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
                    <img src="${movie.img}" alt="${movie.title}" style="width: 100%; height: 250px; object-fit: cover; display: block;">
                    <div style="position: absolute; bottom: 0; left: 0; width: 100%; background: linear-gradient(to top, rgba(0,0,0,0.9), transparent); padding: 1rem 0.5rem 0.5rem;">
                        <h4 style="font-size: 0.9rem; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${movie.title}</h4>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // 5. Recent Activity
    const currentUser = localStorage.getItem('currentUser');
    const recentActivityContainer = document.getElementById('recentActivityContent');
    
    if (recentActivityContainer) {
        if (!currentUser) {
            recentActivityContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">Please <a href="login.html" style="color: var(--primary);">login</a> to view recent activity.</p>`;
        } else {
            const userBookings = bookingsDB.filter(b => b.user === currentUser);
            if (userBookings.length > 0) {
                const lastBooking = userBookings[userBookings.length - 1];
                recentActivityContainer.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: rgba(255,255,255,0.05); border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);">
                        <div style="width: 40px; height: 40px; background: rgba(16, 185, 129, 0.2); color: #34d399; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <div>
                            <h4 style="margin: 0; font-size: 0.95rem;">${lastBooking.movieTitle}</h4>
                            <p style="margin: 0; color: var(--text-muted); font-size: 0.8rem;">${lastBooking.seatsCount} Seats • ${lastBooking.theater}</p>
                        </div>
                    </div>
                    <button class="btn btn-action secondary" style="width: 100%; margin-top: 1rem; padding: 0.5rem; font-size: 0.85rem;" onclick="window.location.href='my_bookings.html'">View All History</button>
                `;
            } else {
                recentActivityContainer.innerHTML = `
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">You haven't booked any tickets yet.</p>
                    <button class="btn btn-gradient btn-animate" style="width: 100%; padding: 0.5rem;" onclick="window.location.href='movies.html'">Browse Movies</button>
                `;
            }
        }
    }
}

// ---- LOCATION FEATURE ----
function findTheatersNearMe() {
    const btn = document.getElementById('btnFindTheaters');
    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';
        btn.disabled = true;
    }

    if (!navigator.geolocation) {
        showToast("Geolocation is not supported by your browser. Opening general search.", "error");
        setTimeout(() => { window.open('https://www.google.com/maps/search/Movie+Theaters', '_blank'); }, 1000);
        resetMapButton(btn);
        return;
    }

    // Check which theater tab is currently active to refine the search
    let activeTheater = 'Movie Theaters';
    const activeTab = document.querySelector('.tab-btn.active');
    if (activeTab && activeTab.innerText !== 'All Theaters') {
        activeTheater = activeTab.innerText + ' Cinemas';
    }

    navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        // Search for specific or general theaters near the user's exact coordinates
        const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(activeTheater)}/@${lat},${lng},14z`;
        window.open(mapsUrl, '_blank');
        resetMapButton(btn);
    }, (error) => {
        console.warn("Geolocation error:", error);
        showToast("Unable to retrieve your location. Opening general search.", "error");
        setTimeout(() => { window.open(`https://www.google.com/maps/search/${encodeURIComponent(activeTheater)}`, '_blank'); }, 1000);
        resetMapButton(btn);
    });
}

function resetMapButton(btn) {
    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-location-dot"></i> Find Theaters Near Me';
        btn.disabled = false;
    }
}

// ---- CUSTOM TOAST NOTIFICATIONS ----
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-circle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
