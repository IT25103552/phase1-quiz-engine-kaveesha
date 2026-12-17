import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories, difficulties } from '../data/categories.js';
import { useQuiz } from '../context/useQuiz.js';

export default function HomeSetup() {
  const navigate = useNavigate();
  const { beginSession } = useQuiz();
  const [form, setForm] = useState({ name: '', email: '', categoryId: '9', difficulty: 'any' });
  const [submitted, setSubmitted] = useState(false);
  const nameIsValid = form.name.trim().length > 0;
  const emailIsValid = form.email.trim().includes('@');
  const formIsValid = nameIsValid && emailIsValid;

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (!formIsValid) return;
    const category = categories.find((item) => String(item.id) === form.categoryId);
    beginSession({
      name: form.name.trim(),
      email: form.email.trim(),
      categoryId: Number(form.categoryId),
      categoryName: category?.name ?? 'General knowledge',
      difficulty: form.difficulty,
    });
    navigate('/quiz');
  }

  return (
    <section className="home-page">
      <div className="home-copy">
        <div className="eyebrow"><span className="eyebrow-rule" /> YOUR NEXT TEN MINUTES, WELL SPENT</div>
        <h1>A little focus<br />goes a <span className="headline-accent">long way.</span></h1>
        <p className="home-description">Settle in for a quick knowledge check. Ten thoughtful questions, one timer, and all the room you need to think.</p>
        <div className="home-facts" aria-label="Quiz details">
          <span><b>10</b> QUESTIONS</span><i />
          <span><b>12</b> MINUTES</span><i />
          <span><b>50%</b> TO PASS</span>
        </div>
        <div className="focus-card">
          <div className="focus-card-top"><span className="focus-label">A GOOD PLACE TO START</span><span className="focus-spark">✳</span></div>
          <div className="focus-graphic" aria-hidden="true"><span className="graphic-orbit orbit-one" /><span className="graphic-orbit orbit-two" /><span className="graphic-sun" /><span className="graphic-dot dot-one" /><span className="graphic-dot dot-two" /></div>
          <p>Make a little space for<br /><strong>what you already know.</strong></p>
          <span className="focus-index">01 — 03</span>
        </div>
      </div>

      <div className="setup-card">
        <div className="setup-heading">
          <span className="step-label"><span>01</span> / SET YOUR SESSION</span>
          <h2>Let’s get to know you.</h2>
          <p>Your name keeps your results personal. Everything else is just a starting point.</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <label className="field-label" htmlFor="candidate-name">FULL NAME</label>
            <input
              id="candidate-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Alex Morgan"
              value={form.name}
              onChange={updateForm}
              aria-invalid={submitted && !nameIsValid}
              aria-describedby={submitted && !nameIsValid ? 'name-error' : undefined}
            />
            {submitted && !nameIsValid && <span className="field-error" id="name-error">Please add your name to continue.</span>}
          </div>
          <div className="field-row">
            <label className="field-label" htmlFor="candidate-email">EMAIL ADDRESS</label>
            <input
              id="candidate-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={updateForm}
              aria-invalid={submitted && !emailIsValid}
              aria-describedby={submitted && !emailIsValid ? 'email-error' : undefined}
            />
            {submitted && !emailIsValid && <span className="field-error" id="email-error">Use an email address that includes @.</span>}
          </div>
          <div className="field-row field-row-select">
            <label className="field-label" htmlFor="category">QUIZ CATEGORY</label>
            <div className="select-shell"><select id="category" name="categoryId" value={form.categoryId} onChange={updateForm}>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select><span className="select-chevron" aria-hidden="true">⌄</span></div>
          </div>
          <fieldset className="difficulty-fieldset">
            <legend className="field-label">PICK YOUR PACE</legend>
            <div className="difficulty-options">
              {difficulties.map((level) => (
                <label key={level.id} className={`difficulty-choice${form.difficulty === level.id ? ' difficulty-active' : ''}`}>
                  <input type="radio" name="difficulty" value={level.id} checked={form.difficulty === level.id} onChange={updateForm} />
                  <span>{level.name}</span>
                </label>
              ))}
            </div>
            <p className="difficulty-hint">{difficulties.find((item) => item.id === form.difficulty)?.description}</p>
          </fieldset>
          <button className="primary-button start-button" type="submit" disabled={!formIsValid}>
            <span>Start my quiz</span><span className="button-arrow" aria-hidden="true">↗</span>
          </button>
          <p className="form-note"><span aria-hidden="true">◉</span> Your answers stay yours until you submit.</p>
        </form>
      </div>
    </section>
  );
}