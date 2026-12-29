import { RootHtml } from "@react-md/core/RootHtml";
import { cnb } from "cnbuilder";
import { type Metadata } from "next";
import { Roboto_Flex, Source_Code_Pro } from "next/font/google";
import { type PropsWithChildren } from "react";

import { SiteLayout } from "@/components/layout/site-layout";
import { RootProviders } from "@/components/providers/root-providers";
import { buildThemeInitScript } from "@/lib/lab-settings";

import "./layout.scss";

const roboto = Roboto_Flex({
  subsets: ["latin"],
  display: "swap",
  variable: "--roboto",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--source-code-pro",
});

export const metadata: Metadata = {
  title: {
    default: "ReactMD Lab",
    template: "%s · ReactMD Lab",
  },
  description:
    "Ejemplo modernizado de with-react-md-typescript con Next.js 16, React 19, TypeScript y ReactMD 7: layout expandible, galería accesible, tema dinámico y laboratorio de tokens.",
  applicationName: "ReactMD Lab",
  authors: [{ name: "igormclven", url: "https://github.com/igormclven" }],
  keywords: ["ReactMD", "Next.js", "React", "TypeScript", "Sass", "Material Design"],
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <RootHtml
      lang="es"
      suppressHydrationWarning
      className={cnb(roboto.variable, sourceCodePro.variable)}
      bodyClassName="lab-body"
      beforeBodyChildren={
        <head>
          <script dangerouslySetInnerHTML={{ __html: buildThemeInitScript() }} />
        </head>
      }
    >
      <RootProviders>
        <SiteLayout>{children}</SiteLayout>
      </RootProviders>
    </RootHtml>
  );
}
