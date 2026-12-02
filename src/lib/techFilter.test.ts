import { describe, expect, it } from "vitest";
import type { Experience } from "@/types/content";
import { getAllTechs, countJobsWithTech } from "./techFilter";

function job(stack: string[]): Experience {
  return { company: "x", role: "x", period: "x", product: "x", highlights: [], stack };
}

const jobs = [job(["React", "Node.js"]), job(["React"]), job(["Vue.js"])];

describe("techFilter", () => {
  it("counts jobs with the tech", () => {
    expect(countJobsWithTech(jobs, "React")).toBe(2);
    expect(countJobsWithTech(jobs, "Angular")).toBe(0);
  });

  it("collects unique techs", () => {
    expect([...getAllTechs(jobs)].sort()).toEqual(["Node.js", "React", "Vue.js"]);
  });
});
