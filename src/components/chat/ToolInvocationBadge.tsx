import { Loader2 } from "lucide-react";
import type { ToolInvocation } from "ai";

interface ToolInvocationBadgeProps {
  tool: ToolInvocation;
}

function getFileName(path: string): string {
  return path.split("/").pop() ?? path;
}

function getLabel(toolName: string, args: Record<string, unknown>): string {
  if (toolName === "str_replace_editor") {
    const path = typeof args.path === "string" ? args.path : "";
    const file = getFileName(path);
    switch (args.command) {
      case "create":
        return `Creating ${file}`;
      case "str_replace":
        return `Editing ${file}`;
      case "insert":
        return `Inserting into ${file}`;
      case "view":
        return `Viewing ${file}`;
      case "undo_edit":
        return `Undoing edit in ${file}`;
      default:
        return `Editing ${file}`;
    }
  }

  if (toolName === "file_manager") {
    const path = typeof args.path === "string" ? args.path : "";
    const file = getFileName(path);
    switch (args.command) {
      case "rename": {
        const newPath = typeof args.new_path === "string" ? args.new_path : "";
        const newFile = getFileName(newPath);
        return `Renaming ${file} → ${newFile}`;
      }
      case "delete":
        return `Deleting ${file}`;
      default:
        return `Managing ${file}`;
    }
  }

  return toolName;
}

export function ToolInvocationBadge({ tool }: ToolInvocationBadgeProps) {
  const isDone = tool.state === "result" && tool.result != null;
  const label = getLabel(tool.toolName, tool.args as Record<string, unknown>);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isDone ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600 flex-shrink-0" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
