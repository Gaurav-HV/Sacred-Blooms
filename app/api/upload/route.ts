// app/api/upload/route.ts
import { NextRequest } from 'next/server';
import { IncomingForm } from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: NextRequest) {
  const uploadDir = path.join(process.cwd(), '/public/uploads');

  // Ensure upload directory exists
  fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({
    uploadDir,
    keepExtensions: true,
    multiples: false,
  });

  return new Promise((resolve, reject) => {
    form.parse(req as any, async (err, fields, files) => {
      if (err) {
        console.error('Form parse error:', err);
        return resolve(
          new Response(JSON.stringify({ error: 'File upload failed' }), {
            status: 500,
          })
        );
      }

      console.log('Uploaded fields:', fields);
      console.log('Uploaded files:', files);

      resolve(
        new Response(JSON.stringify({ message: 'Upload successful', files }), {
          status: 200,
        })
      );
    });
  });
}
