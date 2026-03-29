# ICON Group of Schools

Static school management portal UI (dashboard + modules) based on provided screenshots.

## Run locally
1. Open `index.html` in a browser.
2. Or run a local server (recommended):
   - `python -m http.server 8000` (from project folder)
   - Visit `http://localhost:8000`

## SMS backend setup (Node.js + Africa's Talking)
1. Install dependencies:
   - `npm install`
2. Create `.env` in root with:
   - `AT_USERNAME=your_africas_talking_username`
   - `AT_API_KEY=your_africas_talking_api_key`
   - `AT_SENDER_ID=ICONSchool`
3. Start backend:
   - `npm start`
4. Open app at `http://localhost:3000` (served by Express) or open `index.html` directly and call backend via `http://localhost:3000/send-sms`.
5. Test SMS from portal 'Send SMS' tab.

## Deploy to GitHub Pages
1. Create repository with this project.
2. Push files to `main`.
3. In GitHub repo settings, enable GitHub Pages from `main` branch / `/` root.
4. Visit `https://<username>.github.io/<repo>`.

## Features included
- responsive premium university-style UI
- core school management CMS features (students, teachers, staff, subjects, results)
- full CRUD operations with localStorage persistence
- search and filter per entity list
- calculated totals, averages, and grades in Results
- dashboard overview metrics and settings reset
- contact form with validation and feedback
- responsive layout for mobile/tablet/desktop
- clean semantic HTML, CSS, and JS structure
- SMS integration via Node.js + Express + Africa's Talking
- automatic SMS on student register/update + results publish
- admin Send SMS dashboard panel (group, class, teachers, staff, custom numbers)
- SMS logs available in frontend and backend
- Finance module: fee payments, salary payments, balances, receipts
- Receipt generation and download/print (jsPDF)
- Finance dashboard metrics for total fees, outstanding, salaries
