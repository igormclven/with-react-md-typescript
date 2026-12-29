import { Typography } from "@react-md/core/typography/Typography";
import { type ReactNode } from "react";

export interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="lab-page-header">
      <span className="lab-eyebrow">{eyebrow}</span>
      <Typography type="headline-2" as="h1" margin="none">
        {title}
      </Typography>
      <Typography className="lab-lead">{description}</Typography>
      {children ? <div className="lab-actions">{children}</div> : null}
    </header>
  );
}
