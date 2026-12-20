import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { FileReaderXModule } from 'file-reader-x';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, FormsModule, FileReaderXModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
