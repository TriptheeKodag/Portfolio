# Front-End Developer Portfolio

An extraordinary portfolio website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** featuring smooth animations and modern design.

## ✨ Features

- **Smooth Animations**: Powered by Framer Motion for professional, performant animations
- **Responsive Design**: Fully responsive across all devices
- **Modern UI/UX**: Clean, minimal design with gradient accents
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Sections**:
  - 🎯 Hero section with animated introduction
  - 👨‍💻 About section with skills showcase
  - 💼 Projects showcase with hover effects
  - 📧 Contact form with validation
  - 🔗 Navbar with smooth scroll
  - 📱 Fully responsive footer

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 🎨 Customization

### 1. Personal Information

Edit the following files to add your personal information:

**Hero Section** - `components/sections/Hero.tsx`
- Replace "Your Name" with your actual name
- Update social media links (GitHub, LinkedIn, Email)

**About Section** - `components/sections/About.tsx`
- Update the bio text
- Modify skills and technologies
- Change highlight descriptions

**Contact Section** - `components/sections/Contact.tsx`
- Update email, phone, and location
- Modify social media links

**Footer** - `components/ui/Footer.tsx`
- Replace "Your Name" with your name

### 2. Projects

Edit `components/sections/Projects.tsx` to add your actual projects:

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description',
    tags: ['React', 'TypeScript', 'etc'],
    image: '/images/project1.jpg',
    github: 'https://github.com/yourusername/project',
    demo: 'https://yourproject.com',
  },
  // Add more projects...
];
```

### 3. Images

Add your project images to the `public/images/` directory:
- `project1.jpg`
- `project2.jpg`
- etc.

### 4. Resume

Add your resume PDF to `public/resume.pdf`

### 5. Colors & Theme

Customize colors in `app/globals.css`:
- Gradient colors
- Primary/secondary colors
- Dark mode colors

## 📦 Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons

## 📁 Project Structure

```
portfolio-website/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── animations/
│   │   └── FadeIn.tsx       # Reusable animation component
│   ├── sections/
│   │   ├── Hero.tsx         # Hero section
│   │   ├── About.tsx        # About section
│   │   ├── Projects.tsx     # Projects showcase
│   │   └── Contact.tsx      # Contact form
│   └── ui/
│       ├── Navbar.tsx       # Navigation bar
│       └── Footer.tsx       # Footer
└── public/
    └── images/              # Project images
```

## 🎯 Performance Tips

- Images are automatically optimized by Next.js
- Animations use GPU-accelerated transforms
- Code is automatically split for optimal loading
- Built-in support for lazy loading

## 📝 To-Do (Customize Your Portfolio)

- [ ] Replace "Your Name" with your actual name
- [ ] Update social media links
- [ ] Add your bio and skills
- [ ] Replace placeholder projects with real ones
- [ ] Add project images to `public/images/`
- [ ] Update contact information
- [ ] Add your resume to `public/`
- [ ] Test responsiveness on different devices
- [ ] Deploy to Vercel or your preferred hosting

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## 📄 License

Feel free to use this portfolio template for your own portfolio!

---

Made with ❤️ using Next.js and Framer Motion
