import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders the home screen", () => {
  const container = document.createElement("div");
  const root = createRoot(container);

  flushSync(() => {
    root.render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>,
    );
  });

  expect(container.textContent).toContain("Home");

  flushSync(() => {
    root.unmount();
  });
});
