# File Reader X (`file-reader-x`)

A lightweight, modern package to ease the reading of files across JavaScript, CommonJS, ECMAScript Modules (ESM), and Angular.

## Installation

```bash
npm i file-reader-x
```

```bash
yarn add file-reader-x
```

---

## Code Samples & Demos

### 1. Vanilla JavaScript (JS)

**`index.html`**
```html
<p>Open browser console to see better results.</p>
<p>The results will be available after picking file(s).</p>

<input id="single-file-input" type="file" />

<input id="multiple-files-input" type="file" multiple />

<script src="node_modules/file-reader-x/dist/file-reader-x.js"></script>
```

**`index.js`**
```javascript
let singleFileInput = document.getElementById("single-file-input");
let multipleFilesInput = document.getElementById("multiple-files-input");

singleFileInput.addEventListener("change", executeSingleInputFunctions);
multipleFilesInput.addEventListener("change", executeMultipleFilesInputFunctions);

async function executeSingleInputFunctions(){
  let file = singleFileInput.files[0];

  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer(file));
  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer("single-file-input"));

  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString(file));
  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString("single-file-input"));

  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL(file));
  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL("single-file-input"));

  console.log("readAsText: ", await fileReaderX.readAsText(file));
  console.log("readAsText: ", await fileReaderX.readAsText("single-file-input"));
}

async function executeMultipleFilesInputFunctions(){
  let files = Array.from(multipleFilesInput.files);

  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer(files));
  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer("multiple-files-input"));

  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString(files));
  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString("multiple-files-input"));

  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL(files));
  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL("multiple-files-input"));

  console.log("readAsText: ", await fileReaderX.readAsText(files));
  console.log("readAsText: ", await fileReaderX.readAsText("multiple-files-input"));
}
```

🔗 **StackBlitz Link**: [Open JS Example on StackBlitz](https://stackblitz.com/edit/file-reader-x?file=index.js)

---

### 2. CommonJS (CJS)

**`index.html`**
```html
<p>Open browser console to see better results.</p>
<p>The results will be available after picking file(s).</p>

<input id="single-file-input" type="file" />

<input id="multiple-files-input" type="file" multiple />
```

**`index.js`**
```javascript
const { fileReaderX } = require('file-reader-x');

let singleFileInput = document.getElementById("single-file-input");
let multipleFilesInput = document.getElementById("multiple-files-input");

singleFileInput.addEventListener("change", executeSingleInputFunctions);
multipleFilesInput.addEventListener("change", executeMultipleFilesInputFunctions);

async function executeSingleInputFunctions(){
  let file = singleFileInput.files[0];

  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer(file));
  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer("single-file-input"));

  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString(file));
  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString("single-file-input"));

  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL(file));
  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL("single-file-input"));

  console.log("readAsText: ", await fileReaderX.readAsText(file));
  console.log("readAsText: ", await fileReaderX.readAsText("single-file-input"));
}

async function executeMultipleFilesInputFunctions(){
  let files = Array.from(multipleFilesInput.files);

  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer(files));
  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer("multiple-files-input"));

  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString(files));
  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString("multiple-files-input"));

  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL(files));
  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL("multiple-files-input"));

  console.log("readAsText: ", await fileReaderX.readAsText(files));
  console.log("readAsText: ", await fileReaderX.readAsText("multiple-files-input"));
}
```

🔗 **StackBlitz Link**: [Open CJS Example on StackBlitz](https://stackblitz.com/edit/file-reader-x-cjs?file=index.js)

---

### 3. ECMAScript Modules (ESM)

**`index.html`**
```html
<p>Open browser console to see better results.</p>
<p>The results will be available after picking file(s).</p>

<input id="single-file-input" type="file" />

<input id="multiple-files-input" type="file" multiple />
```

**`index.js`** (standalone ESM without Angular — if `@angular/core` is installed, you can also import from `'file-reader-x'`)
```javascript
import { fileReaderX } from 'file-reader-x/dist/file-reader-x-esm.js';

let singleFileInput = document.getElementById("single-file-input");
let multipleFilesInput = document.getElementById("multiple-files-input");

singleFileInput.addEventListener("change", executeSingleInputFunctions);
multipleFilesInput.addEventListener("change", executeMultipleFilesInputFunctions);

async function executeSingleInputFunctions(){
  let file = singleFileInput.files[0];

  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer(file));
  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer("single-file-input"));

  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString(file));
  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString("single-file-input"));

  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL(file));
  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL("single-file-input"));

  console.log("readAsText: ", await fileReaderX.readAsText(file));
  console.log("readAsText: ", await fileReaderX.readAsText("single-file-input"));
}

async function executeMultipleFilesInputFunctions(){
  let files = Array.from(multipleFilesInput.files);

  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer(files));
  console.log("readAsArrayBuffer: ", await fileReaderX.readAsArrayBuffer("multiple-files-input"));

  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString(files));
  console.log("readAsBinaryString: ", await fileReaderX.readAsBinaryString("multiple-files-input"));

  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL(files));
  console.log("readAsDataURL: ", await fileReaderX.readAsDataURL("multiple-files-input"));

  console.log("readAsText: ", await fileReaderX.readAsText(files));
  console.log("readAsText: ", await fileReaderX.readAsText("multiple-files-input"));
}
```

🔗 **StackBlitz Link**: [Open ESM Example on StackBlitz](https://stackblitz.com/edit/file-reader-x-esm?file=index.js)

---

### 4. Angular

**`src/main.ts`**
```typescript
import { Component, ViewChild } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { FileReaderXComponent } from 'file-reader-x';

@Component({
  selector: 'app-root',
  imports: [FileReaderXComponent],
  template: `
    <lib-file-reader-x #reader></lib-file-reader-x>

    <p>Open browser console to see better results.</p>
    <p>The results will be available after picking file(s).</p>

    <input id="single-file-input" type="file" (change)="executeSingleInputFunctions()" />

    <input id="multiple-files-input" type="file" multiple (change)="executeMultipleFilesInputFunctions()" />
  `
})
export class AppComponent {
  @ViewChild('reader') reader!: FileReaderXComponent;

  async executeSingleInputFunctions() {
    const singleFileInput = document.getElementById("single-file-input") as HTMLInputElement;
    const file = singleFileInput.files![0];

    console.log("readAsArrayBuffer: ", await this.reader.readAsArrayBuffer(file));
    console.log("readAsArrayBuffer: ", await this.reader.readAsArrayBuffer("single-file-input"));

    console.log("readAsBinaryString: ", await this.reader.readAsBinaryString(file));
    console.log("readAsBinaryString: ", await this.reader.readAsBinaryString("single-file-input"));

    console.log("readAsDataURL: ", await this.reader.readAsDataURL(file));
    console.log("readAsDataURL: ", await this.reader.readAsDataURL("single-file-input"));

    console.log("readAsText: ", await this.reader.readAsText(file));
    console.log("readAsText: ", await this.reader.readAsText("single-file-input"));
  }

  async executeMultipleFilesInputFunctions() {
    const multipleFilesInput = document.getElementById("multiple-files-input") as HTMLInputElement;
    const files = Array.from(multipleFilesInput.files!);

    console.log("readAsArrayBuffer: ", await this.reader.readAsArrayBuffer(files));
    console.log("readAsArrayBuffer: ", await this.reader.readAsArrayBuffer("multiple-files-input"));

    console.log("readAsBinaryString: ", await this.reader.readAsBinaryString(files));
    console.log("readAsBinaryString: ", await this.reader.readAsBinaryString("multiple-files-input"));

    console.log("readAsDataURL: ", await this.reader.readAsDataURL(files));
    console.log("readAsDataURL: ", await this.reader.readAsDataURL("multiple-files-input"));

    console.log("readAsText: ", await this.reader.readAsText(files));
    console.log("readAsText: ", await this.reader.readAsText("multiple-files-input"));
  }
}

bootstrapApplication(AppComponent);
```

🔗 **StackBlitz Link**: [Open Angular Example on StackBlitz](https://stackblitz.com/edit/stackblitz-starters-ubvxmk9p?file=src%2Fmain.ts)

---

## API Reference

The library provides both object and individual function access:

- `readAsArrayBuffer(target)`: Reads file(s) into ArrayBuffer.
- `readAsBinaryString(target)`: Reads file(s) into binary string.
- `readAsDataURL(target)`: Reads file(s) into base64 Data URL.
- `readAsText(target)`: Reads file(s) into text string.

`target` can be:
- An input element's ID string (e.g., `'single-file-input'`)
- An `HTMLInputElement`
- A `File` or `Blob` object
- An array of `File` / `Blob` objects (`Array<File | Blob>`)
- A `FileList`

### Compatibility
- **Vanilla JS / CommonJS / standalone ESM:** No framework required (browser or Node.js).
- **Angular:** Supports Angular 19–22 via `FileReaderXComponent`, `FileReaderXService`, or `FileReaderXModule`.
