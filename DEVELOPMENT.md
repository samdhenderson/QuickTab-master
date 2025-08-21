# Development Guide

## Quick Start

1. **Load extension for testing:**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `app/` folder

2. **Make changes:**
   - Edit files directly in the `app/` folder
   - Changes to content scripts require extension reload
   - Changes to service worker require extension reload
   - Changes to popup/CSS are live

3. **Package for distribution:**
   ```bash
   ./package.sh
   ```

## File Structure

```
app/
├── manifest.json          # Extension configuration
├── javascripts/
│   ├── tabWatcher.js      # Service worker (main logic)
│   ├── popup.js           # Popup page entry point
│   ├── welcome.js         # Welcome page entry point
│   ├── browser/           # Chrome API wrappers
│   └── modules/           # Core functionality modules
├── stylesheets/           # CSS files
├── images/               # Icons and assets
├── _locales/             # Internationalization
├── popup.html            # Extension popup
└── welcome.html          # Welcome page
```

## No Build Process Required

This extension uses vanilla JavaScript with no build tools:

- **No Node.js dependencies** - Direct development
- **No compilation step** - Edit and reload
- **No SASS** - Plain CSS only
- **Simple packaging** - Just ZIP the app folder

## Architecture

- **Service Worker**: `tabWatcher.js` handles all navigation logic
- **Popup**: `popup.js` + modules for settings UI
- **Welcome**: `welcome.js` + modules for onboarding
- **CommonJS Modules**: Simple require/exports (bundled at packaging)

## Security

All security fixes implemented:
- Input sanitization for route parameters
- Domain allowlisting for external links
- Origin validation for message passing
- No code injection vulnerabilities

## Testing

Load the extension and test:
1. Navigate to any Zendesk agent URL
2. Click links to other tickets/areas
3. Verify tabs are consolidated (not duplicated)
4. Test popup settings work
5. Ensure chat/voice areas are NOT redirected