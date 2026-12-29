import { cnb } from "cnbuilder";

export interface CodeBlockProps {
  code: string;
  title?: string;
  className?: string;
}

export function CodeBlock({ code, title, className }: CodeBlockProps) {
  return (
    <div className={cnb("lab-code-card", className)}>
      {title ? (
        <div className="lab-code-header">
          <span className="lab-code-dots" aria-hidden="true">
            <span className="lab-code-dot" />
            <span className="lab-code-dot" />
            <span className="lab-code-dot" />
          </span>
          <span>{title}</span>
        </div>
      ) : null}
      <pre className="lab-code-block">
        <code>{code}</code>
      </pre>
    </div>
  );
}
