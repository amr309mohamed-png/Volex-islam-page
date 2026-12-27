import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'serve-and-bundle-root-apk',
        configureServer(server) {
          const findApk = (): string | null => {
            const preferred = path.resolve(__dirname, 'Volex-Islam-v1.apk');
            if (fs.existsSync(preferred)) return preferred;
            const searchDirs = [
              __dirname,
              path.resolve(__dirname, 'public'),
              path.resolve(__dirname, 'public/downloads'),
            ];
            for (const dir of searchDirs) {
              if (!fs.existsSync(dir)) continue;
              const match = fs
                .readdirSync(dir)
                .find((file) => file.toLowerCase().endsWith('.apk'));
              if (match) return path.join(dir, match);
            }
            return null;
          };

          server.middlewares.use((req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];
            if (
              urlPath !== '/Volex-Islam-v1.apk' &&
              urlPath !== '/downloads/Volex-Islam-v1.apk'
            ) {
              return next();
            }
            const apkPath = findApk();
            if (!apkPath) {
              res.statusCode = 404;
              res.end('APK file not found in project root.');
              return;
            }
            const stat = fs.statSync(apkPath);
            res.setHeader('Content-Type', 'application/vnd.android.package-archive');
            res.setHeader('Content-Length', String(stat.size));
            res.setHeader(
              'Content-Disposition',
              'attachment; filename="Volex-Islam-v1.apk"',
            );
            if (req.method === 'HEAD') {
              res.statusCode = 200;
              res.end();
              return;
            }
            fs.createReadStream(apkPath).pipe(res);
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) return;
          const preferred = path.resolve(__dirname, 'Volex-Islam-v1.apk');
          let apkPath: string | null = fs.existsSync(preferred) ? preferred : null;
          if (!apkPath) {
            const match = fs
              .readdirSync(__dirname)
              .find((file) => file.toLowerCase().endsWith('.apk'));
            if (match) apkPath = path.join(__dirname, match);
          }
          if (apkPath) {
            fs.copyFileSync(apkPath, path.join(distDir, 'Volex-Islam-v1.apk'));
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
