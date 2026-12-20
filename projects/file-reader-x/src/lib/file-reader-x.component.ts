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

import { Component } from '@angular/core';
import {
  FileReaderXInput,
  FileReaderXResult,
  FileReaderXService
} from './file-reader-x.service';

@Component({
  selector: 'lib-file-reader-x',
  standalone: true,
  template: `<ng-content></ng-content>`,
  styles: []
})
export class FileReaderXComponent {
  constructor(private fileReaderXService: FileReaderXService) {}

  public readAsArrayBuffer(
    filesInputData: FileReaderXInput
  ): Promise<FileReaderXResult | FileReaderXResult[]> {
    return this.fileReaderXService.readFilesInputData(filesInputData, 'readAsArrayBuffer');
  }

  public readAsBinaryString(
    filesInputData: FileReaderXInput
  ): Promise<FileReaderXResult | FileReaderXResult[]> {
    return this.fileReaderXService.readFilesInputData(filesInputData, 'readAsBinaryString');
  }

  public readAsDataURL(
    filesInputData: FileReaderXInput
  ): Promise<FileReaderXResult | FileReaderXResult[]> {
    return this.fileReaderXService.readFilesInputData(filesInputData, 'readAsDataURL');
  }

  public readAsText(
    filesInputData: FileReaderXInput,
    encoding = 'utf-8'
  ): Promise<FileReaderXResult | FileReaderXResult[]> {
    return this.fileReaderXService.readFilesInputData(filesInputData, 'readAsText', encoding);
  }
}
