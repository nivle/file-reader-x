import { TestBed } from '@angular/core/testing';
import { FileReaderXService } from './file-reader-x.service';

describe('FileReaderXService (Core / Non-Angular Tests)', () => {
  let service: FileReaderXService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FileReaderXService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should reject when invalid file or blob is provided', async () => {
    await expectAsync(service.readFile(null as any)).toBeRejectedWithError(
      'Expected a valid File or Blob to read.'
    );
  });

  it('should read a Blob as text successfully', async () => {
    const blob = new Blob(['Hello FileReaderX'], { type: 'text/plain' });
    const result = await service.readFile(blob, 'readAsText');
    expect(result.data).toBe('Hello FileReaderX');
    expect(result.size).toBe(blob.size);
    expect(result.type).toBe('text/plain');
  });

  it('should read a Blob as Data URL successfully', async () => {
    const blob = new Blob(['test'], { type: 'text/plain' });
    const result = await service.readFile(blob, 'readAsDataURL');
    expect(typeof result.data).toBe('string');
    expect((result.data as string).startsWith('data:text/plain;base64,')).toBeTrue();
  });

  it('should read multiple files in an array', async () => {
    const file1 = new Blob(['file one'], { type: 'text/plain' });
    const file2 = new Blob(['file two'], { type: 'text/plain' });
    const results = await service.readFilesInputData([file1, file2], 'readAsText');
    expect(Array.isArray(results)).toBeTrue();
    expect((results as any[]).length).toBe(2);
    expect((results as any[])[0].data).toBe('file one');
    expect((results as any[])[1].data).toBe('file two');
  });
});
