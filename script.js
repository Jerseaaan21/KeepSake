// Modal Functions
function openContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeContactModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeContactModal();
    }
});

// Smooth scroll for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all section cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.section-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// Gallery and Lightbox Functions
let currentImageIndex = 0;
let galleryImages = [];

// Load gallery images
document.addEventListener('DOMContentLoaded', function() {
    loadGalleryImages();
});

function loadGalleryImages() {
    const gallery = document.getElementById('souvenirGallery');
    
    // List of image filenames in the Images/Souvenirs folder
    const imageFiles = [
        'IMG_4792.jpeg',
        'IMG_4793.jpeg',
        'IMG_4795.jpeg',
        'IMG_4796.jpeg',
        'IMG_4797.jpeg',
        'IMG_4798.jpeg',
        'IMG_4799.jpeg',
        'IMG_4800.jpeg'
    ];
    
    // Clear loading state
    gallery.innerHTML = '';
    
    if (imageFiles.length === 0) {
        gallery.innerHTML = `
            <div class="gallery-empty">
                <i class="fas fa-images"></i>
                <p>No images available yet. Check back soon!</p>
            </div>
        `;
        return;
    }
    
    // Create gallery items
    imageFiles.forEach((filename, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.onclick = () => openLightbox(index);
        
        const img = document.createElement('img');
        img.src = `Images/Souvenirs/${filename}`;
        img.alt = `Souvenir ${index + 1}`;
        img.onerror = function() {
            this.parentElement.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f5f5f5; color: #9e9e9e;">
                    <i class="fas fa-image" style="font-size: 3rem;"></i>
                </div>
            `;
        };
        
        item.appendChild(img);
        gallery.appendChild(item);
        galleryImages.push(`Images/Souvenirs/${filename}`);
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.src = galleryImages[currentImageIndex];
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function changeImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }
    
    const lightboxImage = document.getElementById('lightboxImage');
    lightboxImage.src = galleryImages[currentImageIndex];
}

// Close lightbox with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeLightbox();
    } else if (event.key === 'ArrowLeft') {
        changeImage(-1);
    } else if (event.key === 'ArrowRight') {
        changeImage(1);
    }
});

// Close lightbox when clicking outside image
document.getElementById('lightbox')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Copy to Clipboard Function
function copyToClipboard(text, type) {
    // Create a temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    
    // Select and copy the text
    textarea.select();
    textarea.setSelectionRange(0, 99999); // For mobile devices
    
    try {
        document.execCommand('copy');
        // Show success alert
        showCopyAlert(`${type} copied to clipboard!`);
    } catch (err) {
        // Fallback for modern browsers
        navigator.clipboard.writeText(text).then(function() {
            showCopyAlert(`${type} copied to clipboard!`);
        }).catch(function(err) {
            showCopyAlert('Failed to copy. Please try again.');
        });
    }
    
    // Remove the temporary textarea
    document.body.removeChild(textarea);
}

// Show Copy Alert
function showCopyAlert(message) {
    // Remove existing alert if any
    const existingAlert = document.getElementById('copyAlert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.id = 'copyAlert';
    alert.className = 'copy-alert';
    alert.innerHTML = `
        <i class="fas fa-check-circle mr-2"></i>
        ${message}
    `;
    
    document.body.appendChild(alert);
    
    // Trigger animation
    setTimeout(() => {
        alert.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        alert.classList.remove('show');
        setTimeout(() => {
            alert.remove();
        }, 300);
    }, 3000);
}
