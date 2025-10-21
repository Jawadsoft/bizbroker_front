# BizBroker Frontend - Render Deployment Guide

This guide will help you deploy your BizBroker CRM frontend to Render and connect it to your backend at `https://bizbroker-backend.onrender.com`.

## Prerequisites

1. **Git Repository**: Your code should be in a Git repository (GitHub, GitLab, or Bitbucket)
2. **Render Account**: Sign up at [render.com](https://render.com)
3. **Backend URL**: Your backend is already deployed at `https://bizbroker-backend.onrender.com`

## Deployment Steps

### Step 1: Prepare Your Repository

1. **Commit all changes** to your Git repository:
   ```bash
   git add .
   git commit -m "Prepare for Render deployment"
   git push origin main
   ```

2. **Verify your files** are in place:
   - ✅ `render.yaml` (created for you)
   - ✅ `package.json` (updated with build scripts)
   - ✅ `src/config/environment.ts` (created for environment management)
   - ✅ `src/services/api.js` (updated to use new backend URL)

### Step 2: Deploy to Render

1. **Log in to Render**:
   - Go to [render.com](https://render.com)
   - Sign in or create an account

2. **Create a New Static Site**:
   - Click "New +" button
   - Select "Static Site"

3. **Connect Your Repository**:
   - Choose your Git provider (GitHub, GitLab, or Bitbucket)
   - Select your BizBroker frontend repository
   - Grant necessary permissions

4. **Configure Build Settings**:
   - **Name**: `bizbroker-frontend` (or your preferred name)
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: Leave empty (uses root)
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`

5. **Environment Variables** (Optional):
   - You can add environment variables in the Render dashboard if needed
   - The app will automatically use the production backend URL

6. **Deploy**:
   - Click "Create Static Site"
   - Render will automatically build and deploy your application

### Step 3: Verify Deployment

1. **Check Build Logs**:
   - Monitor the build process in the Render dashboard
   - Ensure the build completes successfully

2. **Test Your Application**:
   - Visit your deployed URL (e.g., `https://bizbroker-frontend.onrender.com`)
   - Verify that API calls are going to your backend
   - Test login and other functionality

### Step 4: Custom Domain (Optional)

1. **Add Custom Domain**:
   - In your Render dashboard, go to your static site
   - Click "Settings" → "Custom Domains"
   - Add your domain (e.g., `app.bizbroker.com`)

2. **Configure DNS**:
   - Point your domain to Render's servers
   - Follow Render's DNS configuration instructions

## Configuration Details

### Backend Integration

Your frontend is now configured to automatically connect to your backend:

- **Production**: `https://bizbroker-backend.onrender.com/api`
- **Development**: `http://104.236.234.69:5:5000/api`

### Build Process

The deployment uses:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 20+ (as specified in package.json)

### Security Headers

The `render.yaml` file includes security headers:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Cache-Control headers for static assets

## Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check Node.js version compatibility
   - Ensure all dependencies are in package.json
   - Review build logs in Render dashboard

2. **API Connection Issues**:
   - Verify backend URL is correct
   - Check CORS settings on your backend
   - Ensure backend is accessible from Render

3. **Environment Variables**:
   - If you need custom environment variables, add them in Render dashboard
   - Use `VITE_` prefix for Vite environment variables

### Debugging

1. **Check Build Logs**:
   - Go to your Render dashboard
   - Click on your service
   - View "Logs" tab for detailed build information

2. **Test Locally**:
   ```bash
   npm run build
   npm run preview
   ```

## Maintenance

### Updates

To update your deployment:
1. Make changes to your code
2. Commit and push to your repository
3. Render will automatically redeploy

### Monitoring

- Monitor your application in the Render dashboard
- Check build logs for any issues
- Monitor backend connectivity

## Support

If you encounter issues:
1. Check Render's documentation: [render.com/docs](https://render.com/docs)
2. Review build logs in your Render dashboard
3. Ensure your backend is running and accessible

---

**Your frontend will be available at**: `https://[your-app-name].onrender.com`

**Backend URL**: `https://bizbroker-backend.onrender.com`

The deployment is now ready! Your React frontend will automatically connect to your backend API.
