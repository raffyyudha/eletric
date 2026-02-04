import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join(__dirname, 'public');

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

    files.forEach(function (file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            arrayOfFiles.push(path.join(dirPath, "/", file));
        }
    });

    return arrayOfFiles;
}

const files = getAllFiles(directoryPath);

files.forEach(async (file) => {
    if (file.match(/\.(png|jpg|jpeg)$/)) {
        const name = file.replace(/\.(png|jpg|jpeg)$/, '');
        const newFile = name + '.webp';

        console.log(`Converting ${file} to ${newFile}`);

        try {
            await sharp(file)
                .webp({ quality: 80 })
                .toFile(newFile);

            console.log(`Successfully converted ${file}`);
            // fs.unlinkSync(file); // Delete original file after conversion? Let's do it manually or in a second pass to be safe.
            // Actually, for "optimasi", replacing is best to avoid clutter. 
            // But I need to update code references first. 
            // I will leave the original files for now and delete them after I update the code.
        } catch (err) {
            console.error(`Error converting ${file}:`, err);
        }
    }
});
