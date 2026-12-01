'use client'

import { useState } from 'react'
import Link from 'next/link'
import Boton from '@/components/ui/Boton'
import ModalEditarProductoAltura from '@/components/alturas/ModalEditarProductoAltura'
import type { TablaProducto } from '@/types/supabase'

interface BarraProductoAlturaProps {
  producto: TablaProducto
  productoId: string
  totalUnidades: number
  esAdmin: boolean
}

export default function BarraProductoAltura({
  producto,
  productoId,
  totalUnidades,
  esAdmin,
}: BarraProductoAlturaProps) {
  const [editando, setEditando] = useState(false)

  return (
    <>
      <div className="flex items-center justify-between mt-3">
        <div>
          <h1 className="text-xl font-semibold text-texto">{producto.nombre}</h1>
          <p className="text-sm text-texto-secundario mt-1">
            {totalUnidades} unidad{totalUnidades !== 1 ? 'es' : ''} registrada
            {totalUnidades !== 1 ? 's' : ''}
            {producto.codigo ? ` · Código: ${producto.codigo}` : ''}
          </p>
        </div>
        {esAdmin && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditando(true)}
              className="px-3 py-2 text-sm border border-primario rounded bg-blue-600 text-white hover:bg-blue-700 font-medium"
            >
              Editar
            </button>
            <Link href={`/alturas/${productoId}/nueva`}>
              <Boton variante="primario" tamanio="sm">
                Agregar unidad
              </Boton>
            </Link>
          </div>
        )}
      </div>

      <ModalEditarProductoAltura
        abierto={editando}
        onCerrar={() => setEditando(false)}
        producto={producto}
      />
    </>
  )
}