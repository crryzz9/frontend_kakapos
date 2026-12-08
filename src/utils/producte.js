export const preu = new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' })

// Foto en public/productes/ con el nombre del producto en minúsculas, sin acentos y con guiones:
// «Tassa Espresso Kakapos» → /productes/tassa-espresso-kakapos.jpg
export function fotoProducte(producte) {
  const nom = producte.nom
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `/productes/${nom}.jpg`
}
