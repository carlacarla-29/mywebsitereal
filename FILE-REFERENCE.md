# 📁 Complete File Reference Guide

## Documentation Files (Read These!)

### 🎯 Start Here
- **QUICK-START-PROJECTS.md** - 5-minute guide to add your projects
- **VISUAL-GUIDE.md** - Visual diagrams showing how everything works

### 📚 Detailed Guides
- **PROJECT-DISPLAY-GUIDE.md** - Complete step-by-step instructions for projects
- **PROJECT-DISPLAY-SUMMARY.md** - Overview of project display features
- **PORTFOLIO-COMPLETE-SUMMARY.md** - Full portfolio update summary

### 📂 Folder Guides
- **public/projects/README.md** - Instructions for adding project images

---

## Core Application Files (Your Portfolio Code)

### Main Application
```
app/
├── page.tsx                    ← Main page (background color, layout)
├── layout.tsx                  ← App layout wrapper
└── globals.css                 ← Global styles
```

### Components (What Makes Your Portfolio Work)
```
app/components/
├── Hero.tsx                    ← Home section (your name, resume button)
├── About.tsx                   ← About section (bio, student info)
├── Skills.tsx                  ← Skills section (tech stack)
├── Projects.tsx                ← Projects section + MODAL SYSTEM ⭐
├── Contact.tsx                 ← Contact form and info
├── Navigation.tsx              ← Top navigation bar
├── Footer.tsx                  ← Footer with links
├── PageTransition.tsx          ← Loading animation
└── [other components]
```

### Hooks & Utilities
```
app/hooks/
└── useScrollAnimation.tsx      ← Scroll animation logic
```

---

## What Each Component Does

### 🏠 Hero.tsx
**What it shows:**
- Your name: "Carl Ian L. Rapada"
- Professional description
- Profile photo
- Social media icons
- "View Projects" button
- **"Download Resume" button** ⭐
- "Get in Touch" button

**What to update:**
- Your actual phone number in Contact.tsx (linked)
- Social media links (lines 10-70)
- Profile photo path

---

### 📋 Projects.tsx ⭐ MAIN UPDATE
**What it shows:**
- Grid of project cards
- Interactive click-to-view
- Full project modal with:
  - Image gallery
  - Descriptions
  - Features
  - Demo & GitHub links

**What to update:**
- Project data array (line ~26)
- Add your project images to `public/projects/`
- Update titles, descriptions, features
- Add your demo and GitHub links

**Key Features:**
```typescript
const projects: Project[] = [
  {
    title: '',              // Project name
    description: '',        // Short description
    fullDescription: '',    // Long description
    emoji: '',             // Card icon
    tags: [],              // Technologies
    gradient: '',          // Card color
    images: [],            // Screenshots
    demoLink: '',          // Live demo
    githubLink: '',        // Code repo
    features: [],          // Feature list
  },
];
```

---

### 📧 Contact.tsx
**What it shows:**
- Email card
- Phone card
- Location card (your address)
- Contact form

**What to update:**
- Phone number (line ~57)
- Email if different (line ~49)
- Location details (line ~78)

---

### 🎓 About.tsx
**What it shows:**
- "3rd Year BSIT Student" card
- Your bio mentioning Cebu
- "Always Learning" card
- "Innovative" card

**What to update:**
- Graduation year/status
- Bio text if needed

---

### 💼 Skills.tsx
**What it shows:**
- 6 skill categories
- Tech logos
- Descriptions

**What to update:**
- Add/remove technologies
- Update skill levels
- Change descriptions

---

### 🧭 Navigation.tsx
**What it shows:**
- Top navigation bar
- "Carl Ian" brand name
- Menu items (Home, About, Skills, Projects, Contact)
- Mobile menu

**What to update:**
- Brand name if desired (line ~31)

---

### 🔗 Footer.tsx
**What it shows:**
- Your name
- Location: "Cordova, Cebu, Philippines"
- Social media links
- Copyright notice

**What to update:**
- Social media links (lines ~60-100)

---

## Public Assets (Files Users Download/View)

```
public/
├── resume.pdf                  ← YOUR RESUME (add this!) ⚠️
├── profile.jpg                 ← YOUR PHOTO (optional)
└── projects/                   ← PROJECT SCREENSHOTS FOLDER ⚠️
    ├── README.md              ← Image guidelines
    ├── elearning-1.jpg        ← Add your images here
    ├── elearning-2.jpg
    ├── taskmanager-1.jpg
    └── [your images]
```

---

## Configuration Files (Don't Usually Need to Edit)

```
Root Files:
├── package.json               ← Dependencies
├── tailwind.config.js         ← Tailwind CSS config
├── next.config.ts             ← Next.js config
├── tsconfig.json             ← TypeScript config
└── .gitignore                ← Git ignore rules
```

---

## Quick Action Checklist

### ✅ Must Do (Required)
- [ ] Add `resume.pdf` to `public/` folder
- [ ] Add project images to `public/projects/`
- [ ] Update project data in `Projects.tsx`
- [ ] Update phone number in `Contact.tsx`
- [ ] Update social media links in `Hero.tsx` and `Footer.tsx`

### 🎨 Should Do (Recommended)
- [ ] Add your profile photo to `public/`
- [ ] Customize project descriptions
- [ ] Add real demo links
- [ ] Add GitHub repository links
- [ ] Update "About Me" bio if needed

### 🌟 Could Do (Optional)
- [ ] Add more projects
- [ ] Customize skill levels
- [ ] Change color gradients
- [ ] Add more features to project lists
- [ ] Customize emojis

---

## File Size Reference

### Components (React/TypeScript Files)
- Small: < 100 lines (Footer, Navigation)
- Medium: 100-300 lines (Hero, About, Skills, Contact)
- Large: > 300 lines (Projects - includes modal system)

### Images (Recommended)
- Profile photo: 400x400px, < 200KB
- Project screenshots: 1200x675px, < 500KB each
- Resume: PDF, < 2MB

---

## How Files Connect

```
page.tsx (Main Page)
    │
    ├── Navigation.tsx
    │
    ├── Hero.tsx
    │   ├── Displays your name
    │   ├── Links to resume.pdf
    │   └── Social media links
    │
    ├── About.tsx
    │   └── Your bio
    │
    ├── Skills.tsx
    │   └── Tech stack
    │
    ├── Projects.tsx ⭐
    │   ├── Project cards
    │   ├── Modal system
    │   └── Links to public/projects/
    │
    ├── Contact.tsx
    │   └── Contact info & form
    │
    └── Footer.tsx
        └── Social links & copyright
```

---

## Priority Order for Updates

### 🔴 High Priority (Do First)
1. **Projects.tsx** - Add your project data
2. **public/projects/** - Add project images
3. **public/resume.pdf** - Add your resume
4. **Contact.tsx** - Update phone number

### 🟡 Medium Priority (Do Next)
5. **Hero.tsx** - Update social media links
6. **Footer.tsx** - Update social media links
7. **public/profile.jpg** - Add your photo

### 🟢 Low Priority (Do Later)
8. **About.tsx** - Customize bio
9. **Skills.tsx** - Add more skills
10. **Projects.tsx** - Add more projects

---

## Need Help? Check These Files

**For Projects:**
- QUICK-START-PROJECTS.md
- PROJECT-DISPLAY-GUIDE.md
- VISUAL-GUIDE.md

**For General Setup:**
- PORTFOLIO-COMPLETE-SUMMARY.md
- public/projects/README.md

**For Code Reference:**
- app/components/Projects.tsx (has comments)
- app/components/Contact.tsx (example of forms)

---

## File Icons Legend

📁 Folder
📄 Documentation
⚙️ Configuration
🎨 Component (React)
📧 Contact
🏠 Home/Hero
💼 Projects
🎓 About
📱 Navigation
🔗 Footer

---

This is your complete reference guide. Everything you need to know about the files in your portfolio! 📚
