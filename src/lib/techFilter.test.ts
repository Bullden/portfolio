import { describe, expect, it } from "vitest";
import type { Experience } from "@/types/content";
import { collectTechs, countByTech, usesTech } from "./techFilter";

function job(stack: string[]): Experience {
  return { company: "x", role: "x", period: "x", product: "x", highlights: [], stack };
}

const jobs = [job(["React", "Node.js"]), job(["React"]), job(["Vue.js"])];

describe("techFilter", () => {
  it("everything matches when there is no filter", () => {
    expect(usesTech(jobs[2], null)).toBe(true);
    expect(countByTech(jobs, null)).toBe(3);
  });

  it("counts jobs with the tech", () => {
    expect(countByTech(jobs, "React")).toBe(2);
    expect(countByTech(jobs, "Angular")).toBe(0);
  });

  it("collects unique techs", () => {
    expect([...collectTechs(jobs)].sort()).toEqual(["Node.js", "React", "Vue.js"]);
  });
});
