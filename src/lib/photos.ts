// Photos used across the site, in two groups. `photos` are FishTech's own ponds: a caption says
// where one was taken only when we know, so no page suggests a pond is somewhere it is not.
// The rest are other people's, used only where the picture matches the words beside it: fish, water
// and farming. `places` and `wildlife` come from Wikimedia Commons under free licences that allow
// business use and ask for a credit, which the /photo-credits page gives.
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
import harareLakeChivero from '../assets/places/harare-lake-chivero.webp';
import masvingoLakeMutirikwi from '../assets/places/masvingo-lake-mutirikwi.webp';
import dryGround from '../assets/places/dry-ground.webp';
import reedCormorant from '../assets/wildlife/reed-cormorant.webp';
import piedKingfisher from '../assets/wildlife/pied-kingfisher.webp';
import greyHeron from '../assets/wildlife/grey-heron.webp';
import littleEgret from '../assets/wildlife/little-egret.webp';
import nileTilapia from '../assets/wildlife/nile-tilapia.webp';
import reservoirLined from '../assets/farming/reservoir-lined.webp';
import pondsFromAbove from '../assets/farming/fish-ponds-from-above.webp';
import tilapiaInPond from '../assets/farming/tilapia-in-pond.webp';
import harvestBowl from '../assets/farming/tilapia-harvest-bowl.webp';
import cages from '../assets/farming/fish-cages-on-lake.webp';
import freshTilapia from '../assets/farming/tilapia-fresh.webp';
import aerators from '../assets/farming/pond-aerators.webp';
import rain from '../assets/farming/rain-on-water.webp';
import handPump from '../assets/farming/hand-pump.webp';
import greenWater from '../assets/farming/tilapia-green-water.webp';
import pumpedWater from '../assets/farming/pumped-water.webp';
import crackedGround from '../assets/farming/cracked-ground.webp';

export interface Credit { by: string; licence: string; licenceUrl: string; source: string }
export interface PagePhoto { src: ImageMetadata; alt: string; caption: string; credit?: Credit }

const licences = {
  'CC BY 4.0': 'by/4.0',
  'CC BY-SA 2.0': 'by-sa/2.0', 'CC BY-SA 3.0': 'by-sa/3.0', 'CC BY-SA 4.0': 'by-sa/4.0',
};
/** The credit for a Wikimedia Commons file, named exactly as it is there. */
function commons(file: string, by: string, licence: keyof typeof licences): Credit {
  return {
    by, licence,
    licenceUrl: `https://creativecommons.org/licenses/${licences[licence]}/`,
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

/** Real water near the towns, and dry ground. */
export const places = {
  harareLakeChivero: {
    src: harareLakeChivero, alt: 'Clouds reflected in the still water of Lake Chivero, with trees on the far bank', caption: 'Lake Chivero, south-west of Harare.',
    credit: commons('COSV - Zimbabwe 2011 - Lake Chivero.jpg', 'COSV', 'CC BY-SA 3.0'),
  },
  masvingoLakeMutirikwi: {
    src: masvingoLakeMutirikwi, alt: 'Blue water of Lake Mutirikwi below rocky green hills', caption: 'Lake Mutirikwi (Kyle Dam), where the town gets its water.',
    credit: commons('Lake Kyle.jpg', 'MaiTynoe', 'CC BY-SA 4.0'),
  },
  dryGround: {
    src: dryGround, alt: 'Dry ground split by deep cracks', caption: 'Dry ground. If your water runs low in the dry months, stock fewer fish.',
    credit: commons('Dry cracked soil ground.jpg', 'Ibrahim Achiri', 'CC BY-SA 4.0'),
  },
} satisfies Record<string, PagePhoto>;

/** The birds that take pond fish, and the fish. */
export const wildlife = {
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

/** Water, ponds and fish, to match what a page says. From Pexels: free for business use, no credit
 * needed. They are not our ponds and not the town, so a caption never says they are. */
export const farming = {
  reservoirLined: { src: reservoirLined, alt: 'A large lined reservoir full of dark water, seen from above, with fields around it', caption: 'A liner keeps water in the ground through a long dry season, big pond or small.' },
  pondsFromAbove: { src: pondsFromAbove, alt: 'Rows of rectangular fish ponds seen from above', caption: 'What a full fish farm looks like from above: rows of ponds, each with its own water.' },
  tilapiaInPond: { src: tilapiaInPond, alt: 'Tilapia swimming near the surface of a green pond', caption: 'Tilapia near the surface of a green pond.' },
  harvestBowl: { src: harvestBowl, alt: 'A metal bowl full of freshly caught fish on grass', caption: 'Fresh fish, ready to sell or cook.' },
  cages: { src: cages, alt: 'Round fish cages floating on a green lake with hills behind', caption: 'Fish cages on a lake. Tilapia are raised this way too, but a pond on your own land is simpler to start with.' },
  freshTilapia: { src: freshTilapia, alt: 'Freshly caught tilapia close up', caption: 'Freshly caught tilapia, the fish we recommend for Norton.' },
  aerators: { src: aerators, alt: 'A row of aerators splashing water across a fish pond', caption: 'Aerators splash air into the water. In the hottest weeks that keeps fish breathing.' },
  rain: { src: rain, alt: 'Raindrops falling on green water', caption: 'Good summer rain helps keep a pond full.' },
  handPump: { src: handPump, alt: 'A hand pump beside a green field at sunset', caption: 'Find out how much water your borehole gives before you dig a pond.' },
  greenWater: { src: greenWater, alt: 'Fish swimming in green pond water, seen from above', caption: 'Fish in green pond water. The green is tiny plants, which tilapia eat.' },
  pumpedWater: { src: pumpedWater, alt: 'Clean water pouring from a pipe beside green crops', caption: 'Pumped water. Have it tested before it goes into your pond.' },
  crackedGround: { src: crackedGround, alt: 'Dry ground covered in deep cracks', caption: 'Dry ground. Make sure your borehole lasts from July to October.' },
} satisfies Record<string, PagePhoto>;

/** Each town page: `top` and `local` match what that page says about water and fish, then a pond we built. */
export const townPhotos: Record<string, { top: PagePhoto; local: PagePhoto; pond: PagePhoto }> = {
  Harare: { top: photos.linerLaid, local: places.harareLakeChivero, pond: photos.nets },
  Masvingo: { top: farming.reservoirLined, local: places.masvingoLakeMutirikwi, pond: photos.february },
  Chinhoyi: { top: farming.pondsFromAbove, local: farming.rain, pond: photos.filled },
  Marondera: { top: farming.tilapiaInPond, local: photos.linerCrew, pond: photos.finishedWide },
  Murehwa: { top: farming.harvestBowl, local: farming.handPump, pond: photos.crew },
  Karoi: { top: farming.cages, local: farming.greenWater, pond: photos.finished },
  Norton: { top: farming.freshTilapia, local: farming.pumpedWater, pond: photos.netsClose },
  Kadoma: { top: farming.aerators, local: farming.crackedGround, pond: photos.linerSunset },
};

/** Pictures whose licence asks for a credit. The credits page lists them. */
export const credited = [...Object.values(places), ...Object.values(wildlife)];
