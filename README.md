# LinkShort-week-3
LinkShort – Week 3

Project Overview

LinkShort is a URL Shortener application that converts long URLs into short links. Week 3 focuses on storing links permanently using SQLite, tracking clicks, and displaying link statistics through a dashboard.

Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3
- HTML
- CSS
- JavaScript
- Thunder Client

Week 3 Features

1. SQLite Database Integration

- Connected the application to SQLite.
- Created the "links" table.
- Stored shortened links in the database.
- Saved link information permanently.

2. CRUD Operations Using SQLite

- Create a new short link.
- Retrieve all links.
- Retrieve one link by code.
- Update an existing link.
- Delete a link.

3. Click Tracking

- Count the number of clicks for each short link.
- Update the click count when a link is visited.
- Store the last-clicked timestamp.

4. Statistics API

- Retrieve statistics for an individual link.
- Display the short code.
- Display the original URL.
- Display the total clicks.
- Display creation and last-clicked dates.

API Endpoint:
"GET /api/links/:code/stats"

5. Popular Links

- Sort links based on click counts.
- Display popular links on the dashboard.

API Endpoint:
"GET /api/links?sort=popular"

6. Dashboard

Created a separate dashboard page to display:

- Total Links
- Total Clicks
- Popular Links
- Recent Links

7. Error Handling

- Added centralized error-handling middleware.
- Return an appropriate error response for server errors.

Database Structure

Table Name: "links"

Column| Description
code| Short link code
url| Original URL
clicks| Total clicks
created_at| Link creation date
last_clicked| Last click date

Project Structure

LinkShort/
│
├── public/
│   ├── dashboard.html
│   ├── dashboard.css
│   ├── dashboard.js
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── routes/
│   └── links.js
│
├── db.js
├── links.db
├── server.js
├── package.json
└── README.md

How to Run the Project

1. Open the project in VS Code.
2. Open the terminal.
3. Install dependencies:

npm install

4. Start the server:

node server.js

5. Open the application:

"http://localhost:3000"

6. Open the dashboard:

"http://localhost:3000/dashboard.html"

Testing

Test the following using Thunder Client:

- [x] Create short link
- [x] Get all links
- [x] Get one link
- [x] Update link
- [x] Delete link
- [x] Custom alias
- [x] Duplicate alias validation
- [x] Invalid URL validation
- [x] SQLite database connection
- [x] Click tracking
- [x] Statistics API
- [x] Popular links API
- [x] Dashboard display

Week 3 Outcome

Successfully integrated SQLite database storage, click tracking, link statistics, popular links sorting, and a separate dashboard into the LinkShort application.

Developer

SANJAY S