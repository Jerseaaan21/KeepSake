<<<<<<< HEAD
# Keepsake by LNC - Personal Brand Website

A professional personal brand/digital profile website for **Keepsake by LNC** - Your Souvenir Station for Every Celebration!

## Business Owner
**Lois Nicole Cortez**

## About the Business

Keepsake by LNC provides unique souvenir stations for various celebrations including:
- Birthdays
- Weddings
- Christenings
- Debuts
- Corporate Events
- Special Occasions

### The Concept
An exciting egg shell game where guests pick an egg, open it to find a paper with the name of a useful everyday item they'll receive as a keepsake - something practical that won't be thrown away!

## Features

- **Responsive Design**: Works on all devices (desktop, tablet, mobile)
- **Modern UI**: Clean and professional design using Tailwind CSS
- **Interactive Elements**: 
  - Contact modal
  - Smooth scroll animations
  - Hover effects
  - Card animations on scroll
- **Easy Navigation**: Clear sections for all business information
- **Contact Integration**: Direct links for phone, email, and social media

## Technologies Used

- HTML5
- Tailwind CSS (via CDN)
- JavaScript (Vanilla)
- Font Awesome Icons

## How to Use

### Local Development (XAMPP)

1. The files are already in `c:\xampp\htdocs\KeepSake\`
2. Start XAMPP and run Apache server
3. Open your browser and go to: `http://localhost/KeepSake/`

### File Structure

```
KeepSake/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## Souvenirs Gallery

### How to Add Images

1. **Add your souvenir images** to the `Souvenirs/` folder
2. **Update the image list** in `script.js`:
   - Find the section with `const imageFiles = [`
   - Add your actual image filenames
   - Example:
   ```javascript
   const imageFiles = [
       'item1.jpg',
       'item2.jpg',
       'wedding-favor.jpg'
   ];
   ```
3. **Refresh** the page to see your images

### Gallery Features
- Horizontal scrolling for browsing images
- Click any image to view it full-screen
- Navigate with arrow keys or on-screen arrows
- Close with ESC key or X button
- Mobile-friendly touch scrolling

### Adding a Profile Photo

Replace the placeholder profile image in `index.html`:

```html
<!-- Find this section around line 139 -->
<div class="profile-image bg-gray-600 flex items-center justify-center">
    <i class="fas fa-user text-white text-5xl"></i>
</div>
```

Replace with:

```html
<img src="path-to-your-image.jpg" alt="Nicole Cortez" class="profile-image">
```

### Updating Contact Information

Edit the contact details in the "Get in Touch" section and the contact modal.

### Changing Colors

The main colors used:
- Header gradient: `#1e293b` to `#334155` (slate tones)
- Accent colors: Indigo, pink, blue (for different sections)
- Background: Light gray (`#f3f4f6`)

## Contact Information

**Contact Person**: Nicole Cortez  
**Phone**: 0920 586 9020  
**Email**: corteznikol16@gmail.com  
**Business Name**: Keepsake by LNC

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Keepsake by LNC. All rights reserved.
=======
# KeepSake
>>>>>>> 5cc207eee8af2b55bb3f1221571a3c3fcd6d0468
