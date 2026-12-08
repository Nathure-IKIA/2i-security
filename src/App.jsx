import { Clipboard, Printer } from "lucide-react";
import { documentData } from "./data";
import OfficialHeader from "./components/OfficialHeader";
import StatusCard from "./components/StatusCard";
import DocumentInfo from "./components/DocumentInfo";
import Authorities from "./components/Authorities";
import PreviewCard from "./components/PreviewCard";
import ReportFooter from "./components/ReportFooter";

export default function App() {
  const printReport = () => window.print();

  function newVerification() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return <main className="page-shell">
    <img className="print-document" src="/pdf.jpg" alt="" />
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
      <button className="btn primary print-button" onClick={printReport}><Printer size={17}/> Imprimer ce rapport</button>
    </div>
    <ReportFooter institution={documentData.institution} date={documentData.verificationDate}/>
  </div></main>;
}