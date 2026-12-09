import KurultayView from '../../_views/KurultayView'
import { alternates } from '../../i18n'

export const metadata = {
  title: 'Kurultay: Steppe War',
  description:
    'Kurultay: build your camp on the steppe, hold the night raids with Gökbörü, migrate when the pasture runs dry and be named Khan. Free on the App Store and Google Play. A game by Cemre Acar.',
  alternates: alternates('/kurultay', 'en'),
  openGraph: {
    title: 'Kurultay: Steppe War',
    description: 'Hero-controlled base defence, migration and light roguelite; free on the App Store and Google Play.',
    url: 'https://www.cemreacar.com/en/kurultay',
    siteName: 'Cemre Acar',
    images: ['/kurultay/screens/en/01.jpg'],
    locale: 'en_US',
    type: 'website',
  },
}

export default function KurultayPageEn() {
  return <KurultayView lang="en" />
}
