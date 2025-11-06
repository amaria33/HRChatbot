#!/bin/bash

# HR Chatbot - Local Server Startup Script
# This starts a local web server to avoid CORS issues

echo "🚀 Starting HR Knowledge Chatbot..."
echo ""

# Get the directory of this script
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

# Check what's available and start the appropriate server
if command -v python3 &> /dev/null; then
    echo "✅ Starting Python 3 server..."
    echo "📍 Open your browser to: http://localhost:8000"
    echo "⚠️  Keep this terminal window open!"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Starting Python 2 server..."
    echo "📍 Open your browser to: http://localhost:8000"
    echo "⚠️  Keep this terminal window open!"
    echo ""
    python -m SimpleHTTPServer 8000
elif command -v php &> /dev/null; then
    echo "✅ Starting PHP server..."
    echo "📍 Open your browser to: http://localhost:8000"
    echo "⚠️  Keep this terminal window open!"
    echo ""
    php -S localhost:8000
elif command -v node &> /dev/null; then
    if command -v npx &> /dev/null; then
        echo "✅ Starting Node.js server..."
        echo "📍 Open your browser to: http://localhost:8000"
        echo "⚠️  Keep this terminal window open!"
        echo ""
        npx http-server -p 8000
    else
        echo "❌ Node.js found but npx not available"
        echo "Run: npm install -g http-server"
        exit 1
    fi
else
    echo "❌ No suitable server found!"
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3: https://www.python.org/downloads/"
    echo "  - Node.js: https://nodejs.org/"
    echo "  - PHP: https://www.php.net/"
    echo ""
    echo "Or use VS Code with the Live Server extension"
    exit 1
fi

