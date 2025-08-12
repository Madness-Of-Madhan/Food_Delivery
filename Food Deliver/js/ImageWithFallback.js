// ImageWithFallback - Vanilla JavaScript Implementation
// Replaces the React TSX version with pure JavaScript functionality
// Colors: #1AC073, #2EBF91, #F0FAF7, #F3BA00, #F2F2F2

const ERROR_IMG_SRC = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

/**
 * Creates an image element with fallback functionality
 * @param {Object} options - Image options
 * @param {string} options.src - Image source URL
 * @param {string} options.alt - Alt text
 * @param {string} options.className - CSS class names
 * @param {Object} options.style - Inline styles
 * @param {HTMLElement} options.container - Container element to append to
 * @returns {HTMLElement} - The created image or fallback element
 */
function createImageWithFallback(options = {}) {
    const {
        src,
        alt = '',
        className = '',
        style = {},
        container = null,
        ...attributes
    } = options;

    // Create the image element
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.className = className;
    
    // Apply styles
    Object.assign(img.style, style);
    
    // Apply additional attributes
    Object.keys(attributes).forEach(key => {
        img.setAttribute(key, attributes[key]);
    });

    // Error handler function
    function handleError() {
        // Create fallback container
        const fallbackDiv = document.createElement('div');
        fallbackDiv.className = `inline-block text-center align-middle ${className}`;
        fallbackDiv.style.backgroundColor = '#F2F2F2';
        fallbackDiv.style.border = '1px solid #F0FAF7';
        fallbackDiv.style.borderRadius = '8px';
        
        // Apply original styles to fallback
        Object.assign(fallbackDiv.style, style);
        
        // Create inner container
        const innerDiv = document.createElement('div');
        innerDiv.className = 'flex items-center justify-center w-full h-full';
        innerDiv.style.display = 'flex';
        innerDiv.style.alignItems = 'center';
        innerDiv.style.justifyContent = 'center';
        innerDiv.style.width = '100%';
        innerDiv.style.height = '100%';
        innerDiv.style.minHeight = '100px';
        
        // Create error image
        const errorImg = document.createElement('img');
        errorImg.src = ERROR_IMG_SRC;
        errorImg.alt = 'Error loading image';
        errorImg.setAttribute('data-original-url', src);
        
        // Apply additional attributes to error image
        Object.keys(attributes).forEach(key => {
            if (key !== 'src' && key !== 'alt') {
                errorImg.setAttribute(key, attributes[key]);
            }
        });
        
        innerDiv.appendChild(errorImg);
        fallbackDiv.appendChild(innerDiv);
        
        // Replace the original image with fallback
        if (img.parentNode) {
            img.parentNode.replaceChild(fallbackDiv, img);
        }
        
        return fallbackDiv;
    }

    // Add error event listener
    img.addEventListener('error', handleError);
    img.addEventListener('load', function() {
        // Image loaded successfully
        console.log('Image loaded successfully:', src);
    });

    // Append to container if provided
    if (container) {
        container.appendChild(img);
    }

    return img;
}

/**
 * Initialize all images with fallback functionality on the page
 */
function initImageWithFallback() {
    // Find all images that should have fallback functionality
    const images = document.querySelectorAll('img[data-fallback="true"]');
    
    images.forEach(img => {
        const originalSrc = img.src;
        const alt = img.alt;
        const className = img.className;
        const style = img.style.cssText;
        
        // Create new image with fallback
        const newImg = createImageWithFallback({
            src: originalSrc,
            alt: alt,
            className: className,
            style: img.style
        });
        
        // Replace original image
        if (img.parentNode) {
            img.parentNode.replaceChild(newImg, img);
        }
    });
}

/**
 * Create a safe image element with automatic fallback
 * @param {string} src - Image source URL
 * @param {string} alt - Alt text
 * @param {Object} options - Additional options
 * @returns {HTMLElement} - Image element with fallback
 */
function createSafeImage(src, alt = '', options = {}) {
    return createImageWithFallback({
        src,
        alt,
        ...options
    });
}

/**
 * Replace all images in a container with fallback versions
 * @param {HTMLElement} container - Container element
 */
function upgradeImagesInContainer(container) {
    const images = container.querySelectorAll('img:not([data-fallback-enabled])');
    
    images.forEach(img => {
        const originalSrc = img.src;
        const alt = img.alt;
        const className = img.className;
        const computedStyle = window.getComputedStyle(img);
        
        // Create style object from computed style
        const style = {
            width: img.style.width || computedStyle.width,
            height: img.style.height || computedStyle.height,
            maxWidth: img.style.maxWidth || computedStyle.maxWidth,
            maxHeight: img.style.maxHeight || computedStyle.maxHeight,
            objectFit: img.style.objectFit || computedStyle.objectFit,
            borderRadius: img.style.borderRadius || computedStyle.borderRadius
        };
        
        // Get all attributes
        const attributes = {};
        Array.from(img.attributes).forEach(attr => {
            if (!['src', 'alt', 'class', 'style'].includes(attr.name)) {
                attributes[attr.name] = attr.value;
            }
        });
        
        // Create new image with fallback
        const newImg = createImageWithFallback({
            src: originalSrc,
            alt: alt,
            className: className,
            style: style,
            ...attributes
        });
        
        // Mark as fallback enabled
        newImg.setAttribute('data-fallback-enabled', 'true');
        
        // Replace original image
        if (img.parentNode) {
            img.parentNode.replaceChild(newImg, img);
        }
    });
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImageWithFallback);
} else {
    initImageWithFallback();
}

// Export functions for global use
window.createImageWithFallback = createImageWithFallback;
window.createSafeImage = createSafeImage;
window.upgradeImagesInContainer = upgradeImagesInContainer;
window.initImageWithFallback = initImageWithFallback;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        createImageWithFallback,
        createSafeImage,
        upgradeImagesInContainer,
        initImageWithFallback,
        ERROR_IMG_SRC
    };
}