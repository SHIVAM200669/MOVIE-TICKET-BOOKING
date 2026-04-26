document.addEventListener('DOMContentLoaded', () => {
    // Only load if on admin page
    if (document.getElementById('adminTotalUsers')) {
        loadAdminDashboard();
    }
});

function switchAdminTab(tab) {
    document.getElementById('section-overview').style.display = 'none';
    document.getElementById('section-movies').style.display = 'none';
    document.getElementById('tab-overview').style.color = 'var(--text-color)';
    document.getElementById('tab-movies').style.color = 'var(--text-color)';

    document.getElementById('section-' + tab).style.display = 'block';
    document.getElementById('tab-' + tab).style.color = 'var(--primary)';

    if (tab === 'overview') {
        loadAdminDashboard();
    } else if (tab === 'movies') {
        loadAdminMovies();
    }
}

function loadAdminDashboard() {
    // 1. Calculate and Render Stats
    const movieUsers = JSON.parse(localStorage.getItem('movieUsers')) || {};
    const bookingsDB = JSON.parse(localStorage.getItem('bookingsDB')) || [];
    const moviesDB = JSON.parse(localStorage.getItem('moviesDB')) || {};

    const totalUsers = Object.keys(movieUsers).length;
    const totalBookings = bookingsDB.length;
    const totalMovies = Object.keys(moviesDB).length;
    const totalRevenue = bookingsDB.reduce((sum, b) => sum + (b.totalPaid || 0), 0);

    document.getElementById('adminTotalUsers').innerText = totalUsers;
    document.getElementById('adminTotalBookings').innerText = totalBookings;
    document.getElementById('adminTotalMovies').innerText = totalMovies;
    document.getElementById('adminTotalRevenue').innerText = "$" + totalRevenue;

    // 2. Render Bookings Table
    const tableBody = document.getElementById('adminBookingsTableBody');
    if (bookingsDB.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">No bookings found.</td></tr>';
    } else {
        tableBody.innerHTML = bookingsDB.slice().reverse().map(b => `
            <tr>
                <td><span style="font-family: monospace; color: var(--text-muted);">${b.id}</span></td>
                <td style="font-weight: 600;">${b.user}</td>
                <td>${b.movieTitle}</td>
                <td><span class="badge" style="position: static; font-size: 0.7rem; padding: 0.2rem 0.5rem;">${b.theater || 'PVR'}</span></td>
                <td>${b.seatsCount}</td>
                <td style="color: #34d399; font-weight: bold;">$${b.totalPaid}</td>
                <td><span class="status-badge"><i class="fa-solid fa-circle-check"></i> Confirmed</span></td>
            </tr>
        `).join('');
    }
}

function loadAdminMovies() {
    const moviesDB = JSON.parse(localStorage.getItem('moviesDB')) || {};
    const tableBody = document.getElementById('adminMoviesTableBody');
    
    const rows = Object.entries(moviesDB).map(([id, movie]) => `
        <tr>
            <td>${id}</td>
            <td><img src="${movie.img}" alt="${movie.title}" width="50" height="70"></td>
            <td style="font-weight: 600;">${movie.title}<br><span style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted);">${movie.genre} • ${movie.duration}m</span></td>
            <td>${movie.theater}</td>
            <td>${movie.time}</td>
            <td>${movie.totalSeats}</td>
            <td>
                <button class="admin-action-btn" onclick="editMovie('${id}')"><i class="fa-solid fa-pen"></i> Edit</button>
                <button class="admin-action-btn delete" onclick="deleteMovie('${id}')"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
    
    tableBody.innerHTML = rows;
}

function openMovieModal() {
    document.getElementById('movieForm').reset();
    document.getElementById('movieIdInput').value = '';
    document.getElementById('movieModalTitle').innerText = 'Add New Movie';
    document.getElementById('movieModal').style.display = 'flex';
}

function closeMovieModal() {
    document.getElementById('movieModal').style.display = 'none';
}

function saveMovie(event) {
    event.preventDefault();
    const moviesDB = JSON.parse(localStorage.getItem('moviesDB')) || {};
    
    const idInput = document.getElementById('movieIdInput').value;
    const isNew = !idInput;
    
    // Generate new ID if adding
    const newId = isNew ? Math.max(...Object.keys(moviesDB).map(n => parseInt(n)), 0) + 1 : idInput;
    
    moviesDB[newId] = {
        title: document.getElementById('movieTitle').value,
        theater: document.getElementById('movieTheater').value,
        genre: document.getElementById('movieGenre').value,
        duration: parseInt(document.getElementById('movieDuration').value),
        time: document.getElementById('movieTime').value,
        totalSeats: parseInt(document.getElementById('movieTotalSeats').value),
        img: document.getElementById('movieImg').value,
        bookedSeats: isNew ? [] : (moviesDB[newId].bookedSeats || [])
    };
    
    localStorage.setItem('moviesDB', JSON.stringify(moviesDB));
    closeMovieModal();
    loadAdminMovies();
    loadAdminDashboard(); // Update stats
    showToast(isNew ? "Movie added successfully!" : "Movie updated successfully!", "success");
}

function editMovie(id) {
    const moviesDB = JSON.parse(localStorage.getItem('moviesDB'));
    const movie = moviesDB[id];
    
    if(!movie) return;
    
    document.getElementById('movieIdInput').value = id;
    document.getElementById('movieTitle').value = movie.title;
    document.getElementById('movieTheater').value = movie.theater || 'PVR Cinemas';
    document.getElementById('movieGenre').value = movie.genre;
    document.getElementById('movieDuration').value = movie.duration;
    document.getElementById('movieTime').value = movie.time;
    document.getElementById('movieTotalSeats').value = movie.totalSeats;
    document.getElementById('movieImg').value = movie.img;
    
    document.getElementById('movieModalTitle').innerText = 'Edit Movie: ' + movie.title;
    document.getElementById('movieModal').style.display = 'flex';
}

function deleteMovie(id) {
    if(confirm("Are you sure you want to delete this movie? This action cannot be undone.")) {
        const moviesDB = JSON.parse(localStorage.getItem('moviesDB'));
        delete moviesDB[id];
        localStorage.setItem('moviesDB', JSON.stringify(moviesDB));
        loadAdminMovies();
        loadAdminDashboard();
    }
}
