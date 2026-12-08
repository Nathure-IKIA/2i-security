import { FileText } from "lucide-react";
import InfoCard from "./InfoCard";
export default function DocumentInfo({ data }) {
  return <section className="card document-info">
    <div className="section-heading"><FileText size={21}/><div><h2>Informations du document</h2><p>Document certifié et enregistré</p></div></div>
    <InfoCard label="N° DE DOCUMENT"><strong className="document-number">{data.documentNumber}</strong></InfoCard>
    <InfoCard label="NUMÉRO INTERNE"><strong>{data.internalNumber}</strong></InfoCard>
    <InfoCard label="TYPE"><strong>{data.documentType}</strong></InfoCard>
    <InfoCard label="ÉTUDIANT"><strong>{data.student}</strong></InfoCard>
    <InfoCard label="MATRICULE"><strong>{data.matricule}</strong></InfoCard>
    <InfoCard label="ANNÉE ACADEMIQUE"><strong>{data.anneeAcademique}</strong></InfoCard>
    <InfoCard label="SEMESTRE"><strong>{data.semestre}</strong></InfoCard>
    <InfoCard label="NIVEAU"><strong>{data.niveau}</strong></InfoCard>
    <InfoCard label="CLASSE"><strong>{data.classe}</strong></InfoCard>
    <InfoCard label="FILIÉRE / OPTION"><strong>{data.filiere}</strong></InfoCard>
    <InfoCard label="DATE DE CRÉATION"><strong>{data.dateDeCreation}</strong></InfoCard>
    <InfoCard label="EXPIRATION"><strong>{data.expiration}</strong></InfoCard>
    <InfoCard label="VÉRIFICATIONS"><strong>{data.verification}</strong></InfoCard>
  </section>;
}