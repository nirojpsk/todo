import { useTodo } from '../context/TodoContext';

export function Header() {
  const { todos } = useTodo();

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="hero card border-0 shadow-lg mb-4 reveal-up">
      <div className="card-body p-4 p-md-5 text-center">
        <div className="logo-wrap mb-3">
          <button type="button" className="logo-btn" onClick={handleLogoClick} aria-label="Scroll to top">
            <span className="logo-ring">
              <img src="/logo.png" alt="Todo app logo" className="logo-img" />
            </span>
          </button>
        </div>
        <p className="text-uppercase tracking text-secondary mb-2">Planner</p>
        <h1 className="display-6 fw-bold mb-3">Todo Journal</h1>
        <div className="d-inline-flex align-items-center gap-2 badge rounded-pill count-badge px-3 py-2">
          <span className="small text-uppercase">Total Tasks</span>
          <span className="fw-bold">{todos.length}</span>
        </div>
      </div>
    </header>
  );
}
