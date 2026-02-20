# 📝 Customization Guide

This guide will help you quickly customize the portfolio with your information.

## Quick Start Checklist

### 1. Hero Section (`components/sections/Hero.tsx`)

Find and replace:
- Line 45: `Your Name` → Your actual name
- Line 71-73: Update social media links:
  ```typescript
  { icon: Github, href: 'https://github.com/YOUR_USERNAME', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/YOUR_USERNAME', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:YOUR_EMAIL@example.com', label: 'Email' },
  ```

### 2. About Section (`components/sections/About.tsx`)

**Update Bio (Lines 41-54):**
```typescript
<p className="text-slate-600 dark:text-slate-400 leading-relaxed">
  Write your introduction here...
</p>
<p className="text-slate-600 dark:text-slate-400 leading-relaxed">
  Write about your journey...
</p>
```

**Update Skills (Lines 7-17):**
```typescript
const skills = [
  {
    category: 'Frontend',
    items: ['Your', 'Skills', 'Here'],
  },
  // ... add your skills
];
```

### 3. Projects Section (`components/sections/Projects.tsx`)

**Replace Projects (Lines 6-43):**
```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Your project description (1-2 sentences)',
    tags: ['Tech1', 'Tech2', 'Tech3'],
    image: '/images/project1.jpg', // Add image to public/images/
    github: 'https://github.com/yourusername/project-repo',
    demo: 'https://your-project-demo.com',
  },
  // Add more projects (4 looks best for the grid layout)
];
```

### 4. Contact Section (`components/sections/Contact.tsx`)

**Update Contact Info (Lines 27-43):**
```typescript
const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+1 (234) 567-8900',
    href: 'tel:+12345678900',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Your City, Country',
    href: '#',
  },
];
```

### 5. Footer (`components/ui/Footer.tsx`)

**Update Copyright (Line 38):**
```typescript
Made with <Heart /> by Your Name
```

**Update Social Links (Lines 32-38):**
```typescript
{['GitHub', 'LinkedIn', 'Twitter'].map((platform) => (
  // Update href="#" with your actual social links
))}
```

### 6. Navbar (`components/ui/Navbar.tsx`)

**Optional: Update Logo (Line 41):**
```typescript
<span className="bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
  Your Name // or "Portfolio" or your initials
</span>
```

## 🎨 Color Customization

### Change Gradient Colors (`app/globals.css`)

**Main Gradient (Line 56):**
```css
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Change hex codes to your preferred colors */
}
```

**Hero Background (components/sections/Hero.tsx - Line 28):**
```typescript
className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
// Change: purple-900 to your preferred color
```

**Button Gradients:**
Find and replace throughout:
- `from-purple-600 to-blue-600` → Your gradient colors

## 📸 Adding Images

### Project Images
1. Add images to `public/images/` folder
2. Name them: `project1.jpg`, `project2.jpg`, etc.
3. Update image paths in `Projects.tsx`

**Or use placeholders from services:**
```typescript
image: 'https://images.unsplash.com/photo-...' // Unsplash
image: 'https://placehold.co/600x400/purple/white?text=Project+1' // Placeholder
```

### Resume
Add your resume as `public/resume.pdf`

## 🎭 Animation Customization

### Adjust Animation Speeds (`components/animations/FadeIn.tsx`)

**Default values:**
- `delay`: 0 seconds
- `duration`: 0.5 seconds
- `direction`: 'up', 'down', 'left', 'right', 'none'

**Usage:**
```typescript
<FadeIn delay={0.2} duration={0.8} direction="left">
  {/* Your content */}
</FadeIn>
```

### Hero Floating Elements (Hero.tsx - Lines 30-50)

Adjust animation duration:
```typescript
transition={{
  duration: 8, // Change to slower (higher) or faster (lower)
  repeat: Infinity,
  ease: 'easeInOut',
}}
```

## 🔧 Advanced Customization

### Add New Section
1. Create component in `components/sections/YourSection.tsx`
2. Import in `app/page.tsx`
3. Add to page between existing sections

### Change Fonts
Edit `app/layout.tsx` to import different Google Fonts:
```typescript
import { YourFont } from "next/font/google";
```

### Add More Project Cards
The grid automatically adjusts. Just add more objects to the `projects` array.

## 🚀 Testing Your Changes

1. Save your files
2. Check `http://localhost:3000` (should auto-refresh)
3. Test on mobile view (Chrome DevTools → Toggle Device Toolbar)
4. Test dark mode (System settings or browser DevTools)

## 📱 Social Media Links Reference

- GitHub: `https://github.com/YOUR_USERNAME`
- LinkedIn: `https://linkedin.com/in/YOUR_USERNAME`
- Twitter/X: `https://twitter.com/YOUR_USERNAME`
- Email: `mailto:your@email.com`
- Portfolio: `https://yourwebsite.com`

## ✅ Final Checklist Before Deploy

- [ ] All "Your Name" replaced with real name
- [ ] Social media links updated
- [ ] Projects have real data (or good placeholders)
- [ ] Contact information updated
- [ ] Resume PDF added to public folder
- [ ] Project images added
- [ ] Tested on desktop and mobile
- [ ] Tested in light and dark mode
- [ ] No console errors in browser DevTools

---

Need help? Check the main [README.md](README.md) for more information!
