'use client'

import { Printer } from 'lucide-react'

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary no-print" data-goatcounter-click="resume-print">
      <Printer size={18} aria-hidden="true" />
      Save as PDF
    </button>
  )
}
