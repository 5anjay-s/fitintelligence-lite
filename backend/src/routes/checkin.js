const { uploadToS3 } = require('../services/s3');
const { saveCheckInRecord } = require('../services/dynamodb');

async function checkIn(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No selfie image uploaded' });
    }

    const { exercise } = req.body;

    // Upload selfie to S3
    const { key, url } = await uploadToS3(
      req.file.buffer,
      req.file.mimetype,
      'checkins'
    );

    // Save check-in to DynamoDB
    const record = await saveCheckInRecord(url, exercise);

    res.json({
      success: true,
      data: {
        id: record.id,
        message: 'Check-in successful! 💪',
        imageUrl: url,
        exercise: record.exercise,
        timestamp: record.timestamp,
      },
    });
  } catch (error) {
    console.error('Check-in error:', error);
    res.status(500).json({
      error: 'Failed to check in',
      details: error.message,
    });
  }
}

module.exports = { checkIn };
