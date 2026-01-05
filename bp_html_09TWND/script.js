document.addEventListener('DOMContentLoaded', () => {
    // --- Interactive Spotlight ---
    const spotlight = document.createElement('div');
    spotlight.id = 'cursor-spotlight';
    // Styles for the spotlight
    // Fixed position, covers the whole screen (but is transparent except for the gradient)
    // We move the background gradient instead of the div itself to avoid layout thrashing if possible,
    // or we can move the div if it's small. Moving a full screen div's background position is performant.
    // Actually, creating a smaller div and moving it is also fine.
    // Let's use a fixed div covering the viewport with a radial gradient at the mouse position.
    spotlight.classList.add('fixed', 'inset-0', 'z-30', 'pointer-events-none', 'transition-opacity', 'duration-300');
    // We use inline styles for the gradient to update it efficiently
    spotlight.style.background = 'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(99, 102, 241, 0.15), transparent 40%)';

    document.body.appendChild(spotlight);

    document.addEventListener('mousemove', (e) => {
        spotlight.style.setProperty('--x', `${e.clientX}px`);
        spotlight.style.setProperty('--y', `${e.clientY}px`);
    });


    // --- Image Lightbox (Zoom) ---
    // Create the lightbox container
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';
    // Tailwind classes: fixed, cover screen, center content, dark bg, hidden initially
    lightbox.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-black/95 opacity-0 invisible transition-all duration-300 p-4 cursor-zoom-out';

    // Lightbox content
    lightbox.innerHTML = `
        <div class="relative max-w-full max-h-full flex items-center justify-center">
            <button id="lightbox-close" class="absolute -top-12 right-0 text-white hover:text-brand-primary transition-colors p-2">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <img id="lightbox-img" src="" alt="Zoomed" class="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain select-none">
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');

    function openLightbox(src) {
        lightboxImg.src = src;
        lightbox.classList.remove('opacity-0', 'invisible');
        lightbox.classList.add('opacity-100', 'visible');
        document.body.style.overflow = 'hidden'; // Prevent scrolling background
    }

    function closeLightbox() {
        lightbox.classList.remove('opacity-100', 'visible');
        lightbox.classList.add('opacity-0', 'invisible');
        document.body.style.overflow = ''; // Restore scrolling
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    }

    // Close on click outside (the lightbox div itself is the overlay) or close button
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });

    // Attach click listeners to images
    // We target images in 'main' to avoid UI icons, but user said "als ik op een foto druk".
    // Let's be safe and target all images that are not likely icons (e.g., exclude small ones or svg checks? SVGs are <svg>, images are <img>).
    // Let's assume all <img> tags are photos for now.
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Optional: Check if image is significant enough to zoom (e.g. not a tiny icon)
        // For now, simple logic:
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(img.src);
        });
    });
});
