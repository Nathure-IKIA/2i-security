import { Clipboard, Download } from "lucide-react";
import { documentData } from "./data";
import OfficialHeader from "./components/OfficialHeader";
import StatusCard from "./components/StatusCard";
import DocumentInfo from "./components/DocumentInfo";
import Authorities from "./components/Authorities";
import PreviewCard from "./components/PreviewCard";
import ReportFooter from "./components/ReportFooter";

export default function App() {
  function newVerification() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return <main className="page-shell">
    <img className="print-document" src="/Bul2I.png" alt="" />
    <div className="dashboard">
    <section className="left-column">
      <OfficialHeader institution={documentData.institution}/>
      <StatusCard/><DocumentInfo data={documentData}/>
    </section>
    <section className="middle-column">
      <Authorities data={documentData}/><PreviewCard data={documentData}/>
    </section>
    <div className="action-buttons">
      <button className="btn action-secondary" onClick={newVerification}><Clipboard size={17}/> Nouvelle vérification</button>
      <a className="btn primary print-button" href="/Releve_semestre%202.pdf" download="Releve_semestre 2.pdf"><Download size={17}/> Télécharger le relevé</a>
    </div>
    <ReportFooter institution={documentData.institution} date={documentData.verificationDate}/>
  </div></main>;
}