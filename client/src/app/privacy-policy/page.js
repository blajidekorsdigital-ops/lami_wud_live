import LegalPage from '@/components/LegalPage'
import React from 'react'
import { privacyPolicy } from '../data/legalContent'

const page = () => {
  return (
    <div>
      <LegalPage {...privacyPolicy} />
    </div>
  )
}

export default page
