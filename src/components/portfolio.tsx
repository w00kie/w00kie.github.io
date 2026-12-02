import Github from "@/assets/github.svg?react";

function ProjectLink({
  href,
  name,
  githubLink,
}: {
  href: string;
  name: string;
  githubLink?: string;
}) {
  return (
    <h3 className="inline-flex items-center text-xl font-semibold tracking-tight">
      <a
        href={href}
        className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent hover:underline"
      >
        {name}
      </a>{" "}
      {githubLink && (
        <a href={githubLink} className="inline-block">
          <Github className="mx-2 w-5 h-5 fill-current text-purple-300" />
        </a>
      )}
    </h3>
  );
}

export function Portfolio() {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold tracking-tight">
        Some of the things I made:
      </h2>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <ProjectLink href="https://rsu.japanfinance.tools" name="RSU Buddy" />
          <p className="text-muted-foreground">
            A tool for tracking RSU vests, employee stock purchases, dividends,
            and stock sales for tax season in Japan. It summarizes your income
            and realized gains in yen by year to help you prepare your tax
            return.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <ProjectLink
            href="https://www.npmjs.com/package/kagishi-cli"
            name="Kagishi"
            githubLink="https://github.com/w00kie/kagishi"
          />
          <p className="text-muted-foreground">
            An open-source Bun CLI for generating structured API tokens in the
            style of Stripe, Clerk, and OpenAI keys. It produces prefix-based,
            shell-safe secrets such as <code>sk_live_...</code> and{" "}
            <code>whsec_live_...</code>, with sensible production defaults and a
            guided interactive wizard.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <ProjectLink
            href="https://offsitebudget.com"
            name="OffsiteBudget.com"
          />
          <p className="text-muted-foreground">
            A tool for planning and comparing budgets for company offsites and
            workshops. Instead of juggling multiple spreadsheets to estimate
            flights, hotels, and per-diems for distributed teams, it lets you
            model different locations and scenarios in minutes. I built it after
            repeatedly running into the same messy Excel process when planning
            team gatherings.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <ProjectLink href="https://bragjournal.ai" name="BragJournal.ai" />
          <p className="text-muted-foreground">
            A simple tool that helps people keep track of their professional
            achievements over time. Users can quickly capture small wins
            throughout the week and the app turns them into structured summaries
            that are useful for performance reviews, promotions, or updating a
            résumé. The goal is to make it effortless to remember the impact of
            your work.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <ProjectLink
            href="https://japanfinance.tools"
            name="Japanese Inheritance Tax Calculator"
            githubLink="https://github.com/w00kie/jpn-inheritance-tax"
          />
          <p className="text-muted-foreground">
            A simple Japanese Inheritance Tax Calculator. It is meant to cover
            the case of a foreigner in Japan receiving an inheritance from
            abroad with all other heirs outside of Japan.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <ProjectLink href="https://epicforge.app" name="EpicForge.app" />
          <p className="text-muted-foreground">
            A SaaS tool for Jira power users to quickly clone issue based on
            their own templates. It automates repetitive tasks, simplifies
            project management, and streamlines workflows for recurring
            projects.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <ProjectLink href="https://stellarid.io" name="StellarID.io" />
          <p className="text-muted-foreground">
            A SaaS tool which lets you quickly setup federated Stellar addresses
            for your domain name without the need to install anything.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <ProjectLink
            href="https://sunset.rejete.com"
            name="Sunsetter"
            githubLink="https://github.com/w00kie/sunsetter"
          />
          <p className="text-muted-foreground">
            A python web app running on Cloudflare workers that can calculate,
            given a point of view and a point of interest (selected on a map) on
            which day of the year the sun will rise or set in this direction.
          </p>
        </div>
      </div>
    </section>
  );
}
