# Publishing Guide for create-expo-base-app

This guide will help you publish your template to npm so anyone can use it with `npx create-expo-base-app`.

## Prerequisites

1. **npm account**: Create one at [npmjs.com](https://www.npmjs.com/signup) if you don't have one
2. **Node.js and npm**: Ensure you have Node.js 18+ and npm 9+ installed
3. **Git repository**: Push your code to GitHub first

## Step 1: Update Package Information

Before publishing, update these fields in [package.json](package.json):

```json
{
  "name": "create-expo-base-app",  // Change if this name is taken
  "author": "Your Name <your.email@example.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR-USERNAME/create-expo-base-app.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR-USERNAME/create-expo-base-app/issues"
  },
  "homepage": "https://github.com/YOUR-USERNAME/create-expo-base-app#readme"
}
```

Replace `YOUR-USERNAME` with your actual GitHub username.

## Step 2: Test Locally

Before publishing, test that everything works:

```bash
# Make the CLI script executable
chmod +x bin/create-expo-app.js

# Link the package locally
npm link

# Test creating a new project
cd /tmp
npx create-expo-base-app test-app

# Verify it works
cd test-app
npm install
npm start
```

If everything works, clean up:
```bash
cd ..
rm -rf test-app
cd /path/to/expo-base
npm unlink -g
```

## Step 3: Check Package Name Availability

Before publishing, check if your package name is available:

```bash
npm search create-expo-base-app
```

If the name is taken, choose a different name:
- `create-my-expo-app`
- `create-expo-starter`
- `@yourusername/create-expo-app`

Update the name in [package.json](package.json) and [bin/create-expo-app.js](bin/create-expo-app.js).

## Step 4: Login to npm

```bash
npm login
```

Enter your npm credentials when prompted.

## Step 5: Publish to npm

### First-time Publishing

```bash
# Make sure you're in the project root
cd /path/to/expo-base

# Publish to npm
npm publish
```

If your package name is scoped (e.g., `@yourusername/create-expo-app`), use:

```bash
npm publish --access public
```

### Subsequent Updates

When you make changes and want to publish updates:

1. **Update the version** in [package.json](package.json):
   ```bash
   # Patch version (1.0.0 -> 1.0.1) - for bug fixes
   npm version patch

   # Minor version (1.0.0 -> 1.1.0) - for new features
   npm version minor

   # Major version (1.0.0 -> 2.0.0) - for breaking changes
   npm version major
   ```

2. **Publish the update**:
   ```bash
   npm publish
   ```

3. **Push the version tag to Git**:
   ```bash
   git push --follow-tags
   ```

## Step 6: Verify Publication

After publishing, verify it works:

```bash
# Wait a minute for npm to propagate
# Then test it
cd /tmp
npx create-expo-base-app@latest my-test-app
```

## Step 7: Update GitHub Repository

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "chore: prepare for npm publication"
   git push origin main
   ```

2. Create a release on GitHub:
   - Go to your repository on GitHub
   - Click "Releases" → "Create a new release"
   - Tag: `v1.0.0` (match your npm version)
   - Title: `v1.0.0 - Initial Release`
   - Description: List of features and changes
   - Publish release

## Package Name Suggestions

If `create-expo-base-app` is taken, here are some alternatives:

- `create-expo-starter-app`
- `create-expo-template-app`
- `expo-app-starter`
- `@yourusername/create-expo-app`
- `create-rn-expo-app`

## npm Scripts Reference

Add these helpful scripts to [package.json](package.json):

```json
{
  "scripts": {
    "prepublishOnly": "npm run type-check && npm run lint",
    "version": "npm run format && git add -A src",
    "postversion": "git push && git push --tags"
  }
}
```

These will:
- Run type-checking and linting before publishing
- Format code when versioning
- Automatically push tags after versioning

## Troubleshooting

### "You do not have permission to publish"

The package name is already taken. Choose a different name or use a scoped package (`@yourusername/package-name`).

### "No repository field"

Add the repository field to [package.json](package.json):
```json
{
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/create-expo-base-app.git"
  }
}
```

### "Entry point not found"

Ensure [bin/create-expo-app.js](bin/create-expo-app.js) has the correct shebang:
```js
#!/usr/bin/env node
```

And make it executable:
```bash
chmod +x bin/create-expo-app.js
```

### Package size too large

Check what's being included:
```bash
npm pack --dry-run
```

Add unnecessary files to [.npmignore](.npmignore).

## Best Practices

1. **Semantic Versioning**: Follow semver (major.minor.patch)
   - Patch: Bug fixes (1.0.0 → 1.0.1)
   - Minor: New features (1.0.0 → 1.1.0)
   - Major: Breaking changes (1.0.0 → 2.0.0)

2. **Changelog**: Keep a CHANGELOG.md documenting all changes

3. **Testing**: Always test locally before publishing

4. **Documentation**: Keep README.md up to date

5. **Git Tags**: Tag releases in Git to match npm versions

6. **Deprecation**: If you need to deprecate a version:
   ```bash
   npm deprecate create-expo-base-app@1.0.0 "Please upgrade to 1.0.1"
   ```

## Unpublishing (Emergency Only)

You can only unpublish within 72 hours of publishing:

```bash
# Unpublish a specific version
npm unpublish create-expo-base-app@1.0.0

# Unpublish entire package (use with extreme caution!)
npm unpublish create-expo-base-app --force
```

**Warning**: Unpublishing is discouraged. Use deprecation instead.

## Maintenance

### Updating Dependencies

Regularly update dependencies to keep the template secure:

```bash
# Check for outdated packages
npm outdated

# Update to latest compatible versions
npm update

# Or use npm-check-updates for major updates
npx npm-check-updates -u
npm install
```

### Monitoring

- Check npm download stats: `npm info create-expo-base-app`
- Monitor GitHub issues and PRs
- Watch for security vulnerabilities: `npm audit`

## Resources

- [npm Documentation](https://docs.npmjs.com/)
- [Semantic Versioning](https://semver.org/)
- [npm Publishing Guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [Creating and Publishing Scoped Packages](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages)

---

Good luck with your npm package!
