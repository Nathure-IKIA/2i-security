import { CheckCircle2 } from "lucide-react";
export default function StatusCard() {
  return <section className="card valid-card">
    <div className="status-icon"><CheckCircle2 size={24}/></div>
    <div><h2>Document authentique et valide</h2><p>Ce document est authentique et valide.</p>
      <span className="valid-pill"><CheckCircle2 size={16}/> Certifié valide</span>
    </div>
  </section>;
}