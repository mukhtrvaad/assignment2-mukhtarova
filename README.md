# Assignment 2 — Expenses API

## Student Information

- Full name: Dana Mukhtarova
- Group: SE-2530
- Last digit of student ID: [YOUR DIGIT]
- Variant: 9 — Expenses

## Project Description

A REST API for managing expenses using Node.js and Express 5.
The project follows an MVC-style architecture and stores
expense records in a JSON file.

## Installation and Running

Requirements: Node.js 22 or newer.

Install dependencies:

    npm install

Start the server:

    npm start

Start in development mode:

    npm run dev

Base URL: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| GET | / | API information | 200 |
| GET | /api/expenses | Get all expenses | 200 |
| GET | /api/expenses?category=Food | Filter expenses | 200 |
| GET | /api/expenses/:id | Get expense by ID | 200 |
| POST | /api/expenses | Create an expense | 201 |
| PUT | /api/expenses/:id | Replace an expense | 200 |
| PATCH | /api/expenses/:id | Partially update an expense | 200 |
| DELETE | /api/expenses/:id | Delete an expense | 204 |

## Architecture

Each request first passes through the request ID, logger
and JSON parsing middleware.
The router matches the HTTP method and URL and calls
the appropriate controller.
For POST, PUT and PATCH requests, validation middleware
checks the data using rules defined in the model.
The controller calls the model, which reads or writes
the JSON file using asynchronous file operations.
The controller sends the response, while errors are
handled by centralized error-handling middleware.

## What Express Replaced

Compared to Assignment 1, Express replaced:

1. Manual HTTP server setup with Express app.listen().
2. Manual URL and route matching with express.Router().
3. Manual request body parsing with express.json().
4. Manual extraction of URL parameters with req.params.
5. Manual query parameter parsing with req.query.
6. Manual JSON response creation with res.status() and res.json().

## Custom Middleware

- requestId.js — generates a unique request ID.
- logger.js — logs request information and duration.
- validate.js — validates incoming request data.
- notFound.js — handles unknown routes.
- methodNotAllowed.js — handles unsupported HTTP methods.
- errorHandler.js — handles errors in one place.

## Error Handling

- 400 — Invalid JSON or validation error.
- 404 — Expense or route not found.
- 405 — Method not allowed.
- 500 — Internal server error.

## Testing

The Postman collection is available in the postman folder.
It includes all API endpoints and five required error cases.
