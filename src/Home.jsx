import { Link } from 'react-router'
import { about, features, servers, team } from './content'
import { Server } from './Servers'
import { Box, Icon } from './ui'
import raven from './raven.webp'

function Action({ href, to, icon, accent, disabled, children }) {
  const base = 'flex items-center gap-3 rounded-[3px] border border-line bg-tile px-3 py-2.5'
  const glyph = <span className={`grid size-8 place-items-center rounded-full bg-page ${accent ? 'text-raven' : 'text-dim'}`}><Icon name={icon} /></span>
  if (disabled) return <span className={`${base} cursor-not-allowed text-dim opacity-60`} title={disabled}>{glyph}{children}</span>
  const cls = `${base} text-ink hover:border-raven/50 hover:bg-bar hover:text-white`
  return to ? <Link to={to} className={cls}>{glyph}{children}</Link> : <a href={href} className={cls}>{glyph}{children}</a>
}

export default function Home() {
  const main = servers[0]
  return (
    <div className="grid gap-3 lg:grid-cols-[220px_1fr_290px]">
      <div className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          <Action href={`steam://connect/${main.ip}`} icon="play" accent disabled={main.status === 'development' && 'Sunucu geliştirme aşamasında'}>
            Sunucuya Bağlan
          </Action>
          <Action to="/sunucular" icon="server">Sunucular</Action>
        </div>
        <Box title="Takım">
          {team.map((p) => (
            <a key={p.name} href={p.steam} className="flex items-center gap-3 border-b border-line px-3 py-2 text-ink last:border-0 hover:bg-bar hover:text-white">
              <img src={p.avatar} alt="" width="36" height="36" referrerPolicy="no-referrer" className="size-9 rounded-[3px] bg-page" />
              <span>
                <b className="block font-semibold text-white">{p.name}</b>
                <span className="text-xs text-dim">{p.role}</span>
              </span>
            </a>
          ))}
        </Box>
      </div>

      <div className="order-first space-y-3 lg:order-none">
        <Box title="Biz Kimiz">
          <div className="relative overflow-hidden p-4">
            <img src={raven} alt="" className="pointer-events-none absolute -right-6 -bottom-6 w-56 opacity-[0.07]" />
            <p className="relative text-[14px] leading-7">{about}</p>
          </div>
        </Box>
        <Box title="Özellikler">
          {features.map((f, i) => (
            <div key={f.title} className="flex gap-3 border-b border-line px-3 py-3 last:border-0">
              <span className="w-5 shrink-0 pt-px font-bold text-raven tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="text-xs text-ink/80">{f.description}</p>
              </div>
            </div>
          ))}
        </Box>
      </div>

      <div className="space-y-3">
        <Box title="Sunucularımız" right={<Link to="/sunucular" className="flex items-center gap-1 font-normal">Tümü <Icon name="arrow" className="size-3" /></Link>}>
          {servers.map((s) => <Server key={s.name} server={s} />)}
        </Box>
      </div>
    </div>
  )
}
