# 📦 Batch File Manager Guide

## Overview

The **BatchFileManager** component provides an intuitive interface for uploading and managing multiple resume files for batch analysis.

## ✨ Key Features

### 1. Initial Upload
- **Drag & Drop:** Drag multiple files directly onto the upload zone
- **Click to Browse:** Click "Select Files" button to open file picker
- **Multi-Select:** Select up to 10 files at once
- **File Types:** Supports PDF and TXT files
- **Size Limit:** 5MB per file

### 2. File Management
- **Visual Cards:** Each file displayed in a clean card with icon
- **File Info:** Shows filename and file size
- **Easy Removal:** Click X button to remove individual files
- **File Count:** Always shows "X of 10" to track limit

### 3. Add More Files ⭐ NEW!
- **"Add More Files" Button:** Add additional files without replacing existing ones
- **Drag & Drop:** Drop more files onto the "Add More" zone
- **Smart Limit:** Automatically prevents exceeding 10 files
- **Seamless UX:** No need to re-upload everything

## 🎨 UI Components

### Empty State (No Files)
```
┌─────────────────────────────────────────┐
│                                         │
│              ↑ Upload Icon              │
│                                         │
│   Drop resumes here or click to upload │
│                                         │
│   Supports PDF and TXT files           │
│   (max 10 files, 5MB each)             │
│                                         │
│         [ Select Files ]                │
│                                         │
└─────────────────────────────────────────┘
```

### With Files Selected
```
┌─────────────────────────────────────────┐
│  3 files selected        (Max 10 files) │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 📄  John_Doe_Resume.pdf    [X]  │   │
│  │     245.67 KB                   │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 📄  Jane_Smith_CV.pdf      [X]  │   │
│  │     189.23 KB                   │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 📄  Mike_Johnson.txt       [X]  │   │
│  │     12.45 KB                    │   │
│  └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│      +  [ Add More Files ]              │
│                                         │
└─────────────────────────────────────────┘
```

### At Maximum (10 Files)
```
┌─────────────────────────────────────────┐
│  10 files selected       (Max 10 files) │
├─────────────────────────────────────────┤
│                                         │
│  [Scrollable list of 10 file cards]    │
│                                         │
│  (No "Add More Files" button shown)    │
│                                         │
└─────────────────────────────────────────┘
```

## 🔄 User Workflows

### Workflow 1: Upload All at Once
1. Navigate to Batch Analysis page
2. Click "Select Files" or drag files
3. Select 5 resume files
4. All 5 files appear in list
5. Paste job description
6. Click "Analyze 5 Resumes"

### Workflow 2: Add Files Incrementally
1. Navigate to Batch Analysis page
2. Upload 3 resume files initially
3. Review the files in the list
4. Click "Add More Files" button
5. Select 2 additional files
6. Now have 5 files total
7. Paste job description
8. Click "Analyze 5 Resumes"

### Workflow 3: Remove and Replace
1. Upload 5 resume files
2. Notice one file is wrong
3. Click X button on that file card
4. File is removed (now 4 files)
5. Click "Add More Files"
6. Select the correct file
7. Now have 5 files again
8. Proceed with analysis

## 🎯 Component Props

### BatchFileManager Props
```javascript
<BatchFileManager 
  files={Array}           // Array of File objects
  onAddMore={Function}    // Called when adding more files
  onRemove={Function}     // Called when removing a file
/>
```

### Usage Example
```javascript
const [resumeFiles, setResumeFiles] = useState([]);

const handleAddMoreFiles = (newFiles) => {
  const combined = [...resumeFiles, ...newFiles];
  if (combined.length > 10) {
    alert('Maximum 10 files allowed');
    return;
  }
  setResumeFiles(combined);
};

const handleRemoveFile = (index) => {
  const updated = resumeFiles.filter((_, idx) => idx !== index);
  setResumeFiles(updated);
};

return (
  <BatchFileManager 
    files={resumeFiles}
    onAddMore={handleAddMoreFiles}
    onRemove={handleRemoveFile}
  />
);
```

## 🎨 Styling Features

### Visual Feedback
- **Hover Effects:** Cards lift slightly on hover
- **Drag States:** Upload zones highlight when dragging files over
- **Active States:** Remove button turns red on hover
- **Smooth Transitions:** All interactions are animated

### Responsive Design
- **Desktop:** Multi-column file grid
- **Tablet:** Adjusted spacing and sizing
- **Mobile:** Single column layout, touch-friendly buttons

### Accessibility
- **Keyboard Navigation:** Tab through all interactive elements
- **Screen Readers:** Proper ARIA labels
- **Focus Indicators:** Clear focus states
- **Color Contrast:** WCAG AA compliant

## 🔧 Technical Details

### File Validation
```javascript
// Accepted file types
const validTypes = ['application/pdf', 'text/plain'];

// File size limit
const maxSize = 5 * 1024 * 1024; // 5MB

// Maximum files
const maxFiles = 10;
```

### Error Handling
- **Too Many Files:** Shows error message, doesn't add files
- **Invalid Type:** Filters out non-PDF/TXT files automatically
- **File Too Large:** Backend validates and returns error
- **Duplicate Names:** Allowed (different files can have same name)

### Performance
- **Efficient Rendering:** Only re-renders changed file cards
- **Lazy Loading:** File list scrolls smoothly with many files
- **Memory Management:** Files stored as references, not duplicated

## 📊 Comparison: Old vs New

### Before (Generic UploadZone)
- ❌ "Change Files" button replaced all files
- ❌ Had to re-upload everything to add one file
- ❌ No individual file removal
- ❌ Less intuitive for batch operations

### After (BatchFileManager)
- ✅ "Add More Files" button adds to existing files
- ✅ Incremental file addition
- ✅ Remove individual files with X button
- ✅ Purpose-built for batch workflows
- ✅ Better visual feedback
- ✅ File count always visible

## 🚀 Best Practices

### For Users
1. **Start Small:** Upload 2-3 files first to test
2. **Check Files:** Review file list before analyzing
3. **Remove Mistakes:** Use X button to remove wrong files
4. **Add Gradually:** Use "Add More Files" to build your list
5. **Watch Limit:** Keep an eye on the "X of 10" counter

### For Developers
1. **Validate Early:** Check file types and sizes on upload
2. **Clear Feedback:** Show errors immediately
3. **Preserve State:** Don't lose files on navigation
4. **Handle Edge Cases:** Empty state, max files, errors
5. **Test Thoroughly:** Try all workflows and edge cases

## 🐛 Troubleshooting

### Files Not Uploading?
- Check file type (must be PDF or TXT)
- Verify file size (max 5MB)
- Ensure not exceeding 10 files
- Try drag & drop instead of button

### "Add More Files" Not Working?
- Check if already at 10 files (button hidden)
- Verify browser supports file input
- Try refreshing the page
- Check browser console for errors

### Files Disappearing?
- Don't navigate away before analyzing
- Check if accidentally clicked X button
- Verify files are valid types
- Try uploading again

## 📚 Related Documentation

- **[BATCH_ANALYSIS_GUIDE.md](BATCH_ANALYSIS_GUIDE.md)** - Complete batch analysis workflow
- **[VISUAL_GUIDE.md](VISUAL_GUIDE.md)** - Full visual documentation
- **[SCREENSHOT_GUIDE.md](SCREENSHOT_GUIDE.md)** - How to capture screenshots
- **[NEW_FEATURES.md](../NEW_FEATURES.md)** - Latest features overview

---

**The BatchFileManager makes batch resume analysis intuitive and efficient!** 🚀
