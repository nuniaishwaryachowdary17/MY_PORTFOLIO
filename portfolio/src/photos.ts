import type { ProjectId } from './content'

/**
 * Photos from Unsplash (free to use under the Unsplash License), loaded from its servers.
 * They set the mood. They aren't from any of the project datasets.
 * Order for each project: the phone, six wall pictures, the laptop screen.
 * To use your own, put a file in /public/photos and write its name, such as 'photos/lab.jpg', in place of an id.
 */
export type Photo = { id: string; by: string }
const list = (s: string): Photo[] => s.trim().split(/\s*\n\s*/).map((l) => ({ id: l.split(' ')[0], by: l.split(' ')[1] ?? '' }))

export const photos: Record<ProjectId, Photo[]> = {
  'sewage': list(`
    1708397671739-9cf9a3e210eb michaeldouglas
    1790541406257-88d57221a87e iridial_
    1646714458816-98488c4fa81f ling_hua
    1708397749573-f404344f0048 michaeldouglas
    1597189519527-b74ca2617f6e alejandromoron27
    1619032099834-34a26ff3c159 jefersonsantu
    1562448079-7557fc7f04e9 charlotablunarova
    1685476322398-6b7cc73aafc1 souheras
  `),
  'federated': list(`
    1785682231847-93265d8e633d valentinlacoste
    1607706009771-de8808640bcf afgprogrammer
    1784652852605-6945598f2af3 tonymarinescu
    1614741118887-7a4ee193a5fa safarslife
    1608306448197-e83633f1261c afgprogrammer
    1520583457224-aee11bad5112 altumcode
    1785682117346-4b114502e9b8 valentinlacoste
    1638482856830-16b0e15fcf2c agforl24
  `),
  'citrus': list(`
    1703476906067-b33358c61837 elianna_gill03
    1639126492973-9b3b0ea33d91 dafidvor
    1694771374989-9797676bf1ef crea_tenew7
    1639126492619-314152b71c7e dafidvor
    1663794284819-d6979b1aa242 aryasphotodiary
    1654140628576-eafc87c0549d timmossholder
    1585939268339-886c9643ee98 deluxemodern
    1639126492500-3435cfbc1953 dafidvor
  `),
  'waste': list(`
    1760307837830-5d5d31fcf25f cameraobscura2000
    1767459516949-cbc6d219a595 ricky007
    1616118133760-b7446bd5b2d7 charlesdeluvio
    1640658541354-1175a1d7d768 filipe_cantador
    1629076087430-5cb6dd40b447 kierinsightarchives
    1782645661848-ad5673d749c3 jackseeberry
    1561503412-852800622772 kor4insky
    1764529310915-f73129d29c22 js99
  `),
  'streaming': list(`
    1762541693135-fb989de961e1 iamrafimohammed
    1620145648299-f926ac0a9470 tuan1561
    1640646294664-9e184467bfbc tronle_sg
    1557339445-faa322b7e4cf mostafaishmam
    1604975701397-6365ccbd028a merchusey
    1766844649143-af98d71e346b veloradio
    1648547254221-1d1be0a1193c alexeydemidov
    1688678004647-945d5aaf91c1 visualzheer
  `),
  'hate-speech': list(`
    1635714257063-3277d61cb1df mk__s
    1533226458520-6f71cffeaa6a fabiosbruun
    1675126217708-9f7947119413 lauraolsen
    1684086974487-0d3d2cfb4fba miguelalcantara
    1769167693699-ff3e3b91abb5 anwaltzzz
    1652643105908-d1e6eea8c147 lereverdo
    1538922834563-a49edd1ac1a2 helloimnik
    1635714257063-3277d61cb1df mk__s
  `),
}

export function photoUrl({ id }: Photo, w: number, h: number) {
  if (/\.\w{3,4}$/.test(id)) return import.meta.env.BASE_URL + id
  if (import.meta.env.VITE_LOCAL_PHOTOS) return `${import.meta.env.BASE_URL}photos/${id}.jpg`
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`
}

export const photographers = [...new Set(Object.values(photos).flat().map((p) => p.by))].filter(Boolean).sort()
