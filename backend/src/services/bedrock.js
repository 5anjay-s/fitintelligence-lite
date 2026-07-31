const { InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');
const { bedrockClient } = require('../config/aws');

const MODEL_ID = process.env.BEDROCK_MODEL_ID || 'amazon.nova-lite-v1:0';

/**
 * Analyze a workout image using Amazon Bedrock
 * @param {string} imageUrl - S3 URL of the uploaded image
 * @param {string} exercise - Selected exercise type
 * @param {Buffer} imageBuffer - Raw image buffer
 * @param {string} mimetype - Image MIME type
 * @returns {Promise<object>} Analysis result
 */
async function analyzeWithBedrock(imageUrl, exercise, imageBuffer, mimetype) {
  const mediaType = mimetype || 'image/jpeg';
  const base64Image = imageBuffer.toString('base64');

  const prompt = `You are an expert fitness coach and exercise form analyst. Analyze this image of someone performing a ${exercise} exercise.

Provide your analysis in the following JSON format ONLY (no additional text):
{
  "score": <number 1-10 rating of form quality>,
  "good_points": [<array of 2-3 things done well>],
  "mistakes": [<array of 2-3 form errors or areas of concern>],
  "improvement_tips": [<array of 2-3 actionable tips to improve>],
  "next_workout": "<suggested next workout or progression>"
}

If the image does not clearly show a ${exercise} exercise, still provide helpful feedback based on what you can observe about their posture and form. Always return valid JSON.`;

  const requestBody = {
    messages: [
      {
        role: 'user',
        content: [
          {
            image: {
              format: mediaType.split('/')[1] || 'jpeg',
              source: {
                bytes: base64Image,
              },
            },
          },
          {
            text: prompt,
          },
        ],
      },
    ],
    inferenceConfig: {
      maxTokens: 1024,
      temperature: 0.3,
    },
  };

  const command = new InvokeModelCommand({
    modelId: MODEL_ID,
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify(requestBody),
  });

  const response = await bedrockClient.send(command);
  const responseBody = JSON.parse(new TextDecoder().decode(response.body));

  // Extract the text content from the response
  const textContent = responseBody.output?.message?.content?.[0]?.text
    || responseBody.content?.[0]?.text
    || '';

  // Parse the JSON from the response text
  const jsonMatch = textContent.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }

  // Fallback if parsing fails
  return {
    score: 5,
    good_points: ['Image was received and processed'],
    mistakes: ['Could not fully analyze the form from this image'],
    improvement_tips: ['Try uploading a clearer image with full body visible'],
    next_workout: 'Repeat the exercise with better camera angle',
  };
}

module.exports = { analyzeWithBedrock };
