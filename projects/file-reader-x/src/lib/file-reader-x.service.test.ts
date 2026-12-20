import test from 'node:test';
import assert from 'node:assert/strict';
import { fileReaderX, FileReaderXService } from './file-reader-x.service';

test('FileReaderXService instance can be created', () => {
  const service = new FileReaderXService();
  assert.ok(service);
});

test('fileReaderX is defined and has all expected read methods', () => {
  assert.equal(typeof fileReaderX.readAsArrayBuffer, 'function');
  assert.equal(typeof fileReaderX.readAsBinaryString, 'function');
  assert.equal(typeof fileReaderX.readAsDataURL, 'function');
  assert.equal(typeof fileReaderX.readAsText, 'function');
  assert.equal(typeof fileReaderX.readFile, 'function');
  assert.equal(typeof fileReaderX.readFilesInputData, 'function');
});

test('fileReaderX.readFile rejects when input is not a Blob/File', async () => {
  await assert.rejects(
    async () => {
      await fileReaderX.readFile(null as any);
    },
    {
      message: 'Expected a valid File or Blob to read.'
    }
  );
});

test('fileReaderX.readFile reads Blob as text successfully', async () => {
  const blob = new Blob(['Hello FileReaderX Unit Test'], { type: 'text/plain' });
  const result = await fileReaderX.readFile(blob, 'readAsText');
  assert.equal(result.data, 'Hello FileReaderX Unit Test');
  assert.equal(result.size, blob.size);
  assert.equal(result.type, 'text/plain');
});

test('fileReaderX.readFile reads Blob as ArrayBuffer successfully', async () => {
  const blob = new Blob(['ArrayBuffer Test'], { type: 'text/plain' });
  const result = await fileReaderX.readFile(blob, 'readAsArrayBuffer');
  assert.ok(result.data instanceof ArrayBuffer);
  assert.equal(new TextDecoder().decode(result.data), 'ArrayBuffer Test');
});

test('fileReaderX.readFile reads Blob as Binary String successfully', async () => {
  const blob = new Blob(['Binary Test'], { type: 'text/plain' });
  const result = await fileReaderX.readFile(blob, 'readAsBinaryString');
  assert.equal(result.data, 'Binary Test');
});

test('fileReaderX.readFile reads Blob as Data URL successfully', async () => {
  const blob = new Blob(['Test Data URL'], { type: 'text/plain' });
  const result = await fileReaderX.readFile(blob, 'readAsDataURL');
  assert.ok(typeof result.data === 'string');
  assert.ok((result.data as string).startsWith('data:text/plain;base64,'));
});

test('fileReaderX.readFilesInputData handles array of Blobs', async () => {
  const blob1 = new Blob(['Alpha'], { type: 'text/plain' });
  const blob2 = new Blob(['Beta'], { type: 'text/plain' });
  const results = await fileReaderX.readFilesInputData([blob1, blob2], 'readAsText');
  assert.ok(Array.isArray(results));
  assert.equal((results as any[])[0].data, 'Alpha');
  assert.equal((results as any[])[1].data, 'Beta');
});

test('fileReaderX.readFilesInputData rejects cleanly when document is unavailable for string id', async () => {
  await assert.rejects(
    async () => {
      await fileReaderX.readAsText('single-file-input');
    },
    {
      message: 'document is not available in this environment.'
    }
  );
});

