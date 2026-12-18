# Proposed Express–FastAPI Processing Contract

**Status:** Design proposal only. These endpoints are not implemented. Review
and approve the contract before beginning video-processing work.

## Ownership and boundary

- The browser calls the Express API only.
- Express owns recipe records, MongoDB persistence, and job status updates.
- FastAPI accepts a stored video key from Express; it does not receive browser
  uploads or MongoDB credentials.
- Express must not submit a recipe for processing until a real stored video key
  is available. The current upload flow does not provide one.

## Submit a processing job

**Express → FastAPI**

`POST /v1/video-jobs`

```json
{
  "recipeId": "24-character MongoDB ObjectId",
  "originalVideoKey": "existing-storage-key",
  "language": "hi"
}
```

`language` may be omitted when the source language is unknown.

**Accepted response — HTTP 202**

```json
{
  "success": true,
  "data": {
    "jobId": "service-generated-job-id",
    "recipeId": "24-character MongoDB ObjectId"
  }
}
```

FastAPI must not claim a job has started successfully until it has accepted the
request. `jobId` is owned by FastAPI; `recipeId` is the existing Express
`Recipe` document ID.

## Read processing status and results

**Express → FastAPI**

`GET /v1/video-jobs/{jobId}`

**In-progress response — HTTP 200**

```json
{
  "success": true,
  "data": {
    "jobId": "service-generated-job-id",
    "recipeId": "24-character MongoDB ObjectId",
    "status": "transcribing"
  }
}
```

`status` must use the existing recipe status values:
`uploaded`, `extracting_audio`, `transcribing`, `extracting_frames`,
`analysing_video`, `generating_recipe`, `completed`, or `failed`.

**Completed response — HTTP 200**

```json
{
  "success": true,
  "data": {
    "jobId": "service-generated-job-id",
    "recipeId": "24-character MongoDB ObjectId",
    "status": "completed",
    "recipe": {
      "recipeName": "Generated recipe name",
      "language": "hi",
      "transcript": "Transcript text",
      "ingredients": [
        {
          "name": "Ingredient name",
          "amount": "Amount",
          "notes": "Optional preparation note"
        }
      ],
      "steps": [
        {
          "order": 1,
          "instruction": "Cooking instruction",
          "timestampSeconds": 12,
          "visualCheckpoint": "Observable cooking cue"
        }
      ],
      "cookingImages": [
        {
          "url": "Stored image URL",
          "timestampSeconds": 12,
          "description": "Image description"
        }
      ],
      "traditionalExpressions": [
        {
          "term": "Traditional term",
          "explanation": "Plain-language explanation",
          "timestampSeconds": 12
        }
      ]
    }
  }
}
```

The `recipe` fields and nested item fields mirror the existing Mongoose model.
Optional fields may be omitted when unavailable; FastAPI must not fabricate
transcripts, steps, images, or explanations.

## Failed job and request errors

A completed poll may report a failed job with HTTP 200 and a failure status:

```json
{
  "success": true,
  "data": {
    "jobId": "service-generated-job-id",
    "recipeId": "24-character MongoDB ObjectId",
    "status": "failed",
    "error": {
      "code": "PROCESSING_FAILED",
      "message": "A concise, user-safe explanation"
    }
  }
}
```

Request-level failures should use a consistent error envelope:

```json
{
  "success": false,
  "error": {
    "code": "INVALID_REQUEST",
    "message": "A concise, user-safe explanation"
  }
}
```

Express should validate the response, map the result onto the existing Recipe
document, and remain the only API used by the frontend. Service authentication,
timeouts, retries, object retrieval, and the final polling strategy remain
implementation decisions for a later phase.
