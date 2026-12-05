import LegalPage from '@/components/LegalPage'
import React from 'react'
import { termsAndConditions } from '../data/legalContent'

const page = () => {
  return (
    <div>
      <LegalPage {...termsAndConditions} />
    </div>
  )
}

export default page
