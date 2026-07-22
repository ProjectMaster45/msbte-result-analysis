# 🎓 AI-Powered MSBTE Result Analytics & Performance Tracking System

## 📖 Overview

AI-Powered MSBTE Result Analytics & Performance Tracking System is a full-stack web application that automatically extracts data from MSBTE result PDFs/images, stores structured academic records, and provides analytics and AI-powered insights for students and HODs.

The system combines OCR, Machine Learning, FastAPI, React, and Supabase to automate result processing and performance analysis.

---

# ✨ Features

## Student Portal

- Student Registration
- HOD Approval Workflow
- Secure Login
- Upload MSBTE Result
- Automatic Result Extraction
- Manual Correction (if required)
- Semester-wise Results
- Subject-wise Performance
- SGPA & Percentage Trends
- Notifications
- Profile Management

---

## HOD Portal

- Student Approval
- Student Management
- Result Management
- Analytics Dashboard
- Theory Marks Analysis
- UT Marks Analysis
- Practical Analysis
- Search & Filters
- Reports (PDF / Excel / CSV)
- Audit Logs

---

## AI Features

- OCR using PaddleOCR
- PDF Parsing
- Enrollment Verification
- AI Validation
- Performance Prediction
- Academic Risk Prediction
- Strong/Weak Subject Analysis
- Trend Detection

---

# 🛠 Technology Stack

## Frontend

- React
- Vite
- Tailwind CSS
- shadcn/ui
- Recharts

## Backend

- FastAPI
- Python

## Database

- Supabase PostgreSQL
- Supabase Storage

## AI / ML

- PaddleOCR
- PyMuPDF
- pdfplumber
- scikit-learn
- Random Forest
- XGBoost
- Pandas
- NumPy

---

# 📂 Project Structure

```
msbte-result-analysis/
│
├── frontend/
├── backend/
├── ai-ml/
├── database/
├── docs/
├── tests/
├── .gitignore
└── README.md
```

---

# 🚀 Setup

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/msbte-result-analysis.git
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

---

# 👥 Team

| Role | Responsibility |
|------|----------------|
| Member 1 | Frontend & UI/UX |
| Member 2 | Backend & Database |
| Member 3 | AI/ML & OCR |

---

# 📌 Status

🚧 Under Development

---

# 📄 License

Educational Project




# AI-Powered MSBTE Result Analytics & Performance Tracking System

## Project Overview

The AI-Powered MSBTE Result Analytics & Performance Tracking System is a full-stack web application designed to automate the extraction, storage, analysis, and visualization of MSBTE student result data.

Students can upload their official MSBTE result PDFs or images. The system extracts academic information using OCR and PDF parsing, validates the extracted data, stores it in a centralized database, and displays semester-wise and subject-wise analytics.

The HOD can approve student registrations, manage results, analyze class performance, identify toppers and at-risk students, and export reports.

---

## Main Features

### Student Portal

- Student registration
- HOD approval workflow
- Secure login
- Upload MSBTE result PDF or image
- Automatic result extraction
- Enrollment number verification
- Manual correction before saving
- Semester-wise result history
- Subject-wise marks analysis
- Theory, UT, practical, oral, and total marks
- SGPA and percentage trend charts
- Notifications
- Profile management
- Responsive design
- Dark mode

### HOD Portal

- HOD login
- Approve or reject student registrations
- Search students by name, seat number, or enrollment number
- View and manage uploaded results
- Reprocess OCR
- Manual result correction
- Semester-wise analytics
- Subject-wise analytics
- Theory marks analysis
- UT marks analysis
- Practical marks analysis
- Pass, fail, and ATKT analysis
- Topper and weak student identification
- Export reports in PDF, Excel, and CSV
- Audit logs

### AI and Machine Learning

- PaddleOCR for scanned results
- PyMuPDF and pdfplumber for digital PDFs
- Rule-based MSBTE result parser
- AI validation of extracted data
- Enrollment verification
- Random Forest performance prediction
- XGBoost academic risk prediction
- Strong and weak subject analysis
- Performance trend detection
- Semester 6 performance prediction using Semester 1 to Semester 5 data

---

## Technology Stack

### Frontend

- React
- Vite
- Tailwind CSS
- shadcn/ui
- Recharts
- Framer Motion

### Backend

- FastAPI
- Python
- JWT Authentication

### Database and Storage

- Supabase PostgreSQL
- Supabase Storage

### OCR and PDF Processing

- PaddleOCR
- PyMuPDF
- pdfplumber

### Machine Learning

- scikit-learn
- Random Forest
- XGBoost
- Pandas
- NumPy
- joblib

---

## Project Structure

```text
msbte-result-analysis/
│
├── frontend/
├── backend/
├── ai-ml/
│   ├── ocr/
│   ├── models/
│   ├── training/
│   └── datasets/
├── database/
│   ├── schema/
│   ├── migrations/
│   └── seed/
├── docs/
│   ├── SRS/
│   ├── diagrams/
│   ├── api/
│   └── reports/
├── tests/
├── .gitignore
├── README.md
└── CONTRIBUTING.md