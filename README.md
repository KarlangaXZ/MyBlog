# MyBlog — Static demo website

This repository contains a small static website created as a demo/presentation project.

## Summary

MyBlog is a simple demo made of `index.html`, `styles.css`, and `app.js`. It is intended to show a lightweight static page and serve as an example for quickly deploying to AWS S3 as a static website.

Key points for presentation:

- Minimal, easy-to-understand project (plain HTML, CSS, and JS).
- Great for demonstrating static hosting on S3 without a backend.
- Readable code that is easy to extend.

## Repository structure

- `index.html` — Main HTML document.
- `styles.css` — Page styles.
- `app.js` — Client-side logic (interactions and small dynamic features).

## Detailed description

The static site is a simple blog/landing mockup for showing basic content. `app.js` contains interaction logic (for example: navigation or simple UI handling). `styles.css` applies responsive styling so the demo looks good on desktop and mobile.

Project goals:

- Demonstrate static hosting deployment to AWS S3.
- Show how to serve static assets with low latency and no server.
- Serve as a template for front-end performance tests or light A/B experiments.

## How to run locally

1. Open `index.html` in your browser (double-click or drag into the browser).
2. If you prefer to run a local HTTP server (recommended to avoid issues with fetch/imports), you can use Python or a simple static server.

In PowerShell (Windows) with Python 3 installed:

```powershell
# From the project folder
python -m http.server 8000
# Then open http://localhost:8000
```

Or with Node.js and `http-server` (if installed globally):

```powershell
http-server -p 8000
# Then open http://localhost:8000
```

## Deploy to AWS S3 (already uploaded initially)

These steps will deploy or update the site in an S3 bucket configured for static website hosting.

Requirements:

- An AWS account with permissions for S3.
- AWS CLI installed and configured (`aws configure`).

Recommended steps (PowerShell):

```powershell
# 1) Change to the project directory
cd C:\Users\Personal\Desktop\MyBlog

# 2) Sync files to the bucket (replace my-s3-bucket with your bucket name)
aws s3 sync . s3://my-s3-bucket --exclude ".git/*" --delete

# 3) Optional: enable website configuration with index and error documents
aws s3 website s3://my-s3-bucket --index-document index.html --error-document index.html

# 4) Ensure objects are public (or use CloudFront with OAC in production)
aws s3api put-bucket-policy --bucket my-s3-bucket --policy '{"Version":"2012-10-17","Statement":[{"Sid":"PublicReadGetObject","Effect":"Allow","Principal":"*","Action":["s3:GetObject"],"Resource":["arn:aws:s3:::my-s3-bucket/*"]}]}'

# Site URL: http://my-s3-bucket.s3-website-<region>.amazonaws.com
```

Security notes and best practices:

- Making objects public is acceptable for simple public demos, but for production consider using CloudFront with OAI/OAC and private bucket policies.
- Do not commit or upload credentials or sensitive files.

## Presentation recommendations

- Show the file structure and open `index.html` locally to demonstrate it works without a backend.
- Explain the deployment flow: development -> sync to S3 -> public URL.
- Optionally include simple metrics (total size, load times) to emphasize the site’s light weight.

### Short slide message

"Static website demo: plain HTML/CSS/JS deployed to AWS S3 — ideal for rapid prototyping and performance testing."

## License

This project is provided as an example/demo. Feel free to reuse and modify the content.

---

If you want, I can:

- Add a screenshot or a changelog section.
- Generate a more complete `index.html` or additional templates for blog posts.
- Create a small PowerShell script to automate deployment with confirmations.

Tell me if you want the README adapted to include your S3 bucket name, region, or other specific details for the presentation.
