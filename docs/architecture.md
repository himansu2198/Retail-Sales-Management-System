1. Backend Architecture

Built using Node.js + Express.js

A single CSV file sales_data.csv is:

Loaded into memory at server startup

Normalized to common fields (age, gender, category, region, finalAmount, etc.)

API exposes a single primary endpoint:

GET /api/transactions


with parameters:

page, pageSize, search, regions, genders,
paymentMethods, categories, tags,
ageMin, ageMax, dateFrom, dateTo,
sortBy, sortOrder

Backend data pipeline

Begin with full dataset (in-memory array)

Apply all filter conditions using AND evaluation

Apply sorting on normalized data

Compute total = filtered length

Slice window based on pagination

Send JSON response to frontend

2. Frontend Architecture

Built using React.js

Main UI Components:

Filters Panel (multi-select + range selectors)

TransactionsTable (data visualization)

Pagination

SortDropdown

SearchBar

Application State:

React state tracks:
search, sort, regions, genders, payments, categories, tags, ageRange, dateRange, page, total

Every state change triggers a fresh API fetch via useEffect, guaranteeing UI accuracy.

3. Data Flow
User Action → React State Change → useEffect →
 API call → Express filtering + sorting → JSON →
 Frontend Renders Table + Pagination


All filtering + sorting is done server-side to support large datasets efficiently.

Frontend only renders current page.

4. Folder Structure
project/
│── backend/
│   │── src/
│   │   │── index.js          (express server + API)
│   │   │── services/
│   │   │   └── transactionService.js
│   │   └── data/
│   │       └── sales_data.csv
│   └── package.json

│── frontend/
│   │── src/
│   │   │── App.jsx
│   │   │── components/
│   │   │   │── Filters.jsx
│   │   │   │── TransactionsTable.jsx
│   │   │   │── Pagination.jsx
│   │   │   │── SortDropdown.jsx
│   │   │   └── services/api.js
│   └── package.json

│── docs/
│   └── architecture.md

└── README.md

5. Module Responsibilities
Backend

Load data

Apply filters, sorting, and pagination

Expose REST API

Frontend

Display data

Search, filter, sort, paginate

Manage state and trigger API fetch

Render responsive UI