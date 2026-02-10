const movies = [
    { 
        id: 1, 
        title: "Into the Grizzly Maze", 
        year: 2015, 
        genres: ["Hành động", "Phiêu lưu", "Kinh dị"], 
        director: "David Hackl", 
        desc: " Hai anh em lâu ngày gặp lại tụ họp tại ngôi nhà thuở nhỏ giữa hoang dã Alaska. Họ bắt đầu chuyến leo núi kéo dài hai ngày và bị một con gấu nâu hung dữ theo dõi suốt chặng đường." ,
        poster: "https://www.aceshowbiz.com/images/still/into-the-grizzly-maze-pstr01.jpg" 
    },
    { 
        id: 2, 
        title: "The Dark Knight", 
        year: 2008, 
        genres: ["Hành động", "Tội phạm"], 
        director: "Christopher Nolan", 
        desc: "Batman đối đầu Joker...", 
        poster: "https://www.themoviedb.org/t/p/original/pKKvCaL1TPTVtbI6EeliyND3api.jpg" 
    },
    { 
        id: 3, 
        title: "Interstellar", 
        year: 2014, 
        genres: ["Khoa học viễn tưởng", "Phiêu lưu"], 
        director: "Christopher Nolan", 
        desc: "Hành trình xuyên không gian...", 
        poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" 
    },
    { 
        id: 4, 
        title: "Trận Chiến Sau Trận Chiến – One Battle After Another", 
        year: 2025, 
        genres: ["Hành động", "Hình sự", "Tâm lý"], 
        director: "Paul Thomas Anderson", 
        desc: "Sau 16 năm biệt tăm, kẻ thù tàn ác bỗng nhiên xuất hiện trở lại. Nhóm bạn cách mạng năm xưa buộc phải tái hợp, cùng nhau giải cứu con gái của một người đồng đội.", 
        poster: "https://reviewphim.blog/wp-content/uploads/2025/09/one-battle-after-another.jpg" 
    },
    { 
        id: 5, 
        title: "Trốn chạy tử thần – The Running Man", 
        year: 2008, 
        genres: ["Hành động", "Phiêu lưu", "Giả tưởng"], 
        director: "Edgar Wright", 
        desc: "Một người đàn ông tham gia một trò chơi truyền hình kỳ lạ, nơi người chơi được tự do đi bất cứ đâu trên thế giới. Nhưng luật chơi tàn khốc: họ sẽ bị những thợ săn chuyên nghiệp truy đuổi để... thủ tiêu.", 
        poster: "https://www.themoviedb.org/t/p/original/pKKvCaL1TPTVtbI6EeliyND3api.jpg" 
    },
];

const movieGrid = document.getElementById('movie-grid');
const genreFilters = document.getElementById('genre-filters');
const searchInput = document.getElementById('search-input');

// 2. Render danh sách phim
function renderMovies(data) {
    movieGrid.innerHTML = data.map(movie => `
        <div class="movie-card" onclick="showDetail(${movie.id})">
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="movie-info">
                <h4>${movie.title}</h4>
                <p>${movie.year}</p>
            </div>
        </div>
    `).join('');
}

// 3. Tự động lấy danh sách thể loại (không trùng lặp)
function renderGenres() {
    const allGenres = [...new Set(movies.flatMap(m => m.genres))];
    genreFilters.innerHTML = allGenres.map(genre => `
        <label><input type="checkbox" value="${genre}" class="genre-cb"> ${genre}</label><br>
    `).join('');
}

// 4. Logic Lọc phim (Tích hợp Search + Checkbox)
function filterMovies() {
    const searchTerm = searchInput.value.toLowerCase();
    const checkedGenres = Array.from(document.querySelectorAll('.genre-cb:checked')).map(cb => cb.value);

    const filtered = movies.filter(m => {
        const matchSearch = m.title.toLowerCase().includes(searchTerm);
        const matchGenre = checkedGenres.length === 0 || checkedGenres.some(g => m.genres.includes(g));
        return matchSearch && matchGenre;
    });
    renderMovies(filtered);
}

// 5. Debounce cho tìm kiếm
function debounce(func, timeout = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
}

const processChange = debounce(() => filterMovies());
searchInput.addEventListener('keyup', processChange);
genreFilters.addEventListener('change', filterMovies);

// 6. Modal Chi tiết phim
const modal = document.getElementById('movie-modal');
const modalBody = document.getElementById('modal-body');

window.showDetail = (id) => {
    const movie = movies.find(m => m.id === id);
    modalBody.innerHTML = `
        <div style="display:flex; gap:20px">
            <img src="${movie.poster}" style="width:300px">
            <div>
                <h2>${movie.title} (${movie.year})</h2>
                <p><strong>Đạo diễn:</strong> ${movie.director}</p>
                <p><strong>Thể loại:</strong> ${movie.genres.join(', ')}</p>
                <p>${movie.desc}</p>
            </div>
        </div>
    `;
    modal.style.display = "block";
}

document.querySelector('.close-modal').onclick = () => modal.style.display = "none";

// 7. Dark Mode & LocalStorage
const themeToggle = document.getElementById('theme-toggle');
themeToggle.onclick = () => {
    document.body.classList.toggle('dark-mode');
    const mode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', mode);
};

// Khởi tạo trạng thái ban đầu
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
renderGenres();
renderMovies(movies);