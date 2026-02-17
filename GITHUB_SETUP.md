# GitHub Setup Instructions

Follow these steps to upload your User Data Fetcher project to GitHub:

## Prerequisites

1. Create a GitHub account at https://github.com (if you don't have one)
2. Install Git from https://git-scm.com

## Step-by-Step Instructions

### 1. Initialize Git Repository

Open PowerShell/Command Prompt in your project directory and run:

```bash
cd "c:\Users\joshualibriro\LIBRIRO JOSHUA"
git init
```

### 2. Configure Git (First Time Only)

Set your name and email:

```bash
git config --global user.name "Your Full Name"
git config --global user.email "your.email@example.com"
```

### 3. Add Files to Staging

```bash
git add .
```

### 4. Create Initial Commit

```bash
git commit -m "Initial commit: User Data Fetcher with async/await API integration"
```

### 5. Create Repository on GitHub

1. Go to https://github.com/new
2. **Repository name**: `user-data-fetcher` (or any name you prefer)
3. **Description**: "JavaScript application that fetches user data from JSONPlaceholder API using async/await"
4. Choose **Public** (so submission reviewers can access it)
5. Click "Create repository"

### 6. Add Remote Repository

Copy the HTTPS URL from GitHub and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/user-data-fetcher.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 7. Rename Branch (if needed)

```bash
git branch -M main
```

### 8. Push to GitHub

```bash
git push -u origin main
```

## Your GitHub URL

After pushing, your repository will be available at:
```
https://github.com/YOUR_USERNAME/user-data-fetcher
```

## Subsequent Updates

After making changes to your code:

```bash
git add .
git commit -m "Your commit message here"
git push
```

## Troubleshooting

### Push rejected error
- Make sure the repository exists on GitHub
- Verify your git remote is correct: `git remote -v`
- Check your GitHub credentials

### Authentication Issues
- For HTTPS: Use GitHub Personal Access Token instead of password
- For SSH: Set up SSH keys on GitHub

### Can't find git command
- Ensure Git is installed and added to system PATH
- Restart your terminal after installing Git

## Important Notes

✅ Make repository **PUBLIC** so instructors can view your code
✅ Ensure all required files are included:
  - index.html
  - script.js
  - style.css
  - README.md

✅ Add meaningful commit messages
✅ Keep the repository clean and organized

## Submission Checklist

- [ ] JavaScript source code file (.js)
- [ ] HTML file (.html)
- [ ] CSS file (.css)
- [ ] README.md with documentation
- [ ] Well-commented code
- [ ] GitHub repository link (public)
- [ ] Screenshot of output showing fetched user data
- [ ] Repository contains all supporting files

## Getting GitHub Link for Submission

After pushing to GitHub, your project link is:

```
https://github.com/YOUR_USERNAME/user-data-fetcher
```

Share this link with your submission.

---

**Need Help?**
- GitHub Help: https://docs.github.com
- Git Documentation: https://git-scm.com/doc
