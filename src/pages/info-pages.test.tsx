import { render, screen } from "@testing-library/react";
import DisclaimerPage from "./disclaimer";
import PrivacyPage from "./privacy";
import NotFound from "./not-found";

describe("Info Pages", () => {
  it("renders DisclaimerPage correctly", () => {
    render(<DisclaimerPage />);
    expect(screen.getByRole("heading", { name: "Disclaimer" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy" })).toBeInTheDocument();
  });

  it("renders PrivacyPage correctly", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Disclaimer" })).toBeInTheDocument();
  });

  it("renders NotFound page correctly", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to homepage" })).toBeInTheDocument();
  });
});
