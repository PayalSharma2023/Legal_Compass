# Legal Compass Backend

A comprehensive Node.js/Express backend for the Legal Compass AI-powered legal document analysis platform.

## Features

- **Document Analysis**: AI-powered analysis of legal documents using Google Gemini
- **Multilingual Support**: Process documents in multiple languages
- **Bulk Processing**: Handle multiple documents for organizations
- **Conversational Q&A**: Ask questions about analyzed documents
- **Behavioral Simulations**: Model real-world scenarios based on contract terms
- **Document Comparison**: Compare different versions of contracts
- **Risk Assessment**: Comprehensive risk scoring and analysis
- **Secure Storage**: Firebase integration for secure document storage
- **Rate Limiting**: Protection against API abuse
- **Authentication**: Firebase Auth integration

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **AI Service**: Google Gemini API
- **Database**: MongoDb, cloudinary
- **Storage**: Firebase Cloud Storage
- **Authentication**: Firebase Auth
- **File Processing**: pdf-parse, mammoth
- **Security**: helmet, cors, rate limiting

## Quick Start

### 1. Prerequisites

- Node.js 18 or higher
- Firebase project with Firestore and Storage enabled
- Google Cloud project with Gemini API access

### 2. Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd legal-compass-backend

# Install dependencies
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Google Gemini AI API
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_STORAGE_BUCKET=your_firebase_project_id.appspot.com

# Security
JWT_SECRET=your_jwt_secret_key_here
ENCRYPTION_KEY=your_32_character_encryption_key

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload Limits
MAX_FILE_SIZE=10485760
MAX_FILES_BULK=50
```

### 4. Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Firestore Database
3. Enable Cloud Storage
4. Enable Authentication
5. Generate a service account key:
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Save the JSON file as `config/firebase-service-account.json`

### 5. Google Cloud Setup

1. Enable the Gemini API in Google Cloud Console
2. Create an API key for the Gemini API
3. Add the API key to your `.env` file

### 6. Run the Application

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`

## API Documentation

### Authentication

All endpoints (except `/health` and `/status`) require Firebase Authentication token:

```
Authorization: Bearer <firebase-id-token>
```

### Core Endpoints

#### Document Analysis

**Single Document Analysis**
```
POST /api/documents/analyze
Content-Type: multipart/form-data

Body:
- document: File (PDF, DOC, DOCX, TXT)
- language: string (optional, default: "en")
```

**Bulk Document Analysis**
```
POST /api/documents/bulk-analyze
Content-Type: multipart/form-data

Body:
- documents: File[] (up to 50 files)
- language: string (optional, default: "en")
- organizationId: string (required)
- batchId: string (optional)
```

#### Document Retrieval

**Get Document by ID**
```
GET /api/documents/{documentId}
```

**Get User Documents**
```
GET /api/documents?limit=20&offset=0&sortBy=createdAt&sortOrder=desc
```

#### Interactive Features

**Ask Questions**
```
POST /api/documents/{documentId}/question

Body:
{
  "question": "What happens if I terminate early?"
}
```

**Run Simulations**
```
POST /api/documents/{documentId}/simulate

Body:
{
  "scenario": "If I miss two rent payments, what happens?"
}
```

**Compare Documents**
```
POST /api/documents/compare

Body:
{
  "documentId1": "doc1-id",
  "documentId2": "doc2-id"
}
```

#### Analytics and Feedback

**Get Analytics**
```
GET /api/analytics?timeRange=30d
```

**Submit Feedback**
```
POST /api/documents/{documentId}/feedback

Body:
{
  "rating": 5,
  "comment": "Very helpful analysis",
  "helpful": true,
  "category": "analysis"
}
```

### Response Format

All API responses follow this format:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation completed successfully",
  "data": {
    // Response data here
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

Error responses:

```json
{
  "success": false,
  "statusCode": 400,
  "error": "Error message",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## File Structure

```
legal-compass-backend/
├── server.js              # Main application entry point
├── package.json           # Dependencies and scripts
├── .env.example          # Environment variables template
├── README.md             # This file
├── config/
│   └── firebase-service-account.json  # Firebase credentials
├── middleware/
│   └── validation.js     # Request validation middleware
├── models/
│   └── Document.js       # Document data model
├── routes/
│   └── index.js          # API routes
├── services/
│   └── aiService.js      # AI integration service
└── utils/
    └── helpers.js        # Utility functions
```

## Development

### Available Scripts

```bash
npm start        # Start production server
npm run dev      # Start development server with nodemon
npm test         # Run tests
npm run lint     # Run ESLint
npm run lint:fix # Fix ESLint errors
```

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Linting

```bash
# Check for linting errors
npm run lint

# Fix linting errors automatically
npm run lint:fix
```

## Deployment

### Google Cloud Functions

```bash
# Deploy to Google Cloud Functions
npm run deploy
```

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t legal-compass-backend .
docker run -p 3000:3000 legal-compass-backend
```

## Security Features

- **Rate Limiting**: Protects against API abuse
- **Input Validation**: Validates all user inputs
- **File Scanning**: Basic malicious content detection
- **Authentication**: Firebase Auth integration
- **CORS**: Configurable cross-origin resource sharing
- **Helmet**: Security headers middleware
- **Sanitization**: Input sanitization for XSS prevention

## Monitoring and Logging

### Health Checks

```bash
# Check API health
curl http://localhost:3000/api/health

# Check service status
curl http://localhost:3000/api/status
```

### Logging

The application logs important events and errors. In production, consider using a logging service like Google Cloud Logging or Winston.

## Rate Limits

- **Document Analysis**: 10 requests per minute per user
- **Bulk Analysis**: 5 requests per 5 minutes per user
- **Questions**: 20 requests per minute per user
- **Simulations**: 10 requests per minute per user
- **Comparisons**: 5 requests per 5 minutes per user

## Supported File Types

- **PDF**: `.pdf`
- **Word Documents**: `.docx`
- **Text Files**: `.txt`
- **Legacy Word**: `.doc` (limited support)

**File Size Limit**: 10MB per file
**Bulk Upload Limit**: 50 files per request

## Error Handling

The API provides detailed error messages and appropriate HTTP status codes:

- `400` - Bad Request (validation errors, invalid files)
- `401` - Unauthorized (missing/invalid auth token)
- `403` - Forbidden (access denied)
- `404` - Not Found (document not found)
- `409` - Conflict (duplicate document)
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error (server/AI service errors)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact [your-email@example.com] or create an issue in the repository.