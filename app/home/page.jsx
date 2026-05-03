'use client'

import dynamic from 'next/dynamic'

const Showcase = dynamic(() => import('../../src/screens/Showcase.jsx'), {
  ssr: false
})

export default function Home() {
  return <Showcase />
}
