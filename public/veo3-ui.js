/**
 * VEO3 UI - JavaScript
 * Lógica para la interfaz de usuario de Veo 3
 */

const API_BASE = 'http://localhost:3002';
let currentProjects = [];

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
    setupForm();
    loadProjects();

    // Auto-refresh proyectos cada 30s
    setInterval(() => {
        if (document.querySelector('.tab[data-tab="projects"]').classList.contains('active')) {
            loadProjects();
        }
    }, 30000);
});

// ============================================
// TABS
// ============================================

function setupTabs() {
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;

            // Actualizar tabs activos
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));

            tab.classList.add('active');
            document.getElementById(tabName).classList.add('active');

            // Si opened projects tab, cargar proyectos
            if (tabName === 'projects') {
                loadProjects();
            }
        });
    });
}

// ============================================
// FORMULARIO
// ============================================

function setupForm() {
    const form = document.getElementById('createVideoForm');
    const durationTypeSelect = document.getElementById('durationType');
    const nativeDurationGroup = document.getElementById('nativeDurationGroup');
    const longDurationGroup = document.getElementById('longDurationGroup');
    const durationSelect = document.getElementById('duration');
    const totalDurationSelect = document.getElementById('totalDuration');
    const qualitySelect = document.getElementById('quality');

    // Cambiar entre nativo y largo
    durationTypeSelect.addEventListener('change', (e) => {
        if (e.target.value === 'native') {
            nativeDurationGroup.style.display = 'block';
            longDurationGroup.style.display = 'none';
        } else {
            nativeDurationGroup.style.display = 'none';
            longDurationGroup.style.display = 'block';
        }
        updateEstimation();
    });

    // Actualizar estimaciones cuando cambian parámetros
    [durationSelect, totalDurationSelect, qualitySelect].forEach(select => {
        select.addEventListener('change', updateEstimation);
    });

    // Submit form
    form.addEventListener('submit', handleSubmit);

    // Estimación inicial
    updateEstimation();
}

function updateEstimation() {
    const durationType = document.getElementById('durationType').value;
    const quality = document.getElementById('quality').value;

    let duration;
    if (durationType === 'native') {
        duration = parseInt(document.getElementById('duration').value);
    } else {
        duration = parseInt(document.getElementById('totalDuration').value);
    }

    // Calcular tiempo estimado
    let estimatedMinutes;
    if (duration <= 10) {
        estimatedMinutes = quality === 'high' ? '2-3' : '1-2';
    } else if (duration <= 30) {
        estimatedMinutes = quality === 'high' ? '3-5' : '2-3';
    } else if (duration <= 60) {
        estimatedMinutes = quality === 'high' ? '5-8' : '3-5';
    } else {
        // Frame Linking
        const segments = Math.ceil(duration / 60);
        const perSegment = quality === 'high' ? 5 : 3;
        estimatedMinutes = `${segments * perSegment}-${Math.ceil(segments * perSegment * 1.5)}`;
    }

    document.getElementById('estimatedTime').textContent = `${estimatedMinutes} minutos`;
}

async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const durationType = formData.get('durationType');

    const generateBtn = document.getElementById('generateBtn');
    generateBtn.disabled = true;
    generateBtn.textContent = '⏳ Generando...';

    try {
        let endpoint, body;

        if (durationType === 'native') {
            // Video nativo
            endpoint = '/api/veo3/create';
            body = {
                prompt: formData.get('prompt'),
                duration: parseInt(formData.get('duration')),
                aspectRatio: formData.get('aspectRatio'),
                quality: formData.get('quality'),
                enhancePrompt: formData.get('enhancePrompt') === 'on'
            };
        } else {
            // Video largo (Frame Linking)
            endpoint = '/api/veo3/create-long';
            body = {
                prompt: formData.get('prompt'),
                totalDuration: parseInt(formData.get('totalDuration')),
                aspectRatio: formData.get('aspectRatio'),
                quality: formData.get('quality'),
                enhancePrompts: formData.get('enhancePrompt') === 'on'
            };
        }

        const response = await fetch(`${API_BASE}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al crear el video');
        }

        showToast(`🎉 Proyecto creado: ${data.projectId}`, 'success');

        // Limpiar formulario
        form.reset();
        updateEstimation();

        // Cambiar a tab de proyectos
        document.querySelector('.tab[data-tab="projects"]').click();

    } catch (error) {
        console.error('Error:', error);
        showToast(`❌ Error: ${error.message}`, 'error');
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = '🎬 Generar Video con Veo 3';
    }
}

// ============================================
// PROYECTOS
// ============================================

async function loadProjects() {
    const projectsList = document.getElementById('projectsList');

    try {
        projectsList.innerHTML = '<div style="text-align: center; padding: 2rem; color: #64748b;">Cargando proyectos...</div>';

        const response = await fetch(`${API_BASE}/api/veo3`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al cargar proyectos');
        }

        currentProjects = data.projects || [];

        if (currentProjects.length === 0) {
            projectsList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">🎬</div>
                    <h3>No hay proyectos aún</h3>
                    <p>Crea tu primer video largo con Veo 3 en la pestaña "Crear Video"</p>
                </div>
            `;
            return;
        }

        // Ordenar por fecha (más reciente primero)
        currentProjects.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        // Renderizar proyectos
        projectsList.innerHTML = currentProjects.map(project => renderProject(project)).join('');

    } catch (error) {
        console.error('Error cargando proyectos:', error);
        projectsList.innerHTML = `
            <div class="info-box error">
                <strong>❌ Error al cargar proyectos</strong>
                <p>${error.message}</p>
            </div>
        `;
    }
}

function renderProject(project) {
    const isLong = project.type === 'veo3-long';
    const statusClass = `status-${project.status.split('_')[0]}`;
    const statusText = getStatusText(project.status);

    let progressPercent = 0;
    if (isLong && project.completedSegments) {
        progressPercent = Math.floor((project.completedSegments.length / project.segments) * 100);
    } else if (project.status === 'completed') {
        progressPercent = 100;
    } else if (project.status.startsWith('generating')) {
        progressPercent = 50;
    }

    const durationText = isLong
        ? `${Math.floor(project.totalDuration / 60)} min ${project.totalDuration % 60}s`
        : `${project.duration}s`;

    return `
        <div class="project-card">
            <div class="project-header">
                <div style="flex: 1;">
                    <div class="project-title">${project.prompt.substring(0, 80)}${project.prompt.length > 80 ? '...' : ''}</div>
                    <div styl="color: #64748b; font-size: 0.9rem; margin-top: 0.25rem;">
                        ${isLong ? '🔗 Frame Linking' : '🎬 Nativo'} • ${durationText} • ${project.aspectRatio} • ${project.quality}
                    </div>
                </div>
                <span class="status-badge ${statusClass}">${statusText}</span>
            </div>

            ${isLong ? `
                <div style="margin-bottom: 0.5rem; font-size: 0.9rem; color: #64748b;">
                    Progreso: ${project.completedSegments?.length || 0} / ${project.segments} segmentos
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progressPercent}%"></div>
                </div>
            ` : `
                ${project.status.startsWith('generating') ? `
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                ` : ''}
            `}

            <div style="font-size: 0.85rem; color: #94a3b8; margin-top: 0.5rem;">
                Creado: ${new Date(project.created_at).toLocaleString('es')}
                ${project.completed_at ? `• Completado: ${new Date(project.completed_at).toLocaleString('es')}` : ''}
            </div>

            ${renderProjectActions(project)}
        </div>
    `;
}

function renderProjectActions(project) {
    if (project.status === 'completed') {
        if (project.type === 'veo3-long') {
            // Video largo - mostrar segmentos
            const segmentUrls = project.finalVideoUrl.split('|');
            return `
                <div class="project-actions">
                    <button class="btn-small btn-view" onclick="showSegments('${project.id}')">
                        📹 Ver Segmentos (${segmentUrls.length})
                    </button>
                    ${project.finalVideoUrl ? `
                        <button class="btn-small btn-download" onclick="downloadVideo('${project.finalVideoUrl}')">
                            💾 Descargar
                        </button>
                    ` : ''}
                </div>
            `;
        } else {
            // Video nativo
            return `
                <div class="project-actions">
                    ${project.videoUrl ? `
                        <button class="btn-small btn-view" onclick="viewVideo('${project.videoUrl}')">
                            ▶️ Ver Video
                        </button>
                        <button class="btn-small btn-download" onclick="downloadVideo('${project.videoUrl}')">
                            💾 Descargar
                        </button>
                    ` : ''}
                </div>
            `;
        }
    } else if (project.status === 'error') {
        return `
            <div class="info-box error" style="margin-top: 1rem; padding: 0.75rem;">
                <strong>Error:</strong> ${project.error || 'Error desconocido'}
            </div>
        `;
    }

    return '';
}

function getStatusText(status) {
    const statusMap = {
        'pending': '⏳ Pendiente',
        'generating': '🎬 Generando',
        'completed': '✅ Completado',
        'error': '❌ Error'
    };

    // Para estados como "generating_segment_5"
    if (status.startsWith('generating_segment')) {
        const segment = status.split('_')[2];
        return `🎬 Segmento ${segment}`;
    }

    return statusMap[status] || status;
}

// ============================================
// ACCIONES
// ============================================

function viewVideo(url) {
    window.open(url, '_blank');
}

function downloadVideo(url) {
    if (url.includes('|')) {
        // Múltiples segmentos
        const urls = url.split('|');
        urls.forEach((u, i) => {
            setTimeout(() => {
                const a = document.createElement('a');
                a.href = u;
                a.download = `segment_${i + 1}.mp4`;
                a.click();
            }, i * 1000); // Esperar 1s entre descargas
        });
        showToast(`📥 Descargando ${urls.length} segmentos...`, 'info');
    } else {
        // Video individual
        const a = document.createElement('a');
        a.href = url;
        a.download = 'video.mp4';
        a.click();
        showToast('📥 Descargando video...', 'success');
    }
}

function showSegments(projectId) {
    const project = currentProjects.find(p => p.id === projectId);
    if (!project || !project.completedSegments) return;

    let html = '<h3>Segmentos del Video:</h3>';
    project.completedSegments.forEach((segment, i) => {
        html += `
            <div style="margin-bottom: 1rem; padding: 1rem; background: #f8fafc; border-radius: 8px;">
                <strong>Segmento ${i + 1}:</strong><br>
                ${segment.prompt}<br>
                <button class="btn-small btn-view" style="margin-top: 0.5rem;" onclick="viewVideo('${segment.videoUrl}')">
                    ▶️ Ver
                </button>
                <button class="btn-small btn-download" onclick="downloadVideo('${segment.videoUrl}')">
                    💾 Descargar
                </button>
            </div>
        `;
    });

    // Mostrar en un modal simple (puedes mejorar esto)
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.7); display: flex; align-items: center;
        justify-content: center; z-index: 2000; padding: 2rem;
    `;
    modal.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 10px; max-width: 600px; max-height: 80vh; overflow-y: auto;">
            ${html}
            <button class="btn-primary" style="margin-top: 1rem;" onclick="this.closest('div').parentElement.remove()">
                Cerrar
            </button>
        </div>
    `;
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    document.body.appendChild(modal);
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.style.display = 'block';

    setTimeout(() => {
        toast.style.display = 'none';
    }, 4000);
}

// Exponer funciones globales
window.loadProjects = loadProjects;
window.viewVideo = viewVideo;
window.downloadVideo = downloadVideo;
window.showSegments = showSegments;
