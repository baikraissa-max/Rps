/**
 * Compress an uploaded image file using Canvas to optimize LocalStorage size.
 * Resizes the image to 300x450 (ideal Steam/Netflix poster ratio) and applies JPEG compression.
 */
export function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Target dimensions (Steam/Netflix style poster 1:1.5 ratio)
        const targetWidth = 300;
        const targetHeight = 450;
        
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        
        if (ctx) {
          // Calculate object-fit cover positioning
          const imgRatio = img.width / img.height;
          const targetRatio = targetWidth / targetHeight;
          let drawWidth = targetWidth;
          let drawHeight = targetHeight;
          let offsetX = 0;
          let offsetY = 0;
          
          if (imgRatio > targetRatio) {
            // Image is wider than target ratio
            drawWidth = img.height * targetRatio;
            offsetX = (img.width - drawWidth) / 2;
            ctx.drawImage(img, offsetX, 0, drawWidth, img.height, 0, 0, targetWidth, targetHeight);
          } else {
            // Image is taller than target ratio
            drawHeight = img.width / targetRatio;
            offsetY = (img.height - drawHeight) / 2;
            ctx.drawImage(img, 0, offsetY, img.width, drawHeight, 0, 0, targetWidth, targetHeight);
          }
          
          // Output compressed JPEG
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          resolve(dataUrl);
        } else {
          resolve(event.target?.result as string || '');
        }
      };
      img.onerror = () => reject(new Error('Format gambar tidak valid'));
      img.src = event.target?.result as string;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

/**
 * Validates whether a URL has a correct protocol.
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
}

/**
 * Checks if link is a Roblox link (gives user friendly hint, but is optional).
 */
export function isRobloxLink(url: string): boolean {
  return url.toLowerCase().includes('roblox.com');
}
