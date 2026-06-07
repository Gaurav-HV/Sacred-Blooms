'use client';

import React, { useState } from 'react';

const TestUploader = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFile(e.target.files[0]);
      setMessage('');
      setResult(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    setMessage('');
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      setResult(data);
      setMessage(data.message || '✅ Upload successful!');
      console.log('Server response:', data);
    } catch (err) {
      console.error('Upload failed:', err);
      setMessage('❌ Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded-xl w-full max-w-md mx-auto bg-white shadow mt-6"
    >
      <h2 className="text-lg font-semibold mb-3">📤 Test Image Upload</h2>
      <input
        type="file"
        onChange={handleChange}
        accept="image/*"
        className="mb-4"
      />

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        disabled={uploading || !file}
      >
        {uploading ? 'Uploading...' : 'Upload'}
      </button>

      {message && <p className="mt-4 text-blue-700">{message}</p>}
      {result && (
        <pre className="mt-2 p-2 bg-gray-100 rounded text-sm overflow-x-auto">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </form>
  );
};

export default TestUploader;
