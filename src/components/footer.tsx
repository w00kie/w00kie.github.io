import Github from "@/assets/github.svg?react";
import Instagram from "@/assets/instagram.svg?react";
import Linkedin from "@/assets/linkedin.svg?react";
import X from "@/assets/x.svg?react";

const links = [
  ["GitHub", "https://github.com/w00kie", Github],
  ["LinkedIn", "https://linkedin.com/in/frejete", Linkedin],
  ["Blog", "https://w00kie.com"],
  ["X", "https://x.com/w00kie", X],
  ["Instagram", "https://instagram.com/w00kie", Instagram],
] as const;

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap footer-inner">
        <div>
          <h2>
            Find me online<span>.</span>
          </h2>
          <ul>
            {links.map(([name, href, Icon]) => (
              <li key={name}>
                <a href={href}>
                  {name}
                  {Icon ? (
                    <Icon aria-hidden="true" />
                  ) : (
                    <span aria-hidden="true">↗</span>
                  )}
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
