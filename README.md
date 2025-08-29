# BFHL API

A REST API that processes array data and categorizes elements into different types.

## Features

- Processes mixed array data (numbers, alphabets, special characters)
- Separates odd and even numbers
- Converts alphabetic characters to uppercase
- Identifies special characters
- Calculates sum of all numeric values
- Creates concatenated string with alternating capitalization

## Installation

```bash
git clone https://github.com/krishnareddy756/Bajaj_Assignment.git
cd Bajaj_Assignment
npm install
```

## Usage

Start the server:
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### POST /bfhl

Processes an array of mixed data and returns categorized results.

**Request:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "sai_krishna_reddy_26092004",
  "email": "krishnareddy1604k@gmail.com",
  "roll_number": "22BCE20126",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /bfhl

Returns operation code.

**Response:**
```json
{
  "operation_code": 1
}
```

## Deployment

### Vercel
```bash
npm i -g vercel
vercel --prod
```

### Other Platforms
The API is compatible with Railway, Render, Heroku, and other Node.js hosting platforms.

## Tech Stack

- Node.js
- Express.js
- CORS middleware
- Helmet for security

## License

MIT
