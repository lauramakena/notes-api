#  📝 Notes API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Postman](https://img.shields.io/badge/Tested%20With-Postman-orange?style=for-the-badge&logo=postman)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## 📘 Project Description
This is a simple **RESTful Notes API** built using **Node.js** and **Express.js**.  
It allows users to:
- 🆕 Create a new note  
- 📖 View all notes  
- 🔍 View a specific note by ID  
- ✏️ Update a note by ID  
- ❌ Delete a note by ID  

All notes are stored temporarily in an in-memory array — no database required.

---

## 🚀 How to Run the Server

### 1️⃣ Install dependencies
```bash
npm install
2️⃣ Start the server
bash
Copy code
node server.js
3️⃣ Open in your browser or Postman
arduino
Copy code
http://localhost:3000
🧠 API Endpoints
Method	Endpoint	Description
GET	/notes	Get all notes
GET	/notes/:id	Get a specific note
POST	/notes	Create a new note
PUT	/notes/:id	Update a note
DELETE	/notes/:id	Delete a note

🧪 Postman Testing
Screenshots of successful Postman tests are located in the screenshots/ folder:

File Name	Description
post.png	Create a note
get.png	Get all notes
getbyid.png	Get a specific note
put.png	Update a note
delete.png	Delete a note

Each request returns a valid JSON response and a 200 OK status.

✨ Bonus Feature
✅ Input validation: a note must contain both a title and content, otherwise the server returns:

json
Copy code
{
  "error": "Both title and content are required."
}
🛠️ Built With
Node.js

Express.js

Postman

