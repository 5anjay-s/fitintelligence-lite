# 🏋️ FitIntelligence Lite

AI-powered workout analysis MVP using Amazon Bedrock, S3, DynamoDB, EC2, and AWS Amplify.

## Features

- **Workout Analysis** — Upload exercise photos, get AI scoring and form feedback
- **Gym Check-In** — Selfie-based attendance tracking
- **Workout History** — View all analysis scores and check-in records

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| AI | Amazon Bedrock (Nova Lite) |
| Storage | Amazon S3 |
| Database | Amazon DynamoDB |
| Frontend Hosting | AWS Amplify |
| Backend Hosting | Amazon EC2 (Free Tier) |

## Project Structure

```
fitintelligence-lite/
├── backend/
│   ├── src/
│   │   ├── config/aws.js        # AWS SDK clients
│   │   ├── routes/
│   │   │   ├── analyze.js       # POST /analyze
│   │   │   ├── checkin.js       # POST /checkin
│   │   │   └── history.js       # GET /history
│   │   ├── services/
│   │   │   ├── bedrock.js       # AI analysis
│   │   │   ├── dynamodb.js      # Database ops
│   │   │   └── s3.js            # File uploads
│   │   └── server.js            # Express app
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Analyze.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── CheckIn.jsx
│   │   │   └── History.jsx
│   │   ├── api.js               # API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── .gitignore
└── package.json
```

## Prerequisites

- AWS Account with Free Tier
- Node.js 18+ installed
- AWS CLI configured (`aws configure`)

## AWS Setup

### 1. Create S3 Bucket

```bash
aws s3 mb s3://fitintelligence-uploads-YOURNAME --region us-east-1
```

Set the bucket CORS policy:

```bash
aws s3api put-bucket-cors --bucket fitintelligence-uploads-YOURNAME --cors-configuration '{
  "CORSRules": [
    {
      "AllowedHeaders": ["*"],
      "AllowedMethods": ["GET", "PUT", "POST"],
      "AllowedOrigins": ["*"],
      "ExposeHeaders": []
    }
  ]
}'
```

### 2. Create DynamoDB Table

```bash
aws dynamodb create-table \
  --table-name FitIntelligenceRecords \
  --attribute-definitions AttributeName=id,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region us-east-1
```

### 3. Enable Bedrock Model Access

1. Go to **Amazon Bedrock** console → **Model access**
2. Request access to **Amazon Nova Lite** (`amazon.nova-lite-v1:0`)
3. Wait for access to be granted (usually instant for Nova models)

### 4. IAM Policy for EC2

Create an IAM role for your EC2 instance with this policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:GetObject"],
      "Resource": "arn:aws:s3:::fitintelligence-uploads-YOURNAME/*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem",
        "dynamodb:Scan",
        "dynamodb:GetItem"
      ],
      "Resource": "arn:aws:dynamodb:us-east-1:*:table/FitIntelligenceRecords"
    },
    {
      "Effect": "Allow",
      "Action": ["bedrock:InvokeModel"],
      "Resource": "arn:aws:bedrock:us-east-1::foundation-model/amazon.nova-lite-v1:0"
    }
  ]
}
```

## Local Development

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your bucket name
npm install
npm run dev
```

Backend runs on http://localhost:3001

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on http://localhost:5173 (proxies API to backend)

## Deployment

### Deploy Backend to EC2

1. **Launch EC2 Instance**
   - AMI: Amazon Linux 2023
   - Instance type: t2.micro (Free Tier)
   - Attach IAM role created above
   - Security group: Allow inbound ports 22 (SSH) and 3001 (API)

2. **SSH and Install**

```bash
ssh -i your-key.pem ec2-user@YOUR_EC2_IP

# Install Node.js
sudo dnf install -y nodejs

# Clone your project
git clone YOUR_REPO_URL
cd fitintelligence-lite/backend

# Install dependencies
npm install

# Create .env
cp .env.example .env
nano .env  # Edit with your values

# Run with pm2 for persistence
sudo npm install -g pm2
pm2 start src/server.js --name fitintelligence-api
pm2 save
pm2 startup
```

3. **Verify**

```bash
curl http://YOUR_EC2_IP:3001/health
```

### Deploy Frontend to AWS Amplify

1. **Push to GitHub** (or CodeCommit)

```bash
git init
git add .
git commit -m "Initial commit - FitIntelligence Lite MVP"
git remote add origin YOUR_GITHUB_REPO
git push -u origin main
```

2. **Create Amplify App**
   - Go to **AWS Amplify** console → **New app** → **Host web app**
   - Connect your GitHub repo
   - Set these build settings:

```yaml
version: 1
applications:
  - appRoot: frontend
    frontend:
      phases:
        preBuild:
          commands:
            - npm install
        build:
          commands:
            - npm run build
      artifacts:
        baseDirectory: dist
        files:
          - '**/*'
      cache:
        paths:
          - node_modules/**/*
```

3. **Set Environment Variable**
   - In Amplify console → App settings → Environment variables
   - Add: `VITE_API_URL` = `http://YOUR_EC2_IP:3001`

4. **Add Redirects** (for SPA routing)
   - Amplify console → Rewrites and redirects
   - Add rule: Source `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>` → Target `/index.html` → Type `200`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/analyze` | Upload image + exercise type, get AI analysis |
| POST | `/checkin` | Upload selfie, log attendance |
| GET | `/history` | Get all records |
| GET | `/health` | Health check |

### POST /analyze

**Request:** `multipart/form-data`
- `image` — workout photo (JPEG/PNG/WebP)
- `exercise` — one of: `squat`, `push-up`, `deadlift`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "exercise": "squat",
    "imageUrl": "https://bucket.s3.amazonaws.com/...",
    "analysis": {
      "score": 7,
      "good_points": ["Good depth", "Knees tracking toes"],
      "mistakes": ["Slight forward lean"],
      "improvement_tips": ["Engage core more"],
      "next_workout": "Add goblet squats for depth work"
    }
  }
}
```

### POST /checkin

**Request:** `multipart/form-data`
- `image` — selfie (required)
- `exercise` — what you're working on (optional)

### GET /history

**Response:** Array of all analysis and check-in records sorted by date.

## Cost Estimate (Free Tier)

| Service | Free Tier |
|---------|-----------|
| EC2 t2.micro | 750 hours/month |
| S3 | 5GB storage |
| DynamoDB | 25GB + 25 WCU/RCU |
| Bedrock Nova Lite | Pay per token (~$0.001/request) |
| Amplify | 1000 build mins + 15GB hosting |

**Estimated cost for hackathon demo: < $1**

## Troubleshooting

- **CORS errors**: Make sure backend CORS is enabled and the frontend `VITE_API_URL` matches your EC2 address
- **Bedrock access denied**: Ensure model access is granted in the Bedrock console
- **S3 upload fails**: Check IAM role has `s3:PutObject` on the correct bucket ARN
- **DynamoDB errors**: Verify table name matches `.env` and IAM permissions are correct

## License

MIT — Built for hackathon demonstration purposes.
