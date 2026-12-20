// Copyright 2021 nivle

// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at

//     http://www.apache.org/licenses/LICENSE-2.0

// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { Injectable } from '@angular/core';

export type FileReadMethod =
  | 'readAsArrayBuffer'
  | 'readAsBinaryString'
  | 'readAsDataURL'
  | 'readAsText';

export type FileReaderXInput =
  | string
  | HTMLInputElement
  | Blob
  | File
  | FileList
  | Array<Blob | File>;

export interface FileReaderXResult {
  data: string | ArrayBuffer | null;
  lastModified?: number;
  name?: string;
  size: number;
  type: string;
  webkitRelativePath?: string;
}

function arrayBufferToBinaryString(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return binary;
}

@Injectable({
  providedIn: 'root'
})
export class FileReaderXService {
  public readFile(
    file: Blob | File,
    readFileAs: FileReadMethod = 'readAsDataURL',
    encoding = 'utf-8'
  ): Promise<FileReaderXResult> {
    if (!file || !(file instanceof Blob)) {
      return Promise.reject(new Error('Expected a valid File or Blob to read.'));
    }

    if (typeof FileReader === 'undefined') {
      const fileMeta = file as Partial<File>;
      return (async () => {
        let data: string | ArrayBuffer | null = null;
        if (readFileAs === 'readAsText') {
          data = await file.text();
        } else if (readFileAs === 'readAsArrayBuffer') {
          data = await file.arrayBuffer();
        } else if (readFileAs === 'readAsDataURL') {
          const ab = await file.arrayBuffer();
          const nodeBuffer = (globalThis as { Buffer?: { from: (b: ArrayBuffer) => { toString: (enc: string) => string } } }).Buffer;
          const base64 = nodeBuffer
            ? nodeBuffer.from(ab).toString('base64')
            : btoa(arrayBufferToBinaryString(ab));
          const mime = file.type || 'application/octet-stream';
          data = `data:${mime};base64,${base64}`;
        } else if (readFileAs === 'readAsBinaryString') {
          const ab = await file.arrayBuffer();
          const nodeBuffer = (globalThis as { Buffer?: { from: (b: ArrayBuffer) => { toString: (enc: string) => string } } }).Buffer;
          data = nodeBuffer
            ? nodeBuffer.from(ab).toString('binary')
            : arrayBufferToBinaryString(ab);
        }

        return {
          data,
          lastModified: fileMeta.lastModified,
          name: fileMeta.name,
          size: file.size,
          type: file.type,
          webkitRelativePath: fileMeta.webkitRelativePath
        };
      })();
    }

    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();

      fileReader.onload = (event) => {
        const fileMeta = file as Partial<File>;
        resolve({
          data: event.target?.result ?? null,
          lastModified: fileMeta.lastModified,
          name: fileMeta.name,
          size: file.size,
          type: file.type,
          webkitRelativePath: fileMeta.webkitRelativePath
        });
      };

      fileReader.onerror = () => {
        reject(fileReader.error ?? new Error('Failed to read file.'));
      };

      fileReader.onabort = () => {
        reject(new Error('File reading was aborted.'));
      };

      switch (readFileAs) {
        case 'readAsArrayBuffer':
          fileReader.readAsArrayBuffer(file);
          break;
        case 'readAsBinaryString':
          fileReader.readAsBinaryString(file);
          break;
        case 'readAsDataURL':
          fileReader.readAsDataURL(file);
          break;
        case 'readAsText':
          fileReader.readAsText(file, encoding);
          break;
      }
    });
  }

  public readFilesInputData(
    filesInputData: FileReaderXInput = [],
    readFileAs: FileReadMethod = 'readAsDataURL',
    encoding = 'utf-8'
  ): Promise<FileReaderXResult | FileReaderXResult[]> {
    let resolvedInput: Blob | File | Array<Blob | File>;

    if (typeof filesInputData === 'string') {
      if (typeof document === 'undefined') {
        return Promise.reject(new Error('document is not available in this environment.'));
      }
      const inputElement = document.getElementById(filesInputData) as HTMLInputElement | null;
      if (!inputElement) {
        return Promise.reject(new Error(`Input element with id "${filesInputData}" was not found.`));
      }
      const files = inputElement.files;
      if (!files || files.length === 0) {
        return Promise.reject(new Error(`No files selected in input "#${filesInputData}".`));
      }
      resolvedInput = inputElement.multiple || inputElement.hasAttribute('multiple')
        ? Array.from(files)
        : files[0];
    } else if (this.isHTMLInputElement(filesInputData)) {
      const files = filesInputData.files;
      if (!files || files.length === 0) {
        return Promise.reject(new Error('No files selected in the provided input element.'));
      }
      resolvedInput = filesInputData.multiple || filesInputData.hasAttribute('multiple')
        ? Array.from(files)
        : files[0];
    } else if (this.isFileList(filesInputData)) {
      resolvedInput = Array.from(filesInputData);
    } else {
      resolvedInput = filesInputData;
    }

    if (Array.isArray(resolvedInput)) {
      return Promise.all(
        resolvedInput.map((file) => this.readFile(file, readFileAs, encoding))
      );
    }

    return this.readFile(resolvedInput, readFileAs, encoding);
  }

  private isFileList(value: unknown): value is FileList {
    return typeof FileList !== 'undefined' && value instanceof FileList;
  }

  private isHTMLInputElement(value: unknown): value is HTMLInputElement {
    return typeof HTMLInputElement !== 'undefined' && value instanceof HTMLInputElement;
  }
}

// Standalone service instance used for non-Angular direct ESM / CJS / Vanilla JS imports
const defaultFileReaderXService = new FileReaderXService();

export const fileReaderX = {
  readAsArrayBuffer: (filesInputData: FileReaderXInput) =>
    defaultFileReaderXService.readFilesInputData(filesInputData, 'readAsArrayBuffer'),

  readAsBinaryString: (filesInputData: FileReaderXInput) =>
    defaultFileReaderXService.readFilesInputData(filesInputData, 'readAsBinaryString'),

  readAsDataURL: (filesInputData: FileReaderXInput) =>
    defaultFileReaderXService.readFilesInputData(filesInputData, 'readAsDataURL'),

  readAsText: (filesInputData: FileReaderXInput, encoding = 'utf-8') =>
    defaultFileReaderXService.readFilesInputData(filesInputData, 'readAsText', encoding),

  readFile: (
    file: Blob | File,
    readFileAs: FileReadMethod = 'readAsDataURL',
    encoding = 'utf-8'
  ) => defaultFileReaderXService.readFile(file, readFileAs, encoding),

  readFilesInputData: (
    filesInputData: FileReaderXInput = [],
    readFileAs: FileReadMethod = 'readAsDataURL',
    encoding = 'utf-8'
  ) => defaultFileReaderXService.readFilesInputData(filesInputData, readFileAs, encoding)
};

export const {
  readAsArrayBuffer,
  readAsBinaryString,
  readAsDataURL,
  readAsText,
  readFile,
  readFilesInputData
} = fileReaderX;

// Automatically bind to window.fileReaderX if running in browser
if (typeof window !== 'undefined') {
  (window as any).fileReaderX = fileReaderX;
}
