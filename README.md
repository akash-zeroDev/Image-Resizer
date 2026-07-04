# 🖼️ Browser-Based Image Resizer

A lightweight, purely client-side web application built with **Vanilla HTML, CSS, and JavaScript** that allows users to upload, resize, and compress images entirely in the browser.

---

## 🚀 Features

- **Upload Images:** Easily browse or click to upload your local images.
- **Auto Dimension Detection:** Automatically detects and displays the original width and height of the uploaded image.
- **Custom Resizing:** Manually adjust the width and height inputs to set your desired output size.
- **Quality Compression:** Includes a handy toggle to optionally reduce image quality (compressed to 50% JPEG quality) to save file space.
- **Instant Download:** Resizes the image instantly using an HTML5 `<canvas>` element and triggers an automatic download to your device.
- **Client-Side Only:** No server interaction required! Everything runs smoothly and securely right in your browser.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic structure and file inputs.
- **CSS3:** Modern styling featuring a clean, responsive layout and a beautiful purple gradient backdrop.
- **JavaScript (ES6):** Handles file uploading (`URL.createObjectURL`), canvas manipulation (`ctx.drawImage`), and programmatic downloads.

---

## ⚙️ How It Works

1. **Upload:** Click the dashed upload box to select an image from your computer.
2. **Adjust:** Once the image is loaded, its original dimensions will populate the `Width` and `Height` fields. You can edit these values to scale the image.
3. **Compress (Optional):** Check the "Reduce quality" box if you want a smaller file size (outputs a compressed JPEG).
4. **Download:** Click the "Download Image" button. The app draws your image onto an invisible HTML canvas at your specified dimensions and generates a downloadable image file instantly.
