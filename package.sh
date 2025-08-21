#!/bin/bash
# Simple packaging script for QuickTab Chrome Extension
# No Node.js or build tools required!

set -e

VERSION="0.12.0"
PACKAGE_NAME="quicktab-v${VERSION}.zip"

echo "📦 Creating QuickTab package: ${PACKAGE_NAME}"

# Clean old packages
rm -f releases/*.zip
mkdir -p releases

# Package the app directory directly
cd app
zip -r "../releases/${PACKAGE_NAME}" . -x "*.scss" "templates/*" "vendor/*"
cd ..

echo "✅ Package created: releases/${PACKAGE_NAME}"
echo "🚀 Ready to upload to Chrome Web Store!"

# Show package contents
echo ""
echo "📋 Package contents:"
unzip -l "releases/${PACKAGE_NAME}"