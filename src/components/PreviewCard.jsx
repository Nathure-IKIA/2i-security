import { useState } from "react";
import { ChevronLeft, ChevronRight, Eye, Maximize2, Minimize2 } from "lucide-react";
export default function PreviewCard({ data }) {
  const [fullscreen, setFullscreen] = useState(false);

  return <section className="card preview-card">
    <div className="section-heading"><Eye size={20}/><div><h2>Aperçu du document</h2>
      <p>Comparez visuellement avec le document en votre possession</p></div></div>
    <div className="notice"><strong>Vérification visuelle recommandée</strong>
      <p>Assurez-vous que ce document correspond exactement à celui que vous avez reçu.</p></div>
    <div className={`preview-paper ${fullscreen ? "preview-fullscreen" : ""}`}>
      <img className="preview-image" src="/Bul2I.png" alt="Aperçu du relevé de notes" />
      {fullscreen && <button className="close-fullscreen" onClick={() => setFullscreen(false)}><Minimize2 size={16}/> Fermer</button>}
    </div>
    <div className="preview-controls">
      <div className="button-row">
        <button className="btn primary" disabled><ChevronLeft size={17}/> Précédent</button>
        <button className="btn primary" disabled>Suivant <ChevronRight size={17}/></button>
      </div>
      <span className="page-count">Page 1 / 1</span>
      <button className="btn outline" onClick={() => setFullscreen(!fullscreen)}>
        {fullscreen ? <Minimize2 size={15}/> : <Maximize2 size={15}/>}
        {fullscreen ? "Quitter le plein écran" : "Plein écran"}
      </button>
    </div>
  </section>;
}