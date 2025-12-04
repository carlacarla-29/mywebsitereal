# Portfolio Setup - Simple Version

## ✅ What's Been Done

Your portfolio has been updated with:

1. ✅ **Personal Information** - Your name, location, contact details
2. ✅ **Light Theme** - #D1D1D1 color scheme (light gray)
3. ✅ **Resume Button** - Download resume feature in Hero section
4. ✅ **Responsive Design** - Works on mobile, tablet, desktop
5. ✅ **Simple Projects** - Direct links to your live demos and GitHub

## 🚀 What You Need To Do

### 1. Add Your Resume (2 minutes)
- Place your resume PDF in: `public/resume.pdf`
- That's it! The download button already works.

### 2. Update Contact Info (2 minutes)
Open `app/components/Contact.tsx`:
- Line 57: Update phone number (currently: +63 912 345 6789)
- Line 49: Verify email (currently: carlianrapada@gmail.com)
- Line 78: Verify address (currently set to your Cebu location)

### 3. Update Social Media Links (5 minutes)
Update your social media URLs in:
- `app/components/Hero.tsx` (lines 10-70)
- `app/components/Footer.tsx` (lines 60-100)

Replace with your actual profiles:
- GitHub
- LinkedIn
- Twitter
- Instagram
- Discord
- etc.

### 4. Update Projects (10 minutes)
Open `app/components/Projects.tsx`:

Find the `projects` array and update with your actual projects:

```typescript
const projects: Project[] = [
  {
    title: 'Your Project Name',
    description: 'What your project does',
    emoji: '🚀',
    tags: ['React', 'Node.js'],
    gradient: 'from-blue-400 to-blue-600',
    demoLink: 'https://your-live-site.com',
    githubLink: 'https://github.com/you/project',
  },
  // Add more projects...
];
```

**See SIMPLE-PROJECTS-GUIDE.md for detailed instructions!**

### 5. Add Profile Photo (Optional)
- Add your photo to: `public/profile.jpg`
- Or update the path in `Hero.tsx`

## 📁 Important File Locations

```
my-next-app/
├── public/
│   └── resume.pdf              ← Add your resume here!
│
└── app/components/
    ├── Projects.tsx            ← Update your projects here
    ├── Contact.tsx             ← Update phone/email
    ├── Hero.tsx                ← Update social links
    └── Footer.tsx              ← Update social links
```

## 📚 Documentation

- **SIMPLE-PROJECTS-GUIDE.md** - How to add/update projects
- **PORTFOLIO-COMPLETE-SUMMARY.md** - All changes made (detailed)

## 🎯 Current Information

```
Name:     Carl Ian L. Rapada
Location: Purok ISKP, Buagsong, Cordova, Cebu, Philippines
Email:    carlianrapada@gmail.com
Phone:    (+63) 912 345 6789  ⚠️ Update this!
Status:   3rd Year BSIT Student
Theme:    #D1D1D1 (Light Gray)
```

## ✨ Projects Feature

Each project card now has:
- Emoji icon at the top
- Project title
- Description
- Technology tags
- **"View Project" button** → Links to your live demo/website
- **"GitHub" button** → Links to your repository

No complex modals, no image galleries. Just simple, direct links to your work!

## ✅ Checklist

Before going live:
- [ ] Add `resume.pdf` to `public/` folder
- [ ] Update phone number in `Contact.tsx`
- [ ] Update social media links in `Hero.tsx` and `Footer.tsx`
- [ ] Update projects in `Projects.tsx` with your actual projects
- [ ] Add your profile photo (optional)
- [ ] Test all links work
- [ ] Test on mobile device

## 🎨 Color Theme

```
Background: #D1D1D1 (Light Gray)
Text:       Dark Gray (readable)
Cards:      White with shadows
Buttons:    Dark gray/black
```

## 🚀 You're Ready!

That's it! Simple and straightforward. Just update your info and you're good to go!

**Start with:** SIMPLE-PROJECTS-GUIDE.md for adding your projects.
