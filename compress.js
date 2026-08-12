const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/images/way-fi');

async function compressImage(filename) {
    const filePath = path.join(dir, filename);
    const tempPath = path.join(dir, 'temp_' + filename);
    
    if (fs.existsSync(filePath)) {
        try {
            await sharp(filePath)
                .resize({ width: 800, withoutEnlargement: true })
                .png({ quality: 70, compressionLevel: 8 })
                .toFile(tempPath);
                
            fs.renameSync(tempPath, filePath);
            console.log(`Compressed ${filename} successfully.`);
        } catch (error) {
            console.error(`Error compressing ${filename}:`, error);
        }
    }
}

async function main() {
    await compressImage('consultora-modelo.png');
    await compressImage('modelo-n8n.png');
    await compressImage('full-strack-modelo.png');
    await compressImage('logo.png'); // También comprimimos el logo principal
    console.log("Compresión completada.");
}

main();
