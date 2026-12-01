'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Boton from '@/components/ui/Boton'
import MensajeError from '@/components/ui/MensajeError'
import { crearClienteNavegador } from '@/lib/supabase/cliente'
import type { TablaProducto } from '@/types/supabase'

interface ModalEditarProductoAlturaProps {
  abierto: boolean
  onCerrar: () => void
  producto: TablaProducto
}

export default function ModalEditarProductoAltura({
  abierto,
  onCerrar,
  producto,
}: ModalEditarProductoAlturaProps) {
  const router = useRouter()

  const [nombre, setNombre] = useState(producto.nombre)
  const [ubicacion, setUbicacion] = useState(producto.ubicacion ?? '')
  const [serial, setSerial] = useState(producto.serial ?? '')
  const [lote, setLote] = useState(producto.lote ?? '')
  const [numeroInterno, setNumeroInterno] = useState(producto.numero_interno ?? '')
  const [marca, setMarca] = useState(producto.marca ?? '')
  const [fechaFabricacion, setFechaFabricacion] = useState(producto.fecha_fabricacion ?? '')

  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!abierto) return
    setNombre(producto.nombre)
    setUbicacion(producto.ubicacion ?? '')
    setSerial(producto.serial ?? '')
    setLote(producto.lote ?? '')
    setNumeroInterno(producto.numero_interno ?? '')
    setMarca(producto.marca ?? '')
    setFechaFabricacion(producto.fecha_fabricacion ?? '')
    setError(null)
  }, [abierto, producto])

  async function guardar() {
    if (!nombre.trim()) {
      setError('El nombre del equipo es obligatorio.')
      return
    }
    setCargando(true)
    setError(null)
    const supabase = crearClienteNavegador()
    const { error: err } = await supabase
      .from('productos')
      .update({
        nombre: nombre.trim(),
        ubicacion: ubicacion.trim() || null,
        serial: serial.trim() || null,
        lote: lote.trim() || null,
        numero_interno: numeroInterno.trim() || null,
        marca: marca.trim() || null,
        fecha_fabricacion: fechaFabricacion || null,
      })
      .eq('id', producto.id)

    setCargando(false)
    if (err) {
      setError(err.message)
      return
    }
    onCerrar()
    router.refresh()
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo="Editar equipo" ancho="grande">
      <div className="flex flex-col gap-4">
        <Input
          id="edit_nombre"
          label="Nombre del equipo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <Input
          id="edit_ubicacion"
          label="Ubicación física"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
        />

        <fieldset className="border border-borde rounded p-4 space-y-3">
          <legend className="text-xs font-semibold text-texto-secundario uppercase tracking-wide px-2">
            Datos del fabricante
          </legend>

          <Input
            id="edit_serial"
            label="Serial"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            placeholder="Ej: SN-2024-00123"
          />
          <Input
            id="edit_lote"
            label="Lote"
            value={lote}
            onChange={(e) => setLote(e.target.value)}
            placeholder="Ej: L-2024-05"
          />
          <Input
            id="edit_numero_interno"
            label="Número interno"
            value={numeroInterno}
            onChange={(e) => setNumeroInterno(e.target.value)}
            placeholder="Ej: OC-1234"
          />
          <Input
            id="edit_marca"
            label="Marca"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            placeholder="Ej: 3M, Honeywell"
          />
          <Input
            id="edit_fecha_fabricacion"
            label="Fecha de fabricación"
            type="date"
            value={fechaFabricacion}
            onChange={(e) => setFechaFabricacion(e.target.value)}
          />
        </fieldset>

        {error && <MensajeError mensaje={error} />}

        <div className="flex gap-3 pt-2 border-t border-borde">
          <Boton type="button" variante="primario" onClick={guardar} cargando={cargando}>
            Guardar cambios
          </Boton>
          <Boton type="button" variante="secundario" onClick={onCerrar} disabled={cargando}>
            Cancelar
          </Boton>
        </div>
      </div>
    </Modal>
  )
}