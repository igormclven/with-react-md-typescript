import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { CardHeader } from "@react-md/core/card/CardHeader";
import { CardSubtitle } from "@react-md/core/card/CardSubtitle";
import { CardTitle } from "@react-md/core/card/CardTitle";
import { type ReactNode } from "react";

export interface DemoCardProps {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function DemoCard({ id, title, subtitle, children }: DemoCardProps) {
  return (
    <Card id={id} className="lab-demo-card" data-testid={`section-${id}`}>
      <CardHeader>
        <CardTitle id={`${id}-title`}>{title}</CardTitle>
        <CardSubtitle>{subtitle}</CardSubtitle>
      </CardHeader>
      <CardContent>
        <div className="lab-demo-content">{children}</div>
      </CardContent>
    </Card>
  );
}
