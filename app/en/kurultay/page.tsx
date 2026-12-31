import KurultayView from '../../_views/KurultayView'
import { alternates } from '../../i18n'

export const metadata = {
  title: 'Kurultay: Steppe War',
  description:
    'A tower defense and strategy war game on the steppe: build your camp, survive the night raids, conquer villages and walled cities, storm castles with your clan. Free on the App Store and Google Play.',
  alternates: alternates('/kurultay', 'en'),
  openGraph: {
    title: 'Kurultay: Steppe War',
    description: 'Build, defend, conquer. Free on the App Store and Google Play.',
    url: 'https://www.cemreacar.com/en/kurultay',
    siteName: 'Cemre Acar',
    images: ['/kurultay/sahne/paylasim-en.jpg'],
    locale: 'en_US',
    type: 'website',
  },
}

export default function KurultayPageEn() {
  return <KurultayView lang="en" />
}
