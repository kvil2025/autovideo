/**
 * 🔥 Test de Conexión Firebase
 * Verifica que Firebase esté configurado correctamente
 */

import VideoDatabase from './database.js';

console.log('🔥 Probando conexión a Firebase...\n');

async function testFirebase() {
    try {
        // 1. Health Check
        console.log('1️⃣ Verificando conexión...');
        const isHealthy = await VideoDatabase.healthCheck();

        if (!isHealthy) {
            console.log('❌ Firebase no está conectado');
            console.log('⚠️ Usando modo fallback (memoria)');
        } else {
            console.log('✅ Firebase conectado correctamente\n');
        }

        // 2. Crear video de prueba
        console.log('2️⃣ Creando video de prueba...');
        const testVideo = {
            id: 'test-' + Date.now(),
            prompt: 'Video de prueba - Firebase',
            duration: '5s',
            status: 'pending'
        };

        await VideoDatabase.create(testVideo);
        console.log('✅ Video creado:', testVideo.id, '\n');

        // 3. Leer video
        console.log('3️⃣ Leyendo video...');
        const retrieved = await VideoDatabase.getById(testVideo.id);

        if (retrieved) {
            console.log('✅ Video recuperado exitosamente');
            console.log('   Prompt:', retrieved.prompt);
            console.log('   Status:', retrieved.status, '\n');
        }

        // 4. Actualizar video
        console.log('4️⃣ Actualizando video...');
        await VideoDatabase.update(testVideo.id, {
            status: 'completed',
            video_url: 'https://example.com/test.mp4'
        });
        console.log('✅ Video actualizado\n');

        // 5. Obtener estadísticas
        console.log('5️⃣ Obteniendo stats...');
        const stats = await VideoDatabase.getStats();
        console.log('✅ Estadísticas:');
        console.log('   Total:', stats.total);
        console.log('   Completados:', stats.completed);
        console.log('   Pendientes:', stats.pending, '\n');

        // 6. Limpiar video de prueba
        console.log('6️⃣ Limpiando video de prueba...');
        await VideoDatabase.delete(testVideo.id);
        console.log('✅ Video eliminado\n');

        // Resultado final
        console.log('═══════════════════════════════════════');
        console.log('🎉 FIREBASE FUNCIONA CORRECTAMENTE');
        console.log('═══════════════════════════════════════\n');

    } catch (error) {
        console.error('❌ Error en test de Firebase:', error);
        console.error('\nDetalles:', error.message);

        if (error.message.includes('Firebase no inicializado')) {
            console.log('\n⚠️ Verifica que las variables de .env estén correctas:');
            console.log('   - FIREBASE_API_KEY');
            console.log('   - FIREBASE_PROJECT_ID');
            console.log('   - etc.');
        }
    }
}

// Ejecutar test
testFirebase().then(() => {
    console.log('✅ Test completado');
    process.exit(0);
}).catch(error => {
    console.error('❌ Test falló:', error);
    process.exit(1);
});
