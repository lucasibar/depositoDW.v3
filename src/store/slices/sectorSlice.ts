import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Button {
  id: string
  title: string
  icon: string
  action: string
}

export interface Sector {
  id: string
  name: string
  buttons: Button[]
}

interface SectorState {
  currentSector: Sector | null
  sectors: Sector[]
}

const initialState: SectorState = {
  currentSector: null,
  sectors: [
    {
      id: 'deposito',
      name: 'Depósito',
      buttons: [
        {
          id: 'carga-remitos',
          title: 'Carga remitos',
          icon: 'FileText',
          action: 'carga-remitos'
        },
        {
          id: 'buscar-material',
          title: 'Buscar material',
          icon: 'Search',
          action: 'buscar-material'
        },
        {
          id: 'stock',
          title: 'Stock',
          icon: 'Package',
          action: 'stock'
        },
        {
          id: 'cuarentena',
          title: 'Cuarentena',
          icon: 'Shield',
          action: 'cuarentena'
        },
        {
          id: 'carga-rapida',
          title: 'Carga rápida',
          icon: 'Zap',
          action: 'carga-rapida'
        },
        {
          id: 'remito-salida',
          title: 'Remito salida',
          icon: 'Truck',
          action: 'remito-salida'
        }
      ]
    }
  ]
}

export const sectorSlice = createSlice({
  name: 'sector',
  initialState,
  reducers: {
    setCurrentSector: (state, action: PayloadAction<string>) => {
      const sector = state.sectors.find(s => s.id === action.payload)
      state.currentSector = sector || null
    },
    addSector: (state, action: PayloadAction<Sector>) => {
      state.sectors.push(action.payload)
    },
    executeAction: (state, action: PayloadAction<string>) => {
      // Aquí se manejarían las acciones de los botones
      console.log('Ejecutando acción:', action.payload)
    }
  }
})

export const { setCurrentSector, addSector, executeAction } = sectorSlice.actions
export default sectorSlice.reducer
