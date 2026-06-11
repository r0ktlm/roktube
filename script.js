// Video Data
const videos = [
    {
        id: 0,
        title: "Zombie Pew Pew",
        url: "https://huggingface.co/rktimsardar/vidz/resolve/main/memories/zombiepewpewpew.mp4",
        views: "67M views",
        uploadDate: "Oct 12, 2021",
        thumbnail: "https://huggingface.co/rktimsardar/vidz/resolve/main/thumbs/zombie.jpg"
    },
    {
        id: 1,
        title: "Ke Hobe Kotipoti",
        url: "https://huggingface.co/rktimsardar/vidz/resolve/main/memories/kehobekotipoti.mp4",
        views: "469B views",
        uploadDate: "Jan 05, 2021",
        thumbnail: "https://huggingface.co/rktimsardar/vidz/resolve/main/thumbs/KBC.jpg"
    },
    {
        id: 2,
        title: "Exam Pera",
        url: "https://huggingface.co/rktimsardar/vidz/resolve/main/memories/exam_pera.mp4",
        views: "420M views",
        uploadDate: "Nov 20, 2021",
        thumbnail: "https://huggingface.co/rktimsardar/vidz/resolve/main/thumbs/final.png"
    },
    {
        id: 3,
        title: "Beat It ft. Roktim & Asif",
        url: "https://huggingface.co/rktimsardar/vidz/resolve/main/memories/beat_it_apo8_prob3.mp4",
        views: "1 Morbillion views",
        uploadDate: "Mar 15, 2021",
        thumbnail: "https://huggingface.co/rktimsardar/vidz/resolve/main/thumbs/beatitjpg.jpg"
    },
    {
        id: 4,
        title: "অদ্ভুতুড়ে",
        url: "https://huggingface.co/rktimsardar/vidz/resolve/main/memories/horror.mp4",
        views: "1 Sextillion views",
        uploadDate: "Apr 01, 2021",
        thumbnail: "https://huggingface.co/rktimsardar/vidz/resolve/main/thumbs/horror.png"
    },
    {
        id: 5,
        title: "আজব ওয়াইফাই",
        url: "https://huggingface.co/rktimsardar/vidz/resolve/main/memories/wifi.mp4",
        views: "123321 views",
        uploadDate: "May 10, 2021",
        thumbnail: "https://huggingface.co/rktimsardar/vidz/resolve/main/thumbs/wifi.png"
    },
    {
        id: 6,
        title: "Deshbashito",
        url: "https://huggingface.co/rktimsardar/vidz/resolve/main/memories/desbasito.mp4",
        views: "1 Niggalion views",
        uploadDate: "Jun 22, 2021",
        thumbnail: "https://huggingface.co/rktimsardar/vidz/resolve/main/thumbs/deshbashito.png "
    }
];

// Shuffle function (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Randomize order on visit
shuffleArray(videos);

let currentVideoIndex = 0;

// DOM Elements
const videoPlayer = document.getElementById('main-video');
const gridContainer = document.getElementById('video-grid');
const speedSelect = document.getElementById('speed-select');
const titleDisplay = document.getElementById('current-video-title');
const statsDisplay = document.getElementById('current-video-stats');

// Render Video Grid
function renderGrid() {
    gridContainer.innerHTML = videos.map((video, index) => `
        <div class="video-card ${index === currentVideoIndex ? 'active' : ''}" onclick="playVideo(${index})">
            <div class="card-thumb">
                <img src="${video.thumbnail}" alt="${video.title}" class="card-img" onerror="this.src='https://placehold.co/600x400?text=Video'">
                <div class="card-overlay">
                    <div class="mini-play-icon">
                        <div class="mini-play-arrow"></div>
                    </div>
                </div>
            </div>
            <div class="card-info">
                <h3 class="card-title">${video.title}</h3>
                <p class="card-meta">${video.views}</p>
            </div>
        </div>
    `).join('');
}

// Play Selected Video
window.playVideo = function (index) {
    currentVideoIndex = index;
    const video = videos[index];

    // Update player source
    videoPlayer.src = video.url;
    videoPlayer.muted = false; // Ensure sound is on
    videoPlayer.load(); // Load the new source
    videoPlayer.play();

    // Update title
    titleDisplay.textContent = video.title;
    statsDisplay.textContent = `${video.views} • ${video.uploadDate}`;

    // Update active state in grid
    renderGrid();

    console.log(`Now playing: ${video.title}`);
};

// Controls Functions
function skip(seconds) {
    videoPlayer.currentTime += seconds;
}

function nextVideo() {
    currentVideoIndex = (currentVideoIndex + 1) % videos.length;
    playVideo(currentVideoIndex);
}

function prevVideo() {
    currentVideoIndex = (currentVideoIndex - 1 + videos.length) % videos.length;
    playVideo(currentVideoIndex);
}

// Event Listeners
document.getElementById('btn-prev').addEventListener('click', prevVideo);
document.getElementById('btn-next').addEventListener('click', nextVideo);
document.getElementById('btn-back10').addEventListener('click', () => skip(-10));
document.getElementById('btn-fwd10').addEventListener('click', () => skip(10));

document.getElementById('btn-fullscreen').addEventListener('click', async () => {
    try {
        // Check for iOS-specific video fullscreen (most reliable on mobile Safari)
        if (videoPlayer.webkitEnterFullscreen) {
            videoPlayer.webkitEnterFullscreen();
        } else if (videoPlayer.requestFullscreen) {
            await videoPlayer.requestFullscreen();
        } else if (videoPlayer.webkitRequestFullscreen) { /* Safari desktop */
            await videoPlayer.webkitRequestFullscreen();
        } else if (videoPlayer.msRequestFullscreen) { /* IE11 */
            await videoPlayer.msRequestFullscreen();
        } else if (document.documentElement.requestFullscreen) {
            // Fallback: fullscreen the whole document
            await document.documentElement.requestFullscreen();
        }

        // Attempt to lock orientation to landscape
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(err => {
                console.log("Orientation lock failed: ", err);
            });
        }
    } catch (err) {
        console.error("Fullscreen failed: ", err);
    }
});

speedSelect.addEventListener('change', (e) => {
    videoPlayer.playbackRate = parseFloat(e.target.value);
});

document.getElementById('btn-comments').addEventListener('click', () => {
    document.getElementById('f06a005e_1767828173').scrollIntoView({ behavior: 'smooth' });
});

// Sync speed select with video player state
videoPlayer.onratechange = () => {
    speedSelect.value = videoPlayer.playbackRate;
};

// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

// Check saved theme
if (localStorage.getItem('theme') === 'night') {
    body.classList.add('night-mode');
    themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
    body.classList.toggle('night-mode');

    if (body.classList.contains('night-mode')) {
        themeBtn.textContent = '☀️';
        localStorage.setItem('theme', 'night');
    } else {
        themeBtn.textContent = '🌙';
        localStorage.setItem('theme', 'day');
    }
});

// Initialize session
function init() {
    renderGrid();
    // Play the first video in the randomized list
    playVideo(0);

    // Splash Screen handling
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        // Hide splash screen on click
        splashScreen.addEventListener('click', () => {
            splashScreen.classList.add('hidden');
        });

        // Auto-hide after 3 seconds
        setTimeout(() => {
            splashScreen.classList.add('hidden');
        }, 3000);
    }
}

init();
