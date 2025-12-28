// Data loaded from window.studyData

// DOM Elements
const tracksContainer = document.getElementById('tracksContainer');
const scheduleList = document.getElementById('scheduleList');
const userNameElements = {
    header: document.getElementById('headerName'),
    sidebar: document.getElementById('userName'),
    avatar: document.getElementById('userAvatar'),
    level: document.getElementById('userLevel')
};
const stats = {
    streak: document.getElementById('streakDisplay'),
    xp: document.getElementById('xpDisplay')
};

// Initialize App
function init() {
    loadUserProfile();
    renderTracks();
    renderSchedule();
}

function loadUserProfile() {
    const user = window.studyData.user;
    userNameElements.header.textContent = user.name;
    userNameElements.sidebar.textContent = user.name;
    userNameElements.avatar.textContent = user.name.charAt(0);
    userNameElements.level.textContent = user.level;

    stats.streak.textContent = `${user.streak} Day Streak`;
    stats.xp.textContent = `${user.xp} XP`;
}

function renderTracks() {
    tracksContainer.innerHTML = '';

    window.studyData.tracks.forEach(track => {
        const trackCard = document.createElement('div');
        trackCard.className = 'glass-card track-card';
        trackCard.style.borderLeft = `4px solid ${track.color}`;

        const progressPercent = Math.round((track.completedModules / track.totalModules) * 100);

        trackCard.innerHTML = `
            <div class="track-header">
                <div>
                    <div class="track-title">${track.title}</div>
                    <div class="track-desc">${track.description}</div>
                </div>
                <div style="text-align: right; color: ${track.color}; font-weight: 700;">
                    ${progressPercent}%
                </div>
            </div>
            <div style="display: flex; gap: 0.5rem; font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                <span>${track.completedModules}/${track.totalModules} Modules</span>
            </div>
            <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${progressPercent}%; background: ${track.color};"></div>
            </div>
        `;

        tracksContainer.appendChild(trackCard);
    });
}

function renderSchedule() {
    scheduleList.innerHTML = '';

    window.studyData.schedule.forEach(item => {
        const scheduleItem = document.createElement('div');
        scheduleItem.className = 'schedule-item';
        scheduleItem.style.borderColor = getTaskColor(item.type);

        scheduleItem.innerHTML = `
            <div class="time">${item.time}</div>
            <div class="task-name">${item.task}</div>
            <div class="task-type" style="color: ${getTaskColor(item.type)}">${item.type.toUpperCase()}</div>
        `;

        scheduleList.appendChild(scheduleItem);
    });
}

function getTaskColor(type) {
    const colors = {
        'study': 'var(--neon-blue)',
        'code': 'var(--neon-purple)',
        'read': 'var(--neon-pink)'
    };
    return colors[type] || 'white';
}

// Start
document.addEventListener('DOMContentLoaded', init);
