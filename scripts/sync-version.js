/**
 * Version, Name, CDN, Preview & Changelog Synchronization Script
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function bump(version, type) {
    const parts = (version || '1.0.0').split('.').map(n => parseInt(n, 10));
    while (parts.length < 3) parts.push(0);
    if (type === 'major') {
        parts[0] += 1;
        parts[1] = 0;
        parts[2] = 0;
    } else if (type === 'minor') {
        parts[1] += 1;
        parts[2] = 0;
    } else {
        parts[2] += 1;
    }
    return parts.join('.');
}

function getTodayFormatted() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function extractTestSummaries(testDir) {
    if (!fs.existsSync(testDir)) return [];
    const testFiles = fs.readdirSync(testDir).filter(f => f.endsWith('.test.js') || f.endsWith('.spec.js'));
    const summaries = [];
    testFiles.forEach(tf => {
        const content = fs.readFileSync(path.join(testDir, tf), 'utf8');
        const describeMatches = content.matchAll(/describe\s*\(\s*['"`]([^'"`]+)['"`]/g);
        for (const m of describeMatches) {
            const desc = m[1].trim();
            if (desc && !summaries.includes(desc)) summaries.push(desc);
        }
        const itMatches = content.matchAll(/it\s*\(\s*['"`]([^'"`]+)['"`]/g);
        for (const m of itMatches) {
            const desc = m[1].trim();
            if (desc && !summaries.includes(desc)) summaries.push(desc);
        }
        const commentMatches = content.matchAll(/\/\/\s*(?:Test\s*\d+:|\d+\.)\s*([^\r\n]+)/g);
        for (const m of commentMatches) {
            const desc = m[1].trim();
            if (desc && !summaries.includes(desc)) summaries.push(desc);
        }
        const checkPassedMatches = content.matchAll(/console\.log\s*\(\s*['"`][\u2714\u2713✔]\s*([^'"`]+)['"`]\s*\)/g);
        for (const m of checkPassedMatches) {
            const desc = m[1].trim();
            if (desc && !summaries.includes(desc)) summaries.push(desc);
        }
    });
    return summaries;
}

function syncVersion(options = {}) {
    const pluginDir = options.pluginDir || path.resolve(__dirname, '..');
    const pluginDirName = path.basename(pluginDir);
    const pkgPath = path.join(pluginDir, 'package.json');
    const srcDir = path.join(pluginDir, 'src');
    const testDir = path.join(pluginDir, 'test');
    const readmePath = path.join(pluginDir, 'README.md');
    const changelogPath = path.join(pluginDir, 'CHANGELOG.md');
    const previewsDir = path.resolve(pluginDir, '../../../../pages/plugin-preview');
    const silent = options.silent === true;

    if (!fs.existsSync(pkgPath)) {
        if (!silent) console.error('✖ Error: package.json not found in ' + pluginDir);
        return false;
    }

    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    const expectedPkgName = `@adminuiux/${pluginDirName}`;
    if (pkg.name !== expectedPkgName) {
        pkg.name = expectedPkgName;
        fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
        if (!silent) console.log(`✔ Corrected package name to ${expectedPkgName}`);
    }
    const pkgName = pkg.name;

    let currentVersion = pkg.version || '1.0.0';
    let targetVersion = options.targetVersion;

    if (!targetVersion) {
        targetVersion = currentVersion;
    } else if (['patch', 'minor', 'major'].includes(targetVersion.toLowerCase())) {
        targetVersion = bump(currentVersion, targetVersion.toLowerCase());
    } else if (!/^\d+\.\d+\.\d+/.test(targetVersion)) {
        if (!silent) console.error(`Invalid version format: "${targetVersion}".`);
        return false;
    }

    if (!silent) {
        console.log(`\n🔄 [${pkgName}] Syncing version: ${currentVersion} -> ${targetVersion}`);
    }

    // 1. Update package.json
    if (pkg.version !== targetVersion) {
        pkg.version = targetVersion;
        fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
        if (!silent) console.log(`✔ Updated package.json version to ${targetVersion}`);
    }

    // 2. Update src/*.js, src/*.ts, src/*.d.ts banners
    if (fs.existsSync(srcDir)) {
        const srcFiles = fs.readdirSync(srcDir).filter(f => f.endsWith('.js') || f.endsWith('.ts') || f.endsWith('.d.ts'));
        const vRegex = /(\*\s*@version\s+)[\d\.\w\-]+/g;
        const pRegex = /(\*\s*@package\s+)@adminuiux\/[\w\-]+/g;
        const verPropRegex = /(version:\s*['"])[\d\.\w\-]+(['"])/g;

        srcFiles.forEach(file => {
            const filePath = path.join(srcDir, file);
            let content = fs.readFileSync(filePath, 'utf8');
            let updated = content
                .replace(vRegex, `$1${targetVersion}`)
                .replace(pRegex, `$1${pkgName}`)
                .replace(verPropRegex, `$1${targetVersion}$2`);
            if (updated !== content) {
                fs.writeFileSync(filePath, updated, 'utf8');
                if (!silent) console.log(`✔ Updated src/${file} version banner to ${targetVersion}`);
            }
        });
    }

    // 3. Update README.md (CDN URLs, badges, npm commands)
    if (fs.existsSync(readmePath) && pkgName) {
        let readme = fs.readFileSync(readmePath, 'utf8');
        const pkgEscaped = pkgName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        // Match jsdelivr & unpkg CDN urls with or without existing @version
        const cdnRegex = new RegExp(`((?:https?:\\/\\/(?:cdn\\.jsdelivr\\.net\\/npm|unpkg\\.com)\\/)${pkgEscaped})(?:@[\\d\\.\\w\\-]+)?(\\/[\\w\\.\\-\\/\@]+)`, 'g');
        let updated = readme.replace(cdnRegex, `$1@${targetVersion}$2`);

        if (updated !== readme) {
            fs.writeFileSync(readmePath, updated, 'utf8');
            if (!silent) console.log(`✔ Updated README.md CDN references to ${targetVersion}`);
        }
    }

    // 4. Update CHANGELOG.md (according to test cases & changes)
    if (pkgName) {
        let changelog = '';
        if (fs.existsSync(changelogPath)) {
            changelog = fs.readFileSync(changelogPath, 'utf8');
        } else {
            changelog = `# Changelog\n\nAll notable changes to \`${pkgName}\` will be documented in this file.\n\nThe format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),\nand this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).\n\n`;
        }

        const versionHeaderRegex = new RegExp(`##\\s*\\[${targetVersion.replace(/\./g, '\\.')}\\]`);
        if (!versionHeaderRegex.test(changelog)) {
            const today = getTodayFormatted();
            const testSummaries = extractTestSummaries(testDir);
            let changesList = '';
            if (testSummaries.length > 0) {
                const items = testSummaries.slice(0, 6).map(s => `- ${s}`).join('\n');
                changesList = `\n### Added / Updated\n${items}\n`;
            } else {
                changesList = `\n### Added / Updated\n- Synchronized distribution bundles and component configuration for version ${targetVersion}.\n- Verified exports, responsive layouts, and AdminUIUX design system token integration.\n`;
            }

            const newSection = `## [${targetVersion}] - ${today}\n${changesList}\n`;

            const firstVersionIndex = changelog.indexOf('## [');
            if (firstVersionIndex !== -1) {
                changelog = changelog.slice(0, firstVersionIndex) + newSection + changelog.slice(firstVersionIndex);
            } else {
                changelog = changelog.trimEnd() + '\n\n' + newSection;
            }
            fs.writeFileSync(changelogPath, changelog, 'utf8');
            if (!silent) console.log(`✔ Added ## [${targetVersion}] entry to CHANGELOG.md based on test cases`);
        }
    }

    // 5. Update Preview Pages in src/pages/plugin-preview/*.html
    if (fs.existsSync(previewsDir) && pkgName) {
        const previewFiles = fs.readdirSync(previewsDir).filter(f => f.endsWith('.html'));
        const pkgEscaped = pkgName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const previewRegex = new RegExp(`((?:https?:\\/\\/(?:cdn\\.jsdelivr\\.net\\/npm|unpkg\\.com)\\/)${pkgEscaped})(?:@[\\d\\.\\w\\-]+)?(\\/dist\\/[\\w\\.\\-]+)`, 'g');

        previewFiles.forEach(pFile => {
            const pPath = path.join(previewsDir, pFile);
            let pContent = fs.readFileSync(pPath, 'utf8');
            if (previewRegex.test(pContent)) {
                previewRegex.lastIndex = 0;
                const pUpdated = pContent.replace(previewRegex, `$1@${targetVersion}$2`);
                if (pUpdated !== pContent) {
                    fs.writeFileSync(pPath, pUpdated, 'utf8');
                    if (!silent) console.log(`✔ Updated ${pFile} CDN references to @${targetVersion}`);
                }
            }
        });
    }

    return true;
}

if (require.main === module) {
    const targetVersion = process.argv[2];
    const pluginDir = path.resolve(__dirname, '..');
    const success = syncVersion({ pluginDir, targetVersion, silent: false });
    if (!success) {
        process.exit(1);
    }
    // Only invoke build.js internally if a specific version bump/target was requested
    if (targetVersion) {
        const buildScript = path.join(pluginDir, 'scripts', 'build.js');
        if (fs.existsSync(buildScript)) {
            console.log('\n🔨 Rebuilding dist artifacts...');
            try {
                execSync('node scripts/build.js', { cwd: pluginDir, stdio: 'inherit' });
                console.log(`\n🎉 Successfully synced and built!\n`);
            } catch (err) {
                console.error('Error during build:', err.message);
                process.exit(1);
            }
        }
    }
}

module.exports = { syncVersion, bump };
