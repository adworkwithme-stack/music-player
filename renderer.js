const { ipcRenderer } = require('electron');

let isPlaying = true;
let currentTime = 83;
const totalTime = 225;
let isCompactMode = false;

// Enhanced toggle play function
function togglePlay() {
    const playIcon = document.getElementById('playIcon');
    const statusText = document.querySelector('.status-info span');
    const progressFill = document.querySelector('.progress-fill');
    
    isPlaying = !isPlaying;
    
    if (isPlaying) {
        playIcon.textContent = '⏸';
        statusText.textContent = 'Playing';
        progressFill.style.animationPlayState = 'running';
        // Send notification to system
        showNotification('Now Playing', 'Super shy\' cover - new jeans');
    } else {
        playIcon.textContent = '▶';
        statusText.textContent = 'Paused';
        progressFill.style.animationPlayState = 'paused';
    }
    
    // Update window title
    updateWindowTitle();
}

function previousTrack() {
    console.log('Previous track');
    showNotification('Previous Track', 'Switching to previous song');
}

function nextTrack() {
    console.log('Next track');
    showNotification('Next Track', 'Switching to next song');
}

function showNotification(title, body) {
    if (Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: './assets/icon.png'
        });
    }
}

function updateWindowTitle() {
    const title = isPlaying ? '▶ Pixel Music Player' : '⏸ Pixel Music Player';
    document.title = title;
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Listen for IPC messages from main process
ipcRenderer.on('toggle-play', () => {
    togglePlay();
});

ipcRenderer.on('previous-track', () => {
    previousTrack();
});

ipcRenderer.on('next-track', () => {
    nextTrack();
});

ipcRenderer.on('compact-mode', (event, isCompact) => {
    isCompactMode = isCompact;
    document.body.classList.toggle('compact-mode', isCompact);
});

// Request notification permission
if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
    Notification.requestPermission();
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('Pixel Music Player loaded!');
    updateWindowTitle();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlay();
        }
    });
    
    // Time update interval
    setInterval(() => {
        if (isPlaying && currentTime < totalTime) {
            currentTime++;
            const timeDisplays = document.querySelectorAll('.time-display span');
            if (timeDisplays[0]) {
                timeDisplays[0].textContent = formatTime(currentTime);
            }
        }
    }, 1000);
    
    // Enhanced button interactions
    document.querySelectorAll('.control-btn').forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
        });
        
        btn.addEventListener('mouseup', () => {
            btn.style.transform = '';
        });
    });
});