import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content, hasLocale } from "../../content";
import { getColaborador, type Colaborador } from "../../colaboradores/data";
import { getProfesor, profesores as todosProfesores, type Profesor } from "../../profesores/data";
import { SiteFooter, SiteHeader } from "../../site-chrome";
import { getProyecto, proyectos } from "../data";

type PageParams = { lang: string; slug: string };

// Los proyectos declarados en data/ se prerenderizan; cualquier otro slug da 404.
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return proyectos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};

  const p = getProyecto(slug);
  if (!p) return {};

  return {
    title: `${p.nombre} · UIAP`,
    description: p.resumen[lang],
    alternates: {
      canonical: `/${lang}/proyectos/${p.slug}`,
      languages: {
        es: `/es/proyectos/${p.slug}`,
        en: `/en/proyectos/${p.slug}`,
      },
    },
  };
}

export default async function ProyectoPage({ params }: { params: Promise<PageParams> }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const p = getProyecto(slug);
  if (!p) notFound();

  const t = content[lang];
  const otro = lang === "es" ? "en" : "es";
  const personas = p.colaboradores.map(getColaborador).filter((c): c is Colaborador => Boolean(c));
  const profesoresProyecto = (p.profesores ?? []).map(getProfesor).filter((c): c is Profesor => Boolean(c));
  const origen = personas[0];
  const backHref = origen ? `/${lang}/colaboradores/${origen.slug}` : `/${lang}#colaboradores`;
  const backLabel = origen ? `${t.projects.backToProfile} ${origen.nombre}` : t.projects.backToCollaborators;

  return (
    <>
      <SiteHeader lang={lang} altHref={`/${otro}/proyectos/${p.slug}`} />

      <main className="profile">
        <div className="wrap">
          <Link className="back" href={backHref}>
            ← {backLabel}
          </Link>

          <article className="project-detail">
            <span className="eyebrow">{t.projects.eyebrow}</span>
            <h1>{p.nombre}</h1>
            <p className="lead">{p.resumen[lang]}</p>

            {p.imagen && (
              <Image
                className="project-cover"
                src={p.imagen}
                alt={p.nombre}
                sizes="(max-width: 900px) 100vw, 900px"
              />
            )}

            {(p.estado || p.periodo) && (
              <div className="project-meta">
                {p.estado && <span className="chip">{p.estado[lang]}</span>}
                {p.periodo && <span className="project-period">{p.periodo}</span>}
              </div>
            )}

            <div className="project-description">
              {p.descripcion[lang].split("\n\n").map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </div>

            {p.enlaces?.length ? (
              <div className="profile-links">
                {p.enlaces.map((e) => (
                  <a key={e.href} href={e.href} target="_blank" rel="noopener noreferrer">
                    {e.label} ↗
                  </a>
                ))}
              </div>
            ) : null}

            {personas.length + profesoresProyecto.length > 0 && (
              <section className="project-section">
                <h2>{t.projects.collaborators}</h2>
                <div className="project-people">
                  {personas.map((c) => (
                    <Link key={c.slug} className="project-person" href={`/${lang}/colaboradores/${c.slug}`}>
                      <Image
                        src={c.foto}
                        alt={`${t.professors.photo} ${c.nombre}`}
                        width={56}
                        height={56}
                      />
                      <span>
                        <strong>{c.nombre}</strong>
                        <small>{p.rolesColaboradores?.[c.slug]?.[lang] ?? t.collaborators[c.rol]}</small>
                      </span>
                    </Link>
                  ))}
                  {profesoresProyecto.map((prof) => {
                    const idx = todosProfesores.findIndex((x) => x.slug === prof.slug);
                    const rol = t.professors.roles[idx] ?? t.professors.title;
                    return (
                      <a
                        key={prof.slug}
                        className="project-person"
                        href={prof.perfil}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src={prof.foto}
                          alt={`${t.professors.photo} ${prof.nombre}`}
                          width={56}
                          height={56}
                        />
                        <span>
                          <strong>{prof.nombre}</strong>
                          <small>{rol}</small>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}
          </article>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
