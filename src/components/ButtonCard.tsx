'use client'

import { Button } from '@/store/slices/sectorSlice'
import { useAppDispatch } from '@/store/hooks'
import { executeAction } from '@/store/slices/sectorSlice'
import * as LucideIcons from 'lucide-react'

interface ButtonCardProps {
  button: Button
}

export function ButtonCard({ button }: ButtonCardProps) {
  const dispatch = useAppDispatch()
  
  // Obtener el icono dinámicamente de Lucide React
  const IconComponent = (LucideIcons as any)[button.icon] || LucideIcons.HelpCircle

  const handleClick = () => {
    dispatch(executeAction(button.action))
  }

  return (
    <button
      onClick={handleClick}
      className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100 min-h-[160px] flex flex-col items-center justify-center"
    >
      <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        <IconComponent className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 text-center group-hover:text-primary-600 transition-colors duration-300">
        {button.title}
      </h3>
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
    </button>
  )
}
