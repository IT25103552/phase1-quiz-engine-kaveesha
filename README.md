# QUIZ/ROOM – Interactive Quiz Engine

An interactive, web-based quiz application developed using React for the Phase 1 Capstone Project.

QUIZ/ROOM allows candidates to take timed quizzes, select answers, track their progress, and review their results.

## Features

- Candidate registration with name and email validation.
- Quiz category and difficulty selection.
- Dynamic questions using the Open Trivia Database API.
- Offline fallback questions when the API is unavailable.
- One-question-at-a-time quiz interface.
- Previous and Next question navigation.
- Answer selection and progress tracking.
- Countdown timer with automatic submission.
- Automatic score and percentage calculation.
- Pass/fail evaluation (50% pass mark).
- Detailed answer review with explanations.
- Retake quiz functionality.
- Responsive and user-friendly interface.

## Technologies Used

- React
- JavaScript
- Vite
- React Router DOM
- React Hooks
- HTML5
- CSS3
- Open Trivia Database API
- Git and GitHub

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/kaveesha-siriwardhana/phase1-quiz-engine-kaveesha.git
```

### 2. Navigate to the project directory

```bash
cd phase1-quiz-engine-kaveesha
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production version |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview production build |

## Project Structure

```text
src/
├── components/
├── context/
├── data/
├── hooks/
├── layouts/
├── pages/
└── utils/
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Candidate onboarding |
| `/quiz` | Quiz interface |
| `/results` | Quiz results |
| `/review/:questionId` | Detailed question review |

## GitHub Repository

https://github.com/kaveesha-siriwardhana/phase1-quiz-engine-kaveesha

## Project Information

**Project:** Phase 1 Capstone – Interactive Quiz Engine  
**Application Name:** QUIZ/ROOM  
**Developer:** Kaveesha Siriwardhana  
**Student ID:** IT25103552

## Application Screenshots

### Home Page
![QUIZ/ROOM Home Page](screenshots/home.png)

### Quiz Page
![QUIZ/ROOM Quiz Page](screenshots/quiz.png)

### Results Page
![QUIZ/ROOM Results Page](screenshots/results.png)

### Question Review Page
![QUIZ/ROOM Question Review Page](screenshots/review.png)