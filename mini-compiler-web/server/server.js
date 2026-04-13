import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

app.post('/api/run', (req, res) => {
    const { code } = req.body;
    
    if (!code) {
        return res.status(400).json({ error: 'No code provided' });
    }

    // compiler is located at c:\0.CODE\coding\C++\technical_training_project\mini_compiler.exe
    // __dirname is c:\0.CODE\coding\C++\technical_training_project\mini-compiler-web\server
    const projectRoot = path.resolve(__dirname, '../../');
    const compilerPath = path.join(projectRoot, 'mini_compiler.exe');
    const tempFile = path.join(__dirname, 'temp_code.txt');

    try {
        fs.writeFileSync(tempFile, code);
    } catch (err) {
        return res.status(500).json({ error: 'Failed to write code to file: ' + err.message });
    }

    exec(`"${compilerPath}" "${tempFile}"`, { timeout: 5000 }, (error, stdout, stderr) => {
        // Clean up temp file
        try {
            if (fs.existsSync(tempFile)) {
                fs.unlinkSync(tempFile);
            }
        } catch(e) {
            console.error(e);
        }

        if (error) {
            return res.json({ 
                output: stdout, 
                error: stderr || error.message 
            });
        }

        res.json({ output: stdout, error: stderr });
    });
});

app.listen(PORT, () => {
    console.log(`Mini Compiler Backend running on http://localhost:${PORT}`);
});
