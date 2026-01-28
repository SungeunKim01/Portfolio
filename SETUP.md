# Quick Setup Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies

```bash
cd Portfolio
npm install
```

### Step 2: Run Locally

```bash
npm run dev
```

Visit `http://localhost:5173` to see your portfolio!

### Step 3: Deploy to GitHub Pages

1. **Push to GitHub**:

   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

2. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Set Source to "GitHub Actions"

3. **Your site will be live at**:
   `https://SungeunKim01.github.io/Portfolio/`

## 🎨 Design Credits

This portfolio uses design patterns from Google Stitch with:

- Large, bold typography
- Generous whitespace
- Minimal, clean interfaces
- Smooth transitions

## 📝 Files You'll Want to Edit

1. `src/components/Hero.jsx` - Your name and introduction
2. `src/components/Projects.jsx` - Your project portfolio
3. `src/components/Skills.jsx` - Your technical skills
4. `src/components/Contact.jsx` - Your contact information
5. `tailwind.config.js` - Color scheme

## 🔍 Troubleshooting

### Build fails?

- Make sure Node.js 18+ is installed
- Run `npm install` again
- Clear cache: `rm -rf node_modules && npm install`

### GitHub Pages not deploying?

- Check Actions tab for errors
- Ensure Pages is set to "GitHub Actions" in settings
- Verify `vite.config.js` has correct base path: `/Portfolio/`

## 💡 Tips

- Test locally before pushing: `npm run build && npm run preview`
- The site is optimized for mobile-first design
- All sections have smooth scroll anchors (#projects, #skills, #contact)

---

**Need help?** Check the full README.md for detailed documentation.
