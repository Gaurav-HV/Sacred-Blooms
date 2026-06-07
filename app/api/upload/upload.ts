// pages/api/upload.ts
import { IncomingForm } from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  const form = new IncomingForm({
    uploadDir: './public/uploads',
    keepExtensions: true,
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: 'File upload failed' });
      return;
    }

    console.log('Uploaded Fields:', fields);
    console.log('Uploaded Files:', files);

    res.status(200).json({ message: 'Upload successful', files });
  });
}
