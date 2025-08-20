'use client'

import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { setCurrentSector } from '@/store/slices/sectorSlice'
import { Warehouse } from 'lucide-react'

export function Header() {
  const dispatch = useAppDispatch()
  const sectors = useAppSelector(state => state.sector.sectors)
  const currentSector = useAppSelector(state => state.sector.currentSector)

  const handleSectorChange = (sectorId: string) => {
    dispatch(setCurrentSector(sectorId))
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <Warehouse className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sistema DW</h1>
              <p className="text-sm text-gray-500">Gestión de Depósito</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={currentSector?.id || ''}
              onChange={(e) => handleSectorChange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-900"
            >
              <option value="">Seleccionar sector</option>
              {sectors.map((sector) => (
                <option key={sector.id} value={sector.id}>
                  {sector.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
