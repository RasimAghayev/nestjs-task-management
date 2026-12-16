# Contributing to nestjs-task-management

Thank you for your interest in contributing to nestjs-task-management! We welcome contributions from everyone.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/nestjs-task-management.git`
3. Open (or pick) an issue, then create a branch named `<type>/<issue-number>-<short-slug>` from `test`, e.g. `git checkout -b feat/42-task-labels test`.
   `<type>` is one of `feat fix chore docs test refactor perf ci build style security sync` (`sync/*` is used by the back-merge automation).
4. Make your changes
5. Test your changes (`npm run lint`, `npm test`, `npm run test:e2e`)
6. Submit a pull request against `test` with `Closes #<issue-number>` in the description

The branch flow is `<type>/<issue>-<slug> → test → preview → main` (enforced by the `branch-flow-guard` check); never push directly to `test`, `preview` or `main`.

## How to Contribute

### Reporting Bugs

Before creating a bug report, please check the [existing issues](https://github.com/RasimAghayev/nestjs-task-management/issues) to avoid duplicates.

When creating a bug report, please include:
- A clear and descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details (OS, version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:
- A clear and descriptive title
- A detailed description of the proposed enhancement
- Any relevant use cases or examples
- Possible implementation approaches

### Documentation Improvements

Documentation improvements are always welcome! Please submit a PR with your changes.

## Development Setup

### Prerequisites

- Git
- Node.js, TypeScript, NestJS, PostgreSQL, TypeORM development environment

### Installation

```bash
# Clone the repository
git clone https://github.com/RasimAghayev/nestjs-task-management.git
cd nestjs-task-management

# Install dependencies
npm install
```

### Running Tests

```bash
npm test
```

## Coding Standards

- Follow the existing code style in the project
- Use meaningful variable and function names
- Write comments for complex logic
- Keep functions small and focused
- Follow the project's linting rules

### Language-Specific Guidelines

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow the project's ESLint configuration
- Use Prettier for formatting
- Prefer `const` over `let`, avoid `var`
- Use async/await over promises
- Write unit tests for new functionality

## Testing

- All new code must include tests
- Run the full test suite before submitting a PR
- Aim for high test coverage
- Write both unit and integration tests where appropriate

## Pull Request Process

1. Ensure your code follows the coding standards
2. Update documentation if needed
3. Add tests for new functionality
4. Ensure all tests pass
5. Update the CHANGELOG.md with your changes
6. Submit the PR with a clear description

### PR Requirements

- Clear title and description
- Reference related issues
- Include screenshots for UI changes
- Pass all CI checks
- Get at least one approval from a maintainer

## Reporting Issues

Please use the issue templates provided:
- [Bug Report](.github/ISSUE_TEMPLATE/bug.md)
- [Feature Request](.github/ISSUE_TEMPLATE/feature.md)
- [Documentation](.github/ISSUE_TEMPLATE/docs.md)

## Security

Please review our [Security Policy](SECURITY.md) for reporting security vulnerabilities.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.