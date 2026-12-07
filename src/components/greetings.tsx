export function Greetings() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="hero-art" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-location">
            <span aria-hidden="true" /> Tokyo, Japan
          </p>
          <h1 id="name">
            François
            <br />
            Rejeté<span>.</span>
          </h1>
          <p className="intro">
            I’m a French software engineer based in Tokyo since 2005. I build
            tools for problems I keep running into.
          </p>
          <a className="work-link" href="#work">
            Explore my work <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="hero-caption" lang="ja">
          ルッジュテ フランソワ
        </p>
      </div>
    </section>
  );
}
