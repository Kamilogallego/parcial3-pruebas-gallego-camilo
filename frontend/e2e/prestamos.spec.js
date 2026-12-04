import { test, expect } from '@playwright/test'
import { devolverPrestamosDe, prestarPorApi } from './apoyo.js'

test.afterEach(async ({ request }) => {
  await devolverPrestamosDe(request, 'Daniela Ospina')
})

test('registra un préstamo para Daniela Ospina', async ({ request }) => {
  const prestamo = await prestarPorApi(
    request,
    'Daniela Ospina',
    'El túnel',
    '2026-12-01'
  )

  expect(prestamo.estado).toBe('ACTIVO')
  expect(prestamo.nombreEstudiante).toBe('Daniela Ospina')
  expect(prestamo.tituloLibro).toBe('El túnel')
})