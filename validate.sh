#!/bin/bash

echo "🔍 Portfolio Validation Script"
echo "=============================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if files exist
echo "📁 Checking file structure..."
files=(
    "index.html"
    "css/styles.css"
    "js/data.js"
    "js/animations.js"
    "js/main.js"
    "README.md"
    "LICENSE"
)

missing=0
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $file"
    else
        echo -e "${RED}✗${NC} $file (missing)"
        ((missing++))
    fi
done

echo ""
echo "📊 Code Statistics..."
echo "HTML:       $(wc -l < index.html) lines"
echo "CSS:        $(wc -l < css/styles.css) lines"
echo "JavaScript: $(cat js/*.js | wc -l) lines"
echo "Total:      $(cat index.html css/styles.css js/*.js | wc -l) lines"

echo ""
echo "📏 File Sizes..."
echo "HTML:       $(du -h index.html | cut -f1)"
echo "CSS:        $(du -h css/styles.css | cut -f1)"
echo "JavaScript: $(du -h js/*.js | awk '{sum += $1} END {print sum}')K"

echo ""
echo "🔍 Checking for common issues..."

# Check for TODO comments
todos=$(grep -r "TODO" --include="*.html" --include="*.css" --include="*.js" . 2>/dev/null | wc -l)
if [ $todos -gt 0 ]; then
    echo -e "${YELLOW}⚠${NC}  Found $todos TODO comments"
else
    echo -e "${GREEN}✓${NC} No TODO comments"
fi

# Check for console.log
logs=$(grep -r "console.log" --include="*.js" . 2>/dev/null | wc -l)
if [ $logs -gt 0 ]; then
    echo -e "${YELLOW}⚠${NC}  Found $logs console.log statements"
else
    echo -e "${GREEN}✓${NC} No console.log statements (production ready)"
fi

# Check for placeholder text
placeholders=$(grep -ri "lorem ipsum\|placeholder\|example.com" --include="*.html" --include="*.js" . 2>/dev/null | wc -l)
if [ $placeholders -gt 0 ]; then
    echo -e "${YELLOW}⚠${NC}  Found $placeholders placeholder texts to update"
else
    echo -e "${GREEN}✓${NC} No placeholder text"
fi

echo ""
echo "✅ Validation Complete!"
echo ""

if [ $missing -eq 0 ]; then
    echo -e "${GREEN}All core files are present. Ready to deploy!${NC}"
else
    echo -e "${RED}Missing $missing core files. Please check above.${NC}"
fi

