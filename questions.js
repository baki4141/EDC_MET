// ============================================================
//  QUIZ DATA FILE — swap this file to change modules
//  without touching index.html
// ============================================================

const quizTitle = "Endocrine Module — University of Medicine-2 (Year 2, 1/25)";

// Each question object:
//   id          – unique number
//   question    – the question stem
//   options     – array of { key, text } (A–E)
//   answer      – correct key letter (e.g. "A")
//   explanation – full explanation text
//   highYield   – concise high-yield pearl (empty string if none)
//   type        – "mcq" | "emq"  (extended-matching questions share an optionSet)
//
// EMQ note: for EMQs the options[] are the shared option list for that block.
// The answer key maps to the option letter (A–H etc.) within that block.

const quizData = [
  // ── Q1–Q60 : Single Best Answer (MCQ) ──────────────────────────────────────

  {
    id: 1,
    type: "mcq",
    question: "A 27-year-old lady comes into the hospital with a complaint of episodes of intense hunger and significant weight gain. Neurological evaluation suggests that she had a lesion in her hypothalamus. Which of the following nuclei is the most likely to be affected in this lady?",
    options: [
      { key: "A", text: "Lateral" },
      { key: "B", text: "Paraventricular" },
      { key: "C", text: "Posterior" },
      { key: "D", text: "Supraoptic" },
      { key: "E", text: "Ventromedial" }
    ],
    answer: "E",
    explanation: "The ventromedial nucleus is the satiety center of the hypothalamus. Lesions result in hyperphagia (intense hunger) and weight gain.",
    highYield: "Ventromedial nucleus = Satiety center. Lateral nucleus = Hunger center."
  },
  {
    id: 2,
    type: "mcq",
    question: "Which of the following structures relates anterolaterally to the pituitary gland?",
    options: [
      { key: "A", text: "Brainstem (Pons)" },
      { key: "B", text: "Diaphragma sellae" },
      { key: "C", text: "Hypothalamus" },
      { key: "D", text: "Optic chiasma" },
      { key: "E", text: "Sphenoidal air sinus" }
    ],
    answer: "E",
    explanation: "The sphenoidal air sinus lies inferior and anterior to the pituitary gland and is an important surgical landmark in transsphenoidal pituitary surgery.",
    highYield: "Pituitary gland → Sella turcica → Closely related to sphenoidal sinus."
  },
  {
    id: 3,
    type: "mcq",
    question: "During thyroidectomy, the superior thyroid artery is identified and used as a landmark in order not to damage its small companion nerve. Which of the following nerves is more likely to accompany this artery?",
    options: [
      { key: "A", text: "Cervical sympathetic trunk" },
      { key: "B", text: "External branch of superior laryngeal nerve" },
      { key: "C", text: "Internal root of ansa cervicalis" },
      { key: "D", text: "Internal branch of superior laryngeal nerve" },
      { key: "E", text: "Recurrent laryngeal nerve" }
    ],
    answer: "B",
    explanation: "The external branch of the superior laryngeal nerve accompanies the superior thyroid artery and is at risk during ligation of the artery.",
    highYield: "Superior thyroid artery ↔ External laryngeal nerve. Inferior thyroid artery ↔ Recurrent laryngeal nerve."
  },
  {
    id: 4,
    type: "mcq",
    question: "The right suprarenal vein drains into which of the following veins?",
    options: [
      { key: "A", text: "Inferior vena cava (IVC)" },
      { key: "B", text: "Portal vein" },
      { key: "C", text: "Right renal vein" },
      { key: "D", text: "Splenic vein" },
      { key: "E", text: "Superior mesenteric vein" }
    ],
    answer: "A",
    explanation: "The right suprarenal vein drains directly into the inferior vena cava.",
    highYield: "Right suprarenal vein → IVC. Left suprarenal vein → Left renal vein."
  },
  {
    id: 5,
    type: "mcq",
    question: "A 5-week-old male is born without a thymus and inferior parathyroid glands. Which of the following pharyngeal pouches is most likely involved?",
    options: [
      { key: "A", text: "First" },
      { key: "B", text: "Second" },
      { key: "C", text: "Third" },
      { key: "D", text: "Fourth" },
      { key: "E", text: "Fifth" }
    ],
    answer: "C",
    explanation: "The third pharyngeal pouch gives rise to the thymus and inferior parathyroid glands.",
    highYield: "3rd pouch → Thymus + Inferior parathyroids. 4th pouch → Superior parathyroids."
  },
  {
    id: 6,
    type: "mcq",
    question: "Which of the following histological statements about the pancreas is TRUE EXCEPT:",
    options: [
      { key: "A", text: "β-cells lie at the centre and α-cells surround them" },
      { key: "B", text: "Both pancreas and parotid glands are purely serous, but their ducts differ (striated vs non-striated)" },
      { key: "C", text: "The exocrine portion of the pancreas is the minority while the endocrine portion is the majority" },
      { key: "D", text: "The intra-acinar portion of intercalated ducts is composed of centro-acinar cells" },
      { key: "E", text: "Islets of Langerhans are most numerous in the tail" }
    ],
    answer: "C",
    explanation: "The exocrine pancreas constitutes the majority of pancreatic tissue (~98–99%), whereas endocrine islets form only a small portion (~1–2%).",
    highYield: "Pancreas ≈ 98–99% exocrine, 1–2% endocrine."
  },
  {
    id: 7,
    type: "mcq",
    question: "Which of the following is a function of the endocrine system?",
    options: [
      { key: "A", text: "Formation of synaptic neurotransmitters" },
      { key: "B", text: "Secretion of chemical messengers directly into ducts" },
      { key: "C", text: "Reflex control of blood pressure homeostasis" },
      { key: "D", text: "Regulation of growth and metabolism" },
      { key: "E", text: "Transmission of impulses across neurons" }
    ],
    answer: "D",
    explanation: "The endocrine system regulates growth, metabolism, reproduction, and homeostasis through hormones released into the bloodstream.",
    highYield: ""
  },
  {
    id: 8,
    type: "mcq",
    question: "Which of the following best describes why growth hormone is considered diabetogenic?",
    options: [
      { key: "A", text: "It decreases insulin sensitivity and increases hepatic glucose output" },
      { key: "B", text: "It decreases renal excretion of glucose" },
      { key: "C", text: "It increases intestinal absorption of glucose" },
      { key: "D", text: "It increases glucagon synthesis and secretion" },
      { key: "E", text: "It increases ketogenesis" }
    ],
    answer: "A",
    explanation: "Growth hormone antagonizes insulin action, reducing glucose uptake and increasing hepatic glucose production.",
    highYield: "GH = Diabetogenic hormone."
  },
  {
    id: 9,
    type: "mcq",
    question: "A 35-year-old woman presents with galactorrhea and irregular menstruation. MRI shows a pituitary microadenoma. What hormone is likely to be elevated?",
    options: [
      { key: "A", text: "ACTH" },
      { key: "B", text: "FSH" },
      { key: "C", text: "GH" },
      { key: "D", text: "Prolactin" },
      { key: "E", text: "TSH" }
    ],
    answer: "D",
    explanation: "Galactorrhea and menstrual irregularities are classic manifestations of hyperprolactinemia due to a prolactinoma.",
    highYield: "Most common pituitary adenoma = Prolactinoma."
  },
  {
    id: 10,
    type: "mcq",
    question: "Which of the following statements about AVP (antidiuretic hormone) is correct?",
    options: [
      { key: "A", text: "It causes vasoconstriction and increases blood pressure in physiological amounts" },
      { key: "B", text: "It increases water permeability in the renal collecting duct via V2 receptor" },
      { key: "C", text: "It stimulates glycogenolysis in the liver" },
      { key: "D", text: "It is synthesized exclusively in the posterior pituitary gland" },
      { key: "E", text: "It stimulates renin release from kidneys" }
    ],
    answer: "B",
    explanation: "AVP (ADH) acts on V2 receptors in the collecting ducts, increasing water reabsorption.",
    highYield: "V1 → Vasoconstriction. V2 → Water reabsorption."
  },
  {
    id: 11,
    type: "mcq",
    question: "Which of the following best describes the regulatory feedback loop controlling oxytocin secretion during labor?",
    options: [
      { key: "A", text: "Negative feedback by increased plasma estrogen level" },
      { key: "B", text: "Neuroendocrine suckling reflex" },
      { key: "C", text: "Positive feedback by cervical stretch" },
      { key: "D", text: "Positive feedback by uterine contraction" },
      { key: "E", text: "Positive feedback by uterine relaxation" }
    ],
    answer: "D",
    explanation: "Oxytocin causes uterine contractions, which further stimulate oxytocin release, forming a positive feedback cycle during labor.",
    highYield: "Labor = Positive feedback mechanism."
  },
  {
    id: 12,
    type: "mcq",
    question: "A patient has an elevated plasma thyroxine (T4) concentration, a low plasma TSH, and a thyroid gland smaller than normal. Which of the following is the most likely explanation?",
    options: [
      { key: "A", text: "Patient has a lesion in the anterior pituitary that prevents TSH secretion" },
      { key: "B", text: "Patient is taking propylthiouracil" },
      { key: "C", text: "Patient is taking thyroid extracts" },
      { key: "D", text: "Patient is consuming a large amount of iodine" },
      { key: "E", text: "Patient has Grave's disease" }
    ],
    answer: "C",
    explanation: "Exogenous thyroid hormone suppresses TSH secretion, leading to thyroid gland atrophy and elevated circulating T4.",
    highYield: "High T4 + Low TSH + Small thyroid = Exogenous thyroid hormone."
  },
  {
    id: 13,
    type: "mcq",
    question: "What is the characteristic feature of a patient with myxoedema?",
    options: [
      { key: "A", text: "Increased cardiac output" },
      { key: "B", text: "Increased respiratory rate" },
      { key: "C", text: "Palpitation" },
      { key: "D", text: "Somnolence" },
      { key: "E", text: "Weight loss" }
    ],
    answer: "D",
    explanation: "Myxedema is severe hypothyroidism characterized by lethargy, somnolence, cold intolerance, and slowed metabolism.",
    highYield: "Myxedema → Somnolence + Weight gain + Bradycardia."
  },
  {
    id: 14,
    type: "mcq",
    question: "Which hormone is secreted by the zona glomerulosa of the adrenal cortex?",
    options: [
      { key: "A", text: "Aldosterone" },
      { key: "B", text: "Androstenedione" },
      { key: "C", text: "Cortisol" },
      { key: "D", text: "Dehydroepiandrosterone" },
      { key: "E", text: "Testosterone" }
    ],
    answer: "A",
    explanation: "The zona glomerulosa produces mineralocorticoids, primarily aldosterone.",
    highYield: "GFR = Salt, Sugar, Sex: Glomerulosa → Aldosterone | Fasciculata → Cortisol | Reticularis → Androgens."
  },
  {
    id: 15,
    type: "mcq",
    question: "A 30-year-old woman was administered cortisone for the treatment of an autoimmune disease. Which of the following is likely to occur?",
    options: [
      { key: "A", text: "Hypoglycemia between meals" },
      { key: "B", text: "Increased ACTH" },
      { key: "C", text: "Increased cortisol" },
      { key: "D", text: "Increased insulin resistance in peripheral tissues" },
      { key: "E", text: "Increased muscle mass" }
    ],
    answer: "D",
    explanation: "Glucocorticoids increase insulin resistance and raise blood glucose levels.",
    highYield: "Steroids → Hyperglycemia + Insulin resistance."
  },
  {
    id: 16,
    type: "mcq",
    question: "A 60-year-old man is diagnosed with a pheochromocytoma producing epinephrine. Which of the following effects is expected?",
    options: [
      { key: "A", text: "Decreased myocardial excitability" },
      { key: "B", text: "Decreased arterial blood pressure" },
      { key: "C", text: "Decreased heart rate" },
      { key: "D", text: "Decreased total peripheral resistance" },
      { key: "E", text: "Decreased cardiac output" }
    ],
    answer: "D",
    explanation: "Epinephrine stimulates β₂ receptors causing vasodilation in skeletal muscle vascular beds, reducing total peripheral resistance.",
    highYield: "Epinephrine → ↓ TPR, ↑ Cardiac output."
  },
  {
    id: 17,
    type: "mcq",
    question: "Which glucose transporter mediates insulin secretion from β-cells of the pancreas in response to a glucose load?",
    options: [
      { key: "A", text: "GLUT2" },
      { key: "B", text: "GLUT4" },
      { key: "C", text: "GLUT5" },
      { key: "D", text: "SGLT1" },
      { key: "E", text: "SGLT2" }
    ],
    answer: "A",
    explanation: "GLUT2 allows glucose entry into pancreatic β-cells, triggering insulin secretion.",
    highYield: "β-cell glucose sensor = GLUT2."
  },
  {
    id: 18,
    type: "mcq",
    question: "Which receptor type is typically involved in fast synaptic signaling?",
    options: [
      { key: "A", text: "Cytoplasmic receptor" },
      { key: "B", text: "GPCR" },
      { key: "C", text: "Enzyme-linked receptor" },
      { key: "D", text: "Nuclear receptor" },
      { key: "E", text: "Tyrosine kinase receptor" }
    ],
    answer: "B",
    explanation: "G-protein-coupled receptors mediate many rapid neurotransmitter responses and synaptic signaling events.",
    highYield: ""
  },
  {
    id: 19,
    type: "mcq",
    question: "Vasopressin primarily acts on which receptor to increase water absorption in the kidney?",
    options: [
      { key: "A", text: "β-2 receptor" },
      { key: "B", text: "M-2 receptor" },
      { key: "C", text: "V-1 receptor" },
      { key: "D", text: "V-2 receptor" },
      { key: "E", text: "V-3 receptor" }
    ],
    answer: "D",
    explanation: "ADH acts on V2 receptors in collecting ducts to increase aquaporin insertion and water reabsorption.",
    highYield: "V2 = Water retention."
  },
  {
    id: 20,
    type: "mcq",
    question: "Which thyroid hormone is primarily responsible for increasing the basal metabolic rate (BMR)?",
    options: [
      { key: "A", text: "Reverse T3 (rT3)" },
      { key: "B", text: "Thyroid stimulating hormone (TSH)" },
      { key: "C", text: "Thyrotropin releasing hormone (TRH)" },
      { key: "D", text: "Thyroxine (T4)" },
      { key: "E", text: "Triiodothyronine (T3)" }
    ],
    answer: "E",
    explanation: "T3 is the biologically active thyroid hormone responsible for most metabolic effects, including increasing basal metabolic rate.",
    highYield: "T3 is more active than T4 and is the principal mediator of thyroid hormone action."
  },
  {
    id: 21,
    type: "mcq",
    question: "Which of the following enzymes is required for the conversion of cholesterol to pregnenolone?",
    options: [
      { key: "A", text: "17-α hydroxylase" },
      { key: "B", text: "21-hydroxylase" },
      { key: "C", text: "3β-HSD" },
      { key: "D", text: "Cholesterol side-chain cleavage enzyme" },
      { key: "E", text: "18-hydroxydehydrogenase" }
    ],
    answer: "D",
    explanation: "Cholesterol side-chain cleavage enzyme catalyzes the rate-limiting first step of steroid hormone synthesis, converting cholesterol to pregnenolone in the mitochondria.",
    highYield: "Cholesterol → Pregnenolone = Cholesterol side-chain cleavage enzyme."
  },
  {
    id: 22,
    type: "mcq",
    question: "Glucocorticoids reduce inflammation by suppressing which of the following factors?",
    options: [
      { key: "A", text: "cAMP" },
      { key: "B", text: "CREB" },
      { key: "C", text: "NF-κB" },
      { key: "D", text: "p53" },
      { key: "E", text: "p21" }
    ],
    answer: "C",
    explanation: "Glucocorticoids exert anti-inflammatory effects by inhibiting NF-κB, a key transcription factor responsible for inflammatory cytokine production.",
    highYield: "Glucocorticoids ↓ NF-κB → ↓ Inflammation."
  },
  {
    id: 23,
    type: "mcq",
    question: "Which of the following cytokines is directly inhibited by glucocorticoids?",
    options: [
      { key: "A", text: "Erythropoietin" },
      { key: "B", text: "Interferon alpha" },
      { key: "C", text: "IL-10" },
      { key: "D", text: "IL-2" },
      { key: "E", text: "IL-6" }
    ],
    answer: "D",
    explanation: "Glucocorticoids suppress IL-2 production, leading to inhibition of T-cell activation and proliferation.",
    highYield: "Glucocorticoids → ↓ IL-2 → Immunosuppression."
  },
  {
    id: 24,
    type: "mcq",
    question: "Which of the following hormones inhibits BOTH insulin and glucagon secretion?",
    options: [
      { key: "A", text: "Amylin" },
      { key: "B", text: "Ghrelin" },
      { key: "C", text: "Leptin" },
      { key: "D", text: "Secretin" },
      { key: "E", text: "Somatostatin" }
    ],
    answer: "E",
    explanation: "Somatostatin inhibits secretion of both insulin and glucagon from pancreatic islet cells.",
    highYield: "Somatostatin = Universal inhibitory hormone."
  },
  {
    id: 25,
    type: "mcq",
    question: "Which of the following types of diabetes mellitus is associated with defective insulin secretion?",
    options: [
      { key: "A", text: "Gestational diabetes" },
      { key: "B", text: "Maturity onset diabetes of the young" },
      { key: "C", text: "Latent autoimmune diabetes" },
      { key: "D", text: "Type-1 diabetes mellitus" },
      { key: "E", text: "Type-2 diabetes mellitus" }
    ],
    answer: "D",
    explanation: "Type 1 diabetes mellitus results from autoimmune destruction of pancreatic β-cells causing defective insulin secretion.",
    highYield: "Type 1 DM → Absolute insulin deficiency."
  },
  {
    id: 26,
    type: "mcq",
    question: "A random plasma glucose level of 220 mg/dL in a patient with polyuria indicates:",
    options: [
      { key: "A", text: "Diabetes mellitus" },
      { key: "B", text: "Normal glucose tolerance" },
      { key: "C", text: "Impaired glucose tolerance" },
      { key: "D", text: "Pre-diabetes" },
      { key: "E", text: "Stress hyperglycemia" }
    ],
    answer: "A",
    explanation: "A random plasma glucose ≥200 mg/dL in a patient with symptoms such as polyuria is diagnostic of diabetes mellitus.",
    highYield: "Random glucose ≥200 mg/dL + Symptoms = Diabetes mellitus."
  },
  {
    id: 27,
    type: "mcq",
    question: "Which hormone increases protein catabolism to maintain blood glucose level during fasting?",
    options: [
      { key: "A", text: "Cortisol" },
      { key: "B", text: "Epinephrine" },
      { key: "C", text: "Glucagon" },
      { key: "D", text: "Insulin" },
      { key: "E", text: "Thyroxine" }
    ],
    answer: "A",
    explanation: "Cortisol promotes protein breakdown, providing amino acids for gluconeogenesis during fasting.",
    highYield: "Cortisol → Protein catabolism → Gluconeogenesis."
  },
  {
    id: 28,
    type: "mcq",
    question: "Which enzyme's activity is reduced in insulin deficiency, contributing to hyperlipidemia?",
    options: [
      { key: "A", text: "Acetyl-CoA carboxylase" },
      { key: "B", text: "HMG-CoA reductase" },
      { key: "C", text: "Hormone sensitive lipase" },
      { key: "D", text: "Lipoprotein lipase" },
      { key: "E", text: "Phospholipase" }
    ],
    answer: "D",
    explanation: "Insulin stimulates lipoprotein lipase. Insulin deficiency decreases its activity, reducing triglyceride clearance and causing hyperlipidemia.",
    highYield: "↓ Insulin → ↓ Lipoprotein lipase → Hypertriglyceridemia."
  },
  {
    id: 29,
    type: "mcq",
    question: "Which enzyme is responsible for the conversion of arachidonic acid to prostaglandin?",
    options: [
      { key: "A", text: "Dehydrogenase" },
      { key: "B", text: "Lipoxygenase" },
      { key: "C", text: "Cyclooxygenase" },
      { key: "D", text: "Phospholipase A2" },
      { key: "E", text: "HMG-CoA reductase" }
    ],
    answer: "C",
    explanation: "Cyclooxygenase (COX) converts arachidonic acid into prostaglandins and thromboxanes.",
    highYield: "COX → Prostaglandins. Lipoxygenase → Leukotrienes."
  },
  {
    id: 30,
    type: "mcq",
    question: "Which amino acid residue on haemoglobin binds with glucose during the formation of HbA1c?",
    options: [
      { key: "A", text: "Arginine" },
      { key: "B", text: "Leucine" },
      { key: "C", text: "Glutamate" },
      { key: "D", text: "Glycine" },
      { key: "E", text: "Valine" }
    ],
    answer: "E",
    explanation: "HbA1c is formed by non-enzymatic glycation of the N-terminal valine residue of the β-chain of hemoglobin.",
    highYield: "HbA1c = Glucose + N-terminal valine of Hb β-chain."
  },
  {
    id: 31,
    type: "mcq",
    question: "Which of the following hormones is NOT directly involved in gut-brain regulation of energy balance?",
    options: [
      { key: "A", text: "Cortisol" },
      { key: "B", text: "Ghrelin" },
      { key: "C", text: "Insulin" },
      { key: "D", text: "Leptin" },
      { key: "E", text: "Peptide YY" }
    ],
    answer: "A",
    explanation: "Ghrelin, insulin, leptin, and peptide YY participate in gut-brain regulation of appetite and energy balance. Cortisol is not directly involved in this regulatory pathway.",
    highYield: ""
  },
  {
    id: 32,
    type: "mcq",
    question: "Which of the following molecules provides the metabolic cross-talk between carbohydrate, fat, and protein metabolism?",
    options: [
      { key: "A", text: "Acetyl CoA" },
      { key: "B", text: "Lipid" },
      { key: "C", text: "Lactate" },
      { key: "D", text: "Pyruvate" },
      { key: "E", text: "Glucose" }
    ],
    answer: "A",
    explanation: "Acetyl-CoA is a central metabolic intermediate linking carbohydrate, fat, and protein metabolism.",
    highYield: "Acetyl-CoA = Common metabolic crossroads."
  },
  {
    id: 33,
    type: "mcq",
    question: "Which form of vitamin D is the biologically active form that enhances calcium absorption in the intestine?",
    options: [
      { key: "A", text: "24,25-dihydroxy vitamin D" },
      { key: "B", text: "Calcidiol (25-hydroxy vitamin D)" },
      { key: "C", text: "Calcitriol (1,25-dihydroxy vitamin D)" },
      { key: "D", text: "Cholecalciferol (vitamin D3)" },
      { key: "E", text: "Ergocalciferol (vitamin D2)" }
    ],
    answer: "C",
    explanation: "Calcitriol is the active form of vitamin D responsible for increasing intestinal calcium and phosphate absorption.",
    highYield: "Active vitamin D = 1,25-(OH)₂D₃ (Calcitriol)."
  },
  {
    id: 34,
    type: "mcq",
    question: "Which local hormone is primarily involved in allergic and inflammatory responses, especially by increasing vascular permeability?",
    options: [
      { key: "A", text: "Acetylcholine" },
      { key: "B", text: "Dopamine" },
      { key: "C", text: "Histamine" },
      { key: "D", text: "Prostaglandin" },
      { key: "E", text: "Serotonin" }
    ],
    answer: "C",
    explanation: "Histamine increases vascular permeability and mediates many allergic and inflammatory responses.",
    highYield: "Histamine → Vasodilation + Increased vascular permeability."
  },
  {
    id: 35,
    type: "mcq",
    question: "Which of the following pituitary lesions is associated with acromegaly?",
    options: [
      { key: "A", text: "Gonadotroph adenoma" },
      { key: "B", text: "Lactotroph adenoma" },
      { key: "C", text: "Thyrotroph adenoma" },
      { key: "D", text: "Corticotroph adenoma" },
      { key: "E", text: "Somatotroph adenoma" }
    ],
    answer: "E",
    explanation: "Acromegaly results from excess growth hormone secretion, most commonly due to a somatotroph adenoma.",
    highYield: "GH-secreting adenoma = Somatotroph adenoma."
  },
  {
    id: 36,
    type: "mcq",
    question: "Which type of necrosis is seen in Sheehan syndrome?",
    options: [
      { key: "A", text: "Enzymatic necrosis" },
      { key: "B", text: "Coagulative necrosis" },
      { key: "C", text: "Gangrenous necrosis" },
      { key: "D", text: "Ischemic necrosis" },
      { key: "E", text: "Fibrinoid necrosis" }
    ],
    answer: "B",
    explanation: "Sheehan syndrome results from ischemic infarction of the pituitary gland after postpartum hemorrhage, producing coagulative necrosis.",
    highYield: "Sheehan syndrome → Ischemic infarction → Coagulative necrosis."
  },
  {
    id: 37,
    type: "mcq",
    question: "What is the most common cause of thyroid pain?",
    options: [
      { key: "A", text: "Grave's disease" },
      { key: "B", text: "Granulomatous thyroiditis" },
      { key: "C", text: "Hashimoto thyroiditis" },
      { key: "D", text: "Riedel thyroiditis" },
      { key: "E", text: "Stimulation of Anti-TSH receptor antibodies" }
    ],
    answer: "B",
    explanation: "Granulomatous (De Quervain) thyroiditis is the most common painful thyroid disorder.",
    highYield: "Painful thyroid = De Quervain thyroiditis."
  },
  {
    id: 38,
    type: "mcq",
    question: "Which of the following features is critical to distinguish follicular adenoma from follicular carcinoma?",
    options: [
      { key: "A", text: "Neoplastic cell shape" },
      { key: "B", text: "Neoplastic cell size" },
      { key: "C", text: "The integrity of the capsule" },
      { key: "D", text: "Nuclear morphology of the neoplastic cell" },
      { key: "E", text: "Presence of a capsule" }
    ],
    answer: "C",
    explanation: "Follicular carcinoma is diagnosed by evidence of capsular and/or vascular invasion, whereas follicular adenoma remains encapsulated.",
    highYield: "Follicular carcinoma = Capsular invasion."
  },
  {
    id: 39,
    type: "mcq",
    question: "Which of the following is the most common cause of Cushing syndrome?",
    options: [
      { key: "A", text: "Adrenal adenoma" },
      { key: "B", text: "Adrenal carcinoma" },
      { key: "C", text: "Cushing disease (pituitary ACTH adenoma)" },
      { key: "D", text: "Exogenous glucocorticoid administration" },
      { key: "E", text: "Macronodular hyperplasia of the adrenal gland" }
    ],
    answer: "D",
    explanation: "The most common overall cause of Cushing syndrome is prolonged administration of exogenous glucocorticoids.",
    highYield: "Most common Cushing syndrome = Exogenous steroids."
  },
  {
    id: 40,
    type: "mcq",
    question: "Which of the following is a characteristic of type 1 diabetes mellitus?",
    options: [
      { key: "A", text: "Circulating autoantibodies to islet antigens" },
      { key: "B", text: "Insulin resistance" },
      { key: "C", text: "Relative insulin deficiency" },
      { key: "D", text: "β-cell dysfunction without destruction" },
      { key: "E", text: "T-cell tolerance" }
    ],
    answer: "A",
    explanation: "Type 1 diabetes mellitus is an autoimmune disease characterized by antibodies against pancreatic islet cell antigens and destruction of β-cells.",
    highYield: "Type 1 DM → Autoimmune β-cell destruction + Islet autoantibodies."
  },
  {
    id: 41,
    type: "mcq",
    question: "Which is the most common functional neoplasm of the endocrine pancreas?",
    options: [
      { key: "A", text: "Carcinoma" },
      { key: "B", text: "Gastrinoma" },
      { key: "C", text: "Insulinoma" },
      { key: "D", text: "Multiple endocrine neoplasia" },
      { key: "E", text: "Zollinger-Ellison syndrome" }
    ],
    answer: "C",
    explanation: "Insulinoma is the most common functional endocrine tumor of the pancreas and secretes excess insulin, leading to hypoglycemia.",
    highYield: "Most common pancreatic endocrine neoplasm = Insulinoma."
  },
  {
    id: 42,
    type: "mcq",
    question: "Which of the following conditions is associated with parafollicular C cells?",
    options: [
      { key: "A", text: "Medullary carcinoma of thyroid" },
      { key: "B", text: "Follicular adenoma" },
      { key: "C", text: "Papillary carcinoma of thyroid" },
      { key: "D", text: "Follicular carcinoma" },
      { key: "E", text: "Parathyroid adenoma" }
    ],
    answer: "A",
    explanation: "Medullary carcinoma arises from parafollicular (C) cells of the thyroid, which produce calcitonin.",
    highYield: "C cells → Calcitonin → Medullary thyroid carcinoma."
  },
  {
    id: 43,
    type: "mcq",
    question: "What is the most common cause of primary hyperparathyroidism?",
    options: [
      { key: "A", text: "Diffuse hyperplasia" },
      { key: "B", text: "Metastatic cancer" },
      { key: "C", text: "Nodular hyperplasia" },
      { key: "D", text: "Parathyroid adenoma" },
      { key: "E", text: "Parathyroid carcinoma" }
    ],
    answer: "D",
    explanation: "Parathyroid adenoma is the most common cause of primary hyperparathyroidism.",
    highYield: "Primary hyperparathyroidism → Usually parathyroid adenoma."
  },
  {
    id: 44,
    type: "mcq",
    question: "Which adrenal gland morphology is seen in Cushing's syndrome due to exogenous glucocorticoids?",
    options: [
      { key: "A", text: "Adenoma" },
      { key: "B", text: "Bilateral cortical atrophy" },
      { key: "C", text: "Carcinoma" },
      { key: "D", text: "Diffuse hyperplasia" },
      { key: "E", text: "Micronodular hyperplasia" }
    ],
    answer: "B",
    explanation: "Exogenous glucocorticoids suppress ACTH secretion, resulting in bilateral adrenal cortical atrophy.",
    highYield: "Exogenous steroids → ↓ ACTH → Bilateral adrenal atrophy."
  },
  {
    id: 45,
    type: "mcq",
    question: "Which drug blocks the conversion of cholesterol to pregnenolone?",
    options: [
      { key: "A", text: "Aminoglutethimide" },
      { key: "B", text: "Aldosterone" },
      { key: "C", text: "Ketoconazole" },
      { key: "D", text: "Metyrapone" },
      { key: "E", text: "Mifepristone" }
    ],
    answer: "A",
    explanation: "Aminoglutethimide inhibits cholesterol side-chain cleavage, blocking conversion of cholesterol to pregnenolone.",
    highYield: "Aminoglutethimide = Blocks first step of steroid synthesis."
  },
  {
    id: 46,
    type: "mcq",
    question: "A 57-year-old man suffering from severe dermatomyositis had been receiving high-dose prednisone for 6 months. Which of the following laboratory results would most likely occur?",
    options: [
      { key: "A", text: "Hyperchloremia" },
      { key: "B", text: "Hyperkalaemia" },
      { key: "C", text: "Hypocalcemia" },
      { key: "D", text: "Hypoglycemia" },
      { key: "E", text: "Hyponatremia" }
    ],
    answer: "C",
    explanation: "Long-term glucocorticoid therapy decreases calcium absorption and increases calcium loss, predisposing to hypocalcemia and osteoporosis.",
    highYield: "Chronic steroids → ↓ Calcium balance → Osteoporosis risk."
  },
  {
    id: 47,
    type: "mcq",
    question: "A 69-year-old man with type 2 diabetes is hospitalized for knee replacement. His post-surgical blood sugar is 215 mg/dL. His hyperglycemia is best managed by:",
    options: [
      { key: "A", text: "Adding a GLP-1 agonist" },
      { key: "B", text: "Decreasing food intake" },
      { key: "C", text: "Increasing his metformin dose" },
      { key: "D", text: "Increasing his sulfonylurea dose" },
      { key: "E", text: "Subcutaneous insulin" }
    ],
    answer: "E",
    explanation: "Insulin is preferred for management of significant hyperglycemia in hospitalized and postoperative patients.",
    highYield: "Hospitalized patient + Hyperglycemia → Insulin therapy."
  },
  {
    id: 48,
    type: "mcq",
    question: "A 54-year-old woman with Type 2 Diabetes Mellitus is treated with metformin and glimepiride. These two drugs act synergistically because glimepiride:",
    options: [
      { key: "A", text: "Acts to increase glycogen stores in the liver" },
      { key: "B", text: "Decreases glucose reabsorption in the kidney" },
      { key: "C", text: "Decreases the clearance of metformin" },
      { key: "D", text: "Increases activity of AMP-dependent protein kinase" },
      { key: "E", text: "Stimulates insulin release by acting on a specific site of the beta cell" }
    ],
    answer: "E",
    explanation: "Glimepiride is a sulfonylurea that stimulates insulin secretion from pancreatic β-cells.",
    highYield: "Metformin → Improves insulin sensitivity. Sulfonylureas → Increase insulin release."
  },
  {
    id: 49,
    type: "mcq",
    question: "A 48-year-old man is treated with glargine insulin once daily and lispro insulin once per meal. What is the reason for this combination?",
    options: [
      { key: "A", text: "Effective duration of action" },
      { key: "B", text: "Metabolism by liver" },
      { key: "C", text: "Penetration into central nervous system" },
      { key: "D", text: "Potentiate excretion" },
      { key: "E", text: "Storage" }
    ],
    answer: "A",
    explanation: "Glargine provides long-acting basal insulin coverage, while lispro provides rapid mealtime insulin coverage. The combination covers all glucose needs throughout the day.",
    highYield: "Glargine = Basal insulin. Lispro = Prandial insulin."
  },
  {
    id: 50,
    type: "mcq",
    question: "A 46-year-old man undergoes an oral glucose tolerance test (OGTT) following standard WHO protocol. Results: Fasting = 5.7 mmol/L (102 mg/dL); 2-hour = 7.6 mmol/L (137 mg/dL). How should these results be interpreted?",
    options: [
      { key: "A", text: "Diabetes mellitus" },
      { key: "B", text: "Impaired fasting glucose" },
      { key: "C", text: "Impaired glucose tolerance" },
      { key: "D", text: "Impaired fasting glucose and impaired glucose tolerance" },
      { key: "E", text: "Normal glucose tolerance" }
    ],
    answer: "E",
    explanation: "The fasting and 2-hour glucose values are within the normal range and do not meet criteria for diabetes or impaired glucose tolerance.",
    highYield: "Normal OGTT → Fasting <126 mg/dL and 2-hour <140 mg/dL."
  },
  {
    id: 51,
    type: "mcq",
    question: "A 44-year-old woman presents with a neck lump, tiredness, fatigue, and 3 kg of weight gain. Examination reveals a painless grade 1 goitre. Which of the following complications is LEAST associated with her condition?",
    options: [
      { key: "A", text: "Ascites" },
      { key: "B", text: "Atrial fibrillation" },
      { key: "C", text: "Carpal tunnel syndrome" },
      { key: "D", text: "Depression" },
      { key: "E", text: "Obstructive sleep apnea" }
    ],
    answer: "A",
    explanation: "The presentation is suggestive of hypothyroidism. Depression, carpal tunnel syndrome, and obstructive sleep apnea may occur, whereas ascites is least associated.",
    highYield: "Hypothyroidism → Fatigue + Weight gain + Goitre."
  },
  {
    id: 52,
    type: "mcq",
    question: "A 43-year-old woman presents with weight gain, headache, and type 2 diabetes. Exam shows truncal obesity, proximal muscle wasting, hirsutism, thin skin, multiple striae, and easy bruising. Cushing syndrome is suspected. Which biochemical abnormality is most likely?",
    options: [
      { key: "A", text: "Hypercalcemia" },
      { key: "B", text: "Hyperkalemic metabolic acidosis" },
      { key: "C", text: "Hyperkalemic metabolic alkalosis" },
      { key: "D", text: "Hypokalemic metabolic acidosis" },
      { key: "E", text: "Hypokalemic metabolic alkalosis" }
    ],
    answer: "E",
    explanation: "Excess glucocorticoids can exert mineralocorticoid effects, leading to potassium loss and metabolic alkalosis.",
    highYield: "Cushing syndrome → Hypokalemia + Metabolic alkalosis."
  },
  {
    id: 53,
    type: "mcq",
    question: "A 42-year-old man presents with 3 months of frontal headache. He notices his wedding ring no longer fits and his shoe size has increased. He also has mild bilateral nipple discharge. BP is 168/96 mmHg. What is the most likely diagnosis?",
    options: [
      { key: "A", text: "Acromegaly" },
      { key: "B", text: "Pheochromocytoma" },
      { key: "C", text: "Macroprolactinoma" },
      { key: "D", text: "Cushing's syndrome" },
      { key: "E", text: "Diabetes insipidus" }
    ],
    answer: "A",
    explanation: "Increasing ring and shoe size indicate growth hormone excess. Pituitary adenomas causing acromegaly may also produce prolactin, causing galactorrhea.",
    highYield: "Large hands/feet + Headache = Acromegaly."
  },
  {
    id: 54,
    type: "mcq",
    question: "What is the fundamental principle of utilitarian theory?",
    options: [
      { key: "A", text: "Action based on duty" },
      { key: "B", text: "Avoid any action that can cause harm" },
      { key: "C", text: "Doing the greatest good for the greatest number" },
      { key: "D", text: "Doing for personal benefit" },
      { key: "E", text: "Doing for a good public reaction" }
    ],
    answer: "C",
    explanation: "Utilitarianism judges actions according to their consequences and seeks maximum benefit for the largest number of people.",
    highYield: "Utilitarianism = Greatest good for greatest number."
  },
  {
    id: 55,
    type: "mcq",
    question: "How does Kantian ethics view an action performed out of sympathy or emotion rather than duty?",
    options: [
      { key: "A", text: "They are better than duty-based actions" },
      { key: "B", text: "They are equally valid" },
      { key: "C", text: "They lack validity" },
      { key: "D", text: "They have the highest moral worth" },
      { key: "E", text: "They lack moral worth" }
    ],
    answer: "E",
    explanation: "According to Kantian ethics, actions have moral worth only when performed from duty rather than emotion or personal inclination.",
    highYield: "Kant → Duty-based ethics."
  },
  {
    id: 56,
    type: "mcq",
    question: "Which of the following best demonstrates empathy in the healthcare system?",
    options: [
      { key: "A", text: "Advising the patient to follow the treatment plan strictly" },
      { key: "B", text: "Giving the patient a detailed explanation about their diagnosis" },
      { key: "C", text: "Listening to the patient's concerns carefully and acknowledging their feelings" },
      { key: "D", text: "Telling the patient not to worry because everything will be fine" },
      { key: "E", text: "Referring a patient to a specialist for further evaluation" }
    ],
    answer: "C",
    explanation: "Empathy in healthcare is demonstrated by actively listening to patients and recognizing their feelings and concerns.",
    highYield: ""
  },
  {
    id: 57,
    type: "mcq",
    question: "Researchers conducted a case-control study on smoking and CHD with the following data:\n\nSmoking (+): CHD(+)=30, CHD(-)=10\nSmoking (-): CHD(+)=10, CHD(-)=50\n\nWhich is the correct statistical measure?",
    options: [
      { key: "A", text: "OR = 3" },
      { key: "B", text: "OR = 15" },
      { key: "C", text: "RR = 4.5" },
      { key: "D", text: "RR = 3" },
      { key: "E", text: "RR = 15" }
    ],
    answer: "B",
    explanation: "For a case-control study: OR = (30 × 50) / (10 × 10) = 1500 / 100 = 15.",
    highYield: "Case-control study → Use Odds Ratio (OR)."
  },
  {
    id: 58,
    type: "mcq",
    question: "Which patient category has the first priority in triage?",
    options: [
      { key: "A", text: "Deceased" },
      { key: "B", text: "May survive if immediate simple life-saving measures are given" },
      { key: "C", text: "Severely injured patients unlikely to survive" },
      { key: "D", text: "Should survive if given care within a few hours" },
      { key: "E", text: "Walking wounded" }
    ],
    answer: "B",
    explanation: "Triage prioritizes patients who have life-threatening but treatable conditions and can benefit from immediate intervention.",
    highYield: ""
  },
  {
    id: 59,
    type: "mcq",
    question: "Who is the responsible person for antenatal care in a Rural Health Center?",
    options: [
      { key: "A", text: "Maternal Medical Officer" },
      { key: "B", text: "Midwife" },
      { key: "C", text: "Township Medical Officer" },
      { key: "D", text: "Station Medical Officer" },
      { key: "E", text: "Trained Nurse" }
    ],
    answer: "B",
    explanation: "Midwives are the primary personnel responsible for antenatal care services in rural health centers.",
    highYield: ""
  },
  {
    id: 60,
    type: "mcq",
    question: "Which of the following indicators is used to test nutritional status in children under five years of age?",
    options: [
      { key: "A", text: "Blood glucose level" },
      { key: "B", text: "Body Mass Index (BMI)" },
      { key: "C", text: "Mid Upper Arm Circumference (MUAC)" },
      { key: "D", text: "Serum cholesterol level" },
      { key: "E", text: "Waist Hip Ratio (WHR)" }
    ],
    answer: "C",
    explanation: "MUAC is a simple and widely used screening tool to assess nutritional status in children under five years of age.",
    highYield: "Child malnutrition screening → MUAC."
  },

  // ── EMQ Block 1 (Q61–63) ─────────────────────────────────────────────────
  // Shared options for EMQ 1
  // A. Enlarged hands and feet, protrusion of lower jaw
  // B. Excessive thirst and urinary output
  // C. Glycogenolysis, gluconeogenesis, lipolysis
  // D. Increased glucagon synthesis, potassium uptake, triglyceride deposition, hypoglycemia
  // E. Increased skin pigmentation
  // F. Polycythemia
  // G. Increased arterial blood pressure
  // H. Tachycardia, sweating, and heat intolerance

  {
    id: 61,
    type: "emq",
    emqBlock: "EMQ 1",
    emqTheme: "Match each clinical scenario to its associated feature.",
    question: "Insufficient secretion of vasopressin",
    options: [
      { key: "A", text: "Enlarged hands and feet, protrusion of lower jaw" },
      { key: "B", text: "Excessive thirst and urinary output" },
      { key: "C", text: "Glycogenolysis, gluconeogenesis, lipolysis" },
      { key: "D", text: "Increased glucagon synthesis, potassium uptake, triglyceride deposition, hypoglycemia" },
      { key: "E", text: "Increased skin pigmentation" },
      { key: "F", text: "Polycythemia" },
      { key: "G", text: "Increased arterial blood pressure" },
      { key: "H", text: "Tachycardia, sweating, and heat intolerance" }
    ],
    answer: "B",
    explanation: "Insufficient vasopressin (ADH) secretion causes diabetes insipidus, characterized by inability to concentrate urine, resulting in excessive thirst (polydipsia) and excessive urinary output (polyuria).",
    highYield: "ADH deficiency → Diabetes insipidus → Polyuria + Polydipsia."
  },
  {
    id: 62,
    type: "emq",
    emqBlock: "EMQ 1",
    emqTheme: "Match each clinical scenario to its associated feature.",
    question: "Decreased adrenal cortical activity",
    options: [
      { key: "A", text: "Enlarged hands and feet, protrusion of lower jaw" },
      { key: "B", text: "Excessive thirst and urinary output" },
      { key: "C", text: "Glycogenolysis, gluconeogenesis, lipolysis" },
      { key: "D", text: "Increased glucagon synthesis, potassium uptake, triglyceride deposition, hypoglycemia" },
      { key: "E", text: "Increased skin pigmentation" },
      { key: "F", text: "Polycythemia" },
      { key: "G", text: "Increased arterial blood pressure" },
      { key: "H", text: "Tachycardia, sweating, and heat intolerance" }
    ],
    answer: "E",
    explanation: "Decreased adrenal cortical activity is associated with adrenal insufficiency (Addison disease). Increased skin pigmentation is a characteristic feature due to elevated ACTH levels.",
    highYield: "Addison disease → Increased ACTH → Hyperpigmentation."
  },
  {
    id: 63,
    type: "emq",
    emqBlock: "EMQ 1",
    emqTheme: "Match each clinical scenario to its associated feature.",
    question: "Increased synthesis of erythropoietin",
    options: [
      { key: "A", text: "Enlarged hands and feet, protrusion of lower jaw" },
      { key: "B", text: "Excessive thirst and urinary output" },
      { key: "C", text: "Glycogenolysis, gluconeogenesis, lipolysis" },
      { key: "D", text: "Increased glucagon synthesis, potassium uptake, triglyceride deposition, hypoglycemia" },
      { key: "E", text: "Increased skin pigmentation" },
      { key: "F", text: "Polycythemia" },
      { key: "G", text: "Increased arterial blood pressure" },
      { key: "H", text: "Tachycardia, sweating, and heat intolerance" }
    ],
    answer: "F",
    explanation: "Erythropoietin stimulates red blood cell production in the bone marrow, leading to polycythemia.",
    highYield: "EPO ↑ → RBC production ↑ → Polycythemia."
  },

  // ── EMQ Block 2 (Q64–66) ─────────────────────────────────────────────────
  // Shared options: A=ANP, B=Eicosanoids, C=Epinephrine, D=Glucagon,
  //                 E=Insulin, F=Prolactin, G=Thyroid hormone, H=TSH

  {
    id: 64,
    type: "emq",
    emqBlock: "EMQ 2",
    emqTheme: "Signaling molecules and their receptor types.",
    question: "Signaling molecule that combines with a nuclear receptor",
    options: [
      { key: "A", text: "Atrial natriuretic peptide" },
      { key: "B", text: "Eicosanoids" },
      { key: "C", text: "Epinephrine" },
      { key: "D", text: "Glucagon" },
      { key: "E", text: "Insulin" },
      { key: "F", text: "Prolactin" },
      { key: "G", text: "Thyroid hormone" },
      { key: "H", text: "TSH" }
    ],
    answer: "G",
    explanation: "Thyroid hormone acts through intracellular nuclear receptors, regulating gene transcription and protein synthesis.",
    highYield: "Thyroid hormone and steroid hormones act via nuclear receptors."
  },
  {
    id: 65,
    type: "emq",
    emqBlock: "EMQ 2",
    emqTheme: "Signaling molecules and their receptor types.",
    question: "Signaling molecule that uses a guanylyl cyclase receptor",
    options: [
      { key: "A", text: "Atrial natriuretic peptide" },
      { key: "B", text: "Eicosanoids" },
      { key: "C", text: "Epinephrine" },
      { key: "D", text: "Glucagon" },
      { key: "E", text: "Insulin" },
      { key: "F", text: "Prolactin" },
      { key: "G", text: "Thyroid hormone" },
      { key: "H", text: "TSH" }
    ],
    answer: "A",
    explanation: "Atrial natriuretic peptide (ANP) acts through membrane-bound guanylyl cyclase receptors, increasing intracellular cyclic GMP.",
    highYield: "ANP → Guanylyl cyclase receptor → ↑ cGMP."
  },
  {
    id: 66,
    type: "emq",
    emqBlock: "EMQ 2",
    emqTheme: "Signaling molecules and their receptor types.",
    question: "Signaling molecule that uses tyrosine kinase-associated receptors",
    options: [
      { key: "A", text: "Atrial natriuretic peptide" },
      { key: "B", text: "Eicosanoids" },
      { key: "C", text: "Epinephrine" },
      { key: "D", text: "Glucagon" },
      { key: "E", text: "Insulin" },
      { key: "F", text: "Prolactin" },
      { key: "G", text: "Thyroid hormone" },
      { key: "H", text: "TSH" }
    ],
    answer: "F",
    explanation: "Prolactin acts through cytokine receptor family members that are associated with tyrosine kinases (JAK-STAT pathway).",
    highYield: "Prolactin → JAK-STAT pathway → Tyrosine kinase-associated receptor."
  },

  // ── EMQ Block 3 (Q67–69) ─────────────────────────────────────────────────
  // Shared options: A=Acute haemorrhage into adenoma, B=Somatotroph adenoma,
  //   C=Lactotroph adenoma, D=Mammosomatotroph adenoma,
  //   E=Pituitary lesion close to optic chiasm, F=Thyrotroph adenoma,
  //   G=Gonadotroph adenoma, H=Corticotroph adenoma

  {
    id: 67,
    type: "emq",
    emqBlock: "EMQ 3",
    emqTheme: "Types of pituitary lesions.",
    question: "Pituitary apoplexy — associated with clinical evidence of rapid enlargement of the lesion; a neurosurgical emergency that can cause sudden death.",
    options: [
      { key: "A", text: "Acute haemorrhage into an adenoma of the pituitary" },
      { key: "B", text: "Somatotroph adenoma" },
      { key: "C", text: "Lactotroph adenoma" },
      { key: "D", text: "Mammosomatotroph adenoma" },
      { key: "E", text: "Pituitary lesion in close proximity to the optic nerves and chiasm" },
      { key: "F", text: "Thyrotroph adenoma" },
      { key: "G", text: "Gonadotroph adenoma" },
      { key: "H", text: "Corticotroph adenoma" }
    ],
    answer: "A",
    explanation: "Pituitary apoplexy results from acute haemorrhage into a pituitary adenoma, causing sudden expansion of the lesion with potentially life-threatening consequences.",
    highYield: "Pituitary apoplexy = Acute haemorrhage into pituitary adenoma."
  },
  {
    id: 68,
    type: "emq",
    emqBlock: "EMQ 3",
    emqTheme: "Types of pituitary lesions.",
    question: "Expanded pituitary lesion that gives rise to bitemporal hemianopsia",
    options: [
      { key: "A", text: "Acute haemorrhage into an adenoma of the pituitary" },
      { key: "B", text: "Somatotroph adenoma" },
      { key: "C", text: "Lactotroph adenoma" },
      { key: "D", text: "Mammosomatotroph adenoma" },
      { key: "E", text: "Pituitary lesion in close proximity to the optic nerves and chiasm" },
      { key: "F", text: "Thyrotroph adenoma" },
      { key: "G", text: "Gonadotroph adenoma" },
      { key: "H", text: "Corticotroph adenoma" }
    ],
    answer: "E",
    explanation: "An expanding pituitary lesion can compress the optic chiasm because of its close proximity to the sella turcica, producing bitemporal hemianopsia.",
    highYield: "Pituitary mass + Optic chiasm compression → Bitemporal hemianopsia."
  },
  {
    id: 69,
    type: "emq",
    emqBlock: "EMQ 3",
    emqTheme: "Types of pituitary lesions.",
    question: "Pituitary adenoma of ACTH secretion occurring in Cushing's syndrome",
    options: [
      { key: "A", text: "Acute haemorrhage into an adenoma of the pituitary" },
      { key: "B", text: "Somatotroph adenoma" },
      { key: "C", text: "Lactotroph adenoma" },
      { key: "D", text: "Mammosomatotroph adenoma" },
      { key: "E", text: "Pituitary lesion in close proximity to the optic nerves and chiasm" },
      { key: "F", text: "Thyrotroph adenoma" },
      { key: "G", text: "Gonadotroph adenoma" },
      { key: "H", text: "Corticotroph adenoma" }
    ],
    answer: "H",
    explanation: "Corticotroph adenomas secrete ACTH and are responsible for Cushing disease.",
    highYield: "ACTH-secreting pituitary adenoma = Corticotroph adenoma."
  },

  // ── EMQ Block 4 (Q70–72) ─────────────────────────────────────────────────
  // Shared options: A=Follicular carcinoma, B=Granulomatous thyroiditis,
  //   C=Graves disease, D=Hashimoto thyroiditis, E=Multinodular goiter,
  //   F=Subacute lymphocytic thyroiditis, G=Thyroid adenoma,
  //   H=TSH-secreting pituitary tumor

  {
    id: 70,
    type: "emq",
    emqBlock: "EMQ 4",
    emqTheme: "Thyroid disorders.",
    question: "The most common cause of secondary hyperthyroidism, arising from outside the thyroid gland",
    options: [
      { key: "A", text: "Follicular carcinoma of thyroid" },
      { key: "B", text: "Granulomatous (De Quervain) thyroiditis" },
      { key: "C", text: "Graves' disease" },
      { key: "D", text: "Hashimoto thyroiditis" },
      { key: "E", text: "Multinodular goiter" },
      { key: "F", text: "Subacute lymphocytic thyroiditis" },
      { key: "G", text: "Thyroid adenoma" },
      { key: "H", text: "TSH-secreting pituitary tumor" }
    ],
    answer: "H",
    explanation: "Secondary hyperthyroidism results from excess TSH stimulation originating outside the thyroid gland. A TSH-secreting pituitary tumor is the classic cause.",
    highYield: "Secondary hyperthyroidism → TSH-secreting pituitary tumor."
  },
  {
    id: 71,
    type: "emq",
    emqBlock: "EMQ 4",
    emqTheme: "Thyroid disorders.",
    question: "The most common cause of thyrotoxicosis associated with hyperthyroidism",
    options: [
      { key: "A", text: "Follicular carcinoma of thyroid" },
      { key: "B", text: "Granulomatous (De Quervain) thyroiditis" },
      { key: "C", text: "Graves' disease" },
      { key: "D", text: "Hashimoto thyroiditis" },
      { key: "E", text: "Multinodular goiter" },
      { key: "F", text: "Subacute lymphocytic thyroiditis" },
      { key: "G", text: "Thyroid adenoma" },
      { key: "H", text: "TSH-secreting pituitary tumor" }
    ],
    answer: "C",
    explanation: "Graves' disease is the most common cause of thyrotoxicosis associated with hyperthyroidism.",
    highYield: "Most common cause of hyperthyroidism = Graves' disease."
  },
  {
    id: 72,
    type: "emq",
    emqBlock: "EMQ 4",
    emqTheme: "Thyroid disorders.",
    question: "Thyroid lesion with Hurthle cells and heterogeneous populations of lymphocytes",
    options: [
      { key: "A", text: "Follicular carcinoma of thyroid" },
      { key: "B", text: "Granulomatous (De Quervain) thyroiditis" },
      { key: "C", text: "Graves' disease" },
      { key: "D", text: "Hashimoto thyroiditis" },
      { key: "E", text: "Multinodular goiter" },
      { key: "F", text: "Subacute lymphocytic thyroiditis" },
      { key: "G", text: "Thyroid adenoma" },
      { key: "H", text: "TSH-secreting pituitary tumor" }
    ],
    answer: "D",
    explanation: "Hashimoto thyroiditis is characterized by Hurthle cell change and dense lymphocytic infiltration.",
    highYield: "Hurthle cells + Lymphocytes = Hashimoto thyroiditis."
  },

  // ── EMQ Block 5 (Q73–75) ─────────────────────────────────────────────────
  // Shared options: A=Carbimazole, B=Methimazole, C=Propylthiouracil,
  //   D=Potassium iodide, E=Radioactive iodine, F=Diltiazem,
  //   G=Levothyroxine, H=Liothyronine

  {
    id: 73,
    type: "emq",
    emqBlock: "EMQ 5",
    emqTheme: "Drugs used in thyroid disorders.",
    question: "A drug which inhibits thyroid deiodinase enzyme",
    options: [
      { key: "A", text: "Carbimazole" },
      { key: "B", text: "Methimazole" },
      { key: "C", text: "Propylthiouracil" },
      { key: "D", text: "Potassium iodide" },
      { key: "E", text: "Radioactive iodine" },
      { key: "F", text: "Diltiazem" },
      { key: "G", text: "Levothyroxine" },
      { key: "H", text: "Liothyronine" }
    ],
    answer: "C",
    explanation: "Propylthiouracil inhibits thyroid peroxidase and also inhibits peripheral conversion of T4 to T3 by blocking deiodinase activity.",
    highYield: "PTU = Blocks thyroid hormone synthesis + T4 → T3 conversion."
  },
  {
    id: 74,
    type: "emq",
    emqBlock: "EMQ 5",
    emqTheme: "Drugs used in thyroid disorders.",
    question: "A drug that causes thyroid cell necrosis",
    options: [
      { key: "A", text: "Carbimazole" },
      { key: "B", text: "Methimazole" },
      { key: "C", text: "Propylthiouracil" },
      { key: "D", text: "Potassium iodide" },
      { key: "E", text: "Radioactive iodine" },
      { key: "F", text: "Diltiazem" },
      { key: "G", text: "Levothyroxine" },
      { key: "H", text: "Liothyronine" }
    ],
    answer: "E",
    explanation: "Radioactive iodine destroys thyroid follicular cells by radiation-induced necrosis.",
    highYield: "Radioactive iodine → Thyroid tissue destruction."
  },
  {
    id: 75,
    type: "emq",
    emqBlock: "EMQ 5",
    emqTheme: "Drugs used in thyroid disorders.",
    question: "A drug which acts mainly by inhibiting the release of hormone from the thyroid gland",
    options: [
      { key: "A", text: "Carbimazole" },
      { key: "B", text: "Methimazole" },
      { key: "C", text: "Propylthiouracil" },
      { key: "D", text: "Potassium iodide" },
      { key: "E", text: "Radioactive iodine" },
      { key: "F", text: "Diltiazem" },
      { key: "G", text: "Levothyroxine" },
      { key: "H", text: "Liothyronine" }
    ],
    answer: "D",
    explanation: "Potassium iodide rapidly inhibits the release of preformed thyroid hormones from the thyroid gland.",
    highYield: "Potassium iodide → Inhibits thyroid hormone release."
  }
];
