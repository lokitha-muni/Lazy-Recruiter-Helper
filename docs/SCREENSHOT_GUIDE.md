# 📸 Screenshot Guide

This guide will help you capture professional screenshots for the README.

## 🎯 Required Screenshots

### 1. Home Page - Single Resume Analysis
**Filename:** `home-page.png`
**What to capture:**
- Clean homepage with upload zone
- Job description textarea
- "Analyze Match" button
- Show the elegant black & white UI

**Steps:**
1. Open http://localhost:5173
2. Make sure the page is clean (no files uploaded yet)
3. Take a full-page screenshot
4. Save as `docs/screenshots/home-page.png`

---

### 2. Single Analysis Results
**Filename:** `single-analysis-results.png`
**What to capture:**
- Complete analysis results page
- Fit score with color coding
- All sections: Summary, Skills, Strengths, Recommendations
- Resume improvements section

**Steps:**
1. Upload `sample-resume.txt`
2. Paste content from `sample-job-description.txt`
3. Click "Analyze Match"
4. Wait for results to load
5. Scroll to show all sections
6. Take screenshot
7. Save as `docs/screenshots/single-analysis-results.png`

---

### 3. Dashboard View
**Filename:** `dashboard.png`
**What to capture:**
- Dashboard with multiple analysis cards
- Show at least 3-4 previous analyses
- Hover effect on one card (if possible)
- Clean card layout with scores

**Steps:**
1. Run 3-4 analyses first (use sample files)
2. Navigate to Dashboard
3. Take screenshot showing all cards
4. Save as `docs/screenshots/dashboard.png`

---

### 4. Batch Analysis - File Upload
**Filename:** `batch-upload.png`
**What to capture:**
- Batch analysis page
- Multiple files selected (3-5 files)
- File list with individual cards
- "Add More Files" button visible
- File count display

**Steps:**
1. Navigate to Batch Analysis page
2. Upload 3-5 resume files
3. Show the file list with cards
4. Make sure "Add More Files" button is visible
5. Take screenshot
6. Save as `docs/screenshots/batch-upload.png`

---

### 5. Batch Analysis - Results Navigation
**Filename:** `batch-results.png`
**What to capture:**
- Batch results page
- Navigation controls (Previous/Next)
- Current candidate result displayed
- Candidate overview grid at bottom
- Result counter (e.g., "2 of 5")

**Steps:**
1. Complete a batch analysis with 3-5 resumes
2. View results page
3. Make sure you're on candidate 2 or 3 (not first)
4. Scroll to show both the detailed result and overview grid
5. Take screenshot
6. Save as `docs/screenshots/batch-results.png`

---

### 6. Batch Analysis - Candidate Comparison
**Filename:** `batch-comparison.png`
**What to capture:**
- Close-up of the candidate overview grid
- Multiple candidate cards with different scores
- Color-coded scores (green, blue, orange, red)
- Active card highlighted

**Steps:**
1. From batch results, scroll to "All Candidates Overview"
2. Make sure you have candidates with varied scores
3. Take screenshot of just the grid section
4. Save as `docs/screenshots/batch-comparison.png`

---

## 🛠️ Screenshot Tools

### Windows Built-in Tools:
1. **Snipping Tool** (Windows 10/11)
   - Press `Win + Shift + S`
   - Select area to capture
   - Paste into Paint and save

2. **Snip & Sketch** (Windows 10/11)
   - Press `Win + Shift + S`
   - More editing options

3. **Full Browser Screenshot** (Chrome/Edge)
   - Press `F12` to open DevTools
   - Press `Ctrl + Shift + P`
   - Type "screenshot"
   - Select "Capture full size screenshot"

### Recommended Third-Party Tools:
- **ShareX** (Free, powerful) - https://getsharex.com/
- **Greenshot** (Free, simple) - https://getgreenshot.org/
- **Lightshot** (Free, easy) - https://app.prntscr.com/

---

## 📐 Screenshot Best Practices

### Resolution & Size:
- **Minimum width:** 1200px
- **Recommended:** 1920px width
- **Format:** PNG (better quality than JPG)
- **File size:** Keep under 500KB per image

### Browser Setup:
1. Use Chrome or Edge (best rendering)
2. Zoom level: 100% (default)
3. Hide bookmarks bar for cleaner look
4. Close unnecessary tabs
5. Use incognito mode for clean browser UI

### Content Preparation:
1. Use realistic sample data
2. Make sure text is readable
3. Show variety in scores (not all 85)
4. Clean up any console errors
5. Remove any personal information

### Editing Tips:
1. Crop unnecessary whitespace
2. Add subtle drop shadow if needed
3. Ensure consistent dimensions
4. Optimize file size (use TinyPNG.com)
5. Keep aspect ratio consistent

---

## 🎨 Making Screenshots Look Professional

### Before Taking Screenshots:
```bash
# 1. Start the application
npm start

# 2. Wait for both servers to be ready
# Backend: http://localhost:3001
# Frontend: http://localhost:5173

# 3. Open browser in incognito mode
# Chrome: Ctrl + Shift + N
# Edge: Ctrl + Shift + P
```

### Sample Data Tips:
- Use the provided `sample-resume.txt` and `sample-job-description.txt`
- Create 2-3 more sample resumes with different skill levels
- Vary the content to get different fit scores (40, 65, 85, 92)

### UI Preparation:
1. Clear browser cache
2. Disable browser extensions
3. Set browser zoom to 100%
4. Use full screen mode (F11)
5. Hide browser bookmarks bar

---

## 📋 Screenshot Checklist

Before submitting screenshots, verify:

- [ ] All 6 required screenshots captured
- [ ] Images are PNG format
- [ ] Resolution is at least 1200px wide
- [ ] File sizes are reasonable (< 500KB each)
- [ ] No personal information visible
- [ ] Text is clear and readable
- [ ] UI looks clean and professional
- [ ] Colors are accurate (black & white theme)
- [ ] No browser UI clutter
- [ ] Consistent styling across all screenshots

---

## 🚀 Quick Capture Workflow

```bash
# 1. Prepare the app
npm start

# 2. Open browser
start http://localhost:5173

# 3. Take screenshots in order:
#    - Home page (clean)
#    - Single analysis (with results)
#    - Dashboard (with 3-4 cards)
#    - Batch upload (with files)
#    - Batch results (with navigation)
#    - Batch comparison (grid view)

# 4. Save all to docs/screenshots/

# 5. Verify all images
dir docs\screenshots
```

---

## 📝 After Capturing Screenshots

1. **Review each image:**
   - Open in image viewer
   - Check clarity and quality
   - Verify no sensitive data

2. **Optimize file sizes:**
   - Use TinyPNG.com or similar
   - Keep quality high but size reasonable

3. **Update README.md:**
   - Replace placeholder comments with actual images
   - Test that images display correctly

4. **Commit to Git:**
   ```bash
   git add docs/screenshots/*.png
   git commit -m "Add application screenshots"
   ```

---

## 🎯 Example Screenshot Names

Your `docs/screenshots/` folder should contain:
```
docs/screenshots/
├── home-page.png              (Homepage with upload)
├── single-analysis-results.png (Full analysis results)
├── dashboard.png              (Dashboard with cards)
├── batch-upload.png           (Batch file manager)
├── batch-results.png          (Batch results navigation)
└── batch-comparison.png       (Candidate comparison grid)
```

---

## 💡 Pro Tips

1. **Consistent Timing:** Take all screenshots in one session for consistent UI
2. **Good Lighting:** If capturing from screen, ensure good monitor brightness
3. **Clean Data:** Use professional-looking sample data
4. **Multiple Takes:** Take 2-3 shots of each screen, pick the best
5. **Test Display:** View screenshots on different devices to ensure clarity

---

## ❓ Troubleshooting

**Screenshot too large?**
- Use online compressor: TinyPNG.com
- Or use image editing software to reduce quality slightly

**Text not readable?**
- Increase browser zoom to 110% before capturing
- Use higher resolution display if available

**Colors look off?**
- Check monitor color calibration
- Use sRGB color profile
- Capture in PNG format (not JPG)

**UI elements cut off?**
- Use full-page screenshot tool
- Or take multiple screenshots and stitch together

---

**Ready to capture? Start with the home page and work through the list!** 📸
