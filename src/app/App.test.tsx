import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import App from "./App";

test("renders the home screen", () => {
  const container = document.createElement("div");
  const root = createRoot(container);

  flushSync(() => {
    root.render(<App />);
  });

  expect(container.textContent).toContain("HOME");

  flushSync(() => {
    root.unmount();
  });
});
