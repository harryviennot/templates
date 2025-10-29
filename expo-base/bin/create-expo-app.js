#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
};

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  title: (msg) => console.log(`\n${colors.bright}${colors.cyan}${msg}${colors.reset}\n`),
};

function copyDirectory(src, dest, projectName) {
  // Create destination directory if it doesn't exist
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  // Read all files/folders in source directory
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    // Skip node_modules, .git, and other unwanted directories
    if (
      entry.name === 'node_modules' ||
      entry.name === '.git' ||
      entry.name === 'bin' ||
      entry.name === '.expo' ||
      entry.name === 'dist' ||
      entry.name === 'web-build' ||
      entry.name === '.DS_Store'
    ) {
      continue;
    }

    if (entry.isDirectory()) {
      // Recursively copy directories
      copyDirectory(srcPath, destPath, projectName);
    } else {
      // Copy file
      let content = fs.readFileSync(srcPath, 'utf8');

      // Replace template placeholders with actual project name
      if (entry.name === 'package.json' || entry.name === 'app.json') {
        content = content.replace(/expo-template/g, projectName);
        content = content.replace(/cuistudio/g, projectName);
      }

      fs.writeFileSync(destPath, content);
    }
  }
}

function createProject(projectName) {
  const targetDir = path.resolve(process.cwd(), projectName);

  // Check if directory already exists
  if (fs.existsSync(targetDir)) {
    log.error(`Directory "${projectName}" already exists!`);
    process.exit(1);
  }

  log.title('🚀 Creating your new Expo app...');
  log.info(`Project name: ${colors.bright}${projectName}${colors.reset}`);

  // Get the template directory (parent directory of bin)
  const templateDir = path.resolve(__dirname, '..');

  log.info('Copying template files...');
  copyDirectory(templateDir, targetDir, projectName);

  log.success('Template files copied!');

  // Install dependencies
  log.info('Installing dependencies (this may take a few minutes)...');
  try {
    execSync('npm install', {
      cwd: targetDir,
      stdio: 'inherit',
    });
    log.success('Dependencies installed!');
  } catch (error) {
    log.error('Failed to install dependencies. You can run "npm install" manually.');
  }

  // Initialize git repository
  log.info('Initializing git repository...');
  try {
    execSync('git init', { cwd: targetDir, stdio: 'ignore' });
    execSync('git add .', { cwd: targetDir, stdio: 'ignore' });
    execSync('git commit -m "Initial commit from expo-base-template"', {
      cwd: targetDir,
      stdio: 'ignore',
    });
    log.success('Git repository initialized!');
  } catch (error) {
    log.warn('Failed to initialize git repository. You can do this manually.');
  }

  // Success message with next steps
  log.title('✨ Your Expo app is ready!');
  console.log(`${colors.bright}Next steps:${colors.reset}\n`);
  console.log(`  ${colors.cyan}1.${colors.reset} cd ${projectName}`);
  console.log(`  ${colors.cyan}2.${colors.reset} npx expo start`);
  console.log(`\n${colors.bright}Available commands:${colors.reset}\n`);
  console.log(`  ${colors.green}npm start${colors.reset}         Start the development server`);
  console.log(`  ${colors.green}npm run android${colors.reset}   Run on Android device/emulator`);
  console.log(`  ${colors.green}npm run ios${colors.reset}       Run on iOS simulator (macOS only)`);
  console.log(`  ${colors.green}npm run web${colors.reset}       Run in web browser`);
  console.log(`  ${colors.green}npm run lint${colors.reset}      Run ESLint`);
  console.log(`  ${colors.green}npm run type-check${colors.reset} Run TypeScript type checking`);
  console.log(`\n${colors.bright}Documentation:${colors.reset}\n`);
  console.log(`  Check out the README.md in your project for more details!`);
  console.log(`\n${colors.cyan}Happy coding! 🎉${colors.reset}\n`);
}

// Main execution
const args = process.argv.slice(2);

if (args.length === 0) {
  log.error('Please provide a project name!');
  console.log(`\nUsage: ${colors.cyan}npx create-expo-base-app${colors.reset} ${colors.yellow}<project-name>${colors.reset}\n`);
  console.log(`Example: ${colors.cyan}npx create-expo-base-app${colors.reset} ${colors.yellow}my-awesome-app${colors.reset}\n`);
  process.exit(1);
}

const projectName = args[0];

// Validate project name
if (!/^[a-z0-9-_]+$/.test(projectName)) {
  log.error('Project name can only contain lowercase letters, numbers, hyphens, and underscores!');
  process.exit(1);
}

createProject(projectName);
