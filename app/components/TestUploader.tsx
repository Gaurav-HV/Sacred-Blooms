'use client';

import React, { useState } from 'react';

const TestUploader = () => {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();
      setMessage(result.message || 'Upload done!');
      console.log('Server response:', result);
    } catch (err) {
      console.error('Upload failed:', err);
      setMessage('Upload failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-xl w-full max-w-md mx-auto bg-white shadow mt-6">
      <h2 className="text-lg font-semibold mb-3">📤 Test Image Upload</h2>
      <input
        type="file"
        onChange={handleChange}
        accept="image/*"
        className="mb-4"
      />
      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Upload
      </button>
      {message && <p className="mt-4 text-blue-700">{message}</p>}
    </form>
  );
};

export default TestUploader;
