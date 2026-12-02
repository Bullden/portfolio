import { describe, expect, it } from "vitest";
import { hasErrors, readContactForm, validateContact } from "./contact";

const valid = {
  name: "John Doe",
  email: "john.doe@gmail.com",
  message: "Hi, let's talk about a project",
};

describe("validateContact", () => {
  it("passes a normal message", () => {
    expect(hasErrors(validateContact(valid))).toBe(false);
  });

  it("catches every broken field at once", () => {
    const errors = validateContact({ name: "", email: "nope", message: "hi" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("rejects too long messages", () => {
    const errors = validateContact({ ...valid, message: "a".repeat(2001) });
    expect(errors.message).toBeDefined();
  });
});

describe("readContactForm", () => {
  it("trims values and handles missing fields", () => {
    const formData = new FormData();
    formData.set("name", "  John Doe  ");

    expect(readContactForm(formData)).toEqual({ name: "John Doe", email: "", message: "" });
  });
});
