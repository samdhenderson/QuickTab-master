# QuickTab for Zendesk

A Chrome extension that prevents tab proliferation for Zendesk support agents by automatically consolidating Zendesk navigation into existing agent tabs.

## What it does

When you click links to Zendesk tickets or agent interfaces, instead of opening new tabs, QuickTab redirects the navigation to your existing Zendesk agent tab. This keeps your workspace clean and organized.

## Installation

### For Development
1. Clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the `app/` folder
5. The extension is now installed and active

### For Distribution
1. Run `./package.sh` to create a ZIP file
2. Upload the ZIP to Chrome Web Store

## Features

- **Smart URL Detection**: Automatically detects Zendesk agent and ticket URLs
- **Tab Consolidation**: Redirects new navigations to existing agent tabs
- **Security**: Only works on Zendesk domains, blocks malicious redirects
- **Configurable**: Three modes - All URLs, Ticket URLs only, or Disabled
- **Safe Areas**: Never redirects chat, voice, or admin interfaces (they need separate tabs)

## Settings

Click the extension icon in any Zendesk agent tab to access settings:

- **All URLs**: Redirect all Zendesk agent navigation (recommended)
- **Ticket URLs Only**: Only redirect ticket-specific URLs
- **Disabled**: Turn off all redirection

## Privacy & Security

- No data collection or tracking
- Only accesses Zendesk.com domains
- All processing happens locally in your browser
- No external network requests

## Technical Details

- Manifest V3 Chrome extension
- Service worker architecture for reliability
- Vanilla JavaScript (no build process required)
- Minimal permissions (only what's needed)

## Attribution & History

This project builds upon the original QuickTab extension by Zendesk, with significant security improvements, modernization, and architectural changes.

**Original Concept**: Copyright 2019 Zendesk  
**Security Fixes & Modernization**: Copyright 2025 Sam Henderson

### Major Improvements Made:
- **Security**: Fixed critical code injection vulnerabilities and implemented secure URL validation
- **Modernization**: Complete migration from Manifest V2 to V3 with updated Chrome APIs
- **Architecture**: Converted from complex build process to vanilla JavaScript
- **Performance**: Implemented async/await patterns, error handling, and optimized operations
- **Maintainability**: Simplified codebase with clear separation of concerns

The core concept of tab consolidation for Zendesk agents remains from the original, while the implementation has been substantially rewritten for security and modern browser compatibility.

## License

Apache License 2.0 - see LICENSE file for details.

## Support

This extension is maintained as an open source project. For issues or feature requests, please use the GitHub issue tracker.