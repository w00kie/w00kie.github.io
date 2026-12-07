const featured = [
  {
    name: "RSU Buddy",
    type: "Japan finance",
    href: "https://rsu.japanfinance.tools",
    description:
      "Track RSU vests, employee stock purchases, dividends, and sales. See your income and realized gains in yen for each Japanese tax year.",
    image: {
      src: "/work/rsu-buddy.webp",
      alt: "RSU Buddy dashboard with an annual summary of income and gains in yen",
    },
    style: "rsu",
  },
  {
    name: "OffsiteBudget",
    type: "Team planning",
    href: "https://offsitebudget.com",
    description:
      "Compare destinations for a team offsite, with flights, hotels, and per diems in one budget. I built it after one too many rounds of offsite planning in Excel.",
    image: {
      src: "/work/offsite.webp",
      alt: "OffsiteBudget comparing travel estimates across destinations",
    },
    style: "offsite",
  },
  {
    name: "Sunsetter",
    type: "Sun planning",
    href: "https://sunset.rejete.com",
    source: "https://github.com/w00kie/sunsetter",
    description:
      "Pick two points on a map to find when the sun rises or sets in that direction.",
    image: {
      src: "/work/sunsetter.webp",
      alt: "Sunsetter map with a line from the viewpoint to the horizon and matching sun alignment dates",
    },
    style: "sunsetter",
  },
  {
    name: "Japanese Inheritance Tax Calculator",
    type: "Japan finance",
    href: "https://japanfinance.tools",
    source: "https://github.com/w00kie/jpn-inheritance-tax",
    description:
      "Estimate Japanese inheritance tax for a cross-border inheritance when the other heirs live overseas.",
    image: {
      src: "/work/inheritance-tax.webp",
      alt: "Japanese Inheritance Tax Calculator with an estate and heir scenario",
    },
    style: "inheritance",
  },
  {
    name: "BragJournal",
    type: "Career tools",
    href: "https://bragjournal.ai",
    description:
      "Save wins and feedback as they happen, then turn them into a draft for your next performance review.",
    image: {
      src: "/work/bragjournal.webp",
      alt: "BragJournal dashboard with achievements and review documents",
    },
    style: "brag",
  },
  {
    name: "Kagishi",
    type: "Open-source CLI",
    href: "https://www.npmjs.com/package/kagishi-cli",
    source: "https://github.com/w00kie/kagishi",
    description:
      "Generate structured, shell-safe API tokens from a Bun CLI, with a guided wizard and recognizable prefixes.",
    style: "kagishi",
  },
];

const more = [
  {
    name: "Epic Forge",
    status: "Shut down",
    description:
      "Create sets of Jira issues from reusable templates and export them as CSV.",
  },
  {
    name: "StellarID",
    href: "https://stellarid.io",
    description: "Set up federated Stellar addresses on your own domain.",
  },
];

export function Portfolio() {
  return (
    <div className="wrap portfolio">
      <section id="work" aria-labelledby="work-heading">
        <div className="section-heading">
          <h2 id="work-heading">
            Selected work<span>.</span>
          </h2>
        </div>
        <div className="features">
          {featured.map((project) => (
            <article className="feature" key={project.name}>
              <a
                className={`project-visual ${project.style}`}
                href={project.href}
                aria-label={`Open ${project.name}`}
              >
                {project.image ? (
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="terminal" aria-hidden="true">
                    <div className="terminal-bar">
                      <i />
                      <i />
                      <i />
                      <span>kagishi</span>
                    </div>
                    <div className="terminal-body">
                      <p>
                        <b>$</b> bunx kagishi-cli
                      </p>
                      <p className="terminal-comment">
                        # Example token formats
                      </p>
                      <p>
                        sk_live_<span>••••••••••••••••</span>
                      </p>
                      <p>
                        whsec_live_<span>•••••••••••••</span>
                      </p>
                    </div>
                  </div>
                )}
              </a>
              <div className="project-copy">
                <p className="eyebrow">{project.type}</p>
                <h3>
                  <a href={project.href}>
                    {project.name} <span aria-hidden="true">↗</span>
                  </a>
                </h3>
                <p className="project-description">{project.description}</p>
                {project.source && (
                  <a
                    className="source-link"
                    href={project.source}
                    aria-label={`${project.name} source on GitHub`}
                  >
                    Source on GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="more" aria-labelledby="more-heading">
        <div className="section-heading">
          <h2 id="more-heading">
            More projects<span>.</span>
          </h2>
        </div>
        <ul>
          {more.map((project) => (
            <li key={project.name}>
              <div>
                <h3>
                  {project.href ? (
                    <a href={project.href}>
                      {project.name} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p>{project.description}</p>
              </div>
              {project.status && (
                <span className="eyebrow">{project.status}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
