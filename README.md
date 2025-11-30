# YouTube Minimal - Search Only Extension

A Chrome extension that transforms YouTube into a minimal, distraction-free experience. Only search and watch videos - no recommendations, no home feed distractions.

## Features

- **Home Feed**: Hides everything except the search bar
- **Video Pages**: Removes all recommendations, related videos, and end screen suggestions
- **Clean Interface**: Focus only on searching and watching your selected videos

## Installation

1. **Download or clone this repository**

2. **Open Chrome Extensions page**
   - Go to `chrome://extensions/`
   - Or click the three dots menu → More tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

4. **Load the extension**
   - Click "Load unpacked"
   - Select the folder containing this extension (the folder with `manifest.json`)

5. **Done!**
   - The extension is now active
   - Visit YouTube and you'll see the minimal interface

## How It Works

- On the **home feed** (`youtube.com` or `youtube.com/feed`): Only the search bar is visible
- On **video pages** (`youtube.com/watch?v=...`): The video player is shown without any recommendations or related videos

## Files

- `manifest.json` - Extension configuration
- `content.js` - Main script that hides elements
- `styles.css` - Additional CSS for hiding elements
- `README.md` - This file

## Notes

- The extension works by hiding DOM elements, so it's compatible with YouTube's current design
- If YouTube changes their HTML structure, the extension may need updates
- The extension only hides elements - it doesn't block network requests

## Troubleshooting

If the extension isn't working:
1. Make sure it's enabled in `chrome://extensions/`
2. Refresh the YouTube page
3. Check the browser console for any errors (F12 → Console tab)

# YT-Blocker-Extension
