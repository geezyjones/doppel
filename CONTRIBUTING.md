# Contributing to Doppel

Thank you for your interest in contributing to Doppel! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful and constructive in all interactions. We're building a welcoming community.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/doppel.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `bun install`

## Development Setup

```bash
# Install dependencies
bun install

# Start development servers
bun run dev

# Frontend: http://localhost:3000
# API: http://localhost:3001
```

## Making Changes

### Code Style

- Use TypeScript for type safety
- Follow existing code patterns
- Use descriptive variable and function names
- Add comments for complex logic

### Commit Messages

Use clear, descriptive commit messages:

```
feat: Add facial similarity calculation
fix: Resolve CORS issue with API
docs: Update setup instructions
refactor: Simplify vector normalization
```

### Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass: `bun run test`
4. Create a descriptive PR description
5. Link any related issues

## Project Structure

```
doppel/
├── apps/web/          # Next.js frontend
├── apps/api/          # Hono API
├── packages/math/     # Vector math utilities
└── packages/shared/   # Shared types
```

## Testing

```bash
# Run all tests
bun run test

# Run tests in watch mode
bun run test --watch
```

## Linting and Formatting

```bash
# Lint code
bun run lint

# Format code
bun run format
```

## Building

```bash
# Build all packages
bun run build

# Build specific package
bun run --cwd apps/web build
```

## Areas for Contribution

### High Priority

- [ ] Real face embedding model integration
- [ ] User authentication with Supabase Auth
- [ ] Real-time notifications
- [ ] User messaging system

### Medium Priority

- [ ] Profile customization
- [ ] Advanced search filters
- [ ] User blocking/reporting
- [ ] Analytics dashboard

### Low Priority

- [ ] Dark mode toggle
- [ ] Internationalization
- [ ] Mobile app
- [ ] Desktop app

## Reporting Issues

When reporting issues, include:

- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, etc.)

## Feature Requests

Feature requests are welcome! Please include:

- Clear description of the feature
- Use cases and benefits
- Possible implementation approach
- Any related issues or discussions

## Questions?

Feel free to:

- Open a discussion on GitHub
- Create an issue with the `question` label
- Reach out to maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:

- README.md
- GitHub contributors page
- Release notes

Thank you for making Doppel better! 🎉
