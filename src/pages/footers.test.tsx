import { render, screen } from "@testing-library/react";
import HomePage from "./home";
import CalculatorPage from "./calculator";
import AboutPage from "./about";

// Mock wouter useParams for CalculatorPage
vi.mock("wouter", async (importOriginal) => {
  const actual = await importOriginal<typeof import("wouter")>();
  return {
    ...actual,
    useParams: () => ({ slug: "fixed-deposit" }),
  };
});

describe("App Page Footers", () => {
  const sponsorUrl = "https://buymeacoffee.com/salauddin.n";
  const githubUrl = "https://github.com/salauddinn";

  it("renders signature and sponsor link on the Home page", () => {
    render(<HomePage />);

    const signatureLink = screen.getByRole("link", { name: "salauddinn" });
    expect(signatureLink).toBeInTheDocument();
    expect(signatureLink).toHaveAttribute("href", githubUrl);

    const sponsorLink = screen.getByRole("link", { name: /sponsor/i });
    expect(sponsorLink).toBeInTheDocument();
    expect(sponsorLink).toHaveAttribute("href", sponsorUrl);
    expect(sponsorLink).toHaveAttribute("target", "_blank");
    expect(sponsorLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(sponsorLink).toHaveAttribute("aria-label", "Sponsor the project on Buy Me a Coffee");
  });

  it("renders signature and sponsor link on the Calculator page", () => {
    render(<CalculatorPage />);

    const signatureLink = screen.getByRole("link", { name: "salauddinn" });
    expect(signatureLink).toBeInTheDocument();
    expect(signatureLink).toHaveAttribute("href", githubUrl);

    const sponsorLink = screen.getByRole("link", { name: /sponsor/i });
    expect(sponsorLink).toBeInTheDocument();
    expect(sponsorLink).toHaveAttribute("href", sponsorUrl);
    expect(sponsorLink).toHaveAttribute("target", "_blank");
    expect(sponsorLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(sponsorLink).toHaveAttribute("aria-label", "Sponsor the project on Buy Me a Coffee");
  });

  it("renders signature and sponsor link on the About page", () => {
    render(<AboutPage />);

    const signatureLink = screen.getByRole("link", { name: "salauddinn" });
    expect(signatureLink).toBeInTheDocument();
    expect(signatureLink).toHaveAttribute("href", githubUrl);

    const sponsorLink = screen.getByRole("link", { name: /sponsor/i });
    expect(sponsorLink).toBeInTheDocument();
    expect(sponsorLink).toHaveAttribute("href", sponsorUrl);
    expect(sponsorLink).toHaveAttribute("target", "_blank");
    expect(sponsorLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(sponsorLink).toHaveAttribute("aria-label", "Sponsor the project on Buy Me a Coffee");
  });
});
