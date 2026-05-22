import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { PersonalLoanCalculator } from "@/features/calculators/personal-loan/personal-loan-calculator";

describe("PersonalLoanCalculator", () => {
  it("shows updated loan results immediately when inputs change", async () => {
    const user = userEvent.setup();

    render(<PersonalLoanCalculator />);

    await user.clear(screen.getByRole("textbox", { name: /loan amount/i }));
    await user.type(screen.getByRole("textbox", { name: /loan amount/i }), "500000");
    await user.clear(screen.getByRole("textbox", { name: /annual interest rate/i }));
    await user.type(screen.getByRole("textbox", { name: /annual interest rate/i }), "10");
    await user.clear(screen.getByRole("textbox", { name: /tenure \(months\)/i }));
    await user.type(screen.getByRole("textbox", { name: /tenure \(months\)/i }), "24");

    expect(screen.getByText(/monthly emi/i)).toBeInTheDocument();
    expect(screen.getAllByText(/₹23,072/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/₹5,53,739/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/₹53,739/i).length).toBeGreaterThan(0);
  });

  it("shows validation feedback for invalid inputs without breaking the page", async () => {
    const user = userEvent.setup();

    render(<PersonalLoanCalculator />);

    await user.clear(screen.getByRole("textbox", { name: /loan amount/i }));
    await user.type(screen.getByRole("textbox", { name: /loan amount/i }), "0");

    expect(screen.getByText(/principal must be greater than zero/i)).toBeInTheDocument();
  });
});
