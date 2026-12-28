# Complaint Tracker

A small MERN app for reporting hostel or college problems, such as a broken fan or slow internet, and following them until they are resolved.

![Complaint Tracker page](Screenshot.png)
![Complaint Tracker page](Screentshot1.png)

## Features

- Submit a complaint with a title, description and category
- See all complaints in one list
- Change the status: Open, In Progress or Resolved
- Filter complaints by status
- Delete a complaint after confirming
- Clear messages for invalid input and server errors

## Technologies

- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas with Mongoose

## Architecture

```text
React page  ->  Express API  ->  Mongoose model  ->  MongoDB Atlas
```

When a user submits the form, React checks the fields and sends a POST request. Express passes the data to the Mongoose model, which validates it and saves it in MongoDB. React then loads the list again and updates the page.

```text
complaint-tracker/
  backend/
    models/Complaint.js       fields and validation rules
    routes/complaints.js      API routes
    server.js                 starts the server and connects to MongoDB
  frontend/src/
    api.js                    calls to the backend
    App.jsx                   holds the data and connects the components
    components/
      ComplaintForm.jsx       new complaint form
      StatusFilter.jsx        status filter
      ComplaintList.jsx       list, status change and delete
```

### API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/complaints` | List complaints |
| POST | `/api/complaints` | Create a complaint |
| PATCH | `/api/complaints/:id` | Update the status |
| DELETE | `/api/complaints/:id` | Delete a complaint |

Errors are returned as `{ "message": "..." }`.

## Installation and running

You need Node.js 22.12 or newer and a MongoDB Atlas connection string.

1. Clone the repository:

   ```bash
   git clone https://github.com/Dhanvarshni-S/complaint-tracker.git
   cd complaint-tracker
   ```

2. In the `backend` folder, copy `.env.example` to a new file named `.env` and add your own MongoDB connection string.

3. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

4. In a second terminal, from the main folder, start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open `http://localhost:5173`. The backend must run on port 5000.

## Testing

I tested the app manually, using PowerShell for the API and the browser for the page.

| Test | Result |
|---|---|
| Create a complaint with only spaces in the title and description | Rejected with a validation message |
| Update a complaint without a status | Rejected with a validation message |
| Send a create request with no body | Rejected with a validation message, after a fix |
| Submit a 120-character title | Rejected with a message naming the title |
| Submit an empty form | The page asks for the missing fields |
| Create complaints and refresh the page | Complaints are still there |
| Change a status and use the filter | The correct complaints are shown |
| Delete a complaint | It is removed from the list |
| Use the page while the backend is stopped | The page says it cannot reach the server |

## Known limitations

- There is no login, so anyone using the app can update or delete any complaint.
- There are no automated tests.
- All complaints load at once, with no search or pages.
- The API address is written in `frontend/src/api.js`, so the app runs only locally for now.

## Code0 usage

I used the Code0 (CodeZero) VS Code extension to review my code, then tested its claims myself.

### 1. Reviewing the Complaint model

- **Asked:** What invalid data could still get through?
- **Code0 said:** Status was required, and direct or raw updates could skip validation.
- **I verified:** I tested a complaint with a null status. It passed, so Code0 was wrong that status was required.
- **Outcome:** I added a required rule and ran the test again. The null status was rejected.

### 2. Reviewing the API routes

- **Asked:** Which bad requests are not handled properly?
- **Code0 said:** Titles with only spaces would be saved, and a missing status would be accepted.
- **I verified:** I sent both requests. Both were rejected, so both claims were wrong. I also tested a request with no body, which Code0 had not mentioned, and it returned a 500 error.
- **Outcome:** I changed the routes to handle an empty body. The same request now returns a clear validation message.

### 3. Reviewing the frontend

- **Asked:** What could go wrong for a user in `App.jsx` and `ComplaintForm.jsx`?
- **Code0 said:** If a title that is too long reached the server, the user would see only a generic error that does not name the field.
- **I verified:** I removed the browser's length limit using Inspect and submitted a 120-character title. The page showed "Complaint validation failed: title: Title must be 100 characters or fewer". Code0 was wrong, because the message names the field and gives the limit.
- **Outcome:** No change was needed. The test also showed that the server still checks the data when the browser's limit is removed.
