/* eslint-disable @next/next/no-html-link-for-pages -- "/" and "/{locale}/" use separate root layouts, so a full page load is required. */
// "/" picks a language from the browser, then hands over to /en/ or /fr/.
// Static export has no server, so this runs in the client with a no-JS fallback.
const script = `(function(){try{var l=(navigator.languages&&navigator.languages[0])||navigator.language||"en";location.replace((/^fr/i.test(l)?"/fr/":"/en/")+location.hash)}catch(e){location.replace("/en/")}})();`;

export default function LanguageRedirect() {
  return (
    <main className="grid min-h-dvh place-items-center bg-paper px-6 text-ink">
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <nav aria-label="Language" className="flex gap-6 font-mono text-sm">
        <a className="underline underline-offset-4" href="/en/" hrefLang="en">English</a>
        <a className="underline underline-offset-4" href="/fr/" hrefLang="fr">Français</a>
      </nav>
    </main>
  );
}
