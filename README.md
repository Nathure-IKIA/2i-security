# Vérification officielle — version améliorée

## Installation
```bash
npm install
npm run dev
```
Ouvre l'adresse locale affichée par Vite, généralement http://localhost:5173.

## Architecture
- `App.jsx` assemble les sections.
- `data.js` centralise les données de démonstration.
- `components/InfoCard.jsx` composant générique de fiche.
- `components/OfficialHeader.jsx` en-tête.
- `components/StatusCard.jsx` statut de validité.
- `components/DocumentInfo.jsx` informations du document.
- `components/Authorities.jsx` autorités de certification.
- `components/DocumentPreview.jsx` maquette du relevé.
- `components/DocumentViewer.jsx` visualiseur et plein écran.
- `components/PreviewCard.jsx` aperçu.
- `components/ReportFooter.jsx` pied de page.
- `App.css` styles.

## Notions React utilisées
JSX, composants, props, useState, map(), événements onClick.
Le relevé est une maquette HTML, pas un véritable PDF. Les boutons de navigation sont désactivés car la maquette ne contient qu'une page.
