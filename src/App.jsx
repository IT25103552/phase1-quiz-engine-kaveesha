import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QuizProvider } from './context/QuizContext.jsx';

import MainLayout from './layouts/MainLayout.jsx';
import HomeSetup from './pages/Home.jsx';
import Quiz from './pages/Quiz.jsx';
import Results from './pages/Results.jsx';
import QuestionReview from './pages/Review.jsx';

function NotFound() {
  return (
    <section className="empty-state">
      <h1>Page not found.</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a className="primary-button" href="/">
        Back to home
      </a>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <QuizProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomeSetup />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/results" element={<Results />} />
            <Route path="/review/:questionId" element={<QuestionReview />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </QuizProvider>
    </BrowserRouter>
  );
}

export default App;