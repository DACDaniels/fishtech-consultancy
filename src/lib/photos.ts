// Photos used across the site, in two groups. `photos` are FishTech's own ponds: a caption says
// where one was taken only when we know, so no page suggests a pond is somewhere it is not.
// `places` and `wildlife` show the towns and the birds. They come from Wikimedia Commons under
// free licences that allow business use, cropped to fit, and each one carries its credit.
import type { ImageMetadata } from 'astro';
import nets from '../assets/projects/pond-construction-nyatsime-1.webp';
import netsTall from '../assets/projects/pond-construction-nyatsime-2.webp';
import netsClose from '../assets/projects/pond-construction-nyatsime-3.webp';
import linerLaid from '../assets/photos/nyatsime-liner-laid.jpg';
import linerCrew from '../assets/photos/nyatsime-liner-crew-1.jpg';
import linerEvening from '../assets/photos/nyatsime-liner-crew-2.jpg';
import linerSunset from '../assets/photos/nyatsime-liner-sunset.jpg';
import crew from '../assets/photos/ponds-crew-lining.jpg';
import finished from '../assets/photos/pond-finished-1.jpg';
import finishedWide from '../assets/photos/pond-finished-2.jpg';
import february from '../assets/photos/pond-february.jpg';
import filled from '../assets/photos/pond-filled-farm.jpg';
import fish from '../assets/photos/fingerlings-under-net-1.jpg';
import fishNet from '../assets/photos/fingerlings-under-net-2.jpg';
import harareJacaranda from '../assets/places/harare-jacaranda.webp';
import masvingoGreatZimbabwe from '../assets/places/masvingo-great-zimbabwe.webp';
import chinhoyiSleepingPool from '../assets/places/chinhoyi-sleeping-pool.webp';
import maronderaSable from '../assets/places/marondera-sable.webp';
import murehwaFarms from '../assets/places/murehwa-farms.webp';
import karoiHomestead from '../assets/places/karoi-homestead.webp';
import nortonLakeChivero from '../assets/places/norton-lake-chivero.webp';
import kadomaTownHall from '../assets/places/kadoma-town-hall.webp';
import harareLakeChivero from '../assets/places/harare-lake-chivero.webp';
import masvingoLakeMutirikwi from '../assets/places/masvingo-lake-mutirikwi.webp';
import chinhoyiCaves from '../assets/places/chinhoyi-caves.webp';
import maronderaRockAgama from '../assets/places/marondera-rock-agama.webp';
import murehwaRockPaintings from '../assets/places/murehwa-rock-paintings.webp';
import karoiRiverBridge from '../assets/places/karoi-river-bridge.webp';
import kadomaSunset from '../assets/places/kadoma-sunset.webp';
import dryGround from '../assets/places/dry-ground.webp';
import fishEagleLakeChivero from '../assets/wildlife/fish-eagle-lake-chivero.webp';
import reedCormorant from '../assets/wildlife/reed-cormorant.webp';
import piedKingfisher from '../assets/wildlife/pied-kingfisher.webp';
import greyHeron from '../assets/wildlife/grey-heron.webp';
import littleEgret from '../assets/wildlife/little-egret.webp';
import nileTilapia from '../assets/wildlife/nile-tilapia.webp';

export interface Credit { by: string; licence: string; licenceUrl?: string; source: string }
export interface PagePhoto { src: ImageMetadata; alt: string; caption: string; credit?: Credit }

const licences = {
  'CC BY 2.0': 'by/2.0', 'CC BY 3.0': 'by/3.0', 'CC BY 4.0': 'by/4.0',
  'CC BY-SA 2.0': 'by-sa/2.0', 'CC BY-SA 3.0': 'by-sa/3.0', 'CC BY-SA 4.0': 'by-sa/4.0',
  CC0: '', 'public domain': '',
};
/** The credit for a Wikimedia Commons file, named exactly as it is there. */
function commons(file: string, by: string, licence: keyof typeof licences): Credit {
  const path = licences[licence];
  return {
    by, licence,
    licenceUrl: path ? `https://creativecommons.org/licenses/${path}/` : undefined,
    source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
  };
}

export const photos = {
  nets: { src: nets, alt: 'Lined fish ponds full of water with bird and predator nets over them', caption: 'Ponds we built and netted at Nyatsime, near Harare.' },
  netsTall: { src: netsTall, alt: 'A netted fish pond with two more lined ponds behind it', caption: 'Netted ponds we built at Nyatsime, near Harare.' },
  netsClose: { src: netsClose, alt: 'Bird net stretched over a lined fish pond', caption: 'A net over the whole pond, at Nyatsime, near Harare.' },
  linerLaid: { src: linerLaid, alt: 'Black pond liner laid in a newly dug fish pond', caption: 'New liner in a pond we dug at Nyatsime, near Harare.' },
  linerCrew: { src: linerCrew, alt: 'A FishTech worker standing in a large pond while the liner is fitted', caption: 'Fitting the liner at Nyatsime, near Harare.' },
  linerEvening: { src: linerEvening, alt: 'A worker smoothing black liner down the side of a new pond', caption: 'Smoothing the liner at Nyatsime, near Harare.' },
  linerSunset: { src: linerSunset, alt: 'A large fish pond lined with black liner at sunset', caption: 'Lined and ready to fill, at Nyatsime, near Harare.' },
  crew: { src: crew, alt: 'The FishTech crew working on several lined fish ponds', caption: 'Our crew fitting liner across several ponds, September 2025.' },
  finished: { src: finished, alt: 'A finished lined fish pond full of water under a blue sky', caption: 'A pond we finished in October 2025.' },
  finishedWide: { src: finishedWide, alt: 'A new lined fish pond filled with water on open ground', caption: 'A lined pond we built, filled and holding water.' },
  february: { src: february, alt: 'A full lined fish pond with trees behind it', caption: 'One of our lined ponds, full in February.' },
  filled: { src: filled, alt: 'A filled fish pond beside farm buildings', caption: 'A pond we built on a farm, just filled.' },
  fish: { src: fish, alt: 'Young tilapia swimming in green pond water under a net', caption: 'Young tilapia under a bird net, February 2026.' },
  fishNet: { src: fishNet, alt: 'Net squares over green pond water with young tilapia below', caption: 'The net sits above the water, with young tilapia below, February 2026.' },
} satisfies Record<string, PagePhoto>;

/** The towns themselves. */
export const places = {
  harareJacaranda: {
    src: harareJacaranda, alt: 'A jacaranda tree in purple flower beside tall buildings in Harare', caption: 'Jacaranda season in Harare.',
    credit: commons('Harare - Harare3497.jpg', 'lumoplank', 'CC0'),
  },
  harareLakeChivero: {
    src: harareLakeChivero, alt: 'Clouds reflected in the still water of Lake Chivero, with trees on the far bank', caption: 'Lake Chivero, south-west of Harare.',
    credit: commons('COSV - Zimbabwe 2011 - Lake Chivero.jpg', 'COSV', 'CC BY-SA 3.0'),
  },
  masvingoGreatZimbabwe: {
    src: masvingoGreatZimbabwe, alt: 'The stone walls of the Great Zimbabwe Hill Complex on top of a granite cliff', caption: 'The Hill Complex at Great Zimbabwe, near Masvingo.',
    credit: commons('The Great Zimbabwe Hill Complex.jpg', 'Andrew Moore', 'CC BY-SA 2.0'),
  },
  masvingoLakeMutirikwi: {
    src: masvingoLakeMutirikwi, alt: 'Blue water of Lake Mutirikwi below rocky green hills', caption: 'Lake Mutirikwi (Kyle Dam), where the town gets its water.',
    credit: commons('Lake Kyle.jpg', 'MaiTynoe', 'CC BY-SA 4.0'),
  },
  chinhoyiSleepingPool: {
    src: chinhoyiSleepingPool, alt: 'Deep blue water of the Sleeping Pool seen from inside the Chinhoyi Caves', caption: 'The Sleeping Pool at the Chinhoyi Caves.',
    credit: commons('Sleeping Pool, Chinhoyi caves, Zimbabwe.JPG', 'Suesen', 'CC BY-SA 3.0'),
  },
  chinhoyiCaves: {
    src: chinhoyiCaves, alt: 'The mouth of a cave in a red rock wall, surrounded by green trees', caption: 'The way into the Chinhoyi Caves, in the green of January.',
    credit: commons('Chinhoyi caves, Zimbabwe.JPG', 'Suesen', 'CC BY-SA 3.0'),
  },
  maronderaSable: {
    src: maronderaSable, alt: 'Three sable antelope on a grassy rise, looking at the camera', caption: 'Sable antelope just outside Marondera.',
    credit: commons('Hippotragus niger niger 28387901.jpg', 'i_c_riddell', 'CC BY 4.0'),
  },
  maronderaRockAgama: {
    src: maronderaRockAgama, alt: 'A lizard with a blue head and orange back on granite rock', caption: 'A rock agama on the granite at Gosho Park, Marondera.',
    credit: commons('Agama kirkii, Gosho Park, Marondera, Zimbabwe imported from iNaturalist photo 339669017.jpg', 'i_c_riddell', 'CC BY 4.0'),
  },
  murehwaFarms: {
    src: murehwaFarms, alt: 'Thatched homes, cattle and ploughed fields below a granite hill', caption: 'Farms in the Murehwa area, photographed in 1983.',
    credit: commons('Shona farms Zimbabwe.jpg', 'Ulamm', 'public domain'),
  },
  murehwaRockPaintings: {
    src: murehwaRockPaintings, alt: 'Ancient rock paintings of a rhino, elephants and people on a granite wall', caption: 'Ancient rock paintings near Murehwa.',
    credit: commons('Murewa rock paintings (23).jpg', 'Fanny Schertzer', 'CC BY 3.0'),
  },
  karoiHomestead: {
    src: karoiHomestead, alt: 'A round brick kitchen with a thatched roof under green trees', caption: 'A homestead at Nyamutora, Karoi.',
    credit: commons('Nyamutora.jpg', 'TJ Maposhere', 'CC BY-SA 4.0'),
  },
  karoiRiverBridge: {
    src: karoiRiverBridge, alt: 'A narrow low bridge crossing a river between green bushes', caption: 'A bridge over the Karoi River in the rainy season.',
    credit: commons('IMG-20200102-WA0003.jpg', 'NATERUEMAC', 'CC BY-SA 4.0'),
  },
  nortonLakeChivero: {
    src: nortonLakeChivero, alt: 'Trees on the grassy north bank of Lake Chivero, with blue water behind', caption: 'Lake Chivero from its north bank, close to Norton.',
    credit: commons('Lake Chivero.JPG', 'Gyron', 'public domain'),
  },
  kadomaTownHall: {
    src: kadomaTownHall, alt: 'The white clock tower and red roof of Kadoma Town Hall among trees', caption: 'Kadoma Town Hall.',
    credit: commons('Kadoma Townhall.JPG', 'Lindeiner', 'CC BY-SA 4.0'),
  },
  kadomaSunset: {
    src: kadomaSunset, alt: 'An orange sunset behind a banana tree and rooftops in Kadoma', caption: 'Sunset over Kadoma.',
    credit: commons('Sunset in Kadoma Zimbabwe.jpg', 'Deon mac', 'CC BY-SA 4.0'),
  },
  dryGround: {
    src: dryGround, alt: 'Dry ground split by deep cracks', caption: 'Dry ground. If your water runs low in the dry months, stock fewer fish.',
    credit: commons('Dry cracked soil ground.jpg', 'Ibrahim Achiri', 'CC BY-SA 4.0'),
  },
} satisfies Record<string, PagePhoto>;

/** The birds that take pond fish, and the fish. */
export const wildlife = {
  fishEagle: {
    src: fishEagleLakeChivero, alt: 'An African fish eagle perched in a bare tree', caption: 'An African fish eagle at Lake Chivero, close to Norton. Big water brings fish-eating birds, so net your pond.',
    credit: commons('African fish eagle, Haliaeetus vocifer, at Lake Chivero, Harare, Zimbabwe (21746354010).jpg', 'Derek Keats', 'CC BY 2.0'),
  },
  cormorant: {
    src: reedCormorant, alt: 'A black reed cormorant drying its wings beside water', caption: 'Reed cormorant. It dives and chases fish under the water.',
    credit: commons('Reed Cormorant RWD4.jpg', 'DickDaniels (theworldbirds.org)', 'CC BY-SA 3.0'),
  },
  kingfisher: {
    src: piedKingfisher, alt: 'A black and white pied kingfisher landing on a post with a fish in its beak', caption: 'Pied kingfisher, landing with a fish. It dives from the air.',
    credit: commons('Pied Kingfisher (Ceryle rudis) Pabna.jpg', 'Mohidul1378', 'CC BY-SA 4.0'),
  },
  heron: {
    src: greyHeron, alt: 'A grey heron with a small fish in its long beak', caption: 'Grey heron with a small fish. It stands still at the edge and stabs.',
    credit: commons('Grey heron catching fish.jpg', 'Scarabinol', 'CC BY 4.0'),
  },
  egret: {
    src: littleEgret, alt: 'A white little egret with wings raised, striking at the water', caption: 'Little egret, striking at the water.',
    credit: commons('Little egret fishing Like Victoria.jpg', 'Hein Waschefort', 'CC BY-SA 3.0'),
  },
  tilapia: {
    src: nileTilapia, alt: 'A grown Nile tilapia swimming among water plants', caption: 'A grown Nile tilapia.',
    credit: commons('Nile Tilapia (Oreochromis niloticus) - Carwash Cenote QR.jpg', 'Bernard Dupont', 'CC BY-SA 2.0'),
  },
} satisfies Record<string, PagePhoto>;

/** Each town page: the town at the top, its water or land further down, then a pond we built. */
export const townPhotos: Record<string, { top: PagePhoto; local: PagePhoto; pond: PagePhoto }> = {
  Harare: { top: places.harareJacaranda, local: places.harareLakeChivero, pond: photos.nets },
  Masvingo: { top: places.masvingoGreatZimbabwe, local: places.masvingoLakeMutirikwi, pond: photos.february },
  Chinhoyi: { top: places.chinhoyiSleepingPool, local: places.chinhoyiCaves, pond: photos.filled },
  Marondera: { top: places.maronderaSable, local: places.maronderaRockAgama, pond: photos.linerCrew },
  Murehwa: { top: places.murehwaFarms, local: places.murehwaRockPaintings, pond: photos.crew },
  Karoi: { top: places.karoiHomestead, local: places.karoiRiverBridge, pond: photos.finished },
  Norton: { top: places.nortonLakeChivero, local: wildlife.fishEagle, pond: photos.netsClose },
  Kadoma: { top: places.kadomaTownHall, local: places.kadomaSunset, pond: photos.linerSunset },
};
