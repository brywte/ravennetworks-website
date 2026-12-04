import { useQuery } from '@tanstack/react-query'

// statusUrl must return JSON: { "online": true, "players": 12, "max": 32, "map": "rp_site19" }
// and allow CORS. (BattleMetrics' API needs a paid subscription since 2026, so it is not used.)
export function useServerStatus(server) {
  return useQuery({
    queryKey: ['server', server.statusUrl],
    enabled: server.status !== 'development' && !!server.statusUrl,
    refetchInterval: 60_000,
    queryFn: async () => {
      const res = await fetch(server.statusUrl)
      if (!res.ok) throw new Error(`status ${res.status}`)
      return res.json()
    },
  })
}

export function serverState(server, { isPending, isError, data }) {
  if (server.status === 'development') return { dot: 'bg-amber-400', label: 'Geliştirme aşamasında' }
  if (!server.statusUrl) return { dot: 'bg-green-500', label: 'Yayında' }
  if (isPending) return { dot: 'bg-dim', label: 'Yükleniyor…' }
  if (isError) return { dot: 'bg-dim', label: 'Durum alınamadı' }
  if (!data.online) return { dot: 'bg-raven', label: 'Kapalı' }
  return { dot: 'bg-green-500', label: `Çevrimiçi · ${data.players}/${data.max}` }
}
