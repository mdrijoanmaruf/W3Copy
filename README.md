# W3Copy

> **Copy W3Schools code with one click.**

W3Copy is a lightweight and privacy-friendly Chrome extension that seamlessly adds a modern, always-visible **Copy button** to all code examples on W3Schools. No more manually highlighting blocks of text!

## ✨ Features

- **One-Click Copy:** Adds a sleek copy button to every applicable code block on W3Schools.
- **Smart Formatting:** Securely extracts just the code and preserves its original indentation and line breaks.
- **Zero Distractions:** Button visually blends with the W3Schools aesthetic and provides satisfying visual feedback upon copying.
- **Dynamic Content Support:** Automatically attaches buttons to newly injected code examples without requiring a page refresh.
- **Privacy First:** 100% local operation. No user data tracking, no analytics, no remote servers.

## 🛠️ Tech Stack

This extension was built using modern web technologies:
- **React 19**
- **Tailwind CSS v4**
- **Vite** (for blazing-fast bundling)
- **Lucide React** (for crisp icons)
- **TypeScript**

## 🚀 Installation (Developer Mode)

Since W3Copy is not currently published on the Chrome Web Store, you can install it locally as an unpacked extension.

1. Clone this repository:
   ```bash
   git clone https://github.com/mdrijoanmaruf/W3Copy.git
   ```
2. Navigate to the project directory:
   ```bash
   cd W3Copy/w3copy
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build the extension:
   ```bash
   npm run build
   ```
5. Open Google Chrome and go to `chrome://extensions/`
6. Enable **Developer mode** (top right corner).
7. Click on **Load unpacked** (top left).
8. Select the `W3Copy/w3copy/dist` directory.

That's it! Head over to any [W3Schools tutorial](https://www.w3schools.com/) and try out the copy button on a code block.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check out the issues page.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
