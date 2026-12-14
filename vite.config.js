import { defineConfig } from 'vite';
import {copySrcFile, copySrcFolder, copyDistToFoundryDir} from "./utils/build-utils";
import dotenv from 'dotenv';

dotenv.config();

function fileMarkerPlugin() {
    return {
        name: 'file-marker-plugin',

        transform(code, id) {
            const path = require('path');

            const basePath = __dirname;
            const relative = path.relative(basePath + '/src', id);

            const comment = `/*! --- ${relative} --- */\n`;
            return {
                code: comment + code,
                map: null
            };
        }
    };
}

function moduleCopyPlugin() {
    return {
        name: 'copy-files',
        apply: 'build',

        buildEnd() {
            setTimeout(() => {
                const path = require('path');

                copySrcFile('src/module.json');

                //copySrcFolder('src/art');
                //copySrcFolder('src/templates');
                copySrcFolder('src/styles');
                copySrcFolder('src/lang');

                // Set FOUNDRY_DATA_DIR in .env to your foundry data location (everything before Data/)
                copyDistToFoundryDir("swade-pronouns", process.env.FOUNDRY_DATA_DIR);

            }, 1000)
        }
    }
}

export default defineConfig({
    plugins: [
        fileMarkerPlugin(),
        moduleCopyPlugin()
    ],
    build: {
        minify: false,
        rollupOptions: {
            input: {
                common: './src/init.ts',
            },
            output: {
                entryFileNames: 'swade-pronouns.js'
            }
        },
        outDir: 'dist',
        emptyOutDir: false
    },
});
