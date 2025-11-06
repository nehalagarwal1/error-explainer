# Error Explainer

A comprehensive web application designed to help students and educators understand and resolve common programming errors. The platform provides instant explanations, hints, and examples for various error types across multiple programming languages.

## Features

- **Student View**: Interactive interface for students to input errors and receive detailed explanations
- **Teacher Dashboard**: Analytics and management tools for educators to track common errors and add new error patterns
- **Multi-Language Support**: Covers errors from Python, Java, and other popular programming languages
- **Fuzzy Matching**: Intelligent error recognition even with slight variations in error messages
- **Analytics**: Track frequency of common errors to identify learning patterns
- **Dark/Light Theme**: User-friendly interface with theme switching capability
- **Responsive Design**: Works seamlessly across desktop and mobile devices

## Tech Stack

### Backend

- **FastAPI**: High-performance web framework for building APIs
- **Python**: Core programming language
- **Pydantic**: Data validation and serialization
- **CORS**: Cross-origin resource sharing for frontend communication

### Frontend

- **React**: Modern JavaScript library for building user interfaces
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Axios**: HTTP client for API communication
- **Recharts**: Chart library for data visualization
- **React Icons**: Icon library for enhanced UI elements

## Installation

### Prerequisites

- Python 3.8+
- Node.js 14+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install Python dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:

   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:3000`

## Usage

1. **For Students**:

   - Select the "Student" view from the navigation
   - Enter your programming error in the input field
   - Receive instant explanations, hints, and code examples

2. **For Teachers**:
   - Select the "Teacher" view from the navigation
   - View analytics on common errors
   - Add new error patterns to the database
   - Monitor student learning patterns

## API Documentation

The backend provides the following REST API endpoints:

### GET /

Returns a welcome message confirming the API is running.

### POST /explain

Explains a given error message.

**Request Body:**

```json
{
  "error": "IndexError"
}
```

**Response:**

```json
{
  "error_type": "IndexError",
  "explanation": "You tried to access a list index that doesn't exist.",
  "hint": "Ensure your index is less than the list length (len(list)).",
  "example": "for i in range(len(my_list)): print(my_list[i])",
  "corrected": false
}
```

### GET /errors

Returns all errors in the database.

### GET /analytics

Returns analytics on the most common errors.

**Response:**

```json
{
  "common_errors": [
    {
      "pattern": "IndexError",
      "count": 12
    }
  ]
}
```

### GET /missing_errors

Returns errors that were queried but not found in the database.

### POST /add_error

Adds a new error pattern to the database.

**Request Body:**

```json
{
  "pattern": "NewError",
  "language": "Python",
  "explanation": "Description of the error",
  "hint": "How to fix it",
  "example": "Code example"
}
```

## Project Structure

```
error-explainer/
├── backend/
│   ├── main.py          # FastAPI application
│   ├── errors.json      # Error database
│   ├── requirements.txt # Python dependencies
│   └── error_log.json   # Error logging (if applicable)
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentView.js
│   │   │   ├── TeacherDashboard.js
│   │   │   └── Navbar.js
│   │   ├── contexts/
│   │   │   └── ThemeContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Contributing

We welcome contributions to improve the Error Explainer platform!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

### Adding New Errors

To add support for new error types:

- Use the Teacher Dashboard in the application
- Or directly edit the `backend/errors.json` file
- Follow the existing JSON structure with pattern, language, explanation, hint, and example

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions:

- Check the API documentation above
- Review the error database in `backend/errors.json`
- Ensure both backend and frontend servers are running

## Future Enhancements

- Support for additional programming languages
- Machine learning-powered error suggestions
- Integration with popular IDEs
- User authentication and personalized learning paths
- Mobile application development
