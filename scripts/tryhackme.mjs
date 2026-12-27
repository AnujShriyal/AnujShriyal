import { writeFile } from 'node:fs/promises'

function draw(today, counts, top) {
  const colors = ['#29232c','#792138','#bd2544','#f0475d','#ff9c93']
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
  const days = Array.from({length:365}, (_,i) => new Date(Date.parse(today) + (i-364)*86400000))
  const offset = days[0].getUTCDay()
  const iso = d => d.toISOString().slice(0,10)
  const label = d => `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`
  const levels = n => n >= 30 ? 4 : n >= 15 ? 3 : n >= 5 ? 2 : n ? 1 : 0
  const square = (x,y,c) => `<rect x="${x}" y="${y}" width="13" height="13" rx="2.6" fill="${colors[c]}"/>`
  let total = 0, best = 0, run = 0, last = -4
  const cells = days.map((day,i) => {
    const col = Math.floor((i+offset)/7)
    const x = 70 + col*16
    const y = 86 + day.getUTCDay()*16
    const n = counts[iso(day)] || 0
    if (n) total++
    run = n ? run+1 : 0
    best = Math.max(best,run)
    let month = ''
    if (day.getUTCDate() === 1 && col-last >= 3 && col < 52) {
      month = `<text x="${x}" y="74">${months[day.getUTCMonth()]}</text>`
      last = col
    }
    return `${month}<g><title>${iso(day)} · ${n}</title>${square(x,y,levels(n))}</g>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 246" width="940" height="246">
<title>SkyLyn on TryHackMe · Top ${top}% · ${total} active days in the last 365 days</title>
<rect x=".5" y=".5" width="939" height="245" rx="14" fill="#100d13" stroke="#48313b"/>
<g font-family="Arial,sans-serif" font-size="14" fill="#cdbfc7">
<path fill="#ff4964" d="M34 15Q36 30 46 32Q36 34 34 49Q32 34 22 32Q32 30 34 15"/>
<text x="56" y="39" font-size="22" font-weight="bold" fill="#fff3f3">${total} active days</text>
<rect x="246" y="16" width="106" height="32" rx="16" fill="#461725" stroke="#93243f"/>
<text x="299" y="38" text-anchor="middle" font-weight="bold" font-size="17" fill="#ffa4ae">Top ${top}%</text>
<text x="914" y="38" text-anchor="end" font-size="17" fill="#ff93a1">TryHackMe  /  SkyLyn</text>
<text x="23" y="114">Mon</text><text x="23" y="146">Wed</text><text x="23" y="178">Fri</text>
${cells.join('\n')}
<text x="23" y="226">${label(days[0])} – ${label(days[364])}</text>
<text x="470" y="226" text-anchor="middle">Longest streak · ${best} ${best===1?'day':'days'}</text>
<text x="752" y="226">Less</text>${colors.map((_,i)=>square(793+16*i,214,i)).join('')}<text x="881" y="226">More</text>
</g></svg>\n`
}

const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
const first = new Date(Date.parse(today) - 364*86400000).getUTCFullYear()
const profile = await fetch('https://tryhackme.com/api/v2/public-profile?username=SkyLyn', {
  signal: AbortSignal.timeout(20000), headers: {Accept:'application/json'}
})
if (!profile.ok) throw Error('TryHackMe profile HTTP ' + profile.status)
const {data, status: profileStatus} = await profile.json()
const top = data?.topPercentage
if (profileStatus !== 'success' || !Number.isFinite(top) || top < 0 || top > 100)
  throw Error('Invalid TryHackMe percentile')

const counts = {}
for (let year=first; year<=Number(today.slice(0,4)); year++) {
  const url = 'https://tryhackme.com/api/v2/public-profile/yearly-activity?username=SkyLyn&year=' + year
  const res = await fetch(url, {signal: AbortSignal.timeout(20000), headers:{Accept:'application/json'}})
  if (!res.ok) throw Error('TryHackMe HTTP ' + res.status)
  const {status, data} = await res.json()
  if (status !== 'success' || !Array.isArray(data?.yearlyActivity) || !data.yearlyActivity.length)
    throw Error('Missing calendar for ' + year)
  for (const {date,count} of data.yearlyActivity) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isSafeInteger(count) || count<0)
      throw Error('Invalid activity data')
    counts[date] = count
  }
}
await writeFile('assets/tryhackme.svg', draw(today, counts, top))
