# First batch content: draft for Daniel to approve

**Status:** draft, 2026-12-21, researched by Claude. Nothing here is live. Once Daniel approves it
(and fills in the gaps marked **Daniel?**), it goes into `src/data/towns.json` and the guide page on
this branch. Every fact has a source; anything without one is left out, not guessed. All sources were
checked on 2026-12-21. Prices are never written here: the pages read them from the price feed.

---

## Town: Harare

| Field | Draft text | Source |
|---|---|---|
| Province, district | Harare Province, Harare district. | [Harare Province, Wikipedia](https://en.wikipedia.org/wiki/Harare_Province) |
| Farming region | Natural Region II: good, reliable summer rain, the region for intensive farming. | [Production and Conservation in Partnership, Harare/Domboshava study site](https://www.rp-pcp.org/study-sites/harare-domboshava); region meanings: [FAO, Zimbabwe natural regions](https://www.fao.org/4/a0395e/a0395e06.htm) |
| Rainfall | About 850 mm a year, almost all of it from November to March; January is the wettest month. | [weather-and-climate.com, Harare](https://weather-and-climate.com/average-monthly-Rainfall-Temperature-Sunshine,Harare,Zimbabwe) |
| Cold months | June and July are the coldest, with nights down to about 8°C. Tilapia stop feeding well when water cools in winter and can die near 11 to 12°C, so stock from about September, once the water warms, so the fish get the whole warm season to grow. | Temperatures: weather-and-climate.com (above). Tilapia limits: [FAO, Nile tilapia](https://www.fao.org/fishery/docs/CDrom/aquaculture/I1129m/file/en/en_niletilapia.htm) |
| Water | Most ponds around Harare are filled from a borehole. The city's own water comes from Lake Chivero, a dam on the Manyame River south-west of the city. | Lake Chivero: [Wikipedia](https://en.wikipedia.org/wiki/Lake_Chivero). Boreholes: **Daniel?** (your field knowledge, or we drop that sentence) |
| Best fish | Tilapia, the fish we supply. Harare's warm summers suit them, and the cool winter is the slow season. | FAO, Nile tilapia (above) |
| Local note | **Daniel?** One thing only a local would know. Suggestions: the suburbs and farms you have built ponds in around Harare (we already show Harare ponds in "Our work"), or a common problem you see there (for example tap water, small plots, theft). | Your word is the source ("FishTech field work, 2026") |

## Town: Masvingo

| Field | Draft text | Source |
|---|---|---|
| Province, district | Masvingo Province (Masvingo is its capital), Masvingo district. | [Masvingo, Wikipedia](https://en.wikipedia.org/wiki/Masvingo) |
| Farming region | Mostly Natural Region IV, with parts in III and V: less rain, droughts and dry spells, so ponds need a water source that lasts through the dry season. | [Food and Nutrition Council, Masvingo District Profile](http://www.fnc.org.zw/wp-content/uploads/2023/04/Masvingo-District-Profile.pdf) |
| Rainfall | Between about 600 and 735 mm in a normal year, but it swings widely: the district recorded only 390 mm in 2018/19 and 980 mm in 2021. Rain falls from November to March, with December the wettest month. | FNC Masvingo profile (above); [weather-and-climate.com, Masvingo](https://weather-and-climate.com/average-monthly-Rainfall-Temperature-Sunshine,Masvingo,Zimbabwe); [Masvingo, Wikipedia](https://en.wikipedia.org/wiki/Masvingo) |
| Cold months | June and July, with nights down to about 9°C. Summers are hotter than Harare's (October averages about 30°C), so the growing season is long. Stock from about September. | weather-and-climate.com (above); FAO, Nile tilapia (above) |
| Water | The town's water comes from Lake Mutirikwi (Kyle Dam). The district has four major dams (Mutirikwi, Bangala, Muzhwi and Tugwi-Mukosi) and 49 weir dams. | Masvingo, Wikipedia; FNC Masvingo profile |
| Best fish | Tilapia. Masvingo's heat suits them well; the risk here is water running out in a dry year, not cold. | FAO, Nile tilapia; FNC Masvingo profile |
| Local note | Fish farming is already taking off here: the district counts 109 fish ponds, and Tugwi-Mukosi, Zimbabwe's largest inland dam, was stocked with 200,000 tilapia fingerlings in 2017 to start a national fish programme. | FNC Masvingo profile; [The Fish Site, 14 June 2017](https://thefishsite.com/articles/zimbabwe-embarks-on-ambitious-tilapia-programme) |

## Town: Chinhoyi

| Field | Draft text | Source |
|---|---|---|
| Province, district | Mashonaland West Province (Chinhoyi is its capital), Makonde district. | [Chinhoyi, Wikipedia](https://en.wikipedia.org/wiki/Chinhoyi) |
| Farming region | About 80% of Makonde district is Natural Region IIa, the most reliable rain in the country outside the Eastern Highlands. The rest is III (15%) and IV (5%). | [Food and Nutrition Council, Makonde District Profile](http://www.fnc.org.zw/wp-content/uploads/2023/04/Makonde-District-Profile.pdf) |
| Rainfall | About 845 mm a year, from November to March, with January the wettest month (about 230 mm). It varies: the district had 520 mm in 2018/19 and 990 mm in 2016/17. | [weather-and-climate.com, Chinhoyi](https://weather-and-climate.com/average-monthly-Rainfall-Temperature-Sunshine,Chinhoyi,Zimbabwe); FNC Makonde profile |
| Cold months | June and July, with nights around 10°C; October is the hottest month (about 32°C). Stock from about September. | weather-and-climate.com (above); FAO, Nile tilapia |
| Water | Chinhoyi sits on the west bank of the Manyame River. Makonde district has 16 major dams; the largest are Biri Dam and Two Tree Dam. | Chinhoyi, Wikipedia; FNC Makonde profile |
| Best fish | Tilapia, with good rain for keeping ponds full. | FAO, Nile tilapia; FNC Makonde profile |
| Local note | Biri Dam, the district's largest at 78,000 megalitres, together with the Manyame, Mupfure and Angwa rivers, makes Makonde one of the better-watered districts for ponds. | FNC Makonde profile |

---

## Guide: Bird and predator nets for fish ponds

**Address:** `/guides/bird-nets-for-fish-ponds`
**Title:** Bird and predator nets for fish ponds in Zimbabwe: do you need one?
**Description:** Why fish go missing from ponds, which birds and animals take them, how a pond net
works and what it costs. Net prices for every standard pond size.

### Draft text

**Do you need a net?** If your pond is open to the sky, birds will find it. Herons, cormorants,
kingfishers and egrets hunt in fish ponds, and young fish (fingerlings) are their easiest meal.
Cormorants are especially hard on fingerling tilapia, and herons will also wound bigger fish they
can't swallow. Wounded fish get stressed and sick. [1][2]

**Signs you are losing fish:** fewer fish come up at feeding time than you stocked; birds stand
around or dive into the pond in the early morning; fish have scratches or beak wounds. Count when
you feed: if the numbers keep dropping and the water is fine, something is eating them.

**Not only birds.** Snakes, frogs (which eat fingerlings), large lizards and people also take fish.
Clearing bush around the pond takes away hiding places, and a fence keeps out animals and thieves. [2][3]

**What a net does.** A net stretched over the whole pond stops birds landing or diving in. Scarecrows
and lines across the pond help for a while, but birds learn to ignore them; a full cover is the one
that keeps working. [1][2]

**How we fit ours.** We net any pond size. Every net is cut 1 metre bigger than the pond on each
side, so it overlaps the edges and is held down securely (a 10 × 10 m pond gets an 11 × 11 m net).
[FishTech]

**What it costs.** *(Table from the price feed: net price for each standard pond size, and the pond
price beside it, so a farmer sees the net is a small part of the pond's cost.)*

**Common mistakes:** stocking first and netting later (the first weeks, when fish are smallest, are
when birds take the most); a net that stops short of the edges; leaving bush right up to the pond.

**Questions:** Do I need a net on a small pond? (Yes: small ponds with young fish are the easiest
target.) Can you net a pond you didn't build? (Yes, any size.) Can I collect a net and fit it myself?
(Ask us on WhatsApp.)

**Ends with:** the pond calculator (tick "bird / predator net") and the WhatsApp button.

### Sources
1. César C. Alceste, "Advice for managing predatory birds, part 1", Global Seafood Alliance, 27 November 2017: https://www.globalseafood.org/advocate/advice-managing-predatory-birds-part-1/
2. "How to keep predators away from your fish pond", Daily Monitor (Uganda), Seeds of Gold: https://www.monitor.co.ug/uganda/magazines/farming/how-to-keep-predators-away-from-your-fish-pond-3212422
3. FAO, "Protecting farm structures and fish stocks" (fish farming training manual): https://www.fao.org/fishery/static/FAO_Training/FAO_Training/General/x6709e/x6709e04.htm
4. FishTech: `blueacre-ops/docs/sales/customer-knowledge.md` (net sizes and the 1 m overlap); prices from the live price feed.

---

## Notes for Daniel

- **Source quality.** The rainfall and temperature figures come from a weather-averages website;
  the regions, dams and fish-pond counts come from government district profiles (Food and Nutrition
  Council, 2022). The Zimbabwe Meteorological Services station records would be a stronger source
  for rainfall if you want; they cost nothing but are slower to get.
- **Harare needs two things from you:** whether most ponds there run on boreholes, and one local note.
- **"Natural Region IIa ... most reliable rain outside the Eastern Highlands"** is my plain reading
  of the FAO and USDA region descriptions (Region I is the Eastern Highlands). Cut it if you prefer.
