# Learn Node

This is a simple Node.js project that demonstrates the use of the Express framework to create a RESTful API for managing items.

## Content

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [License](#license)

## Features

- **GET** `/api/items`: Retrieve all items.
- **GET** `/api/items/:id`: Retrieve a single item by ID.
- **POST** `/api/items`: Add a new item.
- **PUT** `/api/items/:id`: Update an existing item by ID.
- **DELETE** `/api/items/:id`: Delete an item by ID.
- **DELETE** `/api/items`: Delete all items.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/learn-node.git
   ```
2. Navigate to the project directory:
   ```bash
   cd learn-node
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the server:
   ```bash
   node index.js
   ```
2. The server will run on `http://localhost:3000`.

## API Endpoints

### GET `/api/items`
Retrieve all items.

### GET `/api/items/:id`
Retrieve a single item by its ID.

### POST `/api/items`
Add a new item. Example request body:
```json
{
  "id": 3,
  "name": "Banana"
}
```

### PUT `/api/items/:id`
Update an existing item by ID. Example request body:
```json
{
  "name": "Updated Name"
}
```

### DELETE `/api/items/:id`
Delete an item by its ID.

### DELETE `/api/items`
Delete all items.

## License

This project is licensed under the MIT License.
