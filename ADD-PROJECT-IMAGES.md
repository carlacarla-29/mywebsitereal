# Adding Project Images - Quick Guide

## ✅ What Changed

Now your project cards show **full images/screenshots** instead of emojis!

## 📸 How to Add Your Project Images

### Step 1: Take Screenshots
Take screenshots of your projects showing:
- Homepage/main view
- Key features
- Full application view

### Step 2: Save Images
Save your screenshots in the `public/projects/` folder with these names:

```
public/projects/
├── hotel-booking.jpg       (or .png)
├── ecomarket.jpg
├── react-components.jpg
└── icecream-shop.jpg
```

### Step 3: Update Image Paths (if needed)
In `app/components/Projects.tsx`, the image paths are already set:

```typescript
{
  title: 'Hotel Booking System',
  image: '/projects/hotel-booking.jpg',  // ← This path
  ...
}
```

## 📐 Image Specifications

**Recommended Size:**
- Width: 1200px
- Height: 630px (or any 16:9 ratio)
- Format: JPG or PNG
- File Size: Under 500KB for fast loading

**What the card shows:**
- Image fills the top portion (full width)
- `object-cover` and `object-top` ensures full view
- Height: 192px (mobile) to 256px (desktop)
- Hover effect: Slight zoom + dark overlay

## 🎨 Image Display Settings

The images now use:
- `object-cover` - Fills the space while maintaining aspect ratio
- `object-top` - Shows the top portion of your image (perfect for web apps)
- Full width display
- Hover zoom effect

## 💡 Tips for Great Screenshots

1. **Clean your browser**: Remove bookmarks bar and extensions
2. **Full viewport**: Capture the entire application view
3. **Show the top**: Since we use `object-top`, the top of your image will be most visible
4. **High quality**: Take screenshots at 1920x1080 or higher, then resize
5. **Consistent style**: Use similar lighting/theme across all screenshots

## 🔄 If Images Don't Exist Yet

Don't worry! The component includes a fallback that will generate placeholder images with your project title until you add the real screenshots.

## ✏️ To Update Image Paths

If you want to use different filenames, just update the `image` field in Projects.tsx:

```typescript
{
  title: 'Your Project',
  image: '/projects/your-custom-name.jpg',  // ← Change this
  ...
}
```

---

That's it! Add your screenshots to `public/projects/` and they'll display beautifully in full view! 🎉
