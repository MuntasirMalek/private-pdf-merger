/**
 * PDF Merger - Application Logic
 * Uses pdf-lib for client-side PDF manipulation
 */

// State
const state = {
    files: [],
    selectedIndex: -1
};

// DOM Elements
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const addFilesBtn = document.getElementById('addFilesBtn');
const fileListContainer = document.getElementById('fileListContainer');
const fileList = document.getElementById('fileList');
const fileCount = document.getElementById('fileCount');
const moveUpBtn = document.getElementById('moveUpBtn');
const moveDownBtn = document.getElementById('moveDownBtn');
const removeBtn = document.getElementById('removeBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const mergeBtn = document.getElementById('mergeBtn');
const status = document.getElementById('status');

// Initialize
function init() {
    setupDragAndDrop();
    setupEventListeners();
    setupKeyboardShortcuts();
    registerServiceWorker();
}

// Drag and Drop
function setupDragAndDrop() {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.remove('drag-over');
        }, false);
    });

    dropZone.addEventListener('drop', handleDrop, false);
    dropZone.addEventListener('click', () => fileInput.click());
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function handleDrop(e) {
    const files = e.dataTransfer.files;
    handleFiles(files);
}

// Event Listeners
function setupEventListeners() {
    addFilesBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
        fileInput.value = ''; // Reset for re-selecting same files
    });

    moveUpBtn.addEventListener('click', moveUp);
    moveDownBtn.addEventListener('click', moveDown);
    removeBtn.addEventListener('click', removeSelected);
    clearAllBtn.addEventListener('click', clearAll);
    mergeBtn.addEventListener('click', mergePDFs);
}

// Keyboard Shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl+O - Add files
        if (e.ctrlKey && e.key === 'o') {
            e.preventDefault();
            fileInput.click();
        }
        // Ctrl+Up - Move up
        if (e.ctrlKey && e.key === 'ArrowUp') {
            e.preventDefault();
            moveUp();
        }
        // Ctrl+Down - Move down
        if (e.ctrlKey && e.key === 'ArrowDown') {
            e.preventDefault();
            moveDown();
        }
        // Delete - Remove selected
        if (e.key === 'Delete') {
            e.preventDefault();
            removeSelected();
        }
        // Ctrl+M - Merge
        if (e.ctrlKey && e.key === 'm') {
            e.preventDefault();
            if (state.files.length >= 2) {
                mergePDFs();
            }
        }
    });
}

// File Handling
function handleFiles(fileList) {
    const pdfFiles = Array.from(fileList).filter(file => {
        if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
            return true;
        }
        showStatus(`"${file.name}" is not a PDF file`, 'error');
        return false;
    });

    pdfFiles.forEach(file => {
        // Check for duplicates
        const exists = state.files.some(f => f.name === file.name && f.size === file.size);
        if (!exists) {
            state.files.push(file);
        }
    });

    updateUI();
    
    if (pdfFiles.length > 0) {
        showStatus(`Added ${pdfFiles.length} file(s)`, 'success');
        setTimeout(() => clearStatus(), 2000);
    }
}

// UI Updates
function updateUI() {
    renderFileList();
    updateFileCount();
    updateButtonStates();
    
    if (state.files.length > 0) {
        fileListContainer.classList.add('visible');
    } else {
        fileListContainer.classList.remove('visible');
    }
}

function renderFileList() {
    fileList.innerHTML = '';
    
    state.files.forEach((file, index) => {
        const li = document.createElement('li');
        li.className = 'file-item' + (index === state.selectedIndex ? ' selected' : '');
        li.innerHTML = `
            <span class="file-item-icon">📄</span>
            <div class="file-item-info">
                <div class="file-item-name" title="${file.name}">${file.name}</div>
                <div class="file-item-size">${formatFileSize(file.size)}</div>
            </div>
            <span class="file-item-order">#${index + 1}</span>
        `;
        li.addEventListener('click', () => selectFile(index));
        fileList.appendChild(li);
    });
}

function updateFileCount() {
    const count = state.files.length;
    fileCount.textContent = `${count} file${count !== 1 ? 's' : ''}`;
}

function updateButtonStates() {
    const hasFiles = state.files.length > 0;
    const hasSelection = state.selectedIndex >= 0;
    const canMerge = state.files.length >= 2;
    
    moveUpBtn.disabled = !hasSelection || state.selectedIndex === 0;
    moveDownBtn.disabled = !hasSelection || state.selectedIndex === state.files.length - 1;
    removeBtn.disabled = !hasSelection;
    clearAllBtn.disabled = !hasFiles;
    mergeBtn.disabled = !canMerge;
}

function selectFile(index) {
    if (state.selectedIndex === index) {
        state.selectedIndex = -1; // Deselect
    } else {
        state.selectedIndex = index;
    }
    updateUI();
}

// File Operations
function moveUp() {
    if (state.selectedIndex <= 0) return;
    
    const idx = state.selectedIndex;
    [state.files[idx], state.files[idx - 1]] = [state.files[idx - 1], state.files[idx]];
    state.selectedIndex = idx - 1;
    updateUI();
}

function moveDown() {
    if (state.selectedIndex < 0 || state.selectedIndex >= state.files.length - 1) return;
    
    const idx = state.selectedIndex;
    [state.files[idx], state.files[idx + 1]] = [state.files[idx + 1], state.files[idx]];
    state.selectedIndex = idx + 1;
    updateUI();
}

function removeSelected() {
    if (state.selectedIndex < 0) return;
    
    state.files.splice(state.selectedIndex, 1);
    
    // Adjust selection
    if (state.files.length === 0) {
        state.selectedIndex = -1;
    } else if (state.selectedIndex >= state.files.length) {
        state.selectedIndex = state.files.length - 1;
    }
    
    updateUI();
}

function clearAll() {
    state.files = [];
    state.selectedIndex = -1;
    updateUI();
    clearStatus();
}

// PDF Merging
async function mergePDFs() {
    if (state.files.length < 2) {
        showStatus('Please add at least 2 PDF files to merge', 'error');
        return;
    }

    showStatus('Merging PDFs...', 'loading');
    mergeBtn.disabled = true;

    try {
        const { PDFDocument } = PDFLib;
        const mergedPdf = await PDFDocument.create();

        for (const file of state.files) {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await PDFDocument.load(arrayBuffer);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }

        const mergedPdfBytes = await mergedPdf.save();
        
        // Generate filename with timestamp
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const filename = `merged_pdf_${timestamp}.pdf`;
        
        // Download
        downloadBlob(mergedPdfBytes, filename, 'application/pdf');
        
        showStatus(`✅ Merged ${state.files.length} PDFs successfully!`, 'success');
        
    } catch (error) {
        console.error('Merge error:', error);
        showStatus(`Error: ${error.message}`, 'error');
    } finally {
        updateButtonStates();
    }
}

// Utility Functions
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function downloadBlob(data, filename, type) {
    const blob = new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function showStatus(message, type = 'info') {
    status.textContent = message;
    status.className = 'status ' + type;
}

function clearStatus() {
    status.textContent = '';
    status.className = 'status';
}

// Service Worker Registration
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed:', err));
    }
}

// Start the app
init();
