/**
 * 🔥 Firebase Database Layer - Firestore
 * Persistencia en la nube con Firebase Firestore
 */

import { initializeApp } from 'firebase/app';
import {
    getFirestore,
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    serverTimestamp,
    Timestamp
} from 'firebase/firestore';
import dotenv from 'dotenv';

dotenv.config();

// ============================================
// CONFIGURACIÓN FIREBASE
// ============================================

const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID
};

// Inicializar Firebase
let app;
let db;

try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    console.log('✅ Firebase Firestore inicializado');
} catch (error) {
    console.error('❌ Error inicializando Firebase:', error.message);
    console.log('⚠️ Usando modo fallback (datos en memoria)');
}

// ============================================
// API PÚBLICA - VIDEOS
// ============================================

export const VideoDatabase = {
    /**
     * Crear nuevo video
     */
    async create(videoData) {
        if (!db) throw new Error('Firebase no inicializado');

        const videoRef = doc(db, 'videos', videoData.id);
        const now = new Date().toISOString();

        const video = {
            id: videoData.id,
            prompt: videoData.prompt,
            duration: videoData.duration,
            status: videoData.status || 'pending',
            optimized_prompt: videoData.optimized_prompt || null,
            video_url: videoData.video_url || null,
            file_name: videoData.file_name || null,
            title: videoData.title || null,
            youtube_url: videoData.youtube_url || null,
            request_id: videoData.request_id || null,
            error: videoData.error || null,
            created_at: videoData.created_at || now,
            updated_at: now,
            completed_at: null
        };

        await setDoc(videoRef, video);
        return video;
    },

    /**
     * Obtener video por ID
     */
    async getById(id) {
        if (!db) throw new Error('Firebase no inicializado');

        const videoRef = doc(db, 'videos', id);
        const videoSnap = await getDoc(videoRef);

        if (!videoSnap.exists()) {
            return null;
        }

        return videoSnap.data();
    },

    /**
     * Obtener todos los videos
     */
    async getAll() {
        if (!db) throw new Error('Firebase no inicializado');

        const videosRef = collection(db, 'videos');
        const querySnapshot = await getDocs(videosRef);

        const videos = [];
        querySnapshot.forEach((docSnap) => {
            videos.push(docSnap.data());
        });

        // Ordenar en memoria (no requiere índice de Firestore)
        return videos.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    },

    /**
     * Obtener videos por estado
     */
    async getByStatus(status) {
        if (!db) throw new Error('Firebase no inicializado');

        const videosRef = collection(db, 'videos');
        const q = query(videosRef, where('status', '==', status));
        const querySnapshot = await getDocs(q);

        const videos = [];
        querySnapshot.forEach((docSnap) => {
            videos.push(docSnap.data());
        });

        // Ordenar en memoria
        return videos.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    },

    /**
     * Actualizar video
     */
    async update(id, updates) {
        if (!db) throw new Error('Firebase no inicializado');

        const videoRef = doc(db, 'videos', id);
        const now = new Date().toISOString();

        // Si se completa el video, agregar timestamp
        if (updates.status === 'completed' && !updates.completed_at) {
            updates.completed_at = now;
        }

        // Siempre actualizar updated_at
        updates.updated_at = now;

        await updateDoc(videoRef, updates);

        // Retornar video actualizado
        return this.getById(id);
    },

    /**
     * Actualizar solo estado (más rápido)
     */
    async updateStatus(id, status) {
        return this.update(id, { status });
    },

    /**
     * Actualizar URL del video
     */
    async updateVideoUrl(id, videoUrl, fileName) {
        return this.update(id, {
            video_url: videoUrl,
            file_name: fileName
        });
    },

    /**
     * Eliminar video
     */
    async delete(id) {
        if (!db) throw new Error('Firebase no inicializado');

        const videoRef = doc(db, 'videos', id);
        await deleteDoc(videoRef);
        return true;
    },

    /**
     * Obtener estadísticas
     */
    async getStats() {
        if (!db) throw new Error('Firebase no inicializado');

        const allVideos = await this.getAll();

        const stats = {
            total: allVideos.length,
            pending: allVideos.filter(v => v.status === 'pending').length,
            generating: allVideos.filter(v => v.status === 'generating').length,
            completed: allVideos.filter(v => v.status === 'completed').length,
            error: allVideos.filter(v => v.status === 'error').length
        };

        return stats;
    },

    /**
     * Limpiar videos antiguos (mantenimiento)
     */
    async cleanup(daysOld = 30) {
        if (!db) throw new Error('Firebase no inicializado');

        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysOld);
        const cutoff = cutoffDate.toISOString();

        const videosRef = collection(db, 'videos');
        const q = query(
            videosRef,
            where('status', '==', 'completed'),
            where('completed_at', '<', cutoff)
        );

        const querySnapshot = await getDocs(q);
        let deletedCount = 0;

        for (const docSnapshot of querySnapshot.docs) {
            await deleteDoc(doc(db, 'videos', docSnapshot.id));
            deletedCount++;
        }

        return deletedCount;
    },

    /**
     * Verificar conexión
     */
    async healthCheck() {
        try {
            if (!db) return false;
            // Intentar leer la colección
            await getDocs(collection(db, 'videos'));
            return true;
        } catch (error) {
            console.error('Firebase health check failed:', error);
            return false;
        }
    }
};

// ============================================
// MODO FALLBACK (Si Firebase falla)
// ============================================

class InMemoryDatabase {
    constructor() {
        this.videos = new Map();
    }

    async create(videoData) {
        const now = new Date().toISOString();
        const video = {
            ...videoData,
            created_at: videoData.created_at || now,
            updated_at: now,
            status: videoData.status || 'pending'
        };
        this.videos.set(videoData.id, video);
        return video;
    }

    async getById(id) {
        return this.videos.get(id) || null;
    }

    async getAll() {
        return Array.from(this.videos.values())
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    async getByStatus(status) {
        return Array.from(this.videos.values())
            .filter(v => v.status === status)
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    async update(id, updates) {
        const video = this.videos.get(id);
        if (!video) return null;

        const now = new Date().toISOString();
        const updated = {
            ...video,
            ...updates,
            updated_at: now
        };

        if (updates.status === 'completed' && !video.completed_at) {
            updated.completed_at = now;
        }

        this.videos.set(id, updated);
        return updated;
    }

    async updateStatus(id, status) {
        return this.update(id, { status });
    }

    async updateVideoUrl(id, videoUrl, fileName) {
        return this.update(id, { video_url: videoUrl, file_name: fileName });
    }

    async delete(id) {
        return this.videos.delete(id);
    }

    async getStats() {
        const all = await this.getAll();
        return {
            total: all.length,
            pending: all.filter(v => v.status === 'pending').length,
            generating: all.filter(v => v.status === 'generating').length,
            completed: all.filter(v => v.status === 'completed').length,
            error: all.filter(v => v.status === 'error').length
        };
    }

    async cleanup(daysOld = 30) {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysOld);
        const cutoff = cutoffDate.toISOString();

        let count = 0;
        for (const [id, video] of this.videos.entries()) {
            if (video.status === 'completed' && video.completed_at < cutoff) {
                this.videos.delete(id);
                count++;
            }
        }
        return count;
    }

    async healthCheck() {
        return true;
    }
}

// Exportar base de datos (Firebase o fallback)
export default db ? VideoDatabase : new InMemoryDatabase();
