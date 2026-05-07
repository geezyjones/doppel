# Doppel API Documentation

## Base URL

```
http://localhost:3001
```

## Authentication

Currently using mock authentication. In production, integrate with Supabase Auth.

## Endpoints

### Health Check

#### Get Server Status
```
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

#### Get Readiness Status
```
GET /health/ready
```

**Response:**
```json
{
  "ready": true,
  "services": {
    "supabase": "configured",
    "pinecone": "configured"
  }
}
```

---

### Profiles

#### List All Profiles
```
GET /api/profiles
```

**Response:**
```json
{
  "data": [
    {
      "id": "1",
      "name": "Alex Chen",
      "email": "alex@example.com",
      "avatar": "👨‍🦱",
      "faceVector": [0.1, 0.2, ...],
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

#### Get Profile by ID
```
GET /api/profiles/:id
```

**Parameters:**
- `id` (string, required) - Profile ID

**Response:**
```json
{
  "id": "1",
  "name": "Alex Chen",
  "email": "alex@example.com",
  "avatar": "👨‍🦱",
  "faceVector": [0.1, 0.2, ...],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Create Profile
```
POST /api/profiles
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": "👨‍🦲",
  "faceVector": [0.1, 0.2, ...] // Optional, auto-generated if not provided
}
```

**Response:** (201 Created)
```json
{
  "id": "4",
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": "👨‍🦲",
  "faceVector": [0.1, 0.2, ...],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Update Profile
```
PUT /api/profiles/:id
```

**Parameters:**
- `id` (string, required) - Profile ID

**Request Body:**
```json
{
  "name": "Jane Doe",
  "avatar": "👩‍🦱"
}
```

**Response:**
```json
{
  "id": "1",
  "name": "Jane Doe",
  "email": "alex@example.com",
  "avatar": "👩‍🦱",
  "faceVector": [0.1, 0.2, ...],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Delete Profile
```
DELETE /api/profiles/:id
```

**Parameters:**
- `id` (string, required) - Profile ID

**Response:**
```json
{
  "success": true
}
```

#### Get Profile Similarity
```
GET /api/profiles/:id/similarity/:otherId
```

**Parameters:**
- `id` (string, required) - First profile ID
- `otherId` (string, required) - Second profile ID

**Response:**
```json
{
  "profile1Id": "1",
  "profile2Id": "2",
  "similarity": 0.85,
  "similarityPercent": 92
}
```

---

### Matches

#### Get Matches for User
```
GET /api/matches/:userId
```

**Parameters:**
- `userId` (string, required) - User ID
- `limit` (number, optional, default: 10) - Maximum number of matches

**Query Parameters:**
- `limit` - Number of results to return

**Response:**
```json
{
  "userId": "1",
  "matches": [
    {
      "id": "1",
      "userId": "1",
      "matchedUserId": "2",
      "similarity": 0.94,
      "vectorDistance": 0.06,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

#### Search for Matches with Vector
```
POST /api/matches/search
```

**Request Body:**
```json
{
  "faceVector": [0.1, 0.2, ..., 0.5], // Array of 128 numbers
  "limit": 10, // Optional, default: 10
  "threshold": 0.5 // Optional, minimum similarity score
}
```

**Response:**
```json
{
  "query": {
    "vectorDimension": 128,
    "limit": 10,
    "threshold": 0.5
  },
  "results": [
    {
      "id": "1",
      "userId": "1",
      "matchedUserId": "2",
      "similarity": 0.94,
      "vectorDistance": 0.06,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

#### Get Match Details
```
GET /api/matches/detail/:matchId
```

**Parameters:**
- `matchId` (string, required) - Match ID

**Response:**
```json
{
  "id": "1",
  "userId": "1",
  "matchedUserId": "2",
  "similarity": 0.94,
  "vectorDistance": 0.06,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Batch Search for Multiple Users
```
POST /api/matches/batch-search
```

**Request Body:**
```json
{
  "userIds": ["1", "2", "3"],
  "limit": 5 // Optional, default: 5
}
```

**Response:**
```json
{
  "results": [
    {
      "userId": "1",
      "matches": [
        {
          "id": "1",
          "userId": "1",
          "matchedUserId": "2",
          "similarity": 0.94,
          "vectorDistance": 0.06,
          "createdAt": "2024-01-01T00:00:00.000Z"
        }
      ]
    }
  ],
  "totalUsers": 3
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "error": "Error message",
  "status": 400,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

Currently not implemented. Will be added in production.

---

## CORS

The API accepts requests from:
- `http://localhost:3000` (development)
- Configured via `CORS_ORIGIN` environment variable

---

## Vector Format

All face vectors must be:
- Arrays of 128 floating-point numbers
- Values typically between -1 and 1
- Pre-normalized for best results

Example:
```javascript
const faceVector = [0.123, -0.456, 0.789, ..., 0.321]; // 128 values
```

---

## Testing

### Using cURL

```bash
# Get health status
curl http://localhost:3001/health

# List profiles
curl http://localhost:3001/api/profiles

# Create profile
curl -X POST http://localhost:3001/api/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "avatar": "👤"
  }'

# Search for matches
curl -X POST http://localhost:3001/api/matches/search \
  -H "Content-Type: application/json" \
  -d '{
    "faceVector": [0.1, 0.2, ...],
    "limit": 10,
    "threshold": 0.5
  }'
```

### Using Postman

Import the provided Postman collection (if available) for easy testing.

---

## Pagination

Currently not implemented. Will add pagination support for large result sets.

---

## Webhooks

Not currently implemented. Planned for future releases.
