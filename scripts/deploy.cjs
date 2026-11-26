const { execSync } = require('child_process');
const path = require('path');
const distPath = path.resolve(__dirname, 'apps/web/dist');

const env = {
  ...process.env,
  PATH: 'D:\\Git\\Git\\ucrt64\\bin;D:\\Git\\Git\\cmd;' + (process.env.PATH || ''),
};

console.log('Deploying from:', distPath);
execSync('git init', { cwd: distPath, env, stdio: 'inherit' });
execSync('git checkout -B gh-pages', { cwd: distPath, env, stdio: 'inherit' });
execSync('git add -A', { cwd: distPath, env, stdio: 'inherit' });
execSync('git commit -m "deploy: publish to GitHub Pages"', { cwd: distPath, env, stdio: 'inherit' });
try {
  execSync('git remote add origin https://github.com/odsdgyh/portfolio-maker.git', { cwd: distPath, env, stdio: 'pipe' });
} catch (e) {
  execSync('git remote set-url origin https://github.com/odsdgyh/portfolio-maker.git', { cwd: distPath, env, stdio: 'inherit' });
}
execSync('git push -f origin gh-pages', { cwd: distPath, env, stdio: 'inherit' });
console.log('Successfully pushed to gh-pages branch!');
