import { useState } from 'react'
import { servers } from './content'
import { serverState, useServerStatus } from './status'
import { Box, Icon } from './ui'

// wide: full card for the Sunucular page (two columns + connect button); otherwise sidebar size.
export function Server({ server, wide }) {
  const { dot, label } = serverState(server, useServerStatus(server))
  const [copied, setCopied] = useState(false)
  const dev = server.status === 'development'

  const copy = async () => {
    await navigator.clipboard.writeText(server.ip)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className={`grid gap-3 border-b border-line p-3 last:border-0 ${wide ? 'md:grid-cols-[260px_1fr] md:gap-6 md:p-4' : ''}`}>
      <div className="space-y-2">
        <img src={server.logo} alt={server.name} className="h-9 w-auto" />
        <div className="flex items-center gap-1.5 text-xs text-dim">
          <span className={`size-2 rounded-full ${dot}`} />
          {label}
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[3px] border border-line bg-page px-2 py-1.5">
          <code className="truncate text-xs">{server.ip}</code>
          <button onClick={copy} title="IP'yi kopyala" aria-label="IP'yi kopyala" className="flex shrink-0 items-center gap-1 text-xs text-dim hover:text-white">
            {copied ? 'Kopyalandı' : <Icon name="copy" className="size-3.5" />}
          </button>
        </div>
        {wide &&
          (dev ? (
            <span className="block cursor-not-allowed rounded-[3px] border border-line px-3 py-2 text-center text-xs font-bold uppercase tracking-wide text-dim">
              Yakında
            </span>
          ) : (
            <a href={`steam://connect/${server.ip}`} className="block rounded-[3px] bg-raven px-3 py-2 text-center text-xs font-bold uppercase tracking-wide text-white hover:bg-raven-hi">
              Bağlan
            </a>
          ))}
      </div>
      <p className={wide ? 'text-[14px] leading-7' : 'text-xs'}>{server.description}</p>
    </div>
  )
}

export default function Servers() {
  return (
    <Box title="Sunucularımız" right={<span className="font-normal text-dim">{servers.length} sunucu</span>}>
      <p className="border-b border-line px-4 py-3 text-dim">
        Her biri kendine özgü mekanikler ve özelliklere sahip özel sunucularımızı keşfedin.
      </p>
      {servers.map((s) => <Server key={s.name} server={s} wide />)}
    </Box>
  )
}
