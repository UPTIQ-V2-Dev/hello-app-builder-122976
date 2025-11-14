#!/bin/sh

# Package Manager Setup Script
# This script detects and sets up the appropriate package manager

set -e

echo "🔧 Setting up package manager..."

# Check if pnpm is available
if command -v pnpm >/dev/null 2>&1; then
    echo "✅ pnpm is available"
    if [ -f pnpm-lock.yaml ]; then
        echo "📦 Installing dependencies with pnpm..."
        pnpm install
        echo "✅ pnpm installation complete"
        exit 0
    fi
fi

# Fall back to npm
echo "🔄 pnpm not available or no pnpm-lock.yaml, using npm instead..."

# Remove pnpm-lock.yaml if it exists and pnpm is not available
if [ -f pnpm-lock.yaml ] && ! command -v pnpm >/dev/null 2>&1; then
    echo "🗑️ Removing pnpm-lock.yaml (pnpm not available)"
    rm pnpm-lock.yaml
fi

# Install with npm
echo "📦 Installing dependencies with npm..."
npm install
echo "✅ npm installation complete"

echo "🎉 Package manager setup finished!"