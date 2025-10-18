# Showcase Assets

This directory contains assets for the scroll-driven phone showcase component.

## Required Assets

### Video File
- **File**: `phone-video.mp4`
- **Specs**: 9:19.5 aspect ratio, 5-10 seconds duration, mobile-optimized
- **Usage**: Scroll-scrubbed video content inside the phone mockup

### Overlay Image
- **File**: `hand-phone-overlay.webp` ✅ **COMPLETED**
- **Specs**: Transparent PNG with cut-out screen area, hand+phone bezel
- **Usage**: Overlay on top of video to create the hand-holding-phone effect

### App Screen Images
- **Files**: `cards/intel-dashboard.png`, `cards/health-tracker.png`, `cards/fitness-app.png`, `cards/uber-app.png`
- **Specs**: App mockup screenshots, 9:16 aspect ratio (mobile portrait)
- **Usage**: Parallax side cards showing different app interfaces
- **Brand Logos**: Intel (I), New Balance (NB), Uber (U)

## Current Status

✅ **Hand-phone overlay**: Successfully added from your `hand.webp` file
⏳ **Video content**: Placeholder gradient background (no video file yet)
⏳ **App screens**: Placeholder cards with brand logos and app themes

## Fallback Content

The component includes fallback content and will work even without these assets, showing:
- Gradient backgrounds for the phone screen
- Styled placeholder cards with brand logos
- Animated orbital background elements

## Adding Assets

1. **Video**: Place your video file as `phone-video.mp4` for scroll-scrubbed content
2. **App Screens**: Add actual app mockup images to the `cards/` directory
3. **Brand Logos**: Update the placeholder brand logos with actual SVG/PNG files

## Placeholder Generator

Use `cards/placeholder-generator.html` to create placeholder app screen images that match the current design.
