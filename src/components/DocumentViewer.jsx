import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import DocumentPreview from "./DocumentPreview";
export default function DocumentViewer({ data, fullscreen, setFullscreen }) {
  return <section className="card viewer-card">
    <div className={`viewer-window ${fullscreen ? "fullscreen" : ""}`}>
      <DocumentPreview data={data}/>
      {fullscreen && <button className="close-fullscreen" onClick={() => setFullscreen(false)}><Minimize2 size={16}/> Fermer</button>}
    </div>
    <div className="viewer-controls"><div className="button-row">
      <button className="btn primary" disabled><ChevronLeft size={17}/> Précédent</button>
      <button className="btn primary" disabled>Suivant <ChevronRight size={17}/></button>
    </div><span className="page-count">Page 1 / 1</span>
    <button className="btn outline" onClick={() => setFullscreen(!fullscreen)}>
      {fullscreen ? <Minimize2 size={15}/> : <Maximize2 size={15}/>}
      {fullscreen ? "Quitter le plein écran" : "Plein écran"}
    </button></div>
  </section>;
}