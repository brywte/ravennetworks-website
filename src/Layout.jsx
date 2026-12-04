import { Link, NavLink, Outlet } from 'react-router'
import { servers } from './content'
import { serverState, useServerStatus } from './status'
import logo from './logo.webp'

const navClass = ({ isActive }) => (isActive ? 'text-white' : 'text-ink/75 hover:text-white')

export default function Layout() {
  const main = servers[0]
  const { dot, label } = serverState(main, useServerStatus(main))
  return (
    <>
      <div className="h-0.5 bg-[linear-gradient(90deg,#5b2a86,#f2295b,#f5a06b)]" />
      <div className="mx-auto max-w-[1100px] space-y-3 px-3 py-4">
        <header className="overflow-hidden rounded-[3px] border border-line bg-box">
          <div className="flex items-center justify-between gap-4 px-3 py-3">
            <Link to="/">
              <img src={logo} alt="Raven Networks" className="h-10 w-auto" />
            </Link>
            {main.status !== 'development' && (
              <a href={`steam://connect/${main.ip}`} className="rounded-[3px] bg-raven px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-raven-hi">
                Bağlan
              </a>
            )}
          </div>
          <nav className="flex flex-wrap gap-x-4 bg-bar px-3 py-2 text-xs">
            <NavLink to="/" end className={navClass}>Ana Sayfa</NavLink>
            <NavLink to="/sunucular" className={navClass}>Sunucular</NavLink>
          </nav>
          <p className="flex items-center gap-2 px-3 py-2 text-xs">
            <span className={`size-2 rounded-full ${dot}`} />
            {main.name}: {label}
          </p>
        </header>

        <Outlet />

        <footer className="flex justify-between rounded-[3px] border border-line bg-box px-3 py-2 text-xs">
          <span>Raven Networks {new Date().getFullYear()}</span>
          <span className="text-dim">Garry's Mod SCP-RP Topluluğu</span>
        </footer>
      </div>
    </>
  )
}
