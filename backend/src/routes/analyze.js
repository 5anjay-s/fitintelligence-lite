const { uploadToS3 } = require('../services/s3');
const { analyzeWithBedrock } = require('../services/bedrock');
const { saveAnalysisRecord } = require('../services/dynamodb');

async function analyzeWorkout(req, res) {
  try {
    const { exercise } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    if (!exercise) {
      return res.status(400).json({ error: 'Exercise type is required' });
    }

    const validExercises = ['squat', 'push-up', 'deadlift'];
    if (!validExercises.includes(exercise.toLowerCase())) {
      return res.status(400).json({
        error: `Invalid exercise. Choose from: ${validExercises.join(', ')}`,
      });
    }

    // Upload image to S3
    const { key, url } = await uploadToS3(
      req.file.buffer,
      req.file.mimetype,
      'workouts'
    );

    // Analyze with Bedrock
    const analysis = await analyzeWithBedrock(
      url,
      exercise,
      req.file.buffer,
      req.file.mimetype
    );

    // Save to DynamoDB
    const record = await saveAnalysisRecord(
      exercise,
      analysis.score,
      url,
      analysis
    );

    res.json({
      success: true,
      data: {
        id: record.id,
        exercise,
        imageUrl: url,
        analysis,
        timestamp: record.timestamp,
      },
    });
  } catch (error) {
    console.error('Analyze error:', error);
    res.status(500).json({
      error: 'Failed to analyze workout',
      details: error.message,
    });
  }
}

module.exports = { analyzeWorkout };
