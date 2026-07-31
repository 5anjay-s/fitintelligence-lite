const { PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { v4: uuidv4 } = require('uuid');
const { s3Client } = require('../config/aws');

const BUCKET_NAME = process.env.S3_BUCKET_NAME;

/**
 * Upload an image buffer to S3
 * @param {Buffer} buffer - File buffer
 * @param {string} mimetype - File MIME type
 * @param {string} folder - S3 folder prefix
 * @returns {Promise<{key: string, url: string}>}
 */
async function uploadToS3(buffer, mimetype, folder = 'uploads') {
  const ext = mimetype.split('/')[1] || 'jpg';
  const key = `${folder}/${uuidv4()}.${ext}`;

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: mimetype,
  });

  await s3Client.send(command);

  const url = `https://${BUCKET_NAME}.s3.amazonaws.com/${key}`;
  return { key, url };
}

/**
 * Get a pre-signed URL for an S3 object
 * @param {string} key - S3 object key
 * @returns {Promise<string>}
 */
async function getPresignedUrl(key) {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
  });
  return getSignedUrl(s3Client, command, { expiresIn: 3600 });
}

module.exports = { uploadToS3, getPresignedUrl };
