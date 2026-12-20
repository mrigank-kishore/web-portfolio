'use client'

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-main no-print" data-goatcounter-click="resume-print">
      Save as PDF
    </button>
  )
}
