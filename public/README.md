# Public Folder Structure

This folder contains static assets that are served directly by Next.js.

## Folder Structure:

```
public/
├── images/          # Application images (logos, banners, etc.)
├── fonts/           # Custom fonts
├── icons/           # Icons and favicons
├── robots.txt       # SEO robots file
└── .gitkeep         # Keep folder in git
```

## Usage:

Files in this folder can be referenced from the root of your application:

```jsx
// In your React components
<img src="/images/logo.png" alt="Logo" />
<link rel="icon" href="/icons/favicon.ico" />
```

## Best Practices:

1. **Optimize images** before adding them here
2. **Use descriptive names** for files
3. **Keep file sizes small** for faster loading
4. **Use Next.js Image component** for better optimization:
   ```jsx
   import Image from 'next/image';
   <Image src="/images/logo.png" width={200} height={100} alt="Logo" />
   ```

## Files to Add:

- [ ] favicon.ico
- [ ] logo.png / logo.svg
- [ ] og-image.png (for social media)
- [ ] apple-touch-icon.png
- [ ] manifest.json (for PWA)
