import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import About, {
  projectInfo,
  salonServices,
  teamMembers,
  getServiceCount,
  getTeamSize,
  getProjectTitle,
  isSalonFeatureEnabled,
} from "../src/Components/About";

import Footer from "../src/Components/Footer";

describe("About component", () => {
  it("renders the About heading", () => {
    render(<About />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent(/about velvet glow salon/i);
  });

  it("shows the project description text", () => {
    render(<About />);
    const text = screen.getByText(/booking web application/i);
    expect(text).toBeInTheDocument();
  });

  it("renders all salon services in the list", () => {
    render(<About />);
    salonServices.forEach((service) => {
      expect(screen.getByText(service)).toBeInTheDocument();
    });
  });

  it("renders all team members in the list", () => {
    render(<About />);
    teamMembers.forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });

  it("projectInfo has correct name", () => {
    expect(projectInfo.name).toBe("Velvet Glow Salon");
  });

  it("getServiceCount returns correct services count", () => {
    expect(getServiceCount()).toBe(5);
  });

  it("getTeamSize returns correct team size", () => {
    expect(getTeamSize()).toBe(2);
  });

  it("getProjectTitle returns Velvet Glow Salon", () => {
    expect(getProjectTitle()).toBe("Velvet Glow Salon");
  });

  it("isSalonFeatureEnabled works correctly", () => {
    expect(isSalonFeatureEnabled("services")).toBe(true);
    expect(isSalonFeatureEnabled("booking")).toBe(true);
    expect(isSalonFeatureEnabled("appointments")).toBe(true);
    expect(isSalonFeatureEnabled("reviews")).toBe(true);
    expect(isSalonFeatureEnabled("profile")).toBe(true);
    expect(isSalonFeatureEnabled("random feature")).toBe(false);
  });
});

describe("Footer component", () => {
  it("renders the footer element", () => {
    render(<Footer />);
    const footerElement = screen.getByRole("contentinfo");
    expect(footerElement).toBeInTheDocument();
  });

  it("shows the copyright text", () => {
    render(<Footer />);
    const text = screen.getByText(/2026 Velvet Glow Salon/i);
    expect(text).toBeInTheDocument();
  });

  it("shows the team name", () => {
    render(<Footer />);
    const text = screen.getByText(/By Salon Team/i);
    expect(text).toBeInTheDocument();
  });
});
describe("Intentional failing tests", () => {
  it("should fail because project name is wrong", () => {
    expect(projectInfo.name).toBe("Royal Beauty Salon");
  });

  it("should fail because service count is wrong", () => {
    expect(getServiceCount()).toBe(10);
  });

  it("should fail because random feature should not exist", () => {
    expect(isSalonFeatureEnabled("spa")).toBe(true);
  });
});
