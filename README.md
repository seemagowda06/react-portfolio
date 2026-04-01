# React Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Perfect for showcasing your projects and skills as a software engineer.

## 🚀 Features

- ✅ **Modern Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS
- ✅ **Fully Responsive**: Mobile, tablet, and desktop optimized
- ✅ **Dark Mode**: Toggle between light and dark themes
- ✅ **Smooth Animations**: Elegant transitions and hover effects
- ✅ **SEO Ready**: Optimized meta tags and semantic HTML
- ✅ **Fast Performance**: Built with Vite for lightning-fast development
- ✅ **Easy to Customize**: Well-organized components and clear code structure

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (version 16 or higher)
- **npm** or **yarn**

## 🛠️ Installation & Setup

### 1. Clone/Download this project

If you downloaded as a ZIP, extract it. If you cloned it, navigate to the folder:

```bash
cd react-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Your portfolio will be running at `http://localhost:5173`

## ✏️ Customization Guide

### Update Your Information

1. **Personal Details** (`src/components/Hero.tsx`):
   - Replace "Your Name" with your actual name
   - Update your title/role
   - Update your tagline/bio
   - Add your GitHub, LinkedIn, and email links

2. **About Section** (`src/components/About.tsx`):
   - Write your own bio
   - Customize the highlight cards

3. **Projects** (`src/components/Projects.tsx`):
   - Replace the placeholder projects with your actual projects
   - Add real project images (place them in `public/` folder)
   - Update project descriptions, tech stacks, and links

4. **Skills** (`src/components/Skills.tsx`):
   - Add/remove skills based on your expertise
   - Organize them into your preferred categories

5. **Contact Info** (`src/components/Contact.tsx`):
   - Update all contact information
   - Add your location

6. **Meta Tags** (`index.html`):
   - Update the `<title>` tag
   - Update the `<meta name="description">` tag

### Add Your Photo

Replace the placeholder circle in `Hero.tsx` with an actual image:

```tsx
<img 
  src="/your-photo.jpg" 
  alt="Your Name"
  className="w-32 h-32 mx-auto mb-6 rounded-full object-cover"
/>
```

Place your photo in the `public/` folder.

### Add Your Resume

1. Place your resume PDF in the `public/` folder as `resume.pdf`
2. The download button in the Hero section will automatically work

## 🚢 Deployment

### Deploy to Vercel (Recommended - Free)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your portfolio repository
   - Click "Deploy"
   - Your site will be live at `yourname.vercel.app`

### Deploy to Netlify (Alternative - Free)

1. Push your code to GitHub (same as above)
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/your-portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Update `vite.config.ts`:
   ```ts
   export default defineConfig({
     plugins: [react()],
     base: '/your-portfolio/', // Your repo name
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## 🌐 Custom Domain (Optional)

### If you want `yourname.com` instead of `yourname.vercel.app`:

1. Buy a domain from:
   - Namecheap (~$10/year)
   - Google Domains (~$12/year)
   - Cloudflare (~$10/year)

2. In Vercel/Netlify dashboard:
   - Go to Settings → Domains
   - Add your custom domain
   - Follow the DNS configuration instructions
   - Wait 24-48 hours for DNS propagation

## 📱 Adding to LinkedIn

1. **In LinkedIn Profile:**
   - Go to your LinkedIn profile
   - Click "Add profile section" → "Featured"
   - Add a link to your portfolio
   - Upload a preview image (screenshot of your portfolio)

2. **In LinkedIn About:**
   - Add: "View my portfolio: [your-url]"

3. **In Contact Info:**
   - Add your portfolio URL under "Website"

## 🎨 Customization Tips

- **Colors**: Edit `tailwind.config.js` to change the primary color scheme
- **Fonts**: Add Google Fonts in `index.html` and update Tailwind config
- **Images**: Use high-quality project screenshots (1200x800px recommended)
- **Icons**: The project uses Lucide React - browse icons at [lucide.dev](https://lucide.dev)

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

## 🆘 Troubleshooting

**Problem**: Site doesn't load images
- **Solution**: Ensure images are in the `public/` folder and referenced as `/image.jpg`

**Problem**: Dark mode not working
- **Solution**: Check that `dark` class is added to `<html>` element

**Problem**: Deploy fails
- **Solution**: Make sure all dependencies are in `package.json`, not just devDependencies

## 📄 License

This template is open source and free to use for your personal portfolio.

## 🤝 Support

If you have questions or need help:
- Check the [Vite documentation](https://vitejs.dev)
- Check the [React documentation](https://react.dev)
- Check the [Tailwind CSS documentation](https://tailwindcss.com)

---

**Good luck with your portfolio! 🚀**
