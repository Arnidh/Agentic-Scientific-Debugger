# GitHub Setup Guide

## Quick Start - Push to GitHub

1. **Initialize Git Repository** (if not already done):
   ```bash
   cd c:\Users\Mehul\.gemini\antigravity\scratch\agentic-scientific-debugger
   git init
   ```

2. **Create GitHub Repository**:
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `agentic-scientific-debugger`
   - Description: "Research-grade ML experiment analyzer using LLaMA 3.3 70B via Groq"
   - Make it **Public** (or Private if preferred)
   - **Do NOT** initialize with README (we already have one)
   - Click "Create repository"

3. **Add All Files**:
   ```bash
   git add .
   ```

4. **Commit**:
   ```bash
   git commit -m "Initial commit: Agentic Scientific Debugger with LLaMA 3.3 70B"
   ```

5. **Add Remote** (replace `yourusername` with your GitHub username):
   ```bash
   git remote add origin https://github.com/yourusername/agentic-scientific-debugger.git
   ```

6. **Push to GitHub**:
   ```bash
   git branch -M main
   git push -u origin main
   ```

## What's Included

✅ **Source Code**:
- Backend (FastAPI + Python)
- Frontend (Next.js + TypeScript)
- LLM client (Groq integration)
- ASD system prompt

✅ **Documentation**:
- README.md with setup instructions
- DEPLOYMENT.md with deployment guides
- EXAMPLE_PAYLOADS.md with test cases

✅ **Configuration**:
- .env.example files (safe to commit)
- .gitignore files (prevents secrets from being committed)
- requirements.txt (Python dependencies)
- package.json (Node dependencies)

## Important: Before Pushing

### ⚠️ Security Checklist

- [ ] Verify `.env` files are in `.gitignore`
- [ ] Check that `.env` files are NOT staged for commit:
  ```bash
  git status
  ```
  If you see `.env` files listed, remove them:
  ```bash
  git rm --cached backend/.env
  git rm --cached frontend/.env
  ```
- [ ] Ensure `.env.example` files have placeholder values (not real API keys)
- [ ] Review all files being committed:
  ```bash
  git diff --cached
  ```

### 🔒 If You Accidentally Committed Secrets

If you accidentally committed your `.env` file with real API keys:

1. **Immediately revoke the API key** at [console.groq.com](https://console.groq.com)
2. **Remove from Git history**:
   ```bash
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch backend/.env" \
     --prune-empty --tag-name-filter cat -- --all
   ```
3. **Force push** (if already pushed):
   ```bash
   git push origin --force --all
   ```
4. **Generate a new API key** and update your local `.env`

## After Pushing to GitHub

### Add Repository Topics

On your GitHub repository page, click "Add topics" and add:
- `machine-learning`
- `llm`
- `groq`
- `scientific-debugging`
- `data-science`
- `llama`
- `fastapi`
- `nextjs`

### Update Repository Description

Set the description to:
> Research-grade ML experiment analyzer that detects silent failures, data leakage, and methodological flaws using LLaMA 3.3 70B via Groq's ultra-fast inference

### Enable GitHub Pages (Optional)

If you want to host documentation:
1. Go to Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` → `/docs`
4. Save

## Next Steps

1. **Deploy the Application** - See [DEPLOYMENT.md](DEPLOYMENT.md)
2. **Share Your Repository** - Add the GitHub URL to your portfolio
3. **Monitor Usage** - Track stars, forks, and issues
4. **Contribute Back** - Accept pull requests and improve the tool

## Useful Git Commands

```bash
# Check status
git status

# View changes
git diff

# Add specific files
git add backend/main.py

# Commit with message
git commit -m "Update model to LLaMA 3.3"

# Push changes
git push

# Pull latest changes
git pull

# Create new branch
git checkout -b feature/new-feature

# View commit history
git log --oneline
```

## Repository Structure

```
agentic-scientific-debugger/
├── .gitignore                 # Root gitignore
├── README.md                  # Main documentation
├── DEPLOYMENT.md              # Deployment guide
├── EXAMPLE_PAYLOADS.md        # Test examples
├── backend/
│   ├── .env.example          # Backend env template
│   ├── .gitignore            # Backend gitignore
│   ├── requirements.txt      # Python dependencies
│   ├── main.py               # FastAPI app
│   ├── models.py             # Pydantic models
│   ├── llm_client.py         # Groq client
│   └── asd_prompt.py         # System prompt
└── frontend/
    ├── .env.example          # Frontend env template
    ├── .gitignore            # Frontend gitignore
    ├── package.json          # Node dependencies
    ├── app/                  # Next.js app
    ├── components/           # React components
    ├── lib/                  # API client
    └── types/                # TypeScript types
```

## Troubleshooting

**"Permission denied (publickey)"**:
- Set up SSH keys: [GitHub SSH Guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
- Or use HTTPS instead of SSH

**"Repository not found"**:
- Verify the repository URL
- Check you have access to the repository
- Ensure you're logged in to the correct GitHub account

**Large files warning**:
- Check if `node_modules/` or `venv/` are being committed
- Verify `.gitignore` is working:
  ```bash
  git check-ignore -v node_modules/
  ```
