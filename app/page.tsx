import Logo from "@/components/Logo";
import { contacts, site } from "@/lib/site";
import s from "./page.module.css";

export default function Page() {
  return (
    <main className={s.page}>
      <header className={s.brand}>
        <Logo className={s.mark} />
        <span className={s.wordmark}>{site.name}</span>
      </header>

      <section className={s.body}>
        <p className={s.stamp}>
          <span className={s.dot} aria-hidden="true" />
          AI networking · Coming soon
        </p>

        <h1 className={s.h1}>
          AI for the network you <em>actually</em> run.
        </h1>

        <p className={s.sub}>
          Zendriq is building AI for network engineering: discover what is on
          the network, see how it fits together, and turn intent into
          configurations you can review before anything ships. The full site
          is on its way.
        </p>

        <div className={s.contact}>
          <p className={s.contactLabel}>Get in touch</p>
          <ul className={s.people}>
            {contacts.map((c) => (
              <li key={c.email} className={s.person}>
                <span className={s.name}>{c.name}</span>
                <a className={s.email} href={`mailto:${c.email}`}>
                  {c.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className={s.footer}>
        © {new Date().getFullYear()} {site.name}
      </footer>
    </main>
  );
}
