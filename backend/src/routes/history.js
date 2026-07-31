const { getAllRecords } = require('../services/dynamodb');

async function getHistory(req, res) {
  try {
    const records = await getAllRecords();

    res.json({
      success: true,
      data: records.map((record) => ({
        id: record.id,
        type: record.type,
        date: record.date,
        exercise: record.exercise,
        score: record.type === 'analysis' ? record.score : null,
        attendance: record.type === 'checkin',
        imageUrl: record.imageUrl,
        timestamp: record.timestamp,
      })),
    });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({
      error: 'Failed to retrieve history',
      details: error.message,
    });
  }
}

module.exports = { getHistory };
