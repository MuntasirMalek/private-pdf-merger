# PDF Merger 📄

A modern, lightning-fast PDF merger with drag-and-drop functionality. Merge PDFs effortlessly in your browser — no installation required, 100% private.

## 🚀 Live Demo

[**Try it now on GitHub Pages →**](https://MuntasirMalek.github.io/pdf-merger/)

## ✨ Features

- 🖱️ **Drag & Drop** - Drop PDF files directly into the browser
- 📂 **File Browser** - Traditional file selection via button
- ⬆️ **Reorder Files** - Move files up/down with buttons
- 🔒 **100% Private** - All processing happens in your browser
- 📱 **Mobile Friendly** - Works on any device
- 📶 **Works Offline** - PWA support for offline use
- ⌨️ **Keyboard Shortcuts** - Power user friendly

## 🎮 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + O` | Add files |
| `Ctrl + ↑` | Move selected file up |
| `Ctrl + ↓` | Move selected file down |
| `Delete` | Remove selected file |
| `Ctrl + M` | Merge PDFs |

## 🛠️ Tech Stack

- Vanilla HTML, CSS, JavaScript
- [pdf-lib](https://pdf-lib.js.org/) for PDF manipulation
- Progressive Web App (PWA)
- Service Worker for offline support

## 📦 Installation

### Use Online
Simply visit the [GitHub Pages link](https://MuntasirMalek.github.io/pdf-merger/) and start merging!

### Self-Host
1. Clone the repository:
   ```bash
   git clone https://github.com/MuntasirMalek/pdf-merger.git
   ```
2. Serve with any static server:
   ```bash
   cd pdf-merger
   python3 -m http.server 3000
   ```
3. Open [http://localhost:3000](http://localhost:3000)

### Install as App
1. Visit the site on your phone/desktop
2. Click "Add to Home Screen" (iOS) or install prompt (Android/Chrome)
3. Use like a native app!

## 📁 Project Structure

```
pdf-merger/
├── index.html      # Main app
├── app.js          # PDF merger logic using pdf-lib
├── style.css       # Styling and animations
├── sw.js           # Service worker for offline
├── manifest.json   # PWA manifest
├── logo.png        # App icon
└── README.md       # Documentation
```

## 🎯 How It Works

1. **Add PDFs** - Drag & drop or use the file picker
2. **Arrange Order** - Use up/down buttons to reorder
3. **Merge** - Click "Merge PDFs" button
4. **Download** - Merged PDF downloads automatically

## 🔐 Privacy

Your files never leave your device. All PDF processing happens locally in your browser using the pdf-lib library. No data is sent to any server.

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use in your own projects!

## 📞 Contact

- GitHub: [@MuntasirMalek](https://github.com/MuntasirMalek)
- Email: [muntasirmalekutsho@gmail.com](mailto:muntasirmalekutsho@gmail.com)

## 🙏 Acknowledgments

- [pdf-lib](https://pdf-lib.js.org/) for the amazing PDF manipulation library
- Inspired by the need for a simple, private PDF merger

---

Made with ❤️ by [Muntasir Malek](https://github.com/MuntasirMalek)
