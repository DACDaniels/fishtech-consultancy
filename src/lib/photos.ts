// FishTech's own photos, with the captions used across the site. A caption says where a
// photo was taken only when we know, so no page suggests a pond is somewhere it is not.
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

export interface PagePhoto { src: ImageMetadata; alt: string; caption: string }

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

/** The two photos on each town page: the wide one at the top, then one further down. */
export const townPhotos: Record<string, [PagePhoto, PagePhoto]> = {
  Harare: [photos.nets, photos.linerLaid],
  Masvingo: [photos.february, photos.fish],
  Chinhoyi: [photos.filled, photos.netsTall],
  Marondera: [photos.linerCrew, photos.finishedWide],
  Murehwa: [photos.crew, photos.fishNet],
  Karoi: [photos.finished, photos.linerEvening],
  Norton: [photos.netsClose, photos.finishedWide],
  Kadoma: [photos.linerSunset, photos.nets],
};
