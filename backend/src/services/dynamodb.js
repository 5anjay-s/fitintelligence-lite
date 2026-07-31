const { PutCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');
const { docClient } = require('../config/aws');

const TABLE_NAME = process.env.DYNAMODB_TABLE_NAME || 'FitIntelligenceRecords';

/**
 * Save a workout analysis record
 */
async function saveAnalysisRecord(exercise, score, imageUrl, analysisResult) {
  const item = {
    id: uuidv4(),
    type: 'analysis',
    exercise,
    score,
    imageUrl,
    analysis: analysisResult,
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString('en-US'),
  };

  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
    })
  );

  return item;
}

/**
 * Save a check-in record
 */
async function saveCheckInRecord(imageUrl, exercise) {
  const item = {
    id: uuidv4(),
    type: 'checkin',
    exercise: exercise || 'General',
    imageUrl,
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString('en-US'),
    attendance: true,
  };

  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
    })
  );

  return item;
}

/**
 * Get all records (history)
 */
async function getAllRecords() {
  const result = await docClient.send(
    new ScanCommand({
      TableName: TABLE_NAME,
    })
  );

  // Sort by timestamp descending
  const items = result.Items || [];
  items.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  return items;
}

module.exports = { saveAnalysisRecord, saveCheckInRecord, getAllRecords };
