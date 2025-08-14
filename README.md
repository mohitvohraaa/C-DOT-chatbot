# RAG FastAPI Project - Department of Telecommunications Chat Assistant

A Retrieval-Augmented Generation (RAG) chatbot system built with FastAPI and React, designed to provide intelligent responses based on document knowledge for the Department of Telecommunications.

## Features

- **Intelligent Chat Interface**: Powered by Groq's Llama 3.1-8B model
- **Document Upload & Indexing**: Support for PDF, DOCX, and HTML files
- **Vector Database**: ChromaDB for efficient document retrieval
- **Session Management**: Persistent chat sessions with history
- **Modern UI**: React-based frontend with real-time chat interface
- **CORS Support**: Cross-origin resource sharing enabled

## Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **LangChain**: Framework for building LLM applications
- **ChromaDB**: Vector database for document storage
- **SQLite**: Lightweight database for session management
- **Groq**: High-performance LLM inference

### Frontend
- **React**: JavaScript library for building user interfaces
- **Axios**: HTTP client for API communication
- **Lucide React**: Icon library

## Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

## Installation

### Backend Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd rag-fastapi-project
```

2. Create and activate a virtual environment:
```bash
python -m venv venv
# On Windows
venv\Scripts\activate
# On macOS/Linux
source venv/bin/activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
Create a `.env` file in the root directory:
```env
GROQ_API_KEY=your_groq_api_key_here
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install Node.js dependencies:
```bash
npm install
```

## Running the Application

### Backend

1. Start the FastAPI server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### Frontend

1. In a new terminal, start the React development server:
```bash
cd frontend
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Chat
- **POST** `/chat` - Send a message and get AI response
  - Body: `{"question": "string", "session_id": "string", "model": "llama-3.1-8b-instant"}`

### Document Management
- **POST** `/upload-doc` - Upload and index a document
- **GET** `/list-docs` - List all indexed documents
- **POST** `/delete-doc` - Delete a document from the system

## Usage

1. **Start a Conversation**: Click the chat button on the landing page
2. **Ask Questions**: Type your questions about telecommunications services
3. **Upload Documents**: Use the API to upload relevant documents for the knowledge base
4. **Get Detailed Answers**: Ask follow-up questions for more detailed responses

## Project Structure

```
rag-fastapi-project/
├── main.py                 # FastAPI application entry point
├── langchain_utils.py      # LangChain configuration and RAG chain setup
├── chroma_utils.py         # ChromaDB operations and document processing
├── db_utils.py            # SQLite database operations
├── pydantic_models.py     # Pydantic models for API validation
├── requirements.txt       # Python dependencies
├── .env                   # Environment variables (create this)
├── .gitignore            # Git ignore rules
├── README.md             # Project documentation
├── frontend/             # React frontend application
│   ├── src/
│   │   ├── App.js        # Main React component
│   │   └── App.css       # Styles
│   ├── package.json      # Node.js dependencies
│   └── README.md         # Frontend documentation
└── chroma_db/            # ChromaDB storage (auto-generated)
```

## Environment Variables

- `GROQ_API_KEY`: Your Groq API key for LLM inference

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team.
