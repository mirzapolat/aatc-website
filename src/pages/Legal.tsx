import { EMAIL_PARTS } from '../data/site'
import { Drip } from '../components/ui'

// Placeholder legal pages. The team should replace the bracketed placeholders
// with their real details before going live.
export default function Legal({ kind }: { kind: 'impressum' | 'datenschutz' }) {
  return (
    <>
      <div className="container-prose py-16">
        <div className="prose-content max-w-3xl">
          {kind === 'impressum' ? <Impressum /> : <Datenschutz />}
        </div>
      </div>
      <Drip top="text-cream" bottom="bg-ink" />
    </>
  )
}

function Impressum() {
  return (
    <>
      <h1 className="font-display text-4xl font-bold text-ink">Impressum</h1>
      <p className="mt-6 text-ink/75">Angaben gemäß § 5 DDG (ehem. § 5 TMG):</p>

      <h2>Verantwortlich für den Inhalt</h2>
      <p>
        ACE AROund the Cake
        <br />
        [Name der verantwortlichen Person]
        <br />
        [Straße und Hausnummer]
        <br />
        [PLZ Ort]
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: {EMAIL_PARTS.user} [at] {EMAIL_PARTS.domain} [dot] {EMAIL_PARTS.tld}
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen
        Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte
        fremde Informationen zu überwachen.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
        Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
        verantwortlich.
      </p>

      <p className="mt-8 text-sm text-ink/50">
        Hinweis: Bitte ersetze die Platzhalter in eckigen Klammern vor der Veröffentlichung durch
        die tatsächlichen Angaben.
      </p>
    </>
  )
}

function Datenschutz() {
  return (
    <>
      <h1 className="font-display text-4xl font-bold text-ink">Datenschutzerklärung</h1>
      <p className="mt-6 text-ink/75">
        Der Schutz deiner Daten ist uns wichtig. Diese Erklärung informiert über die Verarbeitung
        personenbezogener Daten beim Besuch dieser Website.
      </p>

      <h2>Verantwortliche Stelle</h2>
      <p>
        ACE AROund the Cake, [Name und Anschrift]. Kontakt: {EMAIL_PARTS.user} [at]{' '}
        {EMAIL_PARTS.domain} [dot] {EMAIL_PARTS.tld}.
      </p>

      <h2>Hosting & Server-Logs</h2>
      <p>
        Beim Aufruf der Website werden durch den Hosting-Anbieter technisch notwendige Daten (z. B.
        IP-Adresse, Zeitpunkt des Zugriffs) verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f
        DSGVO.
      </p>

      <h2>Eingebundene Inhalte Dritter</h2>
      <p>
        Diese Website lädt Schriftarten von Google Fonts sowie ggf. Inhalte von Podcast-Plattformen
        und unserem Blog-System (Ghost). Dabei können Daten an die jeweiligen Anbieter übertragen
        werden.
      </p>

      <h2>Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit sowie ein Widerspruchsrecht. Wende dich dafür an die oben genannte
        Kontaktadresse.
      </p>

      <p className="mt-8 text-sm text-ink/50">
        Hinweis: Diese Datenschutzerklärung ist eine Vorlage und sollte vor der Veröffentlichung an
        die tatsächlich eingesetzten Dienste angepasst und rechtlich geprüft werden.
      </p>
    </>
  )
}
