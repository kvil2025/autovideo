// ============================================
// 🎬 AutoVideo AI - Frontend Logic
// ============================================

const API_BASE = window.location.origin;

// State
let videos = [];
let pollingIntervals = new Map();

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    // Setup navigation
    setupNavigation();

    // Setup form handlers
    setupFormHandlers();

    // Load initial data
    await loadVideos();

    // Start polling for generating videos
    startPolling();

    console.log('✅ AutoVideo AI initialized');
}

// ============================================
// Navigation
// ============================================
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            showView(view);

            // Update active state
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // New video button
    document.getElementById('new-video-btn')?.addEventListener('click', () => {
        showView('create');
        document.querySelector('[data-view="create"]').classList.add('active');
        document.querySelector('[data-view="dashboard"]').classList.remove('active');
    });
}

function showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    // Show selected view
    const targetView = document.getElementById(`${viewName}-view`);
    if (targetView) {
        targetView.classList.add('active');
    }
}

// Make showView globally available
window.showView = showView;

// ============================================
// Model Duration Config
// ============================================
const MODEL_DURATIONS = {
    'zeroscope-v2-xl': [
        { value: '3s', label: '3 segundos' },
        { value: '5s', label: '5 segundos' }
    ],
    'animatediff': [
        { value: '5s', label: '5 segundos' },
        { value: '8s', label: '8 segundos' },
        { value: '10s', label: '10 segundos' }
    ],
    'stable-video-diffusion': [
        { value: '3s', label: '3 segundos' },
        { value: '5s', label: '5 segundos' }
    ],
    'luma-ray': [
        { value: '5s', label: '5 segundos' },
        { value: '8s', label: '8 segundos' },
        { value: '10s', label: '10 segundos' }
    ]
};

function updateDurationOptions() {
    const modelSelect = document.getElementById('model');
    const durationSelect = document.getElementById('duration');

    if (!modelSelect || !durationSelect) return;

    const selectedModel = modelSelect.value;
    const durations = MODEL_DURATIONS[selectedModel] || MODEL_DURATIONS['zeroscope-v2-xl'];

    // Clear current options
    durationSelect.innerHTML = '';

    // Add new options
    durations.forEach(duration => {
        const option = document.createElement('option');
        option.value = duration.value;
        option.textContent = duration.label;
        durationSelect.appendChild(option);
    });
}

// ============================================
// Form Handlers
// ============================================
function setupFormHandlers() {
    const createForm = document.getElementById('create-form');
    const modelSelect = document.getElementById('model');

    if (createForm) {
        createForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleCreateVideo();
        });
    }

    // Listen for model changes to update duration options
    if (modelSelect) {
        modelSelect.addEventListener('change', updateDurationOptions);
        // Initialize duration options on load
        updateDurationOptions();
    }
}

async function handleCreateVideo() {
    const prompt = document.getElementById('prompt').value.trim();
    const duration = document.getElementById('duration').value;
    const model = document.getElementById('model').value;
    const generateBtn = document.getElementById('generate-btn');

    if (!prompt) {
        showToast('error', 'Error', 'Por favor ingresa una descripción del video');
        return;
    }

    // Disable button
    generateBtn.disabled = true;
    generateBtn.innerHTML = '<div class="loading-spinner"></div> Generando...';

    try {
        const response = await fetch(`${API_BASE}/api/videos/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt, duration, model })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al crear el video');
        }

        showToast('success', '¡Video en cola!', 'Tu video está siendo generado. Esto puede tomar 1-3 minutos.');

        // Reset form
        document.getElementById('create-form').reset();

        // Go to dashboard
        showView('dashboard');
        document.querySelector('[data-view="dashboard"]').classList.add('active');
        document.querySelector('[data-view="create"]').classList.remove('active');

        // Reload videos
        await loadVideos();

    } catch (error) {
        console.error('Error creating video:', error);
        showToast('error', 'Error', error.message);
    } finally {
        // Re-enable button
        generateBtn.disabled = false;
        generateBtn.innerHTML = '<span class="icon">✨</span> Generar Video <div class="btn-shine"></div>';
    }
}

// ============================================
// Load Videos
// ============================================
async function loadVideos() {
    try {
        const response = await fetch(`${API_BASE}/api/videos`);
        const data = await response.json();

        videos = data.videos || [];
        renderVideos();
        updateStats();

    } catch (error) {
        console.error('Error loading videos:', error);
        showToast('error', 'Error', 'No se pudieron cargar los videos');
    }
}

// ============================================
// Render Videos
// ============================================
function renderVideos() {
    const videosList = document.getElementById('videos-list');
    const emptyState = document.getElementById('empty-state');

    if (!videosList) return;

    if (videos.length === 0) {
        emptyState.classList.remove('hidden');
        videosList.innerHTML = '';
        return;
    }

    emptyState.classList.add('hidden');

    videosList.innerHTML = videos.map(video => `
    <div class="video-card" data-video-id="${video.id}">
      <div class="video-thumbnail">
        ${video.video_url
            ? `<img src="${video.video_url}" alt="Video thumbnail" />`
            : `<div class="placeholder-icon">🎬</div>`
        }
        <div class="video-status-badge status-${video.status}">
          ${getStatusIcon(video.status)} ${getStatusText(video.status)}
        </div>
      </div>
      <div class="video-info">
        <h3 class="video-title">${video.title || 'Generando título...'}</h3>
        <p class="video-prompt">${video.prompt}</p>
        <div class="video-meta">
          <span>⏱️ ${video.duration || '5s'}</span>
          <span>📅 ${formatDate(video.created_at)}</span>
        </div>
      </div>
      ${renderVideoActions(video)}
    </div>
  `).join('');

    // Add click handlers
    attachVideoHandlers();
}

function renderVideoActions(video) {
    // Para videos en proceso: botón cancelar
    if (video.status === 'generating' || video.status === 'pending') {
        return `
    <div class="video-actions">
      <button class="video-action-btn" onclick="cancelVideo('${video.id}')">
        <span class="icon">⛔</span>
        Cancelar
      </button>
      <button class="video-action-btn" onclick="deleteVideo('${video.id}')">
        <span class="icon">🗑️</span>
        Eliminar
      </button>
    </div>
  `;
    }

    // Para videos con error: solo mostrar eliminar
    if (video.status === 'error') {
        return `
    <div class="video-actions">
      <button class="video-action-btn" onclick="deleteVideo('${video.id}')">
        <span class="icon">🗑️</span>
        Eliminar
      </button>
    </div>
  `;
    }

    // Para videos completed: acciones completas
    if (video.status !== 'completed') {
        return '';
    }

    return `
    <div class="video-actions">
      <button class="video-action-btn" onclick="viewVideo('${video.id}')">
        <span class="icon">👁️</span>
        Ver
      </button>
      <button class="video-action-btn" onclick="downloadVideo('${video.id}')">
        <span class="icon">📥</span>
        Descargar
      </button>
      ${!video.youtube_url ? `
        <button class="video-action-btn" onclick="publishVideo('${video.id}')">
          <span class="icon">🚀</span>
          Publicar
        </button>
      ` : ''}
      <button class="video-action-btn" onclick="deleteVideo('${video.id}')">
        <span class="icon">🗑️</span>
        Eliminar
      </button>
    </div>
  `;
}

function attachVideoHandlers() {
    document.querySelectorAll('.video-card').forEach(card => {
        const videoId = card.dataset.videoId;
        const video = videos.find(v => v.id === videoId);

        if (video && video.status === 'completed') {
            card.addEventListener('click', (e) => {
                // Don't trigger if clicking on action buttons
                if (!e.target.closest('.video-actions')) {
                    viewVideo(videoId);
                }
            });
        }
    });
}

// ============================================
// Video Actions
// ============================================
async function viewVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video || !video.video_url) return;

    const modal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video');
    const modalTitle = document.getElementById('modal-title');

    modalTitle.textContent = video.title || 'Video';
    modalVideo.src = video.video_url;
    modal.classList.add('active');

    // Setup modal actions
    document.getElementById('download-btn').onclick = () => downloadVideo(videoId);
    document.getElementById('publish-btn').onclick = () => {
        closeVideoModal();
        publishVideo(videoId);
    };
}

function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video');

    modal.classList.remove('active');
    modalVideo.pause();
    modalVideo.src = '';
}

window.closeVideoModal = closeVideoModal;

async function downloadVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video || !video.video_url) return;

    try {
        const response = await fetch(video.video_url);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = video.file_name || `video-${videoId}.mp4`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        showToast('success', 'Descargando', 'El video se está descargando...');
    } catch (error) {
        console.error('Error downloading video:', error);
        showToast('error', 'Error', 'No se pudo descargar el video');
    }
}

async function publishVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video) return;

    if (video.youtube_url) {
        window.open(video.youtube_url, '_blank');
        return;
    }

    const confirmed = confirm('¿Deseas publicar este video en YouTube? Asegúrate de tener configurado Upload-Post en el archivo .env');
    if (!confirmed) return;

    try {
        showToast('warning', 'Publicando', 'Subiendo video a YouTube... Esto puede tomar unos minutos.');

        const response = await fetch(`${API_BASE}/api/videos/${videoId}/publish`, {
            method: 'POST'
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al publicar');
        }

        showToast('success', '¡Publicado!', 'El video se ha publicado en YouTube exitosamente');
        await loadVideos();

        if (data.video.youtube_url) {
            window.open(data.video.youtube_url, '_blank');
        }

    } catch (error) {
        console.error('Error publishing video:', error);
        showToast('error', 'Error', error.message);
    }
}

async function deleteVideo(videoId) {
    const confirmed = confirm('¿Estás seguro de que deseas eliminar este video?');
    if (!confirmed) return;

    try {
        const response = await fetch(`${API_BASE}/api/videos/${videoId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Error al eliminar el video');
        }

        showToast('success', 'Eliminado', 'El video ha sido eliminado');
        await loadVideos();

    } catch (error) {
        console.error('Error deleting video:', error);
        showToast('error', 'Error', 'No se pudo eliminar el video');
    }
}

// Make functions globally available
window.viewVideo = viewVideo;
window.downloadVideo = downloadVideo;
window.publishVideo = publishVideo;
window.deleteVideo = deleteVideo;

// ============================================
// Polling for Status Updates
// ============================================
function startPolling() {
    // Poll every 10 seconds
    setInterval(async () => {
        const generatingVideos = videos.filter(v =>
            v.status === 'pending' || v.status === 'generating'
        );

        for (const video of generatingVideos) {
            await checkVideoStatus(video.id);
        }
    }, 10000);
}

async function checkVideoStatus(videoId) {
    try {
        const response = await fetch(`${API_BASE}/api/videos/${videoId}/status`);
        const data = await response.json();

        if (data.video) {
            // Update local state
            const index = videos.findIndex(v => v.id === videoId);
            if (index !== -1) {
                const oldStatus = videos[index].status;
                videos[index] = data.video;

                // If status changed to completed, show notification
                if (oldStatus !== 'completed' && data.video.status === 'completed') {
                    showToast('success', '¡Video completado!', `"${data.video.title}" está listo`);
                }

                renderVideos();
                updateStats();
            }
        }
    } catch (error) {
        console.error('Error checking video status:', error);
    }
}

// ============================================
// Stats
// ============================================
function updateStats() {
    const total = videos.length;
    const generating = videos.filter(v => v.status === 'generating' || v.status === 'pending').length;
    const completed = videos.filter(v => v.status === 'completed').length;
    const published = videos.filter(v => v.youtube_url).length;
    const errors = videos.filter(v => v.status === 'error').length;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-generating').textContent = generating;
    document.getElementById('stat-completed').textContent = completed;
    document.getElementById('stat-published').textContent = published;

    // Show/hide bulk delete errors button
    const deleteErrorsBtn = document.getElementById('delete-errors-btn');
    if (deleteErrorsBtn) {
        if (errors > 0) {
            deleteErrorsBtn.style.display = 'flex';
            deleteErrorsBtn.querySelector('.icon').nextSibling.textContent =
                ` Eliminar ${errors} Video${errors > 1 ? 's' : ''} con Error`;
        } else {
            deleteErrorsBtn.style.display = 'none';
        }
    }
}

// ============================================
// Toast Notifications
// ============================================
function showToast(type, title, message) {
    const container = document.getElementById('toast-container');

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icon = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    }[type] || 'ℹ️';

    toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;

    container.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 5000);
}

// ============================================
// Utility Functions
// ============================================
function getStatusIcon(status) {
    const icons = {
        pending: '⏳',
        generating: '⚡',
        completed: '✅',
        error: '❌'
    };
    return icons[status] || '❓';
}

function getStatusText(status) {
    const texts = {
        pending: 'Pendiente',
        generating: 'Generando',
        completed: 'Completado',
        error: 'Error'
    };
    return texts[status] || status;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Ahora';
    if (minutes < 60) return `Hace ${minutes}m`;
    if (hours < 24) return `Hace ${hours}h`;
    if (days < 7) return `Hace ${days}d`;

    return date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short'
    });
}

// ============================================
// Auto-refresh every 30 seconds
// ============================================
setInterval(async () => {
    await loadVideos();
}, 30000);

// ============================================
// Bulk Actions
// ============================================
async function deleteAllErrors() {
    const errorVideos = videos.filter(v => v.status === 'error');

    if (errorVideos.length === 0) {
        showToast('info', 'Sin errores', 'No hay videos con error para eliminar');
        return;
    }

    const confirmed = confirm(`¿Estás seguro de eliminar ${errorVideos.length} video(s) con error?`);
    if (!confirmed) return;

    try {
        showToast('info', 'Eliminando...', `Eliminando ${errorVideos.length} videos con error`);

        // Eliminar todos en paralelo
        await Promise.all(
            errorVideos.map(video =>
                fetch(`${API_BASE}/api/videos/${video.id}`, { method: 'DELETE' })
            )
        );

        showToast('success', '¡Eliminados!', `${errorVideos.length} videos con error eliminados`);
        await loadVideos();

    } catch (error) {
        console.error('Error deleting videos:', error);
        showToast('error', 'Error', 'No se pudieron eliminar todos los videos');
    }
}

async function cancelVideo(videoId) {
    const confirmed = confirm('¿Cancelar la generación de este video?');
    if (!confirmed) return;

    try {
        // Por ahora solo lo marcamos como error
        // TODO: Implementar cancelación real en Replicate
        await fetch(`${API_BASE}/api/videos/${videoId}`, {
            method: 'DELETE'
        });

        showToast('success', 'Cancelado', 'Video cancelado y eliminado');
        await loadVideos();

    } catch (error) {
        console.error('Error canceling video:', error);
        showToast('error', 'Error', 'No se pudo cancelar el video');
    }
}

// Make functions globally available
window.deleteAllErrors = deleteAllErrors;
window.cancelVideo = cancelVideo;

// Setup bulk delete button
document.addEventListener('DOMContentLoaded', () => {
    const deleteErrorsBtn = document.getElementById('delete-errors-btn');
    if (deleteErrorsBtn) {
        deleteErrorsBtn.addEventListener('click', deleteAllErrors);
    }
});

console.log('🎬 AutoVideo AI - Frontend loaded');
