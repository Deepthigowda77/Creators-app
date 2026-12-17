export const TIMES = []
for (let m = 6 * 60; m <= 23 * 60 + 30; m += 30) {
  const h = Math.floor(m / 60), mm = m % 60
  TIMES.push(`${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`)
}

export const toMin = (t) => {
  const [hm, ap] = t.split(' ')
  let [h, m] = hm.split(':').map(Number)
  if (h === 12) h = 0
  if (ap === 'PM') h += 12
  return h * 60 + m
}