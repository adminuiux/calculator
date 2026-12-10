/**
 * Build Script for @adminuiux/calculator
 * Source of truth: src/calculator.js
 * Generates:
 *   - dist/calculator.js (Universal UMD bundle)
 *   - dist/calculator.esm.js (ES Module bundle)
 *   - dist/calculator.min.js (Minified production bundle)
 *   - dist/calculator.min.js.map (Source map)
 */

'use strict';

const fs = require('fs');
const path = require('path');
const terser = require('terser');
const sass = require('sass');

const rootDir = path.resolve(__dirname, '..');

// 0. Auto-sync package name, version, CDN, changelog, and previews before building
const { syncVersion } = require('./sync-version');
syncVersion({ pluginDir: rootDir, silent: false });

const srcFile = path.join(rootDir, 'src', 'calculator.js');
const scssFile = path.join(rootDir, 'src', 'scss', 'calculator.scss');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// 1. Compile SCSS to CSS first so latest compressed CSS can be injected into JS bundles
let minCss = '';
try {
    if (fs.existsSync(scssFile)) {
        const cssResult = sass.compile(scssFile, { style: 'expanded' });
        fs.writeFileSync(path.join(distDir, 'calculator.css'), cssResult.css, 'utf8');
        console.log('✔ Built dist/calculator.css (' + cssResult.css.length + ' bytes)');

        const minCssResult = sass.compile(scssFile, { style: 'compressed' });
        minCss = minCssResult.css.trim();
        fs.writeFileSync(path.join(distDir, 'calculator.min.css'), minCssResult.css, 'utf8');
        console.log('✔ Built dist/calculator.min.css (' + minCssResult.css.length + ' bytes)');
    }
} catch (cssErr) {
    console.warn('CSS compile warning:', cssErr.message);
}

// 2. Read main source file, sync version from package.json, and inject compiled CSS
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
let srcCode = fs.readFileSync(srcFile, 'utf8');
if (pkg.version) {
    srcCode = srcCode.replace(/(\*\s*@version\s+)[\d\.\w\-]+/g, `$1${pkg.version}`);
}
if (minCss) {
    srcCode = srcCode.replace('"__ADMINUIUX_CALCULATOR_CSS__"', JSON.stringify(minCss));
}

// 2. Generate dist/calculator.js (Universal UMD)
fs.writeFileSync(path.join(distDir, 'calculator.js'), srcCode, 'utf8');
console.log('✔ Built dist/calculator.js (' + srcCode.length + ' bytes)');

// 3. Generate dist/calculator.esm.js (ES Module)
function convertUmdToEsm(code) {
    const bannerMatch = code.match(/^(\/\*\*[\s\S]*?\*\/\s*)/);
    const banner = bannerMatch ? bannerMatch[1].trim() + '\n\n' : '';

    const factoryIndex = code.indexOf('function ()');
    const strictIndex = code.indexOf("'use strict';", factoryIndex !== -1 ? factoryIndex : 0);
    const bodyStart = strictIndex !== -1 ? strictIndex + "'use strict';".length : 0;
    const returnIndex = code.lastIndexOf('return {');

    let innerBody = (returnIndex !== -1 ? code.slice(bodyStart, returnIndex) : code.slice(bodyStart)).trim();

    const esmExports = `

export {
    AdminUIUXCalculator,
    Calculator,
    Formatter,
    StreamCalculator
};

export default AdminUIUXCalculator;
`;

    return banner + innerBody + esmExports;
}

const esmCode = convertUmdToEsm(srcCode);
fs.writeFileSync(path.join(distDir, 'calculator.esm.js'), esmCode, 'utf8');
console.log('✔ Built dist/calculator.esm.js (' + esmCode.length + ' bytes)');

// 4. Copy TypeScript definitions
const dtsSrc = path.join(rootDir, 'src', 'calculator.d.ts');
if (fs.existsSync(dtsSrc)) {
    fs.copyFileSync(dtsSrc, path.join(distDir, 'calculator.d.ts'));
    console.log('✔ Copied dist/calculator.d.ts');
}

// 5. Copy src/index.js to dist/index.js
const indexSrc = path.join(rootDir, 'src', 'index.js');
if (fs.existsSync(indexSrc)) {
    fs.copyFileSync(indexSrc, path.join(distDir, 'index.js'));
    console.log('✔ Copied dist/index.js');
}

// 6. Generate dist/calculator.min.js and source map
terser.minify(srcCode, {
    compress: { drop_console: false },
    mangle: true,
    output: { comments: /^!|@license|@adminuiux/ },
    sourceMap: {
        filename: 'calculator.min.js',
        url: 'calculator.min.js.map'
    }
}).then(minified => {
    fs.writeFileSync(path.join(distDir, 'calculator.min.js'), minified.code);
    if (minified.map) {
        fs.writeFileSync(path.join(distDir, 'calculator.min.js.map'), minified.map);
        console.log('✔ Built dist/calculator.min.js.map (' + minified.map.length + ' bytes)');
    }
    console.log('✔ Built dist/calculator.min.js (' + minified.code.length + ' bytes)');
    console.log('✔ All builds generated successfully in dist/');
}).catch(err => {
    console.error('Build error:', err);
    process.exit(1);
});
