import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { fileReaderX, FileReaderXComponent } from 'file-reader-x';

type ImportMode = 'js' | 'cjs' | 'esm' | 'angular';
type FileTab = 'html' | 'js';

interface ConsoleLogItem {
  id: number;
  time: string;
  method: string;
  caller: string;
  target: string;
  output: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FileReaderXComponent],
  template: `
    <div style="min-height: 100vh; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; color: #0f172a; padding: 24px 16px;">
      <main style="max-width: 960px; margin: 0 auto;">
        
        <!-- Header -->
        <header style="margin-bottom: 24px; padding-bottom: 20px; border-bottom: 1px solid #e2e8f0;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 26px; font-weight: 700; color: #0f172a; margin: 0 0 6px 0;">
                file-reader-x
              </h1>
              <p style="color: #64748b; font-size: 15px; margin: 0;">
                Easy file reading across Vanilla JS, CommonJS, ESM, and Angular.
              </p>
            </div>
            <div style="display: flex; gap: 8px;">
              <span style="font-size: 13px; font-weight: 500; background: #e2e8f0; color: #334155; padding: 4px 10px; border-radius: 6px;">
                v3.2.2
              </span>
              <span style="font-size: 13px; font-weight: 500; background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 6px;">
                Angular 22 Ready
              </span>
            </div>
          </div>
        </header>

        <!-- Installation Section -->
        <section style="margin-bottom: 24px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px 20px;">
          <h2 style="font-size: 15px; font-weight: 600; color: #334155; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 0.05em;">
            Installation
          </h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px;">
            <div style="background: #0f172a; color: #38bdf8; padding: 10px 14px; border-radius: 6px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; display: flex; justify-content: space-between; align-items: center;">
              <span>npm i file-reader-x</span>
              <button type="button" (click)="copyText('npm i file-reader-x')" style="background: transparent; border: 1px solid #334155; color: #94a3b8; border-radius: 4px; padding: 2px 8px; font-size: 11px; cursor: pointer;">
                Copy
              </button>
            </div>
            <div style="background: #0f172a; color: #38bdf8; padding: 10px 14px; border-radius: 6px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; display: flex; justify-content: space-between; align-items: center;">
              <span>yarn add file-reader-x</span>
              <button type="button" (click)="copyText('yarn add file-reader-x')" style="background: transparent; border: 1px solid #334155; color: #94a3b8; border-radius: 4px; padding: 2px 8px; font-size: 11px; cursor: pointer;">
                Copy
              </button>
            </div>
          </div>
        </section>

        <!-- Code Samples & Live Demo -->
        <section style="margin-bottom: 24px;">
          <div style="margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
            <h2 style="font-size: 18px; font-weight: 600; margin: 0; color: #1e293b;">
              Code Samples & Execution Mode
            </h2>
            <span style="font-size: 13px; color: #64748b;">
              Select an import pattern to view its code and test it live
            </span>
          </div>

          <!-- Import Mode Switcher Buttons -->
          <div style="display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap;">
            <button
              type="button"
              (click)="setImportMode('js')"
              [style.background]="importMode === 'js' ? '#2563eb' : '#ffffff'"
              [style.color]="importMode === 'js' ? '#ffffff' : '#334155'"
              [style.border]="importMode === 'js' ? '1px solid #2563eb' : '1px solid #cbd5e1'"
              style="padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;">
              1. Vanilla JS (Script Tag)
            </button>
            <button
              type="button"
              (click)="setImportMode('cjs')"
              [style.background]="importMode === 'cjs' ? '#2563eb' : '#ffffff'"
              [style.color]="importMode === 'cjs' ? '#ffffff' : '#334155'"
              [style.border]="importMode === 'cjs' ? '1px solid #2563eb' : '1px solid #cbd5e1'"
              style="padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;">
              2. CommonJS (require)
            </button>
            <button
              type="button"
              (click)="setImportMode('esm')"
              [style.background]="importMode === 'esm' ? '#2563eb' : '#ffffff'"
              [style.color]="importMode === 'esm' ? '#ffffff' : '#334155'"
              [style.border]="importMode === 'esm' ? '1px solid #2563eb' : '1px solid #cbd5e1'"
              style="padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;">
              3. ESM (import)
            </button>
            <button
              type="button"
              (click)="setImportMode('angular')"
              [style.background]="importMode === 'angular' ? '#2563eb' : '#ffffff'"
              [style.color]="importMode === 'angular' ? '#ffffff' : '#334155'"
              [style.border]="importMode === 'angular' ? '1px solid #2563eb' : '1px solid #cbd5e1'"
              style="padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;">
              4. Angular Component
            </button>
          </div>

          <!-- Code Box Container (StackBlitz Editor Style) -->
          <div style="background: #1e1e1e; border: 1px solid #334155; border-radius: 8px; overflow: hidden; margin-bottom: 24px;">
            <!-- File Tabs -->
            <div style="display: flex; justify-content: space-between; align-items: center; background: #252526; border-bottom: 1px solid #333333; padding: 0 12px;">
              <div style="display: flex;">
                <button
                  type="button"
                  (click)="activeFileTab = 'html'"
                  [style.background]="activeFileTab === 'html' ? '#1e1e1e' : '#2d2d2d'"
                  [style.color]="activeFileTab === 'html' ? '#ffffff' : '#969696'"
                  [style.border-top]="activeFileTab === 'html' ? '2px solid #007acc' : '2px solid transparent'"
                  style="border: none; padding: 8px 16px; font-size: 13px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; cursor: pointer;">
                  {{ htmlTabName }}
                </button>
                <button
                  type="button"
                  (click)="activeFileTab = 'js'"
                  [style.background]="activeFileTab === 'js' ? '#1e1e1e' : '#2d2d2d'"
                  [style.color]="activeFileTab === 'js' ? '#ffffff' : '#969696'"
                  [style.border-top]="activeFileTab === 'js' ? '2px solid #007acc' : '2px solid transparent'"
                  style="border: none; padding: 8px 16px; font-size: 13px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; cursor: pointer;">
                  {{ jsTabName }}
                </button>
              </div>

              <div style="display: flex; gap: 8px; align-items: center;">
                @if (currentStackBlitzUrl) {
                  <a
                    [href]="currentStackBlitzUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    style="display: inline-flex; align-items: center; gap: 4px; background: #0284c7; color: #ffffff; text-decoration: none; border-radius: 4px; padding: 4px 10px; font-size: 12px; font-weight: 500;">
                    ⚡ Open on StackBlitz
                  </a>
                }
                <button
                  type="button"
                  (click)="copyActiveCode()"
                  style="background: #333333; color: #cccccc; border: 1px solid #444444; border-radius: 4px; padding: 4px 10px; font-size: 12px; cursor: pointer;">
                  {{ copyBtnText }}
                </button>
              </div>
            </div>

            <!-- Code Content Area -->
            <div style="padding: 16px; max-height: 380px; overflow-y: auto;">
              <pre style="margin: 0; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.5; color: #d4d4d4; white-space: pre-wrap; word-break: break-all;">{{ currentDisplayCode }}</pre>
            </div>
          </div>

          <!-- Local Live Demo Box (Exact StackBlitz Preview) -->
          <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.05); overflow: hidden;">
            <div style="background: #f1f5f9; padding: 12px 20px; border-bottom: 1px solid #cbd5e1; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #10b981;"></span>
                <h3 style="margin: 0; font-size: 15px; font-weight: 600; color: #1e293b;">
                  Local Working Demo (Preview)
                </h3>
              </div>
              <span style="font-size: 12px; color: #475569; background: #e2e8f0; padding: 2px 8px; border-radius: 4px;">
                Active Engine: <strong>{{ activeEngineLabel }}</strong>
              </span>
            </div>

            <div style="padding: 24px;">
              <!-- Exact HTML from StackBlitz Screenshot -->
              <p style="margin: 0 0 6px 0; font-size: 14px; color: #334155;">
                Open browser console to see better results.
              </p>
              <p style="margin: 0 0 16px 0; font-size: 14px; color: #64748b;">
                The results will be available after picking file(s).
              </p>

              <!-- Inputs row -->
              <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 20px;">
                <!-- Single File Input -->
                <div style="padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 8px;">
                    <label for="single-file-input" style="font-size: 13px; font-weight: 600; color: #1e293b;">
                      Single File Input (<code>#single-file-input</code>):
                    </label>
                    <button
                      type="button"
                      (click)="loadSampleSingleFile()"
                      style="font-size: 12px; color: #2563eb; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 4px; padding: 3px 8px; cursor: pointer;">
                      Load Sample Single File
                    </button>
                  </div>
                  <input
                    id="single-file-input"
                    type="file"
                    (change)="onSingleInputChange()"
                    style="display: block; font-size: 13px;" />
                </div>

                <!-- Multiple Files Input -->
                <div style="padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 8px;">
                    <label for="multiple-files-input" style="font-size: 13px; font-weight: 600; color: #1e293b;">
                      Multiple Files Input (<code>#multiple-files-input</code>):
                    </label>
                    <button
                      type="button"
                      (click)="loadSampleMultipleFiles()"
                      style="font-size: 12px; color: #2563eb; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 4px; padding: 3px 8px; cursor: pointer;">
                      Load 2 Sample Files
                    </button>
                  </div>
                  <input
                    id="multiple-files-input"
                    type="file"
                    multiple
                    (change)="onMultipleInputChange()"
                    style="display: block; font-size: 13px;" />
                </div>
              </div>

              <!-- Manual Trigger Action Buttons -->
              <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px;">
                <button
                  type="button"
                  (click)="executeSingleInputFunctions()"
                  [disabled]="!hasSingleFile"
                  style="padding: 7px 14px; background: #2563eb; color: #ffffff; border: none; border-radius: 5px; font-size: 13px; font-weight: 500; cursor: pointer;"
                  [style.opacity]="!hasSingleFile ? '0.5' : '1'"
                  [style.cursor]="!hasSingleFile ? 'not-allowed' : 'pointer'">
                  Execute Single Input Functions
                </button>
                <button
                  type="button"
                  (click)="executeMultipleFilesInputFunctions()"
                  [disabled]="!hasMultipleFiles"
                  style="padding: 7px 14px; background: #2563eb; color: #ffffff; border: none; border-radius: 5px; font-size: 13px; font-weight: 500; cursor: pointer;"
                  [style.opacity]="!hasMultipleFiles ? '0.5' : '1'"
                  [style.cursor]="!hasMultipleFiles ? 'not-allowed' : 'pointer'">
                  Execute Multiple Files Input Functions
                </button>
                <button
                  type="button"
                  (click)="triggerAll()"
                  style="padding: 7px 14px; background: #0f172a; color: #ffffff; border: none; border-radius: 5px; font-size: 13px; font-weight: 500; cursor: pointer;">
                  Load & Run All (Single + Multiple)
                </button>
              </div>

              <!-- Error message if any -->
              @if (errorMessage) {
                <div style="margin-bottom: 16px; padding: 10px 14px; background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; border-radius: 6px; font-size: 13px;">
                  {{ errorMessage }}
                </div>
              }

              <!-- On-screen Console Output Area -->
              <div style="background: #0f172a; border-radius: 6px; overflow: hidden; border: 1px solid #334155;">
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 14px; background: #1e293b; border-bottom: 1px solid #334155;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: 12px; font-weight: 600; color: #94a3b8; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">
                      CONSOLE OUTPUT (also logged to browser console)
                    </span>
                    <span style="font-size: 11px; background: #334155; color: #e2e8f0; padding: 1px 6px; border-radius: 4px;">
                      {{ consoleLogs.length }} events
                    </span>
                  </div>
                  <button
                    type="button"
                    (click)="consoleLogs = []"
                    style="background: #334155; color: #cbd5e1; border: none; border-radius: 4px; padding: 2px 8px; font-size: 11px; cursor: pointer;">
                    Clear Console
                  </button>
                </div>

                <div style="padding: 12px; max-height: 280px; overflow-y: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; line-height: 1.6;">
                  @if (consoleLogs.length === 0) {
                    <div style="color: #64748b; font-style: italic; padding: 12px 0; text-align: center;">
                      No console logs yet. Select a file or click "Load & Run All" above to see results.
                    </div>
                  }
                  @for (item of consoleLogs; track item.id) {
                    <div style="margin-bottom: 6px; display: flex; gap: 8px; align-items: flex-start; word-break: break-all;">
                      <span style="color: #64748b; flex-shrink: 0;">{{ item.time }}</span>
                      <span style="color: #38bdf8; font-weight: 600; flex-shrink: 0;">{{ item.method }}:</span>
                      <span style="color: #f1f5f9;">{{ item.output }}</span>
                    </div>
                  }
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- Angular component instance for Angular mode -->
        <lib-file-reader-x #reader></lib-file-reader-x>

      </main>
    </div>
  `
})
export class AppComponent implements AfterViewInit {
  @ViewChild('reader') reader!: FileReaderXComponent;

  importMode: ImportMode = 'js';
  activeFileTab: FileTab = 'html';
  copyBtnText = 'Copy Code';

  hasSingleFile = false;
  hasMultipleFiles = false;
  errorMessage = '';

  consoleLogs: ConsoleLogItem[] = [];
  private logCounter = 0;

  ngAfterViewInit(): void {
    // Bind to window.fileReaderX for JS example compatibility if window exists
    if (typeof window !== 'undefined') {
      (window as any).fileReaderX = fileReaderX;
    }

    // Pre-populate with sample files so it works right out of the box
    setTimeout(() => {
      this.loadSampleSingleFile();
      this.loadSampleMultipleFiles();
    });
  }

  setImportMode(mode: ImportMode): void {
    this.importMode = mode;
    this.copyBtnText = 'Copy Code';
  }

  get htmlTabName(): string {
    return this.importMode === 'angular' ? 'template (inline)' : 'index.html';
  }

  get jsTabName(): string {
    return this.importMode === 'angular' ? 'src/main.ts' : 'index.js';
  }

  get activeEngineLabel(): string {
    switch (this.importMode) {
      case 'js': return 'Vanilla JavaScript (window.fileReaderX)';
      case 'cjs': return 'CommonJS require("file-reader-x")';
      case 'esm': return 'ESM import { fileReaderX }';
      case 'angular': return 'Angular FileReaderXComponent';
    }
  }

  get currentStackBlitzUrl(): string | null {
    switch (this.importMode) {
      case 'js': return 'https://stackblitz.com/edit/file-reader-x?file=index.js';
      case 'cjs': return 'https://stackblitz.com/edit/file-reader-x-cjs?file=index.js';
      case 'esm': return 'https://stackblitz.com/edit/file-reader-x-esm?file=index.js';
      case 'angular': return 'https://stackblitz.com/edit/stackblitz-starters-ubvxmk9p?file=src%2Fmain.ts';
    }
  }

  get currentDisplayCode(): string {
    if (this.activeFileTab === 'html') {
      return this.getHtmlCode();
    } else {
      return this.getJsCode();
    }
  }

  getHtmlCode(): string {
    switch (this.importMode) {
      case 'js':
        return `<p>Open browser console to see better results.</p>
<p>The results will be available after picking file(s).</p>

<input id="single-file-input" type="file" />

<input id="multiple-files-input" type="file" multiple />

<script src="node_modules/file-reader-x/dist/file-reader-x.js"></script>`;

      case 'cjs':
      case 'esm':
        return `<p>Open browser console to see better results.</p>
<p>The results will be available after picking file(s).</p>

<input id="single-file-input" type="file" />

<input id="multiple-files-input" type="file" multiple />`;

      case 'angular':
        return `<lib-file-reader-x #reader></lib-file-reader-x>

<p>Open browser console to see better results.</p>
<p>The results will be available after picking file(s).</p>

<input id="single-file-input" type="file" (change)="executeSingleInputFunctions()" />

<input id="multiple-files-input" type="file" multiple (change)="executeMultipleFilesInputFunctions()" />`;
    }
  }

  getJsCode(): string {
    switch (this.importMode) {
      case 'js':
        return `let singleFileInput = document.getElementById("single-file-input");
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
}`;

      case 'cjs':
        return `const { fileReaderX } = require('file-reader-x');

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
}`;

      case 'esm':
        return `import { fileReaderX } from 'file-reader-x/dist/file-reader-x-esm.js';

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
}`;

      case 'angular':
        return `import { Component, ViewChild } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { FileReaderXComponent } from 'file-reader-x';

@Component({
  selector: 'app-root',
  imports: [FileReaderXComponent],
  template: \`
    <lib-file-reader-x #reader></lib-file-reader-x>

    <p>Open browser console to see better results.</p>
    <p>The results will be available after picking file(s).</p>

    <input id="single-file-input" type="file" (change)="executeSingleInputFunctions()" />

    <input id="multiple-files-input" type="file" multiple (change)="executeMultipleFilesInputFunctions()" />
  \`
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

bootstrapApplication(AppComponent);`;
    }
  }

  copyActiveCode(): void {
    const code = this.currentDisplayCode;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        this.copyBtnText = 'Copied!';
        setTimeout(() => {
          this.copyBtnText = 'Copy Code';
        }, 2000);
      }).catch(() => {});
    }
  }

  copyText(text: string): void {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  onSingleInputChange(): void {
    const input = document.getElementById('single-file-input') as HTMLInputElement | null;
    this.hasSingleFile = Boolean(input?.files && input.files.length > 0);
    if (this.hasSingleFile) {
      this.executeSingleInputFunctions();
    }
  }

  onMultipleInputChange(): void {
    const input = document.getElementById('multiple-files-input') as HTMLInputElement | null;
    this.hasMultipleFiles = Boolean(input?.files && input.files.length > 0);
    if (this.hasMultipleFiles) {
      this.executeMultipleFilesInputFunctions();
    }
  }

  loadSampleSingleFile(): void {
    const file = new File(['Hello from file-reader-x sample file!'], 'single-sample.txt', {
      type: 'text/plain'
    });
    const input = document.getElementById('single-file-input') as HTMLInputElement | null;
    if (input) {
      const dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
      this.hasSingleFile = true;
      this.executeSingleInputFunctions();
    }
  }

  loadSampleMultipleFiles(): void {
    const file1 = new File(['Document 1 content'], 'doc1.txt', { type: 'text/plain' });
    const file2 = new File(['Document 2 content'], 'doc2.txt', { type: 'text/plain' });
    const input = document.getElementById('multiple-files-input') as HTMLInputElement | null;
    if (input) {
      const dt = new DataTransfer();
      dt.items.add(file1);
      dt.items.add(file2);
      input.files = dt.files;
      this.hasMultipleFiles = true;
      this.executeMultipleFilesInputFunctions();
    }
  }

  triggerAll(): void {
    this.loadSampleSingleFile();
    this.loadSampleMultipleFiles();
  }

  private getActiveReader(): any {
    if (this.importMode === 'angular') {
      return this.reader;
    } else if (this.importMode === 'js') {
      return (typeof window !== 'undefined' && (window as any).fileReaderX) || fileReaderX;
    } else {
      return fileReaderX;
    }
  }

  // Exact function from StackBlitz
  async executeSingleInputFunctions(): Promise<void> {
    const singleFileInput = document.getElementById('single-file-input') as HTMLInputElement | null;
    if (!singleFileInput || !singleFileInput.files || singleFileInput.files.length === 0) {
      this.errorMessage = 'Please select a file for single file input.';
      return;
    }

    this.errorMessage = '';
    const file = singleFileInput.files[0];
    const reader = this.getActiveReader();

    try {
      // 1. readAsArrayBuffer
      const resBuf1 = await reader.readAsArrayBuffer(file);
      console.log('readAsArrayBuffer: ', resBuf1);
      this.log('readAsArrayBuffer(file)', resBuf1);

      const resBuf2 = await reader.readAsArrayBuffer('single-file-input');
      console.log('readAsArrayBuffer: ', resBuf2);
      this.log('readAsArrayBuffer("single-file-input")', resBuf2);

      // 2. readAsBinaryString
      const resBin1 = await reader.readAsBinaryString(file);
      console.log('readAsBinaryString: ', resBin1);
      this.log('readAsBinaryString(file)', resBin1);

      const resBin2 = await reader.readAsBinaryString('single-file-input');
      console.log('readAsBinaryString: ', resBin2);
      this.log('readAsBinaryString("single-file-input")', resBin2);

      // 3. readAsDataURL
      const resUrl1 = await reader.readAsDataURL(file);
      console.log('readAsDataURL: ', resUrl1);
      this.log('readAsDataURL(file)', resUrl1);

      const resUrl2 = await reader.readAsDataURL('single-file-input');
      console.log('readAsDataURL: ', resUrl2);
      this.log('readAsDataURL("single-file-input")', resUrl2);

      // 4. readAsText
      const resTxt1 = await reader.readAsText(file);
      console.log('readAsText: ', resTxt1);
      this.log('readAsText(file)', resTxt1);

      const resTxt2 = await reader.readAsText('single-file-input');
      console.log('readAsText: ', resTxt2);
      this.log('readAsText("single-file-input")', resTxt2);

    } catch (err: unknown) {
      this.errorMessage = err instanceof Error ? err.message : 'Error executing single input';
      console.error(err);
    }
  }

  // Exact function from StackBlitz
  async executeMultipleFilesInputFunctions(): Promise<void> {
    const multipleFilesInput = document.getElementById('multiple-files-input') as HTMLInputElement | null;
    if (!multipleFilesInput || !multipleFilesInput.files || multipleFilesInput.files.length === 0) {
      this.errorMessage = 'Please select file(s) for multiple files input.';
      return;
    }

    this.errorMessage = '';
    const files = Array.from(multipleFilesInput.files);
    const reader = this.getActiveReader();

    try {
      // 1. readAsArrayBuffer
      const resBuf1 = await reader.readAsArrayBuffer(files);
      console.log('readAsArrayBuffer: ', resBuf1);
      this.log('readAsArrayBuffer(files)', resBuf1);

      const resBuf2 = await reader.readAsArrayBuffer('multiple-files-input');
      console.log('readAsArrayBuffer: ', resBuf2);
      this.log('readAsArrayBuffer("multiple-files-input")', resBuf2);

      // 2. readAsBinaryString
      const resBin1 = await reader.readAsBinaryString(files);
      console.log('readAsBinaryString: ', resBin1);
      this.log('readAsBinaryString(files)', resBin1);

      const resBin2 = await reader.readAsBinaryString('multiple-files-input');
      console.log('readAsBinaryString: ', resBin2);
      this.log('readAsBinaryString("multiple-files-input")', resBin2);

      // 3. readAsDataURL
      const resUrl1 = await reader.readAsDataURL(files);
      console.log('readAsDataURL: ', resUrl1);
      this.log('readAsDataURL(files)', resUrl1);

      const resUrl2 = await reader.readAsDataURL('multiple-files-input');
      console.log('readAsDataURL: ', resUrl2);
      this.log('readAsDataURL("multiple-files-input")', resUrl2);

      // 4. readAsText
      const resTxt1 = await reader.readAsText(files);
      console.log('readAsText: ', resTxt1);
      this.log('readAsText(files)', resTxt1);

      const resTxt2 = await reader.readAsText('multiple-files-input');
      console.log('readAsText: ', resTxt2);
      this.log('readAsText("multiple-files-input")', resTxt2);

    } catch (err: unknown) {
      this.errorMessage = err instanceof Error ? err.message : 'Error executing multiple files input';
      console.error(err);
    }
  }

  private log(method: string, data: any): void {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`;

    let serialized = '';
    if (Array.isArray(data)) {
      serialized = JSON.stringify(
        data.map((item) => ({
          name: item.name,
          size: `${item.size} bytes`,
          type: item.type,
          data: item.data instanceof ArrayBuffer
            ? `[ArrayBuffer ${item.data.byteLength} bytes]`
            : typeof item.data === 'string' && item.data.length > 50
            ? `${item.data.slice(0, 50)}...`
            : item.data
        }))
      );
    } else if (data && typeof data === 'object') {
      serialized = JSON.stringify({
        name: data.name,
        size: `${data.size} bytes`,
        type: data.type,
        data: data.data instanceof ArrayBuffer
          ? `[ArrayBuffer ${data.data.byteLength} bytes]`
          : typeof data.data === 'string' && data.data.length > 50
          ? `${data.data.slice(0, 50)}...`
          : data.data
      });
    } else {
      serialized = String(data);
    }

    this.consoleLogs.unshift({
      id: ++this.logCounter,
      time: timeStr,
      method,
      caller: this.importMode,
      target: method,
      output: serialized
    });

    if (this.consoleLogs.length > 50) {
      this.consoleLogs.length = 50;
    }
  }
}
