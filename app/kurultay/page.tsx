import KurultayView from '../_views/KurultayView'
import { alternates } from '../i18n'

export const metadata = {
  title: 'Kurultay: Bozkır Savaşı',
  description:
    'Bozkırda geçen savaş oyunu: obanı kur, gece akınlarını karşıla, köyleri ve surlu şehirleri fethet, boyunla kale kuşat. App Store ve Google Play’de ücretsiz.',
  alternates: alternates('/kurultay', 'tr'),
  openGraph: {
    title: 'Kurultay: Bozkır Savaşı',
    description: 'Kur, koru, fethet. App Store ve Google Play’de ücretsiz.',
    url: 'https://www.cemreacar.com/kurultay',
    siteName: 'Cemre Acar Portfolio',
    images: ['/kurultay/sahne/paylasim-tr.jpg'],
    type: 'website',
  },
}

export default function KurultayPage() {
  return <KurultayView lang="tr" />
}
