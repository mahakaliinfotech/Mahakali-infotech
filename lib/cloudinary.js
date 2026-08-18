import { v2 as cloudinary } from 'cloudinary';

const isConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
);

if (isConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export function isCloudinaryConfigured() {
  return isConfigured;
}

/**
 * Uploads a file buffer to Cloudinary and returns { url, public_id }.
 * Throws a clear error if Cloudinary env vars are not configured.
 */
export function uploadMedia(buffer, folder = 'mahakali-infotech/products', resourceType = 'auto', publicId = null) {
  if (!isConfigured) {
    throw new Error('Cloudinary is not configured — set CLOUDINARY_* env vars in .env.local');
  }

  const options = { folder, resource_type: resourceType };
  if (publicId) {
    options.public_id = publicId;
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, public_id: result.public_id });
      }
    );
    stream.end(buffer);
  });
}

export async function deleteMedia(publicId, resourceType = 'image') {
  if (!isConfigured) return;
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}
