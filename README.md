# Notes Management REST API

A fully-featured RESTful API for managing notes built from scratch using **Node.js**, **Express**, and **MongoDB**. This project focuses on clean architecture (MVC), data validation, and advanced routing capabilities including filtering, pagination, and sorting.

## 🚀 Features

- **Robust CRUD Operations:** Create, Read, Update (Partial & Full), and Delete notes.
- **Bulk Operations:** Create and delete multiple notes simultaneously.
- **Advanced Querying:** Filter notes by category, pinned status, and custom date ranges.
- **Pagination:** Retrieve datasets in manageable chunks with total counts and page metadata.
- **Sorting:** Dynamically sort results (ascending/descending) by title, creation date, or category.
- **MVC Architecture:** Clean separation of concerns (Models, Views/Routes, Controllers).

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for routing and middleware
- **MongoDB & Mongoose** - NoSQL Database and Object Data Modeling (ODM)
- **Dotenv** - Environment variable management

## 📦 Getting Started

### Prerequisites
- Node.js installed on your local machine
- MongoDB instance (local or MongoDB Atlas)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AnshuShee/Node.js-Assign-02.git
   cd Node.js-Assign-02
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Rename `.env.example` to `.env` and add your MongoDB URI:
   ```env
   MONGO_URI=your_mongodb_connection_string_here
   PORT=5000
   ```

4. **Run the server:**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

## 🛤️ API Endpoints

### 1. Standard CRUD
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/notes` | Create a single note |
| `POST` | `/api/notes/bulk` | Create multiple notes at once |
| `GET` | `/api/notes` | Fetch all notes |
| `GET` | `/api/notes/:id` | Fetch a single note by ID |
| `PUT` | `/api/notes/:id` | Fully replace a note by ID |
| `PATCH` | `/api/notes/:id` | Partially update a note by ID |
| `DELETE` | `/api/notes/:id` | Delete a single note by ID |
| `DELETE` | `/api/notes/bulk` | Delete multiple notes using an array of IDs |

### 2. Route Parameters
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/notes/category/:category` | Get all notes for a specific category |
| `GET` | `/api/notes/status/:isPinned` | Get notes based on pinned status (`true`/`false`) |
| `GET` | `/api/notes/:id/summary` | Get note summary (excludes content field) |

### 3. Query Parameters (Filtering)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/notes/filter` | General filter using `?category=...` or `?isPinned=...` |
| `GET` | `/api/notes/filter/pinned` | Fetch pinned notes (supports `?category=...` query) |
| `GET` | `/api/notes/filter/category` | Filter by category using query `?name=...` |
| `GET` | `/api/notes/filter/date-range` | Filter by date using `?from=YYYY-MM-DD&to=YYYY-MM-DD` |

### 4. Pagination & Sorting
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/notes/paginate` | Paginate notes using `?page=1&limit=10` |
| `GET` | `/api/notes/paginate/category/:category` | Paginate notes within a specific category |
| `GET` | `/api/notes/sort` | Sort notes using `?sortBy=title&order=asc` |
| `GET` | `/api/notes/sort/pinned` | Sort pinned notes only |

## 🗄️ Database Schema

```javascript
{
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, enum: ["work", "personal", "study"], default: "personal" },
  isPinned: { type: Boolean, default: false }
}
// Note: Timestamps (createdAt, updatedAt) are automatically generated.
```

## 📝 License
This project is open-source and available under the ISC License.
