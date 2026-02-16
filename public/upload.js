const samples = {
  blood: `Patient Name: Rajesh Kumar
Age: 42 years
Gender: Male
Date: 12-Feb-2026

COMPLETE BLOOD COUNT (CBC)
Hemoglobin: 13.2 g/dL (Ref: 13.0-17.0)
RBC Count: 4.8 million/cu.mm (Ref: 4.5-5.5)
WBC Count: 8,200 /cu.mm (Ref: 4,000-11,000)
Platelet Count: 2,45,000 /cu.mm (Ref: 1,50,000-4,50,000)

Differential Count:
Neutrophils: 62%
Lymphocytes: 28%
Monocytes: 6%
Eosinophils: 4%

LIPID PROFILE
Total Cholesterol: 218 mg/dL (High)
Triglycerides: 185 mg/dL (Borderline high)
HDL: 38 mg/dL (Low)
LDL: 142 mg/dL (High)

Impression: 
Dyslipidemia. Advised lifestyle modification and follow-up after 3 months.`,

  xray: `Patient: Anita Behera
Age: 35/F
Referring Doctor: Dr. S. Mohanty
Date: 14-Feb-2026
Investigation: Chest PA View

Findings:
- Heart size is within normal limits.
- Both lung fields appear clear. No consolidation, cavitation or mass lesion seen.
- Costophrenic angles are sharp and clear bilaterally.
- Bony thorax and visualized soft tissues are normal.
- No evidence of pleural effusion or pneumothorax.

Impression:
Normal chest X-ray study.
No significant abnormality detected.`,
};

// Load sample into textarea
function loadSample(type) {
  const textarea = document.getElementById("reportText");
  textarea.value = samples[type] || "";
  textarea.scrollIntoView({ behavior: "smooth", block: "center" });

  // Optional: visual feedback
  textarea.classList.add("border-blue-500", "bg-blue-50");
  setTimeout(() => {
    textarea.classList.remove("border-blue-500", "bg-blue-50");
  }, 1500);
}

// Analyze → redirect simulation
function goToNextStep() {
  const text = document.getElementById("reportText").value.trim();

  if (text.length < 20) {
    alert(
      "Please paste or load a report first (at least some text is required)",
    );
    return;
  }

  // In real app you would:
  // 1. Save report text to localStorage / sessionStorage
  // 2. Or send to backend
  localStorage.setItem("medintel_report_text", text);

  // Redirect to patient context page
  // Change this URL to your actual next page
  window.location.href = "patient-context.ejs";

  // For testing in single file you can show message instead:
  // alert("Report accepted! Redirecting to Patient Context...\n\n(You can create patient-context.html next)");
}
