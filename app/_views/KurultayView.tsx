import Image from 'next/image'
import Link from 'next/link'
import localFont from 'next/font/local'
import { Mail, FileText, Shield, UserX, Route, Trophy, Sparkles, Instagram, Youtube, Swords, CalendarDays, Hammer, Map, PawPrint, Users, Gift } from 'lucide-react'
import StoreBadges from '../yelken/StoreBadges'
import { href, type Lang } from '../i18n'
import legal from '../kurultay/legal.json'

/** Oyunun başlık yazısı (Alegreya SC). Türkçede "i" noktasını koruyan kesim kullanılır. */
const baslikTr = localFont({ src: '../fonts/AlegreyaSC-Bold-TR.woff', weight: '700', display: 'swap' })
const baslikEn = localFont({ src: '../fonts/AlegreyaSC-Bold.woff', weight: '700', display: 'swap' })

/** Kurultay'ın hesapları (Instagram, TikTok ve Facebook'ta kullanıcı adı kurultay.game). */
const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/kurultay.game', icon: <Instagram size={16} /> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@kurultay.game', icon: null },
  { label: 'YouTube', href: 'https://www.youtube.com/@cmracardev', icon: <Youtube size={16} /> },
  { label: 'Facebook', href: 'https://www.facebook.com/kurultay.game', icon: null },
  { label: 'X', href: 'https://x.com/cmracar', icon: null },
]
const NEWS_ICONS = [<Map key="0" size={22} />, <Users key="1" size={22} />, <PawPrint key="2" size={22} />, <Sparkles key="3" size={22} />, <Hammer key="4" size={22} />, <Gift key="5" size={22} />]
const FEATURE_ICONS = [<Route key="0" size={22} />, <Swords key="1" size={22} />, <Trophy key="2" size={22} />, <CalendarDays key="3" size={22} />]

/**
 * Metinler 0.2.30 mağaza metninden (kurultay/Docs/store/metin_0230).
 * Ekranlar mağaza kareleri (Docs/store/magaza/{tr,en}_play_0N_*.jpg, alttaki yazı
 * şeridi kesilir → 1600×723, public/kurultay/screens/{tr,en}/0N.jpg; sıra: oba,
 * kale, Karakol, Gökbörü, boy, bey, mağara ve şehir, Akın Yolu).
 * Kapak: kurultay/tools/store/yeni_yuz.py "zafer" sahnesi → public/kurultay/sahne.
 */
const COPY = {
  tr: {
    back: 'Projeler',
    name: 'Kurultay: Bozkır Savaşı',
    slogan: 'Kur, koru, fethet',
    body: 'Bozkırda geçen bir savaş oyunu. Obanı kur, gece akınlarını karşıla, ordunla sınırı geçip köyleri ve surlu şehirleri fethet, boyunla kale kuşat.',
    platforms: 'Ücretsiz · iPhone, iPad ve Android',
    follow: 'Takip et',
    trailerTitle: 'Fragman',
    trailer: 'PsDJQiUw6wE',
    shotsTitle: 'Bozkırda seni ne bekliyor?',
    shots: [
      { title: 'Obanı kur, koru', desc: 'Gündüz otağının çevresine kuleler, sur ve er çadırları kur. Gece akıncılar dört yandan gelir; Gökbörü’yü savaşın ortasında kendin yönet.' },
      { title: 'Kaleleri fethet', desc: 'Koçbaşı, merdiven, mancınık ve kuşatma kulesiyle surlu şehirleri al. Aldığın yer obana haraç gönderir.' },
      { title: 'Karakolunu büyüt', desc: 'Sınırda üssünü kur, asker topla, bölüğünle sefere çık. Yapıların on seviye boyunca büyür.' },
      { title: 'Gökbörü’yü donat', desc: 'Kılıcını, yayını, mızrağını, zırhını ve atını güçlendir; gücün her seferde biraz daha artar.' },
      { title: 'Boyunla savaş', desc: 'Bir boya katıl ya da kendi boyunu kur. Hafta içi düşman kalesine birlikte akın edin, hafta sonu surunuzu savunun.' },
      { title: 'Beyleri devir', desc: 'Her beş gecede bir bey çıkar: Kızılmızrak, Demir Tarkan, Kızıl Hatun. Hamlesini izle, yerini ona göre al.' },
      { title: 'Mağaraları, şehirleri yağmala', desc: 'Haritadaki her yerin kendi yapısı, savunması ve küçük bir olayı var.' },
      { title: 'Atını sür', desc: 'Akın Yolu’nda yangın arkandan gelirken sonsuz yolda ilerle; ayın ilk 10’una gir, Yol Beyi ol.' },
    ],
    newsKicker: 'Son güncelleme · 0.2.30',
    newsTitle: 'Bozkır yenilendi: Fetih başladı!',
    news: [
      { title: 'Fetih', desc: 'Sınırda Karakol’unu kur; önce köyler ve mağaralar, sonra kasabalar, en sonunda surlu şehirler.' },
      { title: 'Kale Kuşatması', desc: 'Öbür modlardaki emeğin artık boyunun kuşatmasında da güç verir.' },
      { title: 'Kayıp Boyun İzi', desc: 'Kurdun izini sür, sisin ardındaki yedi otağı bul. Bütün etkinlikler Takvim’de.' },
      { title: 'Dallanan Kam Ağacı', desc: '18 yeni yoldan kendininkini seç.' },
      { title: 'Usta İşi', desc: 'Kılıcına, yayına, mızrağına ve eyerine yeni biçimler döv.' },
      { title: 'Düello Sandığı', desc: 'Üç düello kazan, sandığı aç.' },
    ],
    moreTitle: 'Ve dahası',
    features: [
      { title: 'Göç ve Kurultay', desc: 'Otlak tükenince obanı kağnılara yükle, pusulardan geçir. Beyi yenince boylar otağında toplanır; her ant bir nimet ve bir yük getirir.' },
      { title: 'Düello', desc: 'Başka oyuncuların Gökbörü’süyle kapış, Nam kazan, Bakır Ligi’nden Gök Ligi’ne yüksel.' },
      { title: 'Haftanın Destanı', desc: 'Her hafta herkese aynı harita, aynı akınlar, eşit güç. Haftalık sıralamada yerini al.' },
      { title: 'Her gün bir neden', desc: 'Etkinlik Takvimi, günlük hediye ve Bey’in Buyrukları. Düşsen de her sefer seni güçlendirir.' },
    ],
    facts: [
      ['Diller', 'Türkçe, İngilizce, Almanca, İspanyolca, Rusça'],
      ['Fiyat', 'Ücretsiz; reklam ve uygulama içi satın alma içerir'],
      ['Yapım', 'Cemre Acar · Unity 6, C#, Supabase'],
    ],
    ctaTitle: 'Oban seni bekliyor',
    legalLabel: 'Yasal ve destek',
  },
  en: {
    back: 'Projects',
    name: 'Kurultay: Steppe War',
    slogan: 'Build, defend, conquer',
    body: 'A tower defense and strategy war game on the steppe. Build your camp, survive the night raids, lead your army across the border to conquer villages and walled cities, and storm castles with your clan.',
    platforms: 'Free · iPhone, iPad and Android',
    follow: 'Follow',
    trailerTitle: 'Trailer',
    trailer: 'OjH5alG_sm0',
    shotsTitle: 'What awaits you on the steppe?',
    shots: [
      { title: 'Build and defend your camp', desc: 'By day, raise towers, walls and barracks around your Great Tent. At night raiders come from every side, and you lead Gökbörü in the middle of the battle.' },
      { title: 'Conquer castles', desc: 'Take walled cities with rams, ladders, catapults and siege towers. Conquered places send tribute to your camp.' },
      { title: 'Grow your Outpost', desc: 'Build a base on the border, gather soldiers and march out with your company. Your buildings grow through ten levels.' },
      { title: 'Gear up Gökbörü', desc: 'Strengthen your sword, bow, spear, armour and horse, and grow a little stronger with every campaign.' },
      { title: 'Fight with your clan', desc: 'Join a clan or found your own. Raid the enemy fortress together on weekdays, and defend your wall at the weekend.' },
      { title: 'Bring down warlords', desc: 'Every fifth night a warlord rides in: Redlance, the Iron Tarkhan, the Crimson Khatun. Read the wind-up and take your place.' },
      { title: 'Raid caves and cities', desc: 'Every place on the map has its own buildings, its own defence and a small event of its own.' },
      { title: 'Ride your horse', desc: 'On the Raid Road, ride an endless trail with the wildfire at your back. Reach the month’s top 10 and become a Road Lord.' },
    ],
    newsKicker: 'Latest update · 0.2.30',
    newsTitle: 'The steppe is renewed: Conquest begins!',
    news: [
      { title: 'Conquest', desc: 'Build your Outpost on the border. Start with villages and caves, move on to towns, then lay siege to walled cities.' },
      { title: 'Fortress Siege', desc: 'Your work in other modes now adds strength to your clan’s siege too.' },
      { title: 'The Lost Clan’s Trail', desc: 'Follow the wolf and find seven tents in the mist. All events live in the Calendar.' },
      { title: 'A branching Kam Tree', desc: 'Choose your own from 18 new paths.' },
      { title: 'Masterwork', desc: 'Forge new forms for your sword, bow, spear and saddle.' },
      { title: 'Duel Chest', desc: 'Win three duels and open the chest.' },
    ],
    moreTitle: 'And more',
    features: [
      { title: 'Migration and the Kurultay', desc: 'When the pasture runs dry, load your camp onto carts and get past the ambushes. Defeat a warlord and the clans gather in your tent: every oath brings a blessing and a burden.' },
      { title: 'Duels', desc: 'Face other players’ heroes, win Renown and climb from the Copper League to the Sky League.' },
      { title: 'Weekly Saga', desc: 'Every week: the same map, the same raids and equal power for everyone. Climb the leaderboard.' },
      { title: 'Something every day', desc: 'The Event Calendar, daily gifts and the Bey’s Orders. Even when you fall, every campaign makes you stronger.' },
    ],
    facts: [
      ['Languages', 'English, Turkish, German, Spanish, Russian'],
      ['Price', 'Free; contains ads and in-app purchases'],
      ['Made by', 'Cemre Acar · Unity 6, C#, Supabase'],
    ],
    ctaTitle: 'Your camp is waiting',
    legalLabel: 'Legal and support',
  },
}

const documents = [
  { href: '/kurultay/gizlilik', label: 'Gizlilik Politikası', lang: 'TR', icon: <Shield size={18} /> },
  { href: '/kurultay/kosullar', label: 'Kullanım Koşulları', lang: 'TR', icon: <FileText size={18} /> },
  { href: '/kurultay/privacy', label: 'Privacy Policy', lang: 'EN', icon: <Shield size={18} /> },
  { href: '/kurultay/terms', label: 'Terms of Use', lang: 'EN', icon: <FileText size={18} /> },
  { href: '/kurultay/hesap-silme', label: 'Hesap Silme', lang: 'TR', icon: <UserX size={18} /> },
  { href: '/kurultay/delete-account', label: 'Account Deletion', lang: 'EN', icon: <UserX size={18} /> },
]

/** Oyundaki kızıl şeridin elmas işlemesi. */
function Serit() {
  return (
    <div aria-hidden="true" className="h-[14px] border-y border-[#d9a441]/70 bg-[#7a1a16]">
      <svg width="100%" height="12" className="block">
        <defs>
          <pattern id="kurultay-elmas" width="22" height="12" patternUnits="userSpaceOnUse">
            <path d="M5 6l4-3.5L13 6l-4 3.5z" fill="#f4dfae" />
            <circle cx="19" cy="6" r="1.3" fill="#e0a948" />
          </pattern>
        </defs>
        <rect width="100%" height="12" fill="url(#kurultay-elmas)" />
      </svg>
    </div>
  )
}

export default function KurultayView({ lang }: { lang: Lang }) {
  const { brand } = legal
  const c = COPY[lang]
  const baslik = lang === 'en' ? baslikEn.className : baslikTr.className
  const h2 = `${baslik} text-balance text-center text-3xl text-[#f2cd7a] md:text-[2.75rem] md:leading-tight`

  return (
    // Oyunun kendi rengi: koyu deri, altın kenar, kızıl şerit; sitenin açık ya da koyu temasından bağımsız
    <main lang={lang} className="bg-[#170b0a] text-[#f6ead2]">
      {/* KAPAK */}
      <section className="relative isolate overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" srcSet="/kurultay/sahne/kapak-dik.jpg" width={1080} height={1350} />
          <img
            src="/kurultay/sahne/kapak.jpg"
            alt=""
            width={2560}
            height={1200}
            fetchPriority="high"
            className="block aspect-[10/9] h-auto w-full object-cover object-[50%_40%] md:absolute md:inset-0 md:-z-10 md:h-full md:aspect-auto md:object-[70%_60%]"
          />
        </picture>
        <div className="absolute inset-x-0 top-0 -z-10 hidden h-full bg-gradient-to-r from-[#170b0a] via-[#170b0a]/75 via-35% to-transparent to-65% md:block" />
        <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-1/4 bg-gradient-to-t from-[#170b0a] to-transparent md:block" />
        <div className="relative mx-auto -mt-24 max-w-6xl bg-gradient-to-b from-transparent via-[#170b0a] via-[6rem] to-[#170b0a] px-5 pb-14 text-center md:mt-0 md:flex md:min-h-[680px] md:flex-col md:justify-center md:bg-none md:px-8 md:py-16 md:text-left">
          <div className="mx-auto w-full max-w-[460px] md:mx-0">
            <h1 className="sr-only">{c.name}</h1>
            <Image
              src={lang === 'en' ? '/kurultay/logo-en.png' : '/kurultay/logo.png'}
              alt={c.name}
              width={1200}
              height={lang === 'en' ? 626 : 638}
              priority
              className="mx-auto h-auto w-[82%] drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)] md:w-full"
            />
            <p className={`${baslik} mt-5 text-center text-3xl text-[#fff3d6] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] md:text-4xl`}>{c.slogan}</p>
            <p className="mt-5 text-lg leading-relaxed text-[#f6ead2]/90">{c.body}</p>
            <div className="mt-7 flex justify-center md:justify-start [&>div]:justify-center">
              <StoreBadges app="kurultay" lang={lang} />
            </div>
            <p className="mt-4 text-sm text-[#f6ead2]/75">{c.platforms}</p>
          </div>
        </div>
        <Link
          href={href(lang, '/projects')}
          className="absolute left-5 top-5 rounded-md bg-black/45 px-3 py-1.5 text-sm text-white/90 hover:bg-black/65 hover:text-white md:left-8"
        >
          ← {c.back}
        </Link>
      </section>
      <Serit />

      {/* FRAGMAN: YouTube (çerezsiz gömme), TR ve EN ayrı video */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
        <h2 className={h2}>{c.trailerTitle}</h2>
        <div className="mt-8 aspect-video w-full overflow-hidden rounded-xl border-2 border-[#c08a35] bg-black shadow-2xl shadow-black/60">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${c.trailer}?rel=0`}
            title={`${c.name} — ${c.trailerTitle}`}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full"
          />
        </div>
      </section>

      {/* SAHNELER */}
      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <h2 className={h2}>{c.shotsTitle}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {c.shots.map((shot, i) => (
            <figure key={shot.title} className="flex flex-col overflow-hidden rounded-xl border-2 border-[#c08a35] bg-[#2a100e] shadow-xl shadow-black/50">
              <Image
                src={`/kurultay/screens/${lang}/0${i + 1}.jpg`}
                alt={`Kurultay — ${shot.title}`}
                width={1600}
                height={723}
                className="h-auto w-full"
              />
              <Serit />
              <figcaption className="flex-1 bg-gradient-to-b from-[#5a1512] to-[#2a100e] px-5 pb-6 pt-4 md:px-6">
                <span className={`${baslik} block text-2xl text-[#fff3d6]`}>{shot.title}</span>
                <span className="mt-2 block leading-relaxed text-[#f6ead2]/85">{shot.desc}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* SON GÜNCELLEME: parşömen */}
      <Serit />
      <section className="bg-[#ecd9b0] text-[#3a2415]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <p className="text-center text-sm font-medium text-[#8a2a1c]">{c.newsKicker}</p>
          <h2 className={`${baslik} mt-2 text-balance text-center text-3xl text-[#5a1512] md:text-[2.75rem] md:leading-tight`}>{c.newsTitle}</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.news.map((n, i) => (
              <li key={n.title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[#c08a35] bg-[#5a1512] text-[#f2cd7a]">{NEWS_ICONS[i]}</span>
                <span>
                  <h3 className={`${baslik} text-xl text-[#5a1512]`}>{n.title}</h3>
                  <p className="mt-1 leading-relaxed">{n.desc}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Serit />

      {/* DAHASI */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h2 className={h2}>{c.moreTitle}</h2>
        <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {c.features.map((f, i) => (
            <div key={f.title} className="flex gap-4">
              <span className="mt-1 text-[#e0a948]">{FEATURE_ICONS[i]}</span>
              <div>
                <h3 className={`${baslik} text-2xl text-[#fff3d6]`}>{f.title}</h3>
                <p className="mt-1.5 leading-relaxed text-[#f6ead2]/85">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <dl className="mt-14 grid gap-6 border-t border-[#c08a35]/50 pt-8 md:grid-cols-3">
          {c.facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-[#e0a948]">{k}</dt>
              <dd className="mt-1 text-[#f6ead2]/90">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ÇAĞRI */}
      <section className="border-y border-[#c08a35]/60 bg-gradient-to-b from-[#5a1512] to-[#3a0f0d] px-5 py-14 text-center">
        <h2 className={h2}>{c.ctaTitle}</h2>
        <div className="mt-7 flex justify-center [&>div]:justify-center">
          <StoreBadges app="kurultay" lang={lang} />
        </div>
        <ul aria-label={c.follow} className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {SOCIAL.map(s => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#f6ead2]/85 hover:text-white">
                {s.icon} {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* YASAL */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <h2 className={`${baslik} text-2xl text-[#f2cd7a]`}>{c.legalLabel}</h2>
        <ul className="mt-5 grid gap-x-10 border-b border-[#f6ead2]/15 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map(doc => (
            <li key={doc.href} className="border-t border-[#f6ead2]/15">
              <Link href={doc.href} className="group flex items-center gap-3 py-4">
                <span className="text-[#e0a948]">{doc.icon}</span>
                <span className="flex-1 group-hover:text-[#f2cd7a]">{doc.label}</span>
                <span className="text-xs text-[#f6ead2]/60">{doc.lang}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-2 text-sm text-[#f6ead2]/70">
          <span>{brand.copyright}</span>
          <a href={`mailto:${brand.supportEmail}`} className="inline-flex w-fit items-center gap-2 text-[#f6ead2] hover:text-[#f2cd7a]">
            <Mail size={16} /> {brand.supportEmail}
          </a>
        </div>
      </section>
    </main>
  )
}
