'use client'

import dynamic from 'next/dynamic'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

const DiscoLanding = dynamic(() => import('../../../../src/screens/DiscoLanding.jsx'), {
  ssr: false
})

export default async function DiscoverySubcategory({ params }) {
  const { categorySlug, subcategorySlug } = await params
  const path = `/discovery/${categorySlug}/${subcategorySlug}`

  return (
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/discovery" element={<DiscoLanding />} />
        <Route path="/discovery/:categorySlug" element={<DiscoLanding />} />
        <Route path="/discovery/:categorySlug/:subcategorySlug" element={<DiscoLanding />} />
      </Routes>
    </MemoryRouter>
  )
}
