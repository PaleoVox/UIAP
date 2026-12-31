import Link from "next/link";
import type { ReactNode } from "react";

// Markdown mínimo para textos de fichas y proyectos (sin HTML crudo, sin dependencias).
// Bloques (separados por línea en blanco): "### título", listas con "- " y párrafos.
// En línea: **negrita**, `código` y [texto](enlace). Las rutas que empiezan con "/" usan <Link>.
const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function enLinea(texto: string): ReactNode[] {
  return texto.split(INLINE).map((parte, i) => {
    if (parte.startsWith("**") && parte.endsWith("**")) return <strong key={i}>{parte.slice(2, -2)}</strong>;
    if (parte.startsWith("`") && parte.endsWith("`")) return <code key={i}>{parte.slice(1, -1)}</code>;
    const enlace = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(parte);
    if (enlace) {
      const [, label, href] = enlace;
      return href.startsWith("/") ? (
        <Link key={i} href={href}>{label}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
      );
    }
    return parte;
  });
}

export function Markdown({ texto }: { texto: string }) {
  return (
    <>
      {texto.trim().split(/\n{2,}/).map((bloque, i) => {
        const lineas = bloque.split("\n");
        if (lineas.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="profile-list">
              {lineas.map((l, j) => <li key={j}>{enLinea(l.slice(2))}</li>)}
            </ul>
          );
        }
        if (bloque.startsWith("### ")) return <h3 key={i}>{enLinea(bloque.slice(4))}</h3>;
        return <p key={i}>{enLinea(lineas.join(" "))}</p>;
      })}
    </>
  );
}
