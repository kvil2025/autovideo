/**
 * FRAME LINKING UI - JavaScript
 * Maneja la interfaz web para generación de videos largos
 */

const API_BASE = 'http://localhost:3001';
let currentProjects = [];
let refreshInterval = null;

// ============================================
// Inicialización
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎬 Frame Linking UI - Loaded');

    setupFormHandlers();
    setupDurationHints();
    loadProjects();

    // Auto-refresh projects cada 30 segundos
    refreshInterval = setInterval(() => {
        if (document.querySelector('[data-tab="projects"]').classList.contains('active')) {
            loadProjects();
        }
    }, 30000);
});

// ============================================
// Tabs
// ============================================

function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');

    // Load projects if switching to projects tab
    if (tabName === 'projects') {
        loadProjects();
    }
}

window.switchTab = switchTab;

// ============================================
// Form Handlers
// ============================================

function setupFormHandlers() {
    const form = document.getElementById('framelink-form');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleCreateProject();
        });
    }
}

function setupDurationHints() {
    const durationSelect = document.getElementById('fl-duration');
    const modelSelect = document.getElementById('fl-model');
    const hintDiv = document.getElementById('duration-hint');

    const updateHint = () => {
        const duration = durationSelect.value;
        const model = modelSelect.value;

        const configs = {
            '30s': { segments: 6, timeSVD: '12-18', timeAnim: '10-15', costSVD: 0.36, costAnim: 0.24 },
            '1min': { segments: 12, timeSVD: '24-36', timeAnim: '20-30', costSVD: 0.72, costAnim: 0.48 },
            '2min': { segments: 24, timeSVD: '48-72', timeAnim: '40-60', costSVD: 1.44, costAnim: 0.96 },
            '3min': { segments: 36, timeSVD: '72-108', timeAnim: '60-90', costSVD: 2.16, costAnim: 1.44 }
        };

        const config = configs[duration];
        const time = model === 'stable-video-diffusion' ? config.timeSVD : config.timeAnim;
        const cost = model === 'stable-video-diffusion' ? config.costSVD : config.costAnim;

        hintDiv.innerHTML = `⏱️ Tiempo estimado: ${time} minutos | 💰 Costo: ~$${cost.toFixed(2)}`;
    };

    durationSelect.addEventListener('change', updateHint);
    modelSelect.addEventListener('change', updateHint);
    updateHint();
}

async function handleCreateProject() {
    const prompt = document.getElementById('fl-prompt').value.trim();
    const duration = document.getElementById('fl-duration').value;
    const model = document.getElementById('fl-model').value;
    const enhance = document.getElementById('fl-enhance').checked;
    const submitBtn = document.getElementById('fl-submit-btn');

    if (!prompt) {
        showToast('error', 'Error', 'Por favor ingresa un concepto para el video');
        return;
    }

    // Disable button
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<div class="loading-spinner"></div> Creando proyecto...';

    try {
        const response = await fetch(`${API_BASE}/api/framelink/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prompt,
                totalDuration: duration,
                model,
                enhancePrompts: enhance
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al crear el proyecto');
        }

        showToast(
            'success',
            '🎬 ¡Proyecto Creado!',
            `Generando ${data.segments} segmentos. Tiempo estimado: ${data.estimatedTime}`
        );

        // Reset form
        document.getElementById('framelink-form').reset();

        // Switch to projects tab
        switchTab('projects');
        loadProjects();

    } catch (error) {
        console.error('Error creating project:', error);
        showToast('error', 'Error', error.message);
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span class="icon">🎬</span> Generar Video Largo <div class="btn-shine"></div>';
    }
}

function resetForm() {
    document.getElementById('framelink-form').reset();
}

window.resetForm = resetForm;

// ============================================
// Load Projects
// ============================================

async function loadProjects() {
    try {
        const response = await fetch(`${API_BASE}/api/framelink`);

        if (!response.ok) {
            throw new Error('Error al cargar proyectos');
        }

        const data = await response.json();
        currentProjects = data.projects || [];

        renderProjects();

    } catch (error) {
        console.error('Error loading projects:', error);
        showToast('error', 'Error', 'No se pudieron cargar los proyectos');
    }
}

window.loadProjects = loadProjects;

function renderProjects() {
    const container = document.getElementById('projects-list');

    if (currentProjects.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🎬</div>
                <h3>No hay proyectos aún</h3>
                <p>Crea tu primer video largo en la pestaña "Crear"</p>
            </div>
        `;
        return;
    }

    // Sort by created_at desc
    const sorted = [...currentProjects].sort((a, b) =>
        new Date(b.created_at) - new Date(a.created_at)
    );

    container.innerHTML = sorted.map(project => renderProjectCard(project)).join('');
}

function renderProjectCard(project) {
    const status = getProjectStatus(project);
    const progress = getProjectProgress(project);

    return `
        <div class="project-card">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
                        <h3 style="margin: 0;">${project.id}</h3>
                        <span class="project-status ${status.class}">${status.text}</span>
                    </div>
                    <p style="color: var(--text-secondary); margin: 0;">
                        ${project.prompt.substring(0, 100)}${project.prompt.length > 100 ? '...' : ''}
                    </p>
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">Duración</div>
                    <div style="font-weight: 600;">${project.totalDuration}</div>
                </div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">Modelo</div>
                    <div style="font-weight: 600;">${getModelName(project.model)}</div>
                </div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">Progreso</div>
                    <div style="font-weight: 600;">${project.currentSegment || 0}/${project.segments} segmentos</div>
                </div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">Creado</div>
                    <div style="font-weight: 600;">${formatDate(project.created_at)}</div>
                </div>
            </div>
            
            ${renderSegmentProgress(project)}
            
            ${project.status === 'completed' && project.finalVideoUrl ? `
                <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
                    <button class="btn btn-primary" onclick="viewFinalVideo('${project.id}')">
                        <span class="icon">👁️</span>
                        Ver Video Final
                    </button>
                    <button class="btn btn-secondary" onclick="downloadSegments('${project.id}')">
                        <span class="icon">📥</span>
                        Descargar Segmentos
                    </button>
                </div>
            ` : ''}
            
            ${project.status === 'error' ? `
                <div style="margin-top: 1rem; padding: 1rem; background: rgba(239, 68, 68, 0.1); border-radius: 8px; color: var(--accent-error);">
                    <strong>Error:</strong> ${project.error || 'Error desconocido'}
                </div>
            ` : ''}
        </div>
    `;
}

function renderSegmentProgress(project) {
    const segments = Array.from({ length: project.segments }, (_, i) => i);

    return `
        <div class="segment-progress">
            ${segments.map(i => {
        let className = 'pending';
        if (project.completedSegments && project.completedSegments.find(s => s.index === i)) {
            className = 'completed';
        } else if (i === (project.currentSegment - 1)) {
            className = 'generating';
        }

        return `<div class="segment-box ${className}">${i + 1}</div>`;
    }).join('')}
        </div>
    `;
}

function getProjectStatus(project) {
    if (project.status === 'completed') {
        return { class: 'completed', text: '✅ Completado' };
    }
    if (project.status === 'error') {
        return { class: 'error', text: '❌ Error' };
    }
    if (project.status.startsWith('generating')) {
        return { class: 'generating', text: '⏳ Generando...' };
    }
    return { class: 'pending', text: '⏳ Pendiente' };
}

function getProjectProgress(project) {
    if (!project.segments) return 0;
    const completed = project.completedSegments ? project.completedSegments.length : 0;
    return Math.floor((completed / project.segments) * 100);
}

function getModelName(model) {
    const names = {
        'stable-video-diffusion': 'Stable Video Diffusion',
        'animatediff': 'AnimateDiff'
    };
    return names[model] || model;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'Hace unos segundos';
    if (minutes < 60) return `Hace ${minutes}m`;
    if (hours < 24) return `Hace ${hours}h`;
    if (days < 7) return `Hace ${days}d`;

    return date.toLocaleDateString('es');
}

// ============================================
// Project Actions
// ============================================

async function viewFinalVideo(projectId) {
    try {
        const response = await fetch(`${API_BASE}/api/framelink/${projectId}`);
        const data = await response.json();

        if (!data.project.finalVideoUrl) {
            showToast('info', 'Info', 'Video final aún no disponible');
            return;
        }

        // Si es URL separada por |, mostrar lista de segmentos
        if (data.project.finalVideoUrl.includes('|')) {
            const segments = data.project.finalVideoUrl.split('|');
            const html = `
                <div style="max-height: 400px; overflow-y: auto;">
                    <p><strong>Segmentos del video:</strong></p>
                    ${segments.map((url, i) => `
                        <div style="margin-bottom: 1rem;">
                            <strong>Segmento ${i + 1}:</strong>
                            <br>
                            <a href="${url}" target="_blank" style="color: var(--accent-primary); word-break: break-all;">
                                ${url}
                            </a>
                        </div>
                    `).join('')}
                    <p style="margin-top: 1rem; padding: 1rem; background: var(--bg-tertiary); border-radius: 8px;">
                        ⚠️ <strong>Nota:</strong> Los segmentos aún no se han combinado automáticamente. 
                        Descárgalos y úsalos con FFmpeg para crear el video final.
                    </p>
                </div>
            `;

            showModal('Segmentos del Video', html);
        } else {
            // Video final único
            window.open(data.project.finalVideoUrl, '_blank');
        }

    } catch (error) {
        console.error('Error viewing video:', error);
        showToast('error', 'Error', 'No se pudo cargar el video');
    }
}

window.viewFinalVideo = viewFinalVideo;

async function downloadSegments(projectId) {
    try {
        const response = await fetch(`${API_BASE}/api/framelink/${projectId}`);
        const data = await response.json();

        if (!data.project.completedSegments || data.project.completedSegments.length === 0) {
            showToast('info', 'Info', 'No hay segmentos para descargar');
            return;
        }

        // Abrir cada segmento en nueva pestaña
        data.project.completedSegments.forEach((segment, i) => {
            setTimeout(() => {
                window.open(segment.videoUrl, '_blank');
            }, i * 500); // 500ms entre cada descarga
        });

        showToast('success', 'Descargando', `Abriendo ${data.project.completedSegments.length} segmentos...`);

    } catch (error) {
        console.error('Error downloading segments:', error);
        showToast('error', 'Error', 'No se pudieron descargar los segmentos');
    }
}

window.downloadSegments = downloadSegments;

// ============================================
// Toast Notifications
// ===========================================

function showToast(type, title, message) {
    const container = document.getElementById('toast-container');

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || 'ℹ️'}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    container.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.remove();
    }, 5000);
}

// ============================================
// Modal
// ============================================

function showModal(title, content) {
    const existingModal = document.getElementById('custom-modal');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.id = 'custom-modal';
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2 class="modal-title">${title}</h2>
                <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// ============================================
// Cleanup
// ============================================

window.addEventListener('beforeunload', () => {
    if (refreshInterval) {
        clearInterval(refreshInterval);
    }
});

console.log('🎬 Frame Linking UI - Ready');
