import { Section } from "@/components/molecules/Section";

const Highlight = ({ children }: { children: string }) => (
  <span className="text-fg">{children}</span>
);

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 leading-relaxed text-muted">
        <p>
          I&apos;m a full-stack engineer who leans frontend. For the last{" "}
          <Highlight>6+ years</Highlight> I&apos;ve been building production{" "}
          <Highlight>React</Highlight> and <Highlight>Next.js</Highlight> apps, plus the
          Node.js services that sit behind them.
        </p>
        <p>
          Right now I&apos;m at <Highlight>Rezet</Highlight>, a B2C AI content platform. I
          work across the whole stack there, from backend APIs to the landing pages and
          funnels that bring users in. I also own the experimentation setup, so the growth
          team can launch an A/B test without waiting on me, and the analytics that tell us
          if it actually moved anything.
        </p>
        <p>
          Before that I spent a bit over two years at{" "}
          <Highlight>Vienna Insurance Group</Highlight>. We moved the platform to server
          rendering, split it into micro-frontends so modules could ship on their own, and
          released it to iOS and Android from the same codebase.
        </p>
        <p>
          I care about code the next person can read without a guide, interfaces that feel
          fast, and knowing whether what we shipped worked. Lately I spend a lot of time with{" "}
          <Highlight>Claude Code</Highlight>, MCP servers and LLM APIs.
        </p>
      </div>
    </Section>
  );
}
