'use client'

import { useEffect } from 'react'
import { useAppDispatch } from '@/store/hooks'
import { setCurrentSector } from '@/store/slices/sectorSlice'
import { Header } from '@/components/Header'
import { ButtonGrid } from '@/components/ButtonGrid'

export default function Home() {
  const dispatch = useAppDispatch()

  // Establecer el sector de depósito por defecto al cargar la página
  useEffect(() => {
    dispatch(setCurrentSector('deposito'))
  }, [dispatch])

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <div className="max-w-7xl mx-auto py-8">
        <ButtonGrid />
      </div>
    </main>
  )
}
