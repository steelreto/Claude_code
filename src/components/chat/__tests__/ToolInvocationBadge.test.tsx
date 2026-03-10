import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationBadge } from "../ToolInvocationBadge";
import type { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

function makeTool(
  toolName: string,
  args: Record<string, unknown>,
  state: "call" | "partial-call" | "result" = "call",
  result?: unknown
): ToolInvocation {
  if (state === "result") {
    return { toolCallId: "1", toolName, args, state, result } as ToolInvocation;
  }
  return { toolCallId: "1", toolName, args, state } as ToolInvocation;
}

// str_replace_editor labels
test("shows 'Creating' label for str_replace_editor create command", () => {
  render(<ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "create", path: "src/components/Button.tsx" })} />);
  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("shows 'Editing' label for str_replace_editor str_replace command", () => {
  render(<ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "str_replace", path: "src/App.tsx" })} />);
  expect(screen.getByText("Editing App.tsx")).toBeDefined();
});

test("shows 'Inserting into' label for str_replace_editor insert command", () => {
  render(<ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "insert", path: "src/index.ts" })} />);
  expect(screen.getByText("Inserting into index.ts")).toBeDefined();
});

test("shows 'Viewing' label for str_replace_editor view command", () => {
  render(<ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "view", path: "src/utils.ts" })} />);
  expect(screen.getByText("Viewing utils.ts")).toBeDefined();
});

test("shows 'Undoing edit in' label for str_replace_editor undo_edit command", () => {
  render(<ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "undo_edit", path: "src/App.tsx" })} />);
  expect(screen.getByText("Undoing edit in App.tsx")).toBeDefined();
});

// file_manager labels
test("shows 'Renaming' label for file_manager rename command", () => {
  render(<ToolInvocationBadge tool={makeTool("file_manager", { command: "rename", path: "src/Old.tsx", new_path: "src/New.tsx" })} />);
  expect(screen.getByText("Renaming Old.tsx → New.tsx")).toBeDefined();
});

test("shows 'Deleting' label for file_manager delete command", () => {
  render(<ToolInvocationBadge tool={makeTool("file_manager", { command: "delete", path: "src/Unused.tsx" })} />);
  expect(screen.getByText("Deleting Unused.tsx")).toBeDefined();
});

// State: in progress vs done
test("shows spinner when state is 'call'", () => {
  const { container } = render(
    <ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "create", path: "App.tsx" }, "call")} />
  );
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows green dot when state is 'result' with result", () => {
  const { container } = render(
    <ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "create", path: "App.tsx" }, "result", "ok")} />
  );
  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("shows spinner when state is 'result' but result is null", () => {
  const { container } = render(
    <ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "create", path: "App.tsx" }, "result", null)} />
  );
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

// Fallback for unknown tool
test("shows toolName as fallback for unknown tool", () => {
  render(<ToolInvocationBadge tool={makeTool("unknown_tool", {})} />);
  expect(screen.getByText("unknown_tool")).toBeDefined();
});

// Path with no slashes
test("handles path with no directory separators", () => {
  render(<ToolInvocationBadge tool={makeTool("str_replace_editor", { command: "create", path: "App.tsx" })} />);
  expect(screen.getByText("Creating App.tsx")).toBeDefined();
});
