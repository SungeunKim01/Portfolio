# Portfolio Website

A modern, minimalist portfolio website built with Vite, React, and Tailwind CSS, designed with Google Stitch aesthetics.

## 🚀 Features

- **Modern Stack**: Built with Vite + React + Tailwind CSS
- **Stitch Design**: Clean, editorial design inspired by Google Stitch exports
- **Responsive**: Mobile-first design that works on all devices
- **Dark Mode Ready**: Includes dark mode support (can be enhanced)
- **GitHub Pages**: Automated deployment via GitHub Actions
- **Performance**: Optimized build with Vite for fast loading

## 📋 Prerequisites

- Node.js 18+ and npm

## 🛠️ Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### 4. Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment to GitHub Pages

This project is configured to deploy automatically to GitHub Pages.

### Initial Setup

1. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages" in the sidebar
   - Under "Build and deployment", set:
     - **Source**: GitHub Actions

2. **Push to Main Branch**:
   ```bash
   git add .
   git commit -m "Deploy portfolio"
   git push origin main
   ```

3. **Wait for Deployment**:
   - GitHub Actions will automatically build and deploy
   - Check the "Actions" tab to monitor progress
   - Once complete, your site will be live at: `https://sungeunkim01.github.io/Portfolio/`

### Manual Deployment

If you need to manually trigger a deployment:

1. Go to the "Actions" tab in your repository
2. Select "Deploy to GitHub Pages" workflow
3. Click "Run workflow" → "Run workflow"

## 📁 Project Structure

```
Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── Hero.jsx           # Hero section
│   │   ├── Projects.jsx       # Projects showcase
│   │   ├── Skills.jsx         # Skills and capabilities
│   │   └── Contact.jsx        # Contact information
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
└── package.json              # Dependencies and scripts

```

## 🎨 Customization

### Update Personal Information

Edit the following files to customize with your information:

- **`src/components/Hero.jsx`**: Update name and intro
- **`src/components/Projects.jsx`**: Add/modify your projects
- **`src/components/Skills.jsx`**: Update your skills
- **`src/components/Contact.jsx`**: Update contact links and email

### Modify Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  "primary": "#195de6",        // Main accent color
  "background-light": "#f6f6f8", // Light mode background
  "background-dark": "#111621",  // Dark mode background
}
```

## 🔧 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Fonts**: Inter, JetBrains Mono
- **Deployment**: GitHub Pages
- **CI/CD**: GitHub Actions

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🌟 Design Philosophy

This portfolio follows the Google Stitch design aesthetic:

- **Large Typography**: Bold, impactful text that makes a statement
- **Generous Whitespace**: Clean layouts with plenty of breathing room
- **Minimal UI**: Focus on content, not decoration
- **Smooth Interactions**: Subtle hover effects and transitions
- **Editorial Layout**: Magazine-style presentation of content

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Built with ❤️ by Sungeun Kim**
