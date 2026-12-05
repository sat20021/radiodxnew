/* cases-data.js — yahan sirf case ka data hai. Naya case add karna ho to bas ek { ... } block copy-paste karo. */
const CASES = [
  {
    id: "RDX-CASE-001",
    number: "Case #001",
    tags: ["X-Ray", "Abdomen", "Paediatric", "Intermediate"],
    image: "images/case1.jpg",          // apni X-ray is naam se images/ folder me rakho
    imageAlt: "AP standing abdominal radiograph of a 6-month-old infant",
    question: "6-month-old infant, AP standing abdominal radiograph. What is the most likely diagnosis?",
    options: [
      "Bowel obstruction with perforation and pneumoperitoneum",
      "Hirschsprung disease without complication",
      "Normal bowel gas pattern",
      "Necrotising enterocolitis with portal venous gas"
    ],
    correct: 0,
    answer: "Bowel obstruction with perforation and free abdominal air.",
    explanation: [
      "Pneumoperitoneum signs: bilateral subdiaphragmatic lucency, double wall (Rigler) sign.",
      "Bowel: air-filled distended loops, air-fluid levels in lower abdomen, no rectal air, no periportal free gas.",
      "Common causes: intussusception, incarcerated hernia, intestinal volvulus.",
      "Action: surgical emergency — phone the on-call paediatric surgeon immediately.",
      "Viva tip: give a concise summary and stop; don't fill the silence, let the examiner ask follow-ups."
    ]
  },
  {
    id: "RDX-CASE-002",
    number: "Case #002",
    tags: ["X-Ray", "Chest", "Adult", "Intermediate"],
    image: "images/case2.jpg",
    imageAlt: "Erect mobile chest radiograph with bilateral air-space opacification",
    question: "Adult male, acute onset shortness of breath, erect mobile chest radiograph. What is the most likely diagnosis?",
    options: [
      "Acute pulmonary oedema",
      "Left upper lobe collapse",
      "Pulmonary tuberculosis",
      "Pneumothorax"
    ],
    correct: 0,
    answer: "Acute pulmonary oedema (cardiogenic vs non-cardiogenic) — bilateral air-space opacification.",
    explanation: [
      "Bilateral diffuse patchy air-space opacities involving both hemithoraces.",
      "Interstitial oedema with Kerley B lines; alveolar oedema with nodular opacities.",
      "Left-sided pleural effusion; possible right costophrenic angle blunting.",
      "Heart size can't be assessed on erect AP projection. No previous cardiothoracic surgery, not intubated.",
      "Key signs: heart enlargement, distribution of opacification, upper lobe diversion of pulmonary vasculature.",
      "Differentials: acute pulmonary oedema (CCF/fluid overload or non-cardiogenic), infection/pneumonia, ARDS. Correlate clinically."
    ]
  },
  {
    id: "RDX-CASE-003",
    number: "Case #003",
    tags: ["X-Ray", "Chest", "Adult", "Advanced"],
    image: "images/case3.jpg",
    imageAlt: "Chest radiograph showing left upper lobe collapse",
    question: "Skeletally mature male, haemoptysis and cough, heavy smoker. What is the most likely finding?",
    options: [
      "Left upper lobe collapse",
      "Left pleural effusion",
      "Left lower lobe pneumonia",
      "Tension pneumothorax"
    ],
    correct: 0,
    answer: "Left upper lobe collapse — suspect an obstructing mass/malignancy.",
    explanation: [
      "Veiling opacity of the left hemithorax with pulmonary vessels still visible.",
      "Volume loss: tracheal deviation to left, raised left hemidiaphragm, juxtaphrenic peak sign, left rib crowding, slight mediastinal shift to left.",
      "Specific signs: Luftsichel sign (aortic arch lateral border accentuation) and silhouette sign (superior left heart border).",
      "No overt metastasis visible.",
      "Plan: urgent staging CT, bronchoscopic biopsy for tissue diagnosis, relay findings to requesting clinician.",
      "Exam context: pass-fail 'yardstick' case — a sinister diagnosis not to be missed."
    ]
  }
];
