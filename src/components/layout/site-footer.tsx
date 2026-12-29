import { Link } from "@react-md/core/link/Link";
import { Typography } from "@react-md/core/typography/Typography";

export function SiteFooter() {
  return (
    <footer className="lab-footer">
      <Typography type="body-2" margin="none">
        ReactMD Lab · Ejemplo modernizado de{" "}
        <span className="lab-mono">with-react-md-typescript</span>.
      </Typography>
      <div className="lab-footer-links">
        <Link
          href="https://github.com/igormclven/with-react-md-typescript"
          target="_blank"
          rel="noreferrer"
        >
          Repositorio
        </Link>
        <Link href="https://react-md.dev" target="_blank" rel="noreferrer">
          Documentación de ReactMD
        </Link>
        <Link href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
          Documentación de Next.js
        </Link>
      </div>
    </footer>
  );
}
