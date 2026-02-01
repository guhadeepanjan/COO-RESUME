# Deepanjan Guha - Professional Portfolio Website

A professional, recruiter-focused portfolio website for a Chief Operating Officer / Head of Operations role in banking and financial services.

## Features

### 🎯 Professional Design
- Clean, sophisticated color scheme (navy blue and gold accents)
- Responsive design that works on all devices
- Print-friendly layout for resume downloads
- Smooth animations and transitions

### 📱 Fully Responsive
- Desktop, tablet, and mobile optimized
- Touch-friendly navigation
- Adaptive layouts for all screen sizes

### 🚀 Key Sections
1. **Hero Section** - Immediate impact with key qualifications
2. **Leadership Pillars** - Core competencies showcase
3. **Transformation Work** - Featured projects and achievements
4. **Executive Profile** - Comprehensive professional overview
5. **Experience Timeline** - Career progression with achievements
6. **Detailed Resume** - Complete professional background
7. **Credentials** - Certifications, memberships, and awards
8. **Contact** - Multiple ways to get in touch

### ✨ Interactive Features
- Smooth scroll navigation
- Active section highlighting
- Scroll-to-top button
- Hover effects on cards
- Fade-in animations on scroll
- Mobile-friendly menu

## File Structure

```
portfolio-website/
├── index.html           # Main HTML file
├── css/
│   └── style.css       # Complete stylesheet
├── js/
│   └── main.js         # Interactive JavaScript
├── assets/
│   ├── headshot.jpg    # Professional photo (add your photo here)
│   └── resume.pdf      # Downloadable resume (add your PDF here)
└── README.md           # This file
```

## Setup Instructions

### 1. Clone or Download
Download all files to your local directory or GitHub repository.

### 2. Add Your Assets

#### Required: Profile Photo
- Add your professional headshot to `/assets/headshot.jpg`
- Recommended size: 800x800px or larger
- Format: JPG or PNG
- Professional, high-quality photo recommended

#### Optional: Resume PDF
- Add a PDF version of your resume to `/assets/resume.pdf`
- This enables the "Download PDF" button to work

### 3. Customize Content (Optional)

#### Update Personal Information
In `index.html`, find and update:
- Email address: `guhadeepanjan@gmail.com`
- Phone number: `+65 8907 0735`
- LinkedIn URL: `https://linkedin.com/in/deepanjanguha`
- Location information

#### Update Meta Tags
In the `<head>` section:
```html
<title>Your Name | Professional Title</title>
<meta name="description" content="Your professional description">
```

#### Customize Colors (Optional)
In `css/style.css`, modify the color variables:
```css
:root {
  --primary-blue: #1e40af;     /* Main brand color */
  --accent-gold: #f59e0b;      /* Accent color */
  /* ... other color variables ... */
}
```

### 4. Deploy to GitHub Pages

#### Option A: GitHub Pages (Recommended)

1. Create a new GitHub repository
2. Push all files to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

3. Enable GitHub Pages:
   - Go to repository Settings
   - Navigate to "Pages" section
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be available at: `https://yourusername.github.io/your-repo-name/`

#### Option B: Custom Domain

1. After enabling GitHub Pages, add a custom domain:
   - Add a `CNAME` file with your domain name
   - Configure DNS settings with your domain provider
   - Point to: `yourusername.github.io`

#### Option C: Other Hosting Platforms

Upload all files to:
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your GitHub repo
- **AWS S3**: Upload to S3 bucket with static website hosting
- **Azure Static Web Apps**: Deploy from GitHub

### 5. Testing Locally

To test the website on your local machine:

1. **Simple HTTP Server (Python)**
   ```bash
   python -m http.server 8000
   ```
   Then open: `http://localhost:8000`

2. **VS Code Live Server**
   - Install "Live Server" extension
   - Right-click `index.html`
   - Select "Open with Live Server"

3. **Node.js HTTP Server**
   ```bash
   npx http-server
   ```

## Browser Compatibility

✅ Tested and works on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Minimal external dependencies (no framework overhead)
- Optimized CSS with efficient selectors
- Lazy loading for images
- CSS animations (hardware accelerated)
- Throttled scroll events
- Print-optimized styles

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels where needed
- Keyboard navigation support
- High contrast text
- Readable font sizes
- Focus indicators

## SEO Optimizations

- Proper meta tags
- Semantic HTML structure
- Descriptive alt texts for images
- Optimized page title and description
- Clean URL structure
- Mobile-friendly design

## Customization Tips

### Adding New Sections
1. Add the HTML section with an `id`
2. Add a navigation link in the navbar
3. Style the section in `css/style.css`
4. The JavaScript will automatically handle smooth scrolling

### Modifying the Color Scheme
All colors are defined as CSS variables in `:root`. Simply update these values:
```css
:root {
  --primary-dark: #your-color;
  --primary-blue: #your-color;
  --accent-gold: #your-color;
}
```

### Changing Typography
Update the font variables:
```css
:root {
  --font-display: 'Your Display Font', serif;
  --font-body: 'Your Body Font', sans-serif;
}
```

## Troubleshooting

### Images Not Loading
- Ensure the image file exists in `/assets/`
- Check the file name matches exactly (case-sensitive)
- Verify the file format (JPG, PNG, etc.)

### Navigation Not Working
- Ensure all section IDs match the href values in navigation links
- Check browser console for JavaScript errors
- Verify `main.js` is loading correctly

### Styling Issues
- Clear browser cache
- Check for CSS syntax errors
- Ensure `style.css` is linked correctly in HTML

## Contact & Support

For questions about this website template:
- Review the code comments in each file
- Check browser developer console for errors
- Verify all file paths are correct

## License

This portfolio website template is created for professional use. Feel free to customize and use for your personal portfolio.

---

## Quick Start Checklist

- [ ] Download all files
- [ ] Add your professional photo to `/assets/headshot.jpg`
- [ ] (Optional) Add resume PDF to `/assets/resume.pdf`
- [ ] Update personal information (email, phone, LinkedIn)
- [ ] Test locally using a web server
- [ ] Deploy to GitHub Pages or hosting platform
- [ ] Test on multiple devices and browsers
- [ ] Share your website URL with recruiters

## File Sizes

- `index.html`: ~30KB (complete, content-rich)
- `css/style.css`: ~23KB (comprehensive styling)
- `js/main.js`: ~8KB (all interactive features)
- Total: ~61KB (excluding images)

*Extremely lightweight and fast-loading!*

---

**Built with**: HTML5, CSS3, Vanilla JavaScript
**No frameworks required**: Pure, clean, performant code
**Professional grade**: Ready for C-level executive portfolios
