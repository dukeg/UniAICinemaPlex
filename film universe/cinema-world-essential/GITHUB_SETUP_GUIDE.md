# 🚀 GitHub Setup Guide - Cinema World

This guide will help you push Cinema World to your GitHub repository and set up CI/CD pipelines.

---

## 📋 Prerequisites

Before you start, ensure you have:
- [Git](https://git-scm.com/downloads) installed
- [GitHub account](https://github.com/signup)
- SSH keys configured (optional but recommended)
- All Cinema World files downloaded

---

## 🔧 Step 1: Initial Git Configuration

### 1.1 Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 1.2 Generate SSH Key (Recommended for Security)

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# On Windows (Git Bash):
eval $(ssh-agent -s)
ssh-add ~/.ssh/id_ed25519

# On macOS:
eval "$(ssh-agent -s)"
ssh-add --apple-use-keychain ~/.ssh/id_ed25519

# On Linux:
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Display public key
cat ~/.ssh/id_ed25519.pub
```

### 1.3 Add SSH Key to GitHub

1. Go to [GitHub SSH Settings](https://github.com/settings/ssh/new)
2. Click "New SSH key"
3. Paste the public key from `cat ~/.ssh/id_ed25519.pub`
4. Click "Add SSH key"

---

## 📂 Step 2: Create GitHub Repository

### Option A: Using GitHub Web Interface

1. Log in to [GitHub](https://github.com)
2. Click "+" → "New repository"
3. Name: `cinema-world`
4. Description: "Global Cinema Management Platform with AI-Powered Booking & E-Commerce"
5. Choose: Public (for collaboration) or Private (for security)
6. DO NOT initialize with README, .gitignore, or LICENSE
7. Click "Create repository"

### Option B: Using GitHub CLI

```bash
# Install GitHub CLI
# macOS:
brew install gh

# Windows:
choco install gh

# Then authenticate and create:
gh auth login
gh repo create cinema-world \
  --description "Global Cinema Management Platform" \
  --public \
  --source . \
  --remote origin \
  --push
```

---

## 📤 Step 3: Push Cinema World to GitHub

### 3.1 Navigate to Your Cinema World Directory

```bash
cd /path/to/cinema-world
# Verify files are present
ls -la
```

### 3.2 Initialize Git Repository

```bash
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Cinema World v1.0

- AI-powered cinema discovery platform
- Advanced ticket booking system
- E-commerce shopping store
- Multi-agent orchestration
- Global cinema database (150K+ locations)
- Production-ready deployment

Features:
✓ Cinema discovery & filtering
✓ Advanced ticket booking with seat selection
✓ AI shopping store with 12+ products
✓ Real-time shopping cart
✓ Accessibility features
✓ Analytics dashboard
✓ Docker deployment ready
✓ GitHub Actions CI/CD"
```

### 3.3 Add Remote Repository

**Using SSH (Recommended):**
```bash
git remote add origin git@github.com:YOUR_USERNAME/cinema-world.git
```

**Using HTTPS:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/cinema-world.git
```

### 3.4 Rename Branch (if needed)

```bash
# Rename main branch to match GitHub default
git branch -M main
```

### 3.5 Push to GitHub

```bash
# Initial push with upstream tracking
git push -u origin main

# Subsequent pushes
git push
```

---

## 🔐 Step 4: Configure GitHub Secrets (for CI/CD)

### 4.1 Go to Repository Settings

1. GitHub → Your Repository
2. Settings → Secrets and Variables → Actions
3. Click "New repository secret"

### 4.2 Add Required Secrets

| Secret Name | Value | Example |
|------------|-------|---------|
| `CLAUDE_API_KEY` | Your Claude API key | `sk-ant-v7-...` |
| `STRIPE_SECRET_KEY` | Stripe API key | `sk_test_...` |
| `JWT_SECRET` | Random secure string | `your-secret-key-123` |
| `NETLIFY_AUTH_TOKEN` | Netlify token | From Netlify Settings |
| `NETLIFY_SITE_ID` | Netlify site ID | From Netlify |
| `VERCEL_TOKEN` | Vercel token | From Vercel |
| `VERCEL_ORG_ID` | Vercel org ID | From Vercel |
| `VERCEL_PROJECT_ID` | Vercel project ID | From Vercel |
| `SLACK_WEBHOOK` | Slack webhook URL | For notifications |
| `SNYK_TOKEN` | Snyk security token | For vulnerability scanning |

### 4.3 Example: Adding CLAUDE_API_KEY

```bash
# Get your key from: https://console.anthropic.com/keys
# Then add it in GitHub:
# 1. Go to Settings → Secrets → Actions
# 2. Click "New repository secret"
# 3. Name: CLAUDE_API_KEY
# 4. Value: sk-ant-v7-...
# 5. Click "Add secret"
```

---

## 🔄 Step 5: Configure CI/CD Pipeline

### 5.1 Enable GitHub Actions

1. Go to Repository
2. Click "Actions" tab
3. CI/CD workflow should be auto-detected
4. Review and enable if needed

### 5.2 Monitor Builds

```bash
# View workflow runs
gh run list --repo YOUR_USERNAME/cinema-world

# View specific run details
gh run view RUN_ID --repo YOUR_USERNAME/cinema-world

# Watch real-time output
gh run watch RUN_ID --repo YOUR_USERNAME/cinema-world
```

### 5.3 Create Badges (Optional)

Add to your README.md:

```markdown
# Badges
![Build Status](https://github.com/YOUR_USERNAME/cinema-world/actions/workflows/ci-cd.yml/badge.svg)
![License](https://img.shields.io/github/license/YOUR_USERNAME/cinema-world?color=blue)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_USERNAME/cinema-world)
```

---

## 📝 Step 6: Branch Management

### 6.1 Create Development Branch

```bash
# Create and switch to develop branch
git checkout -b develop

# Push to GitHub
git push -u origin develop

# Set as default branch (optional)
# GitHub → Settings → Default branch → develop
```

### 6.2 Workflow: Feature Branches

```bash
# Create feature branch
git checkout -b feature/shopping-store

# Make changes
# ... edit files ...

# Commit
git add .
git commit -m "feat: add shopping store module"

# Push
git push -u origin feature/shopping-store

# Create Pull Request on GitHub
# GitHub → Pull Requests → New Pull Request
```

---

## 🔍 Step 7: Branch Protection Rules (Recommended)

### 7.1 Set Up Protected Branches

1. GitHub → Settings → Branches
2. Click "Add rule"
3. Branch name pattern: `main`
4. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date
   - ✅ Require code reviews from code owners

### 7.2 Create CODEOWNERS (Optional)

Create `.github/CODEOWNERS`:

```
# Global
* @YOUR_USERNAME

# Shopping features
/features/shopping/ @YOUR_USERNAME

# Booking system
/features/booking/ @YOUR_USERNAME

# Documentation
*.md @YOUR_USERNAME
```

---

## 📊 Step 8: Deployment Configuration

### 8.1 Netlify Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Connect to Netlify
netlify login

# Create site
netlify init

# Get credentials for GitHub Actions
netlify api getAccessToken
```

### 8.2 Vercel Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Connect to Vercel
vercel login

# Get project ID
vercel project list
```

---

## 🧪 Step 9: Local Testing Before Push

### 9.1 Run Linting

```bash
npm run lint
```

### 9.2 Run Tests

```bash
npm test
```

### 9.3 Build Project

```bash
npm run build
```

### 9.4 Start Development Server

```bash
npm run dev
# Visit http://localhost:3000
```

---

## 📝 Step 10: Commit Message Guidelines

### Format: `<type>(<scope>): <subject>`

Examples:
```bash
git commit -m "feat(cinema): add cinema discovery page"
git commit -m "fix(booking): resolve seat selection bug"
git commit -m "docs: update deployment instructions"
git commit -m "style: format cinema card component"
git commit -m "test: add unit tests for booking agent"
git commit -m "chore: update dependencies"
```

### Types:
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style (formatting)
- `refactor` - Code restructuring
- `test` - Adding tests
- `chore` - Maintenance

---

## 🔗 Git Commands Reference

### Common Commands

```bash
# Check status
git status

# View branches
git branch -a

# View commits
git log --oneline -10

# Undo last commit (local)
git reset --soft HEAD~1

# Undo changes to file
git checkout -- filename

# Stash changes (save temporarily)
git stash

# Apply stashed changes
git stash pop

# Merge branches
git merge feature-branch

# Rebase
git rebase main

# Delete branch
git branch -d feature-branch

# Force push (use carefully!)
git push --force-with-lease origin feature-branch
```

---

## ✅ Verification Checklist

Before considering your setup complete:

- [ ] Git configured with name and email
- [ ] SSH key generated and added to GitHub
- [ ] Repository created on GitHub
- [ ] Cinema World files pushed to GitHub
- [ ] GitHub Secrets configured
- [ ] CI/CD workflow enabled
- [ ] Branch protection rules set
- [ ] Deployment services connected
- [ ] README and documentation in place
- [ ] First successful build in Actions

---

## 🆘 Troubleshooting

### Problem: "remote origin already exists"
```bash
git remote remove origin
git remote add origin git@github.com:YOUR_USERNAME/cinema-world.git
```

### Problem: "permission denied (publickey)"
```bash
# Check SSH connection
ssh -T git@github.com

# If fails, regenerate SSH key and add to GitHub
```

### Problem: "rejected (non-fast-forward)"
```bash
# Fetch latest changes
git fetch origin

# Rebase on latest
git rebase origin/main

# Push with force-with-lease
git push --force-with-lease origin main
```

### Problem: "commit history lost"
```bash
# View reflog to recover commits
git reflog

# Recover commit
git reset --hard COMMIT_ID
```

---

## 📚 Resources

- [GitHub Docs](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Actions Guide](https://docs.github.com/en/actions)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)

---

## 🎯 Next Steps

After pushing to GitHub:

1. **Enable GitHub Pages** (for documentation site)
   - Settings → Pages → Source: main branch

2. **Set up branch protection** (prevent direct pushes)
   - Settings → Branches → Add rule

3. **Enable auto-security updates** (Dependabot)
   - Settings → Code security → Dependabot

4. **Configure issue templates** (for bug reports)
   - Add `.github/ISSUE_TEMPLATE/`

5. **Create pull request template** (guide for contributions)
   - Add `.github/pull_request_template.md`

---

## 📞 Support

For issues with GitHub setup:
- Check [GitHub Troubleshooting](https://docs.github.com/en/authentication/troubleshooting-ssh)
- Search existing [Issues](https://github.com/YOUR_USERNAME/cinema-world/issues)
- Ask in [Discussions](https://github.com/YOUR_USERNAME/cinema-world/discussions)

---

**Happy Coding! 🚀**

Cinema World is now ready for collaborative development on GitHub.
