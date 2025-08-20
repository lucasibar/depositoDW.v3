'use client'

import { useAppSelector } from '@/store/hooks'
import { ButtonCard } from './ButtonCard'

export function ButtonGrid() {
  const currentSector = useAppSelector(state => state.sector.currentSector)

  if (!currentSector) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-gray-500 text-lg">Selecciona un sector para comenzar</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {currentSector.buttons.map((button) => (
        <ButtonCard key={button.id} button={button} />
      ))}
    </div>
  )
}
