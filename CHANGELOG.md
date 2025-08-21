# Changelog

## [0.12.0] - 2025-08-21

### 🔒 Security Fixes (CRITICAL)
- **Fixed code injection vulnerability** in message passing system
- **Implemented secure URL validation** with domain allowlisting 
- **Added input sanitization** for route parameters
- **Replaced wildcard origins** with specific domain validation

### 🚀 Modernization
- **Migrated to Manifest V3** from deprecated V2
- **Updated all Chrome APIs** (action, scripting, runtime)
- **Converted to vanilla JavaScript** - eliminated jQuery/Handlebars dependencies
- **Removed complex build process** - now uses zero build tools
- **Added comprehensive error handling** throughout

### ⚡ Performance Improvements
- **Implemented async/await patterns** replacing callback hell
- **Batched Chrome API operations** with proper error handling
- **Optimized icon update operations** using Promise.allSettled()
- **Simplified template system** with native DOM manipulation

### 🏗️ Architecture Changes
- **Eliminated Node.js dependencies** - pure vanilla JavaScript
- **Converted CommonJS modules** to global window objects
- **Simplified file structure** - direct development in app/ folder
- **Clean separation of concerns** between service worker and UI

### 🧹 Code Quality
- **Removed deprecated functions** and legacy code paths
- **Consistent code style** with modern JavaScript patterns
- **Improved documentation** with clear development guide
- **Added proper attribution** for original Zendesk work

### 📦 Distribution
- **Simple packaging script** - no build tools required
- **Chrome Web Store ready** - proper manifest and permissions
- **Developer-friendly** - load app/ directly for testing

---

## [0.11.6] - 2019-09-24 (Original Zendesk Version)
- Uploaded to Zendesk Labs/QuickTab Github repository
- Last version before security fixes and modernization
- Manifest V2 (now deprecated)
- Complex Grunt build process
- jQuery/Handlebars dependencies
- Known security vulnerabilities

## [0.11.6] - 2016-11-16
- Latest release created (original version)