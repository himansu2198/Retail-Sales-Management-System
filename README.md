1. Overview

This Retail Sales Dashboard is a full-stack web application that allows users to search, filter, sort, and analyze customer transaction records. The dataset is served from a backend API and displayed in a responsive and interactive frontend UI. Users can apply multiple filters such as age, gender, region, product category, and more, along with pagination for large datasets.

2. Tech Stack

Frontend: React.js, Tailwind CSS

Backend: Node.js, Express.js

Data Source: CSV loaded into memory and normalized

API Communication: REST with JSON

State & Effects: React Hooks (useState, useEffect)

3. Search Implementation Summary

Text search supports:

Customer name

Phone number

Transaction ID (optional)

Search value is passed to the backend as a query parameter

The backend performs substring matching on normalized fields

Search uses controlled state + triggers fresh API fetch on change

Each search resets pagination to page = 1

4. Filter Implementation Summary

Filters implemented include:

Region

Gender

Payment Method

Age Range

Product Category

Tags

Date Range

Filtering behavior:

Page resets to 1 on any change

Backend applies strict AND logic (multiple filters must match)

Filter UI supports:

Multi-select: regions, genders, payments, categories, tags

Numeric range: age min/max

Date range: from/to

5. Sorting Implementation Summary

Sorting is implemented using:

sortBy   → date, quantity, category, amount, customer name
sortOrder → asc or desc


Frontend passes sort value encoded as:

date_desc
date_asc
quantity_desc
customerName_asc


Backend:

Sorts on normalized values BEFORE pagination

Ensures page ordering stays correct on all filters and searches

6. Pagination Implementation Summary

Backend supports:

page
pageSize


How pagination works:

After filtering + sorting:

total = count of filtered items

slice using:

start = (page - 1) * pageSize
end   = start + pageSize


Response:

{
  "data": [...],
  "total": number,
  "page": number,
  "pageSize": number
}


Frontend pagination UI:

Jump to specific pages

Previous / Next navigation

Shows current page + total pages

Only fetches the current page from backend

7. Setup Instructions
Backend
cd backend
npm install
npm start


Runs at:

http://localhost:5000

Frontend
cd frontend
npm install
npm start


Runs at:

http://localhost:5173