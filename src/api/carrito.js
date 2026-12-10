import { apiFetch } from './client.js'

// Las tres devuelven el carrito actualizado: [{ producte, quantitat }]
export const obtenirCarret = (token) => apiFetch('/api/carrito', { token })

// 409 SENSE_ESTOC o ESTOC_INSUFICIENT si no hay unidades suficientes
export const afegirAlCarret = (token, producteId, quantitat = 1) =>
  apiFetch('/api/carrito', { method: 'POST', body: { producteId, quantitat }, token })

// Fija la cantidad (mínimo 1). 409 ESTOC_INSUFICIENT si supera el estoc
export const canviarQuantitat = (token, producteId, quantitat) =>
  apiFetch(`/api/carrito/${producteId}`, { method: 'PUT', body: { quantitat }, token })

export const treureDelCarret = (token, producteId) =>
  apiFetch(`/api/carrito/${producteId}`, { method: 'DELETE', token })
