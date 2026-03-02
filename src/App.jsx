import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";

export default function App() {
  return (
    <div className="app-shell">
      <div className="container py-4 py-md-5">
        <Header />

        <main className="row justify-content-center">
          <section className="col-12 col-lg-9">
            <div className="panel card border-0 shadow-lg p-3 p-md-4 mb-4 reveal-up">
              <TodoForm />
            </div>

            <div className="panel card border-0 shadow-lg p-3 p-md-4 reveal-up" style={{ animationDelay: "120ms" }}>
              <TodoList />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
