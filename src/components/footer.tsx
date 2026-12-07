const links = [
  ["GitHub", "https://github.com/w00kie"],
  ["LinkedIn", "https://linkedin.com/in/frejete"],
  ["Blog", "https://w00kie.com"],
  ["X", "https://x.com/w00kie"],
  ["Instagram", "https://instagram.com/w00kie"],
];

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap footer-inner">
        <div>
          <h2>
            Find me online<span>.</span>
          </h2>
          <ul>
            {links.map(([name, href]) => (
              <li key={name}>
                <a href={href}>
                  {name} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a className="back-top" href="#top" aria-label="Back to top">
          ↑
        </a>
      </div>
    </footer>
  );
}
