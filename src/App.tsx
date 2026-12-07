import { Footer } from "@/components/footer";
import { Greetings } from "@/components/greetings";
import { Portfolio } from "@/components/portfolio";

function App() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to projects
      </a>
      <header className="site-header" id="top">
        <div className="wrap header-inner">
          <a
            className="wordmark"
            href="#top"
            aria-label="François Rejeté, home"
          >
            <span aria-hidden="true">/</span> w00kie
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#contact">Find me</a>
          </nav>
        </div>
      </header>
      <main>
        <Greetings />
        <Portfolio />
      </main>
      <Footer />
    </>
  );
}

export default App;
