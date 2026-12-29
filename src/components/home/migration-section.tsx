import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { Typography } from "@react-md/core/typography/Typography";

const MIGRATIONS = [
  {
    title: "Tipografía",
    description:
      "Los componentes Text desaparecen en ReactMD v6 y son reemplazados por Typography.",
    before: `<Text type="headline-4">
  Hola, mundo
</Text>`,
    after: `<Typography type="headline-4">
  Hola, mundo
</Typography>`,
  },
  {
    title: "Layout y providers",
    description:
      "Configuration y Layout se sustituyen por CoreProviders, hooks de layout y componentes separados.",
    before: `<Configuration icons={icons}>
  <Layout treeProps={useLayoutNavigation(...)}>
    {children}
  </Layout>
</Configuration>`,
    after: `<CoreProviders ssr>
  <LayoutAppBar {...appBarProps} />
  <LayoutNav {...expandableNavProps}>
    <Navigation ... />
  </LayoutNav>
  <Main {...mainProps}>{children}</Main>
</CoreProviders>`,
  },
  {
    title: "SCSS y tema",
    description:
      "Las variables $rmd-* y @import se reemplazan por @use/@forward con configuración y CSS variables.",
    before: `@import '~@react-md/theme/dist/color-palette';
$rmd-theme-primary: $rmd-purple-500;
$rmd-theme-secondary: $rmd-pink-a-200;
@import 'react-md/dist/styles';`,
    after: `@use "@react-md/core/colors";

@forward "@react-md/core" with (
  $primary-color: colors.$purple-500,
  $secondary-color: colors.$pink-a-200
);`,
  },
] as const;

export function MigrationSection() {
  return (
    <section
      className="lab-section"
      aria-labelledby="migration-title"
      data-testid="migration-section"
    >
      <div className="lab-section-heading">
        <span className="lab-eyebrow">Migración</span>
        <Typography id="migration-title" as="h2" type="headline-4" margin="none">
          De react-md 2.1.1 a ReactMD 7
        </Typography>
        <Typography>
          ReactMD v7 es una reescritura completa: exige React 19, usa CSS variables, divide el
          layout en componentes y recomienda imports profundos desde{" "}
          <code className="lab-inline-code">@react-md/core</code>. Estas son las tres migraciones
          clave del ejemplo original.
        </Typography>
      </div>

      <div className="lab-migration-grid">
        {MIGRATIONS.map((item) => (
          <Card key={item.title} className="lab-migration-card lab-card">
            <CardContent>
              <Typography type="headline-6" as="h3" margin="none">
                {item.title}
              </Typography>
              <Typography type="body-2">{item.description}</Typography>
              <span className="lab-migration-label">Antes</span>
              <pre className="lab-code-block">
                <code>{item.before}</code>
              </pre>
              <span className="lab-migration-label lab-migration-label--new">Ahora</span>
              <pre className="lab-code-block">
                <code>{item.after}</code>
              </pre>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="lab-callout lab-callout--info">
        <span aria-hidden="true">ℹ️</span>
        <Typography type="body-2" margin="none">
          El ejemplo oficial de ReactMD para Next.js usa{" "}
          <code className="lab-inline-code">@react-md/core</code> y los SVG de{" "}
          <code className="lab-inline-code">@react-md/material-icons</code>. Aquí se actualizó
          además a Next.js 16.5, React 19.3, TypeScript 7.1 y Sass 1.109.
        </Typography>
      </div>
    </section>
  );
}
