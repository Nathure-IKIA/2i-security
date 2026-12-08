export default function ReportFooter({ institution, date }) {
  return <footer className="footer"><strong>{institution}</strong>
    <span>© 2026 {institution} — Tous droits réservés</span>
    <small>Rapport généré le {date}</small>
    <small>Ce rapport certifie l'état du document au moment de sa vérification.</small>
  </footer>;
}