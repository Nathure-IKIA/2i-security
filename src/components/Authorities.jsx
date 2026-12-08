import { BadgeCheck, Phone } from "lucide-react";
export default function Authorities({ data }) {
  return <section className="card authorities">
    <div className="section-heading"><span className="blue-check"><BadgeCheck size={18}/></span>
      <div><h2>Autorités de certification</h2><p>Personnes habilitées ayant certifié ce document</p></div>
    </div>
    <div className="authority-box"><span className="eyebrow">SIGNATAIRE</span><h3>{data.signer}</h3>
      <p>{data.signerRole}</p><div className="phone"><Phone size={15}/> {data.phone}</div>
    </div>
    <div className="authority-box"><span className="eyebrow">VALIDÉ PAR</span><h3>{data.validator}</h3>
      <p>{data.validatorPhone}</p><small>{data.validationDate}</small>
    </div>
  </section>;
}