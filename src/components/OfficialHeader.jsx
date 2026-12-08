import { useState } from "react";
import { LockKeyhole } from "lucide-react";
export default function OfficialHeader({ institution }) {
  const [accessTime] = useState(() => new Date());
  const formattedAccessTime = `${accessTime.toLocaleDateString("fr-FR")} à ${accessTime.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  })}`;

  return <header className="card official-card">
    <div className="institute-logo"><img src="/2i.png" alt="Logo de l’Institut International 2I" /></div>
    <div className="official-copy"><h1>Vérification officielle</h1>
      <p>{institution} — Système de validation</p>
      <div className="secure"><LockKeyhole size={14}/> Connexion sécurisée</div>
      <time dateTime={accessTime.toISOString()}>{formattedAccessTime}</time>
    </div>
  </header>;
}