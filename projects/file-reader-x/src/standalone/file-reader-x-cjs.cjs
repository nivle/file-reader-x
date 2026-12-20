// Copyright 2021 nivle
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

'use strict';

function arrayBufferToBinaryString(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return binary;
}

function readFile(file = null, readFileAs = 'readAsDataURL', encoding = 'utf-8') {
  if (!file || !(file instanceof Blob)) {
    return Promise.reject(new Error('Expected a valid File or Blob to read.'));
  }

  if (typeof FileReader === 'undefined') {
    return (async () => {
      let data = null;
      if (readFileAs === 'readAsText') {
        data = await file.text();
      } else if (readFileAs === 'readAsArrayBuffer') {
        data = await file.arrayBuffer();
      } else if (readFileAs === 'readAsDataURL') {
        const ab = await file.arrayBuffer();
        const base64 = typeof Buffer !== 'undefined'
          ? Buffer.from(ab).toString('base64')
          : btoa(arrayBufferToBinaryString(ab));
        data = `data:${file.type || 'application/octet-stream'};base64,${base64}`;
      } else if (readFileAs === 'readAsBinaryString') {
        const ab = await file.arrayBuffer();
        data = typeof Buffer !== 'undefined'
          ? Buffer.from(ab).toString('binary')
          : arrayBufferToBinaryString(ab);
      }

      return {
        data,
        lastModified: file.lastModified,
        lastModifiedDate: file.lastModifiedDate,
        name: file.name,
        size: file.size,
        type: file.type,
        webkitRelativePath: file.webkitRelativePath
      };
    })();
  }

  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();

    fileReader.onload = (event) => {
      resolve({
        data: event.target ? event.target.result : null,
        lastModified: file.lastModified,
        lastModifiedDate: file.lastModifiedDate,
        name: file.name,
        size: file.size,
        type: file.type,
        webkitRelativePath: file.webkitRelativePath
      });
    };

    fileReader.onerror = () => {
      reject(fileReader.error || new Error('Failed to read file.'));
    };

    fileReader.onabort = () => {
      reject(new Error('File reading was aborted.'));
    };

    if (readFileAs === 'readAsText') {
      fileReader.readAsText(file, encoding);
    } else {
      fileReader[readFileAs](file);
    }
  });
}

function readFilesInputData(filesInputData = [], readFileAs = 'readAsDataURL', encoding = 'utf-8') {
  let resolvedInput = filesInputData;

  if (typeof filesInputData === 'string') {
    if (typeof document === 'undefined') {
      return Promise.reject(new Error('document is not available in this environment.'));
    }
    const inputElement = document.getElementById(filesInputData);
    if (!inputElement) {
      return Promise.reject(new Error(`Input element with id "${filesInputData}" was not found.`));
    }
    if (!inputElement.files || inputElement.files.length === 0) {
      return Promise.reject(new Error(`No files selected in input "#${filesInputData}".`));
    }
    resolvedInput = inputElement.multiple || inputElement.hasAttribute('multiple')
      ? Array.from(inputElement.files)
      : inputElement.files[0];
  } else if (typeof HTMLInputElement !== 'undefined' && filesInputData instanceof HTMLInputElement) {
    if (!filesInputData.files || filesInputData.files.length === 0) {
      return Promise.reject(new Error('No files selected in the provided input element.'));
    }
    resolvedInput = filesInputData.multiple || filesInputData.hasAttribute('multiple')
      ? Array.from(filesInputData.files)
      : filesInputData.files[0];
  } else if (typeof FileList !== 'undefined' && filesInputData instanceof FileList) {
    resolvedInput = Array.from(filesInputData);
  }

  if (Array.isArray(resolvedInput)) {
    return Promise.all(resolvedInput.map((file) => readFile(file, readFileAs, encoding)));
  }
  return readFile(resolvedInput, readFileAs, encoding);
}

const readAsArrayBuffer = (filesInputData) => readFilesInputData(filesInputData, 'readAsArrayBuffer');
const readAsBinaryString = (filesInputData) => readFilesInputData(filesInputData, 'readAsBinaryString');
const readAsDataURL = (filesInputData) => readFilesInputData(filesInputData, 'readAsDataURL');
const readAsText = (filesInputData, encoding = 'utf-8') => readFilesInputData(filesInputData, 'readAsText', encoding);

const fileReaderX = {
  readFile,
  readFilesInputData,
  readAsArrayBuffer,
  readAsBinaryString,
  readAsDataURL,
  readAsText
};

if (typeof globalThis !== 'undefined') {
  globalThis.fileReaderX = fileReaderX;
}
if (typeof window !== 'undefined') {
  window.fileReaderX = fileReaderX;
}

module.exports = {
  fileReaderX,
  default: fileReaderX,
  readFile,
  readFilesInputData,
  readAsArrayBuffer,
  readAsBinaryString,
  readAsDataURL,
  readAsText
};
