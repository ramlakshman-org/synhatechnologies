# Open Graph Image Setup

## Required Action

You need to create an Open Graph (OG) image for social media sharing.

### Specifications

- **Filename**: `og-image.jpg`
- **Location**: `/public/` directory (this folder)
- **Dimensions**: 1200px × 630px (1.91:1 aspect ratio)
- **File size**: Under 300KB for optimal loading
- **Format**: JPG (recommended) or PNG

### What to Include

The OG image should feature:
1. **Company name**: SYNHA Technologies
2. **Tagline**: "Ideas that ship" or similar
3. **Location**: Chennai, India (optional)
4. **Brand colors**: Use your accent color (#FF5100)
5. **Clean, readable typography**
6. **Professional design** that represents your brand

### Design Tips

- Keep text large and readable (mobile preview is very small)
- Use high contrast between text and background
- Center the main message
- Leave safe margins (at least 40px from edges)
- Test on multiple platforms (Twitter, Facebook, LinkedIn, WhatsApp)

### Tools for Creation

- **Figma**: Free design tool with OG image templates
- **Canva**: Pre-made social media templates
- **Photoshop/Illustrator**: Professional design tools
- **Online generators**: 
  - https://www.opengraph.xyz/
  - https://ogimage.gallery/

### Current Status

⚠️ The website references `og-image.jpg` but the file doesn't exist yet.

### After Creating the Image

1. Save as `og-image.jpg` in `/public/` directory
2. Verify file size is under 300KB
3. Test locally: `http://localhost:8081/og-image.jpg`
4. Validate with:
   - https://www.opengraph.xyz/url/https://synha.tech/
   - https://cards-dev.twitter.com/validator

### Quick Temporary Solution

If you need a placeholder immediately:
1. Use any of your project cover images temporarily
2. Rename to `og-image.jpg`
3. Replace with a proper branded image later

### Implementation

The OG image is already configured in:
- `index.html` (homepage meta tags)
- All page components via React Helmet

Once you add the file, it will automatically work across all pages.
