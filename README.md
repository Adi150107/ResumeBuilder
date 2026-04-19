# Resume Builder SaaS

A production-ready React resume builder with multiple templates, live preview, theme switching, drag & drop sections, and export UI.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Features
- 4 templates: Modern, Classic, Executive, Creative
- 5 color themes with live switching
- Drag & drop section reordering
- Toggle sections on/off
- Live-edit name, title, email, location
- Edit / Preview mode
- Export menu (wire up jsPDF for real export)

## Adding PDF Export

```bash
npm install jspdf html2canvas
```

```js
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const canvas = await html2canvas(document.getElementById("resume-card"));
const pdf = new jsPDF();
pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, 210, 297);
pdf.save("resume.pdf");
```
# ResumeBuilder
