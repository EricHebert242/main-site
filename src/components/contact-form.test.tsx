import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

async function renderForm(accessKey?: string) {
  vi.resetModules();
  if (accessKey) vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_KEY", accessKey);
  const { ContactForm } = await import("./contact-form");
  render(<ContactForm />);
  return userEvent.setup();
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Name"), "Jane Smith");
  await user.type(screen.getByLabelText("Email"), "jane@company.com");
  await user.type(screen.getByLabelText("Message"), "I'd like to talk about a project.");
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("shows validation errors and sends nothing when fields are empty", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = await renderForm("test-key");

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("Enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Write at least 10 characters.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("tells the visitor when the form isn't configured", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = await renderForm();

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("isn't set up yet");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the message to Web3Forms and confirms it", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const user = await renderForm("test-key");

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("Message sent")).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(JSON.parse(init.body)).toMatchObject({
      access_key: "test-key",
      name: "Jane Smith",
      email: "jane@company.com",
    });
  });

  it("shows an error when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const user = await renderForm("test-key");

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("couldn't be sent");
  });
});
