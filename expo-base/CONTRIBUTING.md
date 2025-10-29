# Contributing to Expo Base Template

Thank you for your interest in contributing to this project! This document provides guidelines for contributing to the Expo Base Template.

## How to Contribute

### Reporting Issues

If you find a bug or have a feature request:

1. Check if the issue already exists in the [issue tracker](https://github.com/yourusername/create-expo-base-app/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Your environment (OS, Node version, etc.)
   - Screenshots if applicable

### Submitting Changes

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/create-expo-base-app.git
   cd create-expo-base-app
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

3. **Make your changes**
   - Follow the existing code style
   - Write clear commit messages
   - Test your changes thoroughly

4. **Test the template**
   ```bash
   # Link the package locally
   npm link

   # Test creating a new project
   cd /tmp
   npx create-expo-base-app test-app
   cd test-app
   npm start
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   # or
   git commit -m "fix: resolve issue with X"
   ```

6. **Push and create a Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

   Then open a PR on GitHub with:
   - Clear description of changes
   - Reference to related issues
   - Screenshots/videos if applicable

## Code Style

- Use TypeScript for all new code
- Follow the existing ESLint configuration
- Format code with Prettier before committing
- Use meaningful variable and function names
- Add comments for complex logic

### Commit Message Format

Follow conventional commits:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add support for custom splash screen colors
fix: resolve token refresh loop issue
docs: update API client documentation
```

## Areas for Contribution

### High Priority

- Additional language translations
- More example screens and components
- Improved error handling
- Better TypeScript types
- Performance optimizations
- Accessibility improvements

### Documentation

- Tutorial videos
- More usage examples
- FAQ section
- Migration guides
- Best practices guide

### Features

- Dark mode support
- Additional UI components
- More API service examples
- Testing utilities
- CI/CD templates

## Development Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Test the template locally**
   ```bash
   npm link
   cd /tmp
   npx create-expo-base-app test-project
   ```

3. **Make changes and test**
   - Edit template files
   - Re-run the create command to test
   - Verify everything works as expected

## Project Structure

```
expo-base/
├── bin/
│   └── create-expo-app.js    # CLI script
├── src/                      # Template source code
│   ├── app/                  # Expo Router pages
│   ├── api/                  # API client
│   ├── components/           # UI components
│   ├── locales/              # i18n translations
│   └── ...
├── package.json              # Package configuration
├── README.md                 # Main documentation
└── CONTRIBUTING.md          # This file
```

## Testing Checklist

Before submitting a PR, ensure:

- [ ] Template creates successfully with CLI
- [ ] `npm start` works without errors
- [ ] `npm run type-check` passes
- [ ] `npm run lint` passes
- [ ] `npm run format:check` passes
- [ ] iOS build works (if applicable)
- [ ] Android build works (if applicable)
- [ ] Documentation is updated
- [ ] No console warnings or errors

## Questions?

If you have questions about contributing:

- Open a discussion on GitHub
- Check existing issues and PRs
- Review the main README.md

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards others

## License

By contributing, you agree that your contributions will be licensed under the same MIT License that covers this project.

---

Thank you for contributing to Expo Base Template!
