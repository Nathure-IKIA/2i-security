export default function DocumentPreview({ data }) {
  return <article className="paper">
    <div className="paper-top"><div className="paper-logo">2I</div>
      <div className="paper-heading"><strong>INSTITUT INTERNATIONAL 2I</strong><span>RELEVÉ DE NOTES</span><small>Année académique 2025 – 2026</small></div>
      <div className="paper-stamp">CERTIFIÉ<br/>CONFORME</div>
    </div>
    <div className="paper-meta"><span>Nom : <b>{data.student}</b></span>
      <span>Matricule : <b>{data.matricule}</b></span><span>Référence : <b>{data.documentNumber}</b></span>
    </div>
    <div className="fake-table"><div className="fake-row fake-head"><span>Matières</span><span>Crédits</span><span>Note</span><span>Résultat</span></div>
      {data.subjects.map(subject => <div className="fake-row" key={subject.name}>
        <span>{subject.name}</span><span>{subject.credits}</span><span>{subject.grade}</span><span>Validé</span>
      </div>)}
    </div>
    <div className="paper-bottom"><div className="qr-placeholder">▦<br/>▣</div><div className="signature">La Direction<br/><b>Signature et cachet</b></div></div>
  </article>;
}