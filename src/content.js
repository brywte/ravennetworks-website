// Sitedeki tüm metin ve linkler burada.
import scpLogo from './scp-rp.webp'

export const about =
  'Raven Networks, 2020 yılında Xen Networks adıyla bir DarkRP sunucusu olarak başladı. ' +
  "Hatalarımızdan öğrenerek Raven Networks'e dönüştük. SCP-RP'yi sıfırdan yazmak bir yıldan fazla sürdü. " +
  'Karakter sistemi, sağlık sistemi, silah tabanı ve gözaltı mekanikleri hazır paket değil; ' +
  'hepsini kendimiz yazdık ve hâlâ yazıyoruz.'

export const features = [
  {
    title: 'Karakter Sistemi',
    description: 'Hesabında birden fazla karakter tutarsın. Her birinin kendi birimi, rütbesi ve biyografisi olur; menüden istediğine geçersin.',
  },
  {
    title: 'Yaralanma ve Müdahale',
    description: 'Canın bitince ölmezsin, yere düşersin. Takım arkadaşın gelip kaldırabilir; kimse gelmezse orada kalırsın.',
  },
  {
    title: "Whitelistli SCP Görevleri",
    description: "SCP oynamak için eğitimden geçmen gerekiyor. Discord üzerinden XP topluyor, rütbe atlıyor ve hangi SCP'leri alabileceğini açıyorsun.",
  },
  {
    title: 'Kendi Silah Sistemimiz',
    description: 'Hazır silah paketi kullanmıyoruz. Ateş modu, şarjör, eklenti ve geri tepme kendi yazdığımız tabanda; dengesi sunucuya göre ayarlı.',
  },
  {
    title: 'Gözaltı ve İnfaz',
    description: 'Kelepçe, arama, hücreye götürme ve infaz süreci mekanik olarak işliyor. Güvenlik sadece silah sıkmıyor.',
  },
]

// status: 'development' iken Bağlan butonu gizli. Yayına girince 'live' yap.
// statusUrl (isteğe bağlı): canlı oyuncu sayısı için JSON adresi, biçimi src/status.js içinde.
export const servers = [
  {
    name: 'SCP-RP',
    logo: scpLogo,
    status: 'development',
    ip: 'scp.ravennetworks.net:27015',
    statusUrl: '',
    description:
      "SCP Vakfı'nı daha önce hiç yaşamadığınız bir şekilde deneyimleyin! D Sınıfı'ndan araştırmaya, " +
      "MTF'lere ve daha fazlasına kadar, çok gizli SCP Muhafaza Tesisi'nde yerinizi bulacaksınız. " +
      'Umarım muhafaza kapısı kontrollerinde herhangi bir sorun yoktur...',
  },
]

export const team = [
  {
    name: 'm18cz',
    role: 'Kurucu',
    steam: 'https://steamcommunity.com/profiles/76561198346726849/',
    avatar: 'https://avatars.fastly.steamstatic.com/220fa1d7c1f6f0698ba6bb6b0d728dae07403a5c_full.jpg',
  },
]
