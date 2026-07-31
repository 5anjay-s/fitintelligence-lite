const { S3Client } = require('@aws-sdk/client-s3');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');
const { BedrockRuntimeClient } = require('@aws-sdk/client-bedrock-runtime');

const region = process.env.AWS_REGION || 'us-east-1';

const s3Client = new S3Client({ region });

const dynamoClient = new DynamoDBClient({ region });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

const bedrockClient = new BedrockRuntimeClient({ region });

module.exports = {
  s3Client,
  docClient,
  bedrockClient,
};
