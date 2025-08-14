# GitHub Setup Instructions

## Steps to push your code to GitHub:

### 1. Create a new repository on GitHub
- Go to https://github.com
- Click the "+" icon in the top right corner
- Select "New repository"
- Name your repository (e.g., "rag-fastapi-project")
- Make it public or private as per your preference
- **DO NOT** initialize with README, .gitignore, or license (since we already have these)
- Click "Create repository"

### 2. Add the remote and push (run these commands in your terminal)

After creating the repository, GitHub will show you the commands. They will look something like this:

```bash
# Replace YOUR_USERNAME and REPO_NAME with your actual GitHub username and repository name
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

### Example:
If your GitHub username is "mohit" and you named your repository "rag-fastapi-project", the commands would be:

```bash
git remote add origin https://github.com/mohit/rag-fastapi-project.git
git branch -M main
git push -u origin main
```

### 3. Verify the push
After pushing, you can verify by visiting your repository URL on GitHub.

## Important Notes:
- Make sure you have Git configured with your GitHub credentials
- If you're using SSH instead of HTTPS, use the SSH URL format: `git@github.com:USERNAME/REPO_NAME.git`
- The `.gitignore` file will prevent unnecessary files from being uploaded
- Your API keys and sensitive data are already excluded via `.gitignore`
