// The Reversible Home — data layer (Koray-style topical map: categories, problems, guides, entity hubs)
// FLAGS:
// - Domain is a PLACEHOLDER (https://renter-home.example.com) — no domain chosen yet.
// - Affiliate tag is PROVISIONAL: Amazon.com (US) tag 19830ea8-20. Maryam has not yet
//   chosen the marketplace for this site; swap tag + amazonSearch domain if she picks UK.
// - Affiliate slots are SEARCH links only. Per Maryam's exact-match rule, replace each
//   slot with a direct link to the exact product pictured/named before promoting a page.
//   No invented products, ASINs, prices, ratings or reviews anywhere in this data.
export const SITE = {
  name: 'The Reversible Home',
  url: 'https://renter-home.example.com',
  tagline: 'Renter-friendly smart home upgrades — zero drilling, fully reversible, deposit-safe',
  affiliateTag: '19830ea8-20', // PROVISIONAL US tag — marketplace not yet chosen by Maryam
};
export const amazonSearch = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${SITE.affiliateTag}`;

export interface Category {
  slug: string; name: string; singular: string; tagline: string;
  definition: string; bestFor: string; search: string; method: string;
  types: { name: string; text: string }[];
  features: { name: string; text: string }[];
  install: string[]; removal: string[]; mistakes: string[];
  faqs: { q: string; a: string }[];
  problems: string[]; guides: string[];
}
export interface Problem {
  slug: string; name: string; tagline: string; definition: string;
  needs: string[]; checklist: string[]; categories: string[]; guides: string[];
  faqs: { q: string; a: string }[];
}
export interface Guide {
  slug: string; title: string; description: string; category: string; problem?: string;
  intro: string; angle: string[]; checklist: string[]; search: string;
  faqs: { q: string; a: string }[]; related: string[];
}

export const categories: Category[] = [
{
  slug:'smart-lighting', name:'Smart Lighting', singular:'smart light',
  tagline:'Warm, dimmable, app-controlled light from bulbs, strips and lamps — no rewiring, no new fittings.',
  definition:'Smart lighting replaces the bulb, not the fitting. A smart bulb screws into the socket your landlord already provided and adds dimming, colour temperature control, schedules and voice or app control. LED light strips stick under shelves and behind furniture with removable adhesive, and plug-in smart lamps sit anywhere there is a socket. Nothing touches the wiring, nothing needs a drill, and on moving day every piece unscrews, peels off and travels with you — which is why lighting is almost always the first reversible upgrade renters make.',
  bestFor:'Renters stuck with harsh overhead light, dim rentals, or a strict no-changes clause who still want atmosphere and automation.',
  search:'smart light bulbs renter friendly', method:'Plug-in & screw-in',
  types:[
    {name:'Smart bulbs',text:'The core renter upgrade: screw-in bulbs (E26/E27, B22, GU10 and candle fittings) with Wi-Fi or hub control, dimming and tunable white from candle-warm to daylight. They work in the landlord’s existing lamps and ceiling fittings, and the original bulbs go back in when you leave.'},
    {name:'LED light strips',text:'Flexible adhesive strips for under-cabinet task light, behind a TV or bed headboard, or along a shelf edge. Choose strips with removable adhesive backing and a plug-in power supply; cut-to-length designs fit rental furniture exactly.'},
    {name:'Plug-in smart lamps',text:'Table and floor lamps with built-in smart control, or any lamp you love paired with a smart plug. Freestanding lamps add light where the rental has no fitting at all — a dark corner, a reading chair, a hallway.'},
    {name:'Battery & rechargeable lights',text:'USB-rechargeable puck lights, motion-sensor bars and picture lights that mount with adhesive pads or magnets. Ideal for wardrobes, hallways and bathrooms where there is no socket nearby.'},
  ],
  features:[
    {name:'Colour temperature range',text:'Tunable white (roughly 2200K–6500K) matters more than full colour for most homes: warm and dim in the evening, bright and neutral for working. Colour is a bonus for ambience, not a requirement.'},
    {name:'Brightness in lumens',text:'Match lumens to the job: around 800 lumens replaces a classic 60W bulb for general light, while strips and accent lights need far less. Dimming range matters too — a bulb that dims smoothly to a low glow beats one that steps.'},
    {name:'Protocol: Wi-Fi, hub or Matter',text:'Wi-Fi bulbs need no hub but load your router if you buy dozens. Hub-based systems (Zigbee, Thread) scale better and keep working locally. Matter support future-proofs the purchase across Alexa, Google Home and Apple Home.'},
    {name:'Physical switch behaviour',text:'In a rental, guests and housemates will flip the wall switch. Look for bulbs that remember their last state after a power cut, and consider a stick-on wireless switch or remote so the wall switch can stay on.'},
    {name:'Adhesive quality (strips)',text:'For light strips the adhesive is the deposit risk. Removable, residue-free adhesive rated for painted walls, plus a surface cleaned with alcohol before fitting, is what makes a strip truly reversible.'},
  ],
  install:['Keep the landlord’s original bulbs in a labelled box so they can go back in at move-out.','Clean adhesive surfaces with isopropyl alcohol and let them dry fully before sticking strips.','Test one bulb or strip first: check app setup, dimming smoothness and switch behaviour before buying for every room.','Name lights by room and fixture in the app from day one — renaming later breaks automations.'],
  removal:['Unscrew smart bulbs and refit the originals; check every fitting works before the final inspection.','Warm adhesive strips gently with a hairdryer on low and peel slowly at a shallow angle.','Roll any residue off with a thumb or a little adhesive remover tested on a hidden spot first.','Factory-reset bulbs and strips you are selling or leaving behind so they leave your account.'],
  mistakes:['Sticking light strips to fresh or fragile paint without testing a hidden patch first.','Buying colour bulbs for every socket when tunable white would be used daily and colour twice a year.','Forgetting the wall switch problem — a smart bulb with no power is just a bulb.','Overloading a cheap multi-socket extension with lamp power supplies and chargers.'],
  faqs:[
    {q:'Can I use smart bulbs in a rental without asking my landlord?',a:'In most cases yes: a smart bulb is a like-for-like replacement in an existing fitting, involves no wiring change, and is removed when you leave. Check your lease for clauses about fixtures, keep the original bulbs safe, and refit them at move-out.'},
    {q:'Will adhesive light strips damage paint?',a:'They can if the paint is poor quality or the adhesive is aggressive. Use removable adhesive, test a hidden area, avoid freshly painted walls, and remove strips slowly with gentle warmth. Freestanding and clamp-mounted alternatives avoid adhesive entirely.'},
    {q:'Do smart lights need a hub?',a:'Wi-Fi bulbs and strips work without one. A hub (or a Thread border router) becomes worthwhile when you have many devices, want faster local control, or want automations that survive an internet outage.'},
  ],
  problems:['no-drilling-allowed','deposit-safe-upgrades','small-apartment','budget-rental-upgrades'],
  guides:['7-aesthetic-smart-lighting-upgrades','ultimate-guide-renter-smart-lighting','smart-bulbs-vs-light-strips','smart-plug-vs-smart-bulb'],
},
{
  slug:'smart-security', name:'Smart Security', singular:'smart security device',
  tagline:'Cameras, video doorbells and alarms that mount with adhesive, clamps and brackets — never screws.',
  definition:'Renter-friendly smart security watches over your home without changing it. Battery cameras sit on shelves or stick to walls with removable mounts; video doorbells fit over the existing peephole, clamp to the door frame, or mount with adhesive pads; door and window sensors use peel-and-stick pads; and smart locks that fit over the existing deadbolt leave the landlord’s lock untouched. Everything removes in minutes, leaving the door, walls and frames exactly as they were — essential when a deposit depends on it.',
  bestFor:'Renters who want to see who is at the door, get alerts while away, and feel safer without altering locks or drilling into frames.',
  search:'video doorbell no drilling renter', method:'Adhesive & clamp',
  types:[
    {name:'Video doorbells without drilling',text:'Battery doorbells mounted with adhesive pads, over-door brackets, or peephole replacements that use the existing hole. You get motion alerts, two-way talk and parcel visibility with no screws into the door or frame.'},
    {name:'Indoor cameras',text:'Freestanding plug-in or battery cameras for living rooms, hallways and pet watching. A shelf, bookcase or clamp mount gives a good view with zero wall fixings; privacy shutters and local storage options matter in a home you do not own.'},
    {name:'Door & window sensors',text:'Two-part magnetic contact sensors stuck on with removable pads. They trigger alerts and automations — lights on when the door opens, a notification if a window opens while you are out.'},
    {name:'Retrofit smart locks',text:'Motorised units that fit over the inside of your existing deadbolt and turn the thumb-turn for you. The landlord’s key still works, the outside of the door looks unchanged, and removal restores the original lock exactly.'},
  ],
  features:[
    {name:'Mounting method',text:'Adhesive pads, clamp brackets, peephole mounts and freestanding bases are the renter-safe options. Check the mount is rated for your door or wall material and that replacement pads are sold — you will need fresh ones at the next home.'},
    {name:'Battery life & charging',text:'Battery devices avoid cable runs across rental walls. Look for months-per-charge claims you can live with and a removable battery or USB-C charging so the device does not come down for a day to charge.'},
    {name:'Storage: local vs subscription',text:'Cloud subscriptions add up and lock features behind a monthly fee. Local storage (microSD, hub or home base) keeps footage in your home and your costs at zero — check what still works without a plan.'},
    {name:'Field of view & night vision',text:'A wide field of view covers a hallway or doorstep from one position. Colour night vision and a spotlight help identify visitors; person detection cuts false alerts from passing traffic.'},
    {name:'Privacy controls',text:'Activity zones, privacy shutters, geofenced auto-disarm and clear data policies matter when the camera is inside your home. Renters in shared buildings should also respect neighbours’ privacy at the door.'},
  ],
  install:['Check your lease and building rules first — some buildings restrict doorbell cameras in shared hallways.','Clean adhesive surfaces, press pads firmly, and wait the recommended cure time before hanging weight on them.','Position cameras to cover entry points without filming neighbours’ doors or shared spaces more than necessary.','Set activity zones and alert sensitivity on day one to avoid notification fatigue.'],
  removal:['Use the adhesive release method for your pads — usually a slow pull tab stretch, never a lever against paint.','Refit the original peephole or doorbell parts you kept, and test them.','Remove sensors and clean pad residue with a tested adhesive remover.','Remove the home from your account and factory-reset devices before selling or storing them.'],
  mistakes:['Screwing a doorbell into a rented door frame “just two small holes” — that is exactly what deposits are deducted for.','Pointing a camera at a neighbour’s door or window and creating a dispute with the building.','Relying on cloud recording you have not paid for, then finding no footage when you need it.','Changing the lock cylinder without written landlord permission.'],
  faqs:[
    {q:'Can I install a video doorbell in a rental?',a:'Usually yes, if it mounts without drilling — adhesive pads, an over-door bracket or a peephole model — and your building rules allow cameras facing shared areas. Keep the original fittings, and remove everything cleanly when you leave.'},
    {q:'Are stick-on cameras secure enough?',a:'For indoor use and doorbells, quality removable adhesive on a clean, sound surface holds well. Avoid adhesive on crumbling paint or textured wallpaper, and prefer clamp or freestanding mounts for heavier outdoor cameras.'},
    {q:'Can I change my rental’s lock to a smart lock?',a:'Replacing the cylinder usually needs landlord permission. A retrofit smart lock that fits over the existing deadbolt avoids the issue: the original lock and keys stay in place and the unit removes without trace.'},
  ],
  problems:['no-drilling-allowed','landlord-wont-allow-changes','deposit-safe-upgrades','moving-out-soon'],
  guides:['smart-security-without-drilling','video-doorbell-without-drilling','how-to-choose-renter-smart-security'],
},
{
  slug:'smart-climate', name:'Smart Climate', singular:'smart climate device',
  tagline:'Fans, heaters, sensors and plug-in control that make a rental comfortable without touching the thermostat wiring.',
  definition:'Smart climate control for renters works around the heating system you cannot change. Plug-in smart fans and heaters add app control, schedules and temperature-based automation; smart plugs give dumb heaters and air conditioners a brain; temperature and humidity sensors show which rooms actually get cold or damp; and radiator valve controllers that clip or screw onto existing valves (where the landlord allows) balance heat room by room. Nothing rewires the boiler or replaces the wall thermostat — the two changes landlords almost always refuse.',
  bestFor:'Renters in draughty, overheated or unevenly heated homes who cannot replace the thermostat or radiators.',
  search:'smart fan heater thermostat plug in', method:'Plug-in & freestanding',
  types:[
    {name:'Smart fans & heaters',text:'Freestanding plug-in fans and heaters with app control, timers, oscillation and temperature targets. They heat or cool the room you are in instead of the whole rental, and they move with you.'},
    {name:'Smart plugs for climate',text:'A smart plug with energy monitoring turns a basic heater, fan or window air conditioner into a scheduled, remotely controlled device — with auto-off timers for safety.'},
    {name:'Temperature & humidity sensors',text:'Small battery sensors that log each room’s climate. They expose cold bedrooms and damp bathrooms, trigger automations, and give you evidence if you need to raise heating or mould issues with a landlord.'},
    {name:'Radiator valve controllers',text:'Battery valve heads that replace the existing thermostatic head (a hand-tight swap, no plumbing) to schedule and balance radiators. Only where valves are standard and the lease allows — keep the original heads labelled.'},
  ],
  features:[
    {name:'Safety cut-offs',text:'Heaters especially need tip-over switches, overheat protection and auto-off timers. A smart plug adds a second layer: maximum run-time rules that switch a heater off even if you forget.'},
    {name:'Energy monitoring',text:'Knowing what a heater or air conditioner actually costs per hour changes behaviour. Smart plugs and some heaters report consumption so you can heat the person, not the postcode.'},
    {name:'Automation triggers',text:'The useful automations are simple: fan on when the bedroom passes a temperature, heater off when you leave, dehumidifier on when bathroom humidity spikes. Sensors plus plugs make these possible without a new thermostat.'},
    {name:'Noise level',text:'A bedroom fan or heater runs while you sleep. Low-noise modes and a display that dims or switches off at night are worth more than extra app features.'},
    {name:'Compatibility',text:'Check the device works with your voice assistant and, ideally, Matter or a major platform, so climate joins your lighting and security automations instead of living in its own app.'},
  ],
  install:['Never run heaters through lightweight extension leads — plug directly into a wall socket where possible.','Place sensors away from radiators, windows and direct sun for honest readings.','Set maximum run-time and temperature rules before relying on remote control.','Label original radiator valve heads by room if you swap them, and photograph the setup.'],
  removal:['Unplug and take everything — climate gear is the most portable category of all.','Refit original valve heads and confirm radiators respond to the landlord’s thermostat.','Delete schedules and location automations tied to the old address.'],
  mistakes:['Replacing a wired wall thermostat without permission — a classic deposit and safety issue.','Running a fan heater unattended on a smart plug with no auto-off rule.','Heating with the windows open because there is no sensor feedback in the room.','Ignoring humidity: a cheap sensor and a plug-in dehumidifier prevent the mould landlords blame on tenants.'],
  faqs:[
    {q:'Can I install a smart thermostat in a rental?',a:'A wired thermostat swap usually needs landlord permission because it alters the heating system. Most renters get the same comfort from plug-in heaters and fans, smart plugs, sensors and — where allowed — radiator valve controllers, all fully reversible.'},
    {q:'How do I heat one room cheaply in a rental?',a:'Heat the room you occupy with a plug-in heater on a smart plug with energy monitoring and an auto-off timer, keep doors closed, and use a sensor to hold a target temperature instead of guessing.'},
    {q:'Will a dehumidifier help with rental mould?',a:'Controlling humidity with ventilation and a plug-in dehumidifier on a humidity sensor is one of the most effective tenant-side steps. Persistent mould from leaks or building faults remains the landlord’s responsibility — sensor logs help you show the pattern.'},
  ],
  problems:['landlord-wont-allow-changes','budget-rental-upgrades','small-apartment','deposit-safe-upgrades'],
  guides:['smart-climate-control-renters','winter-renter-heating-guide','how-to-choose-smart-plug-climate'],
},
{
  slug:'smart-plugs-power', name:'Smart Plugs & Power', singular:'smart plug',
  tagline:'The cheapest, most reversible upgrade of all: app control, timers and energy data for anything with a plug.',
  definition:'A smart plug sits between the wall socket and any appliance, adding remote switching, schedules, timers, voice control and often energy monitoring — with zero installation and zero trace when removed. For renters, smart plugs are the universal adapter for a home you cannot rewire: lamps become smart lighting, heaters gain safety timers, coffee makers wake up before you do, and standby loads stop quietly costing money. If you buy one category first, this is usually it.',
  bestFor:'Every renter, especially beginners and budget upgrades: maximum automation per pound or dollar, nothing to install.',
  search:'smart plug energy monitoring', method:'Plug-in',
  types:[
    {name:'Single smart plugs',text:'One socket, app and voice control, schedules and countdown timers. The building block for lamps, fans, heaters, coffee makers and chargers.'},
    {name:'Energy-monitoring plugs',text:'Report live and historical power use, so you can see what the tumble dryer, heater or gaming PC really costs and catch appliances left running.'},
    {name:'Smart power strips',text:'Multiple individually controlled sockets plus USB ports in one strip — a desk, TV corner or bedside setup automated as a group, with surge protection on better models.'},
    {name:'Outdoor & heavy-duty plugs',text:'Weatherproof plugs for balcony lights and higher-rated plugs for appliances with big loads. Always match the plug’s amp rating to the appliance.'},
  ],
  features:[
    {name:'Load rating',text:'Check the maximum amps/watts against your appliance, especially heaters, kettles and air conditioners. A plug rated below the load is a safety risk, not a bargain.'},
    {name:'Energy monitoring',text:'Worth having on at least a few plugs: it turns vague bills into per-appliance data and powers “left on” alerts.'},
    {name:'Local control & Matter',text:'Matter-over-Wi-Fi or Thread plugs respond fast, work across platforms, and keep schedules running if the internet drops.'},
    {name:'Size & socket blocking',text:'Chunky plugs block neighbouring sockets. Slim designs and side-entry sockets matter on crowded rental walls with few outlets.'},
    {name:'Timers & away mode',text:'Countdown auto-off for heaters and irons, sunrise/sunset schedules for lamps, and random away-mode switching for security — the automations renters actually use daily.'},
  ],
  install:['Plug in, connect to Wi-Fi, name by appliance and room — five minutes per plug.','Check the load rating before connecting heaters or kitchen appliances.','Set an auto-off countdown on anything that gets hot.','Group plugs into rooms and scenes so one command runs the evening routine.'],
  removal:['Unplug and take them — the most reversible upgrade there is.','Remove the old home’s automations so schedules do not fire in the new place.','Reset plugs you pass on so they leave your account and Wi-Fi.'],
  mistakes:['Running a 2kW heater through a plug rated for lamps.','Using smart plugs on appliances that need a button press to start — the plug restores power, not the programme.','Blocking both sockets of a double outlet with one oversized plug.','Forgetting that a fridge or freezer should never be on a switchable plug.'],
  faqs:[
    {q:'What can I plug into a smart plug?',a:'Lamps, fans, heaters (within rating), coffee makers, TVs, chargers and most small appliances. Avoid fridges, freezers and anything that must never lose power, and check the amp rating for high-load devices.'},
    {q:'Do smart plugs save money?',a:'They save when they cut standby loads, stop heaters and air conditioners running empty rooms, and show you which appliance is eating the bill. The plug itself uses a tiny amount of power.'},
    {q:'Smart plug or smart bulb — which first?',a:'A smart plug controls a whole lamp or appliance and is usually cheaper; a smart bulb adds dimming and colour temperature. Many renters start with plugs, then add bulbs where light quality matters.'},
  ],
  problems:['budget-rental-upgrades','moving-out-soon','deposit-safe-upgrades','small-apartment'],
  guides:['smart-plug-vs-smart-bulb','how-to-choose-smart-plug-climate','budget-rental-smart-home-starter-kit'],
},
{
  slug:'sensors-automation', name:'Sensors & Automation', singular:'smart sensor',
  tagline:'Motion, door, leak and presence sensors on removable pads — the triggers that make a rental feel intelligent.',
  definition:'Sensors are what turn remote control into automation. A motion sensor turns the hallway light on at night; a door sensor starts the evening scene when you get home; a leak sensor under the sink warns you before a drip becomes a deposit dispute; a temperature sensor runs the fan. Renter-friendly sensors are battery powered and mount with removable adhesive pads or sit freestanding, so the whole automation layer peels off and moves with you.',
  bestFor:'Renters who want lights, climate and security to react automatically — and early warning of leaks and problems landlords will blame on you.',
  search:'smart motion sensor door sensor renter', method:'Adhesive & freestanding',
  types:[
    {name:'Motion sensors',text:'PIR sensors that trigger lights and alerts. Stick-on or freestanding, they run for a year or more on a battery and are the classic hallway and bathroom automation.'},
    {name:'Door & window contact sensors',text:'Magnetic pairs that report open/closed. They drive welcome-home scenes, security alerts and “window left open” heating warnings.'},
    {name:'Leak & water sensors',text:'Small pucks placed under sinks, behind washing machines and near boilers that alarm at the first sign of water — cheap insurance for your deposit and your landlord relationship.'},
    {name:'Presence & air quality sensors',text:'Presence sensors detect still occupants better than PIR for desk and sofa automations; air quality sensors track CO2, humidity and particles in stuffy rentals.'},
  ],
  features:[
    {name:'Battery life',text:'A year-plus battery means sensors disappear into the background. Check battery type and whether the app warns you before they die.'},
    {name:'Protocol & hub needs',text:'Many sensors use Zigbee, Thread or Bluetooth and need a hub or border router. Plan the hub once, then sensors are cheap to add.'},
    {name:'Mounting & pads',text:'Removable pads, magnetic mounts and freestanding bases keep walls clean. Keep spare pads for the next home.'},
    {name:'Automation quality',text:'The value is in the rules: time-of-day conditions, “only if dark”, delays before switching off. Choose a platform whose automations you actually understand.'},
    {name:'Alert reliability',text:'For leak and security sensors, instant phone alerts matter more than fancy dashboards. Test alerts after setup, not after the flood.'},
  ],
  install:['Mount motion sensors in corners at head height, angled across the walking path.','Align contact sensor pairs carefully and test open/close reporting before final sticking.','Put leak sensors at the lowest point under sinks and appliances.','Build one automation at a time and live with it for a week before adding more.'],
  removal:['Peel pads with the stretch-release method; never lever against paint.','Remove sensors from the app and reset them for the next home.','Photograph walls and frames after removal for your move-out record.'],
  mistakes:['Automating everything at once, then living with lights that fight you.','Sticking sensors to wallpaper or fragile paint without a test patch.','Ignoring low-battery warnings until the leak sensor is dead.','Triggering bedroom lights from motion at 3am with no time condition.'],
  faqs:[
    {q:'Do sensors damage walls?',a:'Not if you use removable adhesive pads on sound paint and remove them with the stretch-release technique. Freestanding and magnetic mounts avoid adhesive entirely.'},
    {q:'What is the most useful first sensor?',a:'For most renters, a motion sensor for hallway or bathroom lighting, or a leak sensor under the kitchen sink. Both pay for themselves in convenience or avoided damage.'},
    {q:'Do I need a hub for sensors?',a:'Often yes — many sensors speak Zigbee or Thread. A small hub or a compatible smart speaker/display as border router is a one-time purchase that makes sensors cheap and reliable.'},
  ],
  problems:['no-drilling-allowed','deposit-safe-upgrades','moving-out-soon','landlord-wont-allow-changes'],
  guides:['smart-home-automation-for-renters','deposit-safe-smart-home-checklist'],
},
{
  slug:'smart-curtains-blinds', name:'Smart Curtains & Blinds', singular:'smart curtain device',
  tagline:'Motorised curtains and blinds that clamp, stick or retrofit onto the rails and rods already there.',
  definition:'Smart curtains and blinds give renters blackout sleep, privacy on a schedule, and sunlight control that cuts heating and cooling bills — without replacing the landlord’s rails. Retrofit curtain motors clamp onto existing rods or tracks and pull the curtains you already have; battery blind motors twist the tilt wand or chain of existing blinds; and tension-fit or adhesive-mounted smart blinds fit inside the window recess with no screws. Everything unclamps and leaves the window exactly as found.',
  bestFor:'Light-sensitive sleepers, street-facing rooms, and renters whose lease forbids touching window fittings.',
  search:'smart curtain motor no drilling renter', method:'Clamp & tension-fit',
  types:[
    {name:'Retrofit curtain motors',text:'Battery units that clamp to an existing rod or track and drive the curtain along it. They work with the landlord’s curtains, open on a sunrise schedule, and unclamp in seconds.'},
    {name:'Blind tilt & chain motors',text:'Small motors that turn a venetian blind’s tilt wand or pull a roller blind’s chain. Adhesive or clamp mounting keeps the original blind untouched.'},
    {name:'Tension-fit smart blinds',text:'Complete smart blinds held inside the recess by tension, like a tension rod — no brackets, no screws, full blackout options for bedrooms.'},
    {name:'Adhesive blackout solutions',text:'Stick-on blackout panels and removable window film for renters who mainly need darkness and privacy; pair with a smart plug lamp routine for wake-up light.'},
  ],
  features:[
    {name:'Fit & compatibility',text:'Rod diameter, track type, curtain weight and blind style decide what works. Measure before ordering; retrofit motors list the rods and tracks they fit.'},
    {name:'Battery & solar charging',text:'Window devices are awkward to charge. Long battery life or a small solar panel on the glass keeps them running for months.'},
    {name:'Noise',text:'A bedroom curtain motor that whirs at dawn defeats the purpose. Quiet operation is a headline feature, not a footnote.'},
    {name:'Schedules & light sensing',text:'Sunrise opening, sunset privacy closing, and temperature-based closing on hot afternoons are the automations that justify the purchase.'},
    {name:'Manual override',text:'You must still be able to pull curtains by hand without damaging the motor — essential for guests, children and power cuts.'},
  ],
  install:['Measure rod diameter, track type and curtain drop before choosing a motor.','Charge fully before mounting; window devices are fiddly to reach later.','Calibrate open/close limits so the motor does not strain the landlord’s rail.','Test manual override so anyone can pull the curtains normally.'],
  removal:['Unclamp motors and refit any original finials or brackets you removed.','Remove adhesive mounts slowly with warmth; clean residue.','Check the landlord’s curtains and blinds run freely before inspection.'],
  mistakes:['Forcing a motor onto an incompatible track and bending the landlord’s rail.','Screwing new brackets into window frames — a common deposit deduction.','Choosing blackout blinds that trap condensation against single glazing without ventilation.','Forgetting the charger cable across a walkway.'],
  faqs:[
    {q:'Can I motorise curtains in a rental without drilling?',a:'Yes — retrofit motors clamp onto existing rods or tracks and drive the curtains already hanging there. Tension-fit smart blinds and adhesive mounts cover windows where rails cannot be touched.'},
    {q:'Will smart blinds help with heating bills?',a:'Closing blinds on hot afternoons cuts solar gain; opening them on sunny winter mornings adds free heat. Scheduled control makes this happen even when you are out.'},
    {q:'What if my landlord’s curtains are heavy?',a:'Check the motor’s weight rating against your curtain weight and choose a model rated comfortably above it. Lined blackout curtains need the stronger motors.'},
  ],
  problems:['no-drilling-allowed','small-apartment','deposit-safe-upgrades','landlord-wont-allow-changes'],
  guides:['smart-curtains-blinds-renters','how-to-choose-renter-smart-security'],
},
{
  slug:'kitchen-cleaning-tech', name:'Kitchen & Cleaning Tech', singular:'kitchen gadget',
  tagline:'Robot vacuums, countertop appliances and leak protection that upgrade a rental kitchen without touching a cabinet.',
  definition:'Kitchen and cleaning tech is naturally renter-friendly because it lives on counters and floors, not in walls. A robot vacuum maps your rental and cleans under furniture you cannot move; countertop appliances — air fryers, smart kettles, coffee makers on smart plugs — upgrade cooking without replacing the landlord’s oven; and leak sensors, smart shut-off alerts and humidity control protect the kitchen and bathroom from the water damage that costs deposits. Everything packs into a box on moving day.',
  bestFor:'Renters who want a cleaner, smarter kitchen and bathroom with zero alterations to cabinets, plumbing or wiring.',
  search:'robot vacuum apartment renter', method:'Freestanding & plug-in',
  types:[
    {name:'Robot vacuums & mops',text:'Mapping robot vacuums clean daily under beds and sofas, respect no-go zones around pet bowls and cables, and empty into a dock. In a rental they protect floors and carpets you will be judged on at move-out.'},
    {name:'Countertop smart appliances',text:'Air fryers, smart kettles, coffee machines and multi-cookers that sit on the counter and plug in. They often outcook the landlord’s oven and leave with you.'},
    {name:'Leak protection',text:'Water sensors under the sink, behind the washing machine and near the boiler, with instant phone alerts. The cheapest deposit insurance in the home.'},
    {name:'Air & humidity control',text:'Plug-in air purifiers and dehumidifiers with sensors and schedules keep rental kitchens and bathrooms fresh and mould-resistant.'},
  ],
  features:[
    {name:'Mapping & no-go zones',text:'A robot that maps rooms, avoids cables and respects no-go zones is the difference between daily help and daily rescue missions.'},
    {name:'Dock footprint',text:'Measure where the dock will live — it needs wall space, clearance and a socket. In small rentals this decides the model.'},
    {name:'Counter space & storage',text:'Every countertop appliance must earn its footprint or store easily. Measure cabinet height and depth before buying.'},
    {name:'Alert speed',text:'For leak sensors, instant notifications and a loud local alarm matter more than app design.'},
    {name:'Running costs',text:'Filters, bags, brushes and descaling add up. Check consumable prices before committing to a robot or purifier.'},
  ],
  install:['Clear cables and small obstacles for the robot’s first mapping run.','Place leak sensors at low points under sinks and appliances; test the alert.','Give countertop appliances ventilation clearance, especially air fryers under cabinets.','Keep original landlord appliances clean and stored safely if you swap in your own.'],
  removal:['Pack robots, docks and appliances; delete maps of the old home.','Refit any landlord appliance you replaced and test it.','Clean under and behind everything — inspectors look there first.'],
  mistakes:['Letting a robot vacuum drag cables and damage skirting or furniture.','Storing the landlord’s microwave or kettle in a damp garage where it rusts.','Ignoring a slow drip because a sensor has not alarmed yet — check under sinks monthly.','Blocking ventilation with a big air fryer under low cabinets.'],
  faqs:[
    {q:'Is a robot vacuum worth it in a small rental?',a:'Often more than in a big house: daily cleaning under furniture protects rental floors and carpets, and mapping models handle small, cluttered layouts well. Check dock space first.'},
    {q:'Can I replace the landlord’s kitchen appliances?',a:'Usually you add countertop appliances alongside, or store the landlord’s item safely with permission and refit it at move-out. Never dispose of anything that belongs to the landlord.'},
    {q:'What protects my deposit most in the kitchen?',a:'Leak sensors, a dehumidifier for humidity, and daily floor care. Water damage and mould are the expensive disputes; all three are preventable from the tenant side.'},
  ],
  problems:['small-apartment','deposit-safe-upgrades','budget-rental-upgrades','moving-out-soon'],
  guides:['deposit-safe-smart-home-checklist','budget-rental-smart-home-starter-kit'],
},
{
  slug:'entertainment-wifi', name:'Entertainment & Wi-Fi', singular:'entertainment device',
  tagline:'Mesh Wi-Fi, streaming and sound that transform a rental living room — with cables hidden, nothing wall-mounted.',
  definition:'Entertainment and Wi-Fi upgrades are pure plug-in territory: mesh Wi-Fi nodes fix the dead zones in thick-walled rentals, streaming sticks smarten the landlord’s TV, soundbars and smart speakers sit on furniture instead of walls, and adhesive cable channels hide the wires without a single screw. Because nothing is installed, the whole setup moves to the next home and reconnects in an afternoon — and good Wi-Fi is the foundation every other smart device in this guide depends on.',
  bestFor:'Renters with patchy Wi-Fi, a dumb TV, or a living room that needs cinema sound without wall-mounting anything.',
  search:'mesh wifi system apartment', method:'Plug-in & freestanding',
  types:[
    {name:'Mesh Wi-Fi systems',text:'Two or three nodes placed around the rental create one strong network through walls that defeat a single router. The single biggest quality-of-life upgrade for smart homes and home working.'},
    {name:'Streaming devices',text:'Sticks and boxes that plug into any TV’s HDMI port, adding apps, voice control and casting. The landlord’s TV becomes smart; the stick leaves with you.'},
    {name:'Soundbars & smart speakers',text:'Freestanding sound that sits under the TV or on shelves. Smart speakers double as voice control hubs for lights, plugs and routines.'},
    {name:'Cable management',text:'Adhesive cable channels, clips and sleeves that hide wires along skirting and behind furniture — removable, paint-safe, and the difference between “smart home” and “spaghetti”.'},
  ],
  features:[
    {name:'Coverage & backhaul',text:'Match node count to floor area and wall thickness. Wired or dedicated wireless backhaul keeps speeds up in larger or older rentals.'},
    {name:'Router vs access point mode',text:'If your landlord or building provides the connection, mesh in access-point mode avoids double-NAT problems while still fixing coverage.'},
    {name:'Voice platform fit',text:'Speakers and streaming devices should match the platform your lights and plugs use, so one voice command runs the movie scene.'},
    {name:'Ports & placement',text:'Ethernet ports on nodes help desks and TVs; placement high and central beats hidden behind the sofa.'},
    {name:'Removable cable fixing',text:'Paint-safe adhesive channels and clips only — cable nails and screws into skirting are deposit deductions.'},
  ],
  install:['Place mesh nodes halfway between the router and the dead zone, not inside it.','Keep the landlord’s router and cables labelled and stored if you replace them.','Route cables in adhesive channels along skirting, never stapled or nailed.','Name the network once and keep it when you move — every smart device reconnects automatically.'],
  removal:['Unplug nodes, sticks and speakers; coil cables neatly.','Peel adhesive cable channels slowly with warmth and clean residue.','Reconnect the landlord’s router exactly as found and test the connection.'],
  mistakes:['Hiding the main router in a cupboard and blaming the provider for dead zones.','Wall-mounting a TV or speakers with screws in a rental.','Running ethernet cables across doorways where they trip people and get damaged.','Buying a second streaming ecosystem that cannot control your lights.'],
  faqs:[
    {q:'How do I fix Wi-Fi dead zones in a rental?',a:'A mesh system with nodes placed between the router and the weak area is the reversible fix — no cables through walls, no drilling. Repositioning the router centrally and higher often helps too.'},
    {q:'Can I mount a TV in a rental?',a:'Wall-mounting usually needs written permission and leaves holes to make good. A sturdy TV stand, floor stand or furniture-top placement gives the same viewing height with zero damage.'},
    {q:'What is the smartest first entertainment upgrade?',a:'Fix Wi-Fi first — every smart device depends on it — then a streaming device for the TV, then sound. Each step is plug-in and portable.'},
  ],
  problems:['small-apartment','budget-rental-upgrades','moving-out-soon','no-drilling-allowed'],
  guides:['smart-home-automation-for-renters','budget-rental-smart-home-starter-kit'],
},
];

export const problems: Problem[] = [
{
  slug:'no-drilling-allowed', name:'No Drilling Allowed',
  tagline:'Your lease bans holes. Everything here mounts with adhesive, clamps, tension or gravity.',
  definition:'A no-drilling clause is the most common renter restriction — and the easiest to work around. Modern smart devices mount four reversible ways: removable adhesive pads (sensors, light strips, doorbells), clamps (curtain motors, camera mounts), tension-fit (blinds, shower and shelving poles), and freestanding or plug-in designs that need no fixing at all (lamps, cameras, mesh Wi-Fi, robot vacuums). The rule is simple: if a product needs a screw into a wall, door or frame, it is not for this home — choose the adhesive, clamp or freestanding equivalent, which now exists for almost everything.',
  needs:['Mounting methods that leave paint, doors and frames untouched','Adhesive rated removable, with replacement pads available','Alternatives for every drilled product: doorbells, cameras, curtains, shelves','Removal technique that does not trade holes for peeled paint'],
  checklist:['List every upgrade you want and assign each a no-drill mounting method before buying.','Test adhesive on a hidden patch of the actual wall or door first.','Prefer clamp, tension and freestanding mounts for anything heavy.','Keep spare removable pads for repositioning and the next home.','Photograph walls and doors before and after — your deposit evidence.'],
  categories:['smart-lighting','smart-security','sensors-automation','smart-curtains-blinds','entertainment-wifi'],
  guides:['smart-security-without-drilling','video-doorbell-without-drilling','7-aesthetic-smart-lighting-upgrades','smart-curtains-blinds-renters'],
  faqs:[
    {q:'What can I install with a strict no-drilling lease?',a:'Smart bulbs, light strips, plug-in lamps, adhesive sensors and doorbells, clamp curtain motors, tension blinds, freestanding cameras, smart plugs, mesh Wi-Fi and robot vacuums — essentially the whole smart home, mounted reversibly.'},
    {q:'Is adhesive really damage-free?',a:'Removable adhesive on sound paint, removed with the stretch-release or gentle-heat method, is designed to leave no trace. Risk comes from fragile paint, wallpaper and aggressive permanent pads — test first and choose removable products.'},
    {q:'What about picture hooks and shelves?',a:'Adhesive hooks and strips rated for the weight, tension shelving and freestanding units cover most needs. Respect weight limits and never hang heavy items over beds or sofas on adhesive alone.'},
  ],
},
{
  slug:'small-apartment', name:'Small Apartment',
  tagline:'One room doing five jobs: upgrades that save space, add light and disappear when not needed.',
  definition:'In a small apartment every upgrade must earn its footprint. The winning renter moves are vertical and multi-purpose: light strips under shelves instead of floor lamps, smart plugs that turn one socket into scheduled control for several devices, a robot vacuum that cleans under the bed, mesh Wi-Fi instead of a router plus extender spaghetti, and sensors that automate lights so you are not crossing a cluttered room in the dark. Smart climate matters doubly in small spaces, where one heater or fan changes the whole home — for better or worse — within minutes.',
  needs:['Lighting that adds brightness without floor space','Multi-purpose devices: speaker-hubs, plug strips, robot vacuum-mops','Climate control sized for one or two rooms, not a house','Cable management that reclaims surfaces and floors'],
  checklist:['Measure before buying: dock space, counter depth, socket positions.','Choose strips, wall-washing lamps and under-shelf light over extra floor lamps.','Consolidate control into one platform and one app.','Automate hallway and bathroom light with a motion sensor.','Hide cables in adhesive channels along skirting.'],
  categories:['smart-lighting','smart-climate','kitchen-cleaning-tech','entertainment-wifi','smart-plugs-power'],
  guides:['ultimate-guide-renter-smart-lighting','budget-rental-smart-home-starter-kit','smart-climate-control-renters'],
  faqs:[
    {q:'What smart upgrades suit a studio apartment?',a:'Tunable smart bulbs and light strips for zoning light, a smart plug strip for the desk/TV corner, a quiet robot vacuum, one good smart speaker as hub, and a sensor-driven fan or heater. Five devices, whole-home effect.'},
    {q:'How do I add light without floor space?',a:'Under-shelf and under-cabinet strips, plug-in wall-washer lamps on furniture, adhesive puck lights in wardrobes, and brighter tunable bulbs in existing fittings.'},
    {q:'Is mesh Wi-Fi overkill in a small flat?',a:'Often one good router or a single mesh node is enough; thick walls and neighbouring networks matter more than size. Fix placement first, then add a node only if a dead zone remains.'},
  ],
},
{
  slug:'deposit-safe-upgrades', name:'Deposit-Safe Upgrades',
  tagline:'Every upgrade judged by one test: can you remove it and leave the home exactly as found?',
  definition:'Deposit-safe means reversible in practice, not just in the product description. A deposit-safe upgrade installs without altering the property, removes without marks, holes or residue, and leaves original fittings working — the landlord’s bulbs back in, the peephole refitted, the thermostat untouched. It also means protecting the deposit actively: leak sensors that catch drips early, humidity control that prevents mould disputes, robot vacuums that protect floors, and photo evidence of condition before and after. This page is the standard every product on The Reversible Home is judged against.',
  needs:['Zero alteration to walls, doors, wiring, plumbing and fittings','Clean removal with no residue, marks or make-good work','Original landlord items kept safe and refitted','Active protection: leak, humidity and floor care','Photo evidence at move-in, install and move-out'],
  checklist:['Photograph every wall, door and fitting before installing anything.','Keep landlord bulbs, valve heads, peepholes and remotes in one labelled box.','Test adhesive on hidden patches; use removable pads only.','Install leak sensors under sinks and appliances in week one.','Before inspection: remove, clean residue, refit originals, test everything.'],
  categories:['smart-security','sensors-automation','kitchen-cleaning-tech','smart-lighting','smart-plugs-power'],
  guides:['deposit-safe-smart-home-checklist','renter-rules-guide','smart-security-without-drilling'],
  faqs:[
    {q:'What makes an upgrade deposit-safe?',a:'It installs without altering the property, removes cleanly with no holes or residue, and leaves the original fittings working. If removal needs filler, paint or a tradesperson, it is not deposit-safe.'},
    {q:'What causes the biggest deposit deductions?',a:'Holes and marks in walls and doors, damaged paint from adhesive, altered locks and fittings, water damage and mould, and floors or carpets left dirty or damaged. Reversible mounting plus leak and humidity control prevents most of them.'},
    {q:'Should I tell my landlord about smart devices?',a:'For plug-in and freestanding devices, usually unnecessary. For anything touching doors, locks, heating or shared areas — doorbell cameras, valve controllers — check the lease and ask in writing where required.'},
  ],
},
{
  slug:'landlord-wont-allow-changes', name:"Landlord Won't Allow Changes",
  tagline:'No alterations, no exceptions — so build the smart home entirely from plug-in, freestanding and screw-in parts.',
  definition:'Some landlords refuse every change, and some leases read like it. The answer is a smart home that is legally and practically just your possessions: bulbs in their fittings, plugs in their sockets, lamps and cameras on your furniture, sensors on removable pads, a retrofit lock over their deadbolt, and climate from plug-in heaters and fans instead of their thermostat. Nothing is fixed, wired or plumbed, so there is nothing to refuse — and if you want one borderline item, like a doorbell camera in a shared hallway, a short written request explaining the no-drill mount usually settles it.',
  needs:['A setup that is possessions, not alterations','No touching locks, wiring, heating or window fittings','Written-permission strategy for borderline items','Full removal in under an hour if ever challenged'],
  checklist:['Re-read the lease clauses on alterations, fixtures and shared areas.','Build from plug-in, freestanding, screw-in and removable-adhesive devices only.','Keep originals boxed and labelled for instant restoration.','Ask in writing for doorbell cameras or anything facing shared space.','Never change lock cylinders, thermostats or wired fittings without permission.'],
  categories:['smart-climate','smart-security','smart-plugs-power','sensors-automation','smart-curtains-blinds'],
  guides:['renter-rules-guide','smart-climate-control-renters','smart-home-automation-for-renters'],
  faqs:[
    {q:'My landlord bans all changes. What can I still do?',a:'Everything plug-in, freestanding, screw-in or removable-adhesive: smart bulbs, plugs, lamps, sensors, cameras on furniture, robot vacuums, mesh Wi-Fi and plug-in climate. None of it alters the property.'},
    {q:'How do I ask permission for a borderline upgrade?',a:'In writing, briefly: what it is, that it mounts without drilling or wiring, that it removes cleanly, and that you will restore everything at move-out. Attach a photo of the mount if it helps.'},
    {q:'Can a landlord make me remove a video doorbell?',a:'Building rules and lease clauses on shared areas can restrict cameras facing hallways or neighbours. A no-drill mount plus a written request first avoids the dispute.'},
  ],
},
{
  slug:'moving-out-soon', name:'Moving Out Soon',
  tagline:'Short tenancy or a move on the horizon: buy only what packs, travels and reconnects anywhere.',
  definition:'If you might move within a year or two, portability is the feature that matters. Favour plug-in and freestanding devices (smart plugs, lamps, speakers, mesh Wi-Fi, robot vacuums), screw-in bulbs that fit standard sockets, and battery sensors with fresh adhesive pads for the next home. Avoid anything sized to this property — cut-to-fit blinds, strips cut to one shelf, mounts for one door. Keep the same Wi-Fi network name and password at the new address and your entire smart home reconnects itself on day one.',
  needs:['Devices that pack small and survive the move','Standard fittings that work in the next home too','No property-specific sizing or permanent adhesive','A network name and setup that transfers intact'],
  checklist:['Audit what you own: keep, sell, or leave behind (reset anything left).','Buy standard-socket bulbs and plug-in devices over fitted ones.','Keep boxes, spare pads and chargers together in one tech box.','Reuse your Wi-Fi name/password at the new home for instant reconnection.','Remove, clean and photograph everything for the final inspection.'],
  categories:['smart-plugs-power','entertainment-wifi','smart-security','sensors-automation','kitchen-cleaning-tech'],
  guides:['deposit-safe-smart-home-checklist','budget-rental-smart-home-starter-kit','smart-home-automation-for-renters'],
  faqs:[
    {q:'What smart devices are worth buying if I move in a year?',a:'Smart plugs, bulbs in standard fittings, a smart speaker, mesh Wi-Fi, sensors and a robot vacuum — all pack and reconnect anywhere. Skip anything cut, sized or stuck permanently to this property.'},
    {q:'How do I move a smart home with least pain?',a:'Keep the same Wi-Fi network name and password, photograph cable setups, pack devices with their chargers and mounts, and rebuild automations room by room rather than all at once.'},
    {q:'What must I do before the final inspection?',a:'Remove every device and adhesive pad, clean residue, refit original bulbs and fittings, test lights and locks, and photograph each room. The checklist guide walks through it step by step.'},
  ],
},
{
  slug:'budget-rental-upgrades', name:'Budget Rental Upgrades',
  tagline:'The highest-impact reversible upgrades first — most renters need five devices, not fifty.',
  definition:'Budget smart-home advice usually means cheap gadgets; for renters it should mean sequencing. The highest impact per pound or dollar runs: smart plugs and bulbs first (light and control everywhere), one smart speaker as the voice hub, a motion sensor for the hallway, a leak sensor for deposit protection, then — only if needed — security, climate and cleaning tech. Every step is reversible and portable, so money spent in this rental keeps working in the next. Avoid the false economies: no-name devices with abandoned apps, and subscriptions that quietly cost more than the hardware.',
  needs:['Sequencing: impact first, gadgets later','Devices that stay useful in the next home','No subscriptions required for core features','One platform, bought once, expanded slowly'],
  checklist:['Start with 2–4 smart plugs and bulbs for the rooms you live in.','Add one smart speaker as voice control and automation hub.','Protect the deposit: one leak sensor under the kitchen sink.','Automate the hallway or bathroom with a motion sensor.','Expand only when a routine annoys you weekly — that is the buying signal.'],
  categories:['smart-plugs-power','smart-lighting','entertainment-wifi','smart-climate','kitchen-cleaning-tech'],
  guides:['budget-rental-smart-home-starter-kit','smart-plug-vs-smart-bulb','how-to-choose-smart-plug-climate'],
  faqs:[
    {q:'What is the cheapest way to start a renter smart home?',a:'A couple of smart plugs, smart bulbs for the main room, and the voice assistant already on your phone. Add a smart speaker when you want hands-free control, then sensors as routines demand.'},
    {q:'Which smart devices are false economy?',a:'Devices that need a subscription for basic features, brands with abandoned apps, and anything with a non-standard fitting you cannot reuse. Portability and platform support protect the budget better than the lowest sticker price.'},
    {q:'How many devices does a rental actually need?',a:'Most renters get 90% of the benefit from five to ten: plugs, bulbs, a speaker, two sensors and maybe a camera or robot vacuum. Add beyond that only for a specific recurring annoyance.'},
  ],
},
];

export const guides: Guide[] = [
{
  slug:'7-aesthetic-smart-lighting-upgrades', title:"The Renter's Guide to Smart Lighting: 7 Aesthetic Upgrades That Require Zero Drilling",
  description:'Seven renter-friendly smart lighting upgrades that transform a rental with zero drilling: tunable bulbs, light strips, plug-in lamps and more — all fully reversible.',
  category:'smart-lighting', problem:'no-drilling-allowed', search:'smart light bulbs aesthetic renter',
  intro:'Rental lighting is usually the worst thing about the home: one harsh ceiling fitting, cold white light, and a lease that forbids changing any of it. The good news is that light is the easiest upgrade to make reversibly, because you replace the bulb and add layers — you never touch the fitting or the wiring. These seven upgrades build from a single screw-in bulb to a layered, automated scheme, and every one removes cleanly on moving day.',
  angle:[
    'Start with tunable white smart bulbs in the fittings you already have. The transformation is not colour tricks; it is warm, dim light in the evening and bright neutral light for working, from the same bulb. Keep the landlord’s original bulbs in a labelled box and the change is invisible to anyone but you. Add a stick-on wireless switch or a small remote so housemates stop killing the power at the wall switch — the single most common reason smart bulbs “stop working” in rentals.',
    'Layer two is LED light strips where rentals never have light: under kitchen cabinets, behind the TV, along a headboard or shelf edge. Strips make small rooms feel designed rather than lit, and they hide the source so the effect is glow, not glare. The renter rule is adhesive discipline — removable backing, a cleaned surface, a hidden test patch, and gentle heat when you peel them off. Layer three is plug-in lamps: a floor lamp in the dead corner and a table lamp where you read, each on a smart plug or with smart control built in, so the overhead fitting can stay off entirely.',
    'The remaining upgrades are the details that make it feel finished: rechargeable motion-sensor bars in wardrobes and hallways, adhesive picture lights over art you hung with strips, a sunrise wake-up routine from the bedroom bulb, and scenes that tie it together — one command for “evening” that dims everything warm, another for “cleaning” that turns it all bright. None of it needs a drill, an electrician or permission, and the whole scheme packs into one box when you move.',
  ],
  checklist:['Replace main-room bulbs with tunable white smart bulbs; box and label the originals.','Add under-cabinet or behind-TV light strips with removable adhesive after a test patch.','Put one floor or table lamp on a smart plug for the darkest corner.','Stick a wireless switch or remote where the wall switch gets flipped.','Set two scenes — bright/day and warm/evening — plus a sunrise routine if you like.','Photograph walls before strips go up, for your deposit record.'],
  faqs:[
    {q:'Which of the seven should I do first?',a:'Tunable bulbs in the living room and bedroom. They change how the whole home feels for the least money and zero risk, and everything else layers on top.'},
    {q:'Will my landlord object to smart lighting?',a:'Bulbs, plug-in lamps and removable strips alter nothing, so there is normally nothing to object to. Keep originals safe and remove adhesive cleanly at move-out.'},
  ],
  related:['ultimate-guide-renter-smart-lighting','smart-bulbs-vs-light-strips','smart-plug-vs-smart-bulb'],
},
{
  slug:'ultimate-guide-renter-smart-lighting', title:'The Ultimate Guide to Renter-Friendly Smart Lighting',
  description:'The complete renter smart lighting guide: bulbs vs strips vs lamps, protocols, colour temperature, adhesive safety, scenes and automations — zero drilling throughout.',
  category:'smart-lighting', problem:'small-apartment', search:'renter friendly smart lighting',
  intro:'Smart lighting is the foundation of the reversible home: it changes how every room feels, it automates the routines you repeat daily, and it is the category where renters can match homeowners feature for feature without touching a wire. This guide covers the whole system — what to buy, in what order, which protocol to choose, how to keep adhesive deposit-safe, and the scenes and automations that make it worth it.',
  angle:[
    'Think in layers, not products. Ambient light comes from smart bulbs in existing fittings; task light from strips under cabinets and shelves and lamps where you read or work; accent light from behind furniture and picture lights. A rental with all three layers feels designed even with landlord furniture, while a single smart bulb in a ceiling fitting just makes the harsh light dimmable. Buy in that order — ambient first, then task, then accent — and stop when the room feels right rather than completing a set.',
    'The technical choices that matter are fewer than the marketing suggests. Tunable white beats full colour for daily life. Lumens and smooth dimming beat app gimmicks. Wi-Fi bulbs are simplest for a handful of lights; a hub or Thread setup wins when you pass a dozen devices or want automations that run without the internet. Matter support is the safest long-term bet because it frees you from any single voice platform. And whatever you buy, solve the wall-switch problem with remotes, stick-on switches or bulbs that remember their state.',
    'Deposit safety is a technique, not a product feature. Removable adhesive, cleaned surfaces, test patches and slow, warm removal keep paint intact. Keep original bulbs labelled, photograph before and after, and remember that freestanding and clamp-mounted lights carry zero adhesive risk for the rooms where paint is fragile. Finally, automate sparingly: a wake-up sunrise, an evening scene, motion light in the hallway at night, and lights that mimic occupancy when you travel. Four automations, used daily, beat forty you forget exist.',
  ],
  checklist:['Map each room: ambient, task and accent layers; note existing fittings and sockets.','Choose one platform (and Matter where possible) before buying anything.','Start with tunable bulbs in living room and bedroom; keep originals labelled.','Add strips and plug-in lamps for task and accent layers.','Solve wall switches with remotes or stick-on switches.','Create four core scenes/automations, then live with them for a month.'],
  faqs:[
    {q:'How much does renter smart lighting cost to start?',a:'A few tunable bulbs and one smart plug cover the main rooms; strips and lamps layer on as budget allows. Because everything is portable, the spend follows you to the next home.'},
    {q:'Colour or tunable white?',a:'Tunable white for almost everyone — warm evenings, neutral work light. Add one colour-capable strip or bulb where ambience matters if you enjoy it, not throughout.'},
  ],
  related:['7-aesthetic-smart-lighting-upgrades','smart-bulbs-vs-light-strips','renter-smart-home-by-room'],
},
{
  slug:'smart-security-without-drilling', title:'Renter-Friendly Smart Security: Protect Your Space Without Drilling',
  description:'Smart security for renters with zero drilling: adhesive video doorbells, freestanding cameras, stick-on sensors and retrofit locks that protect your home and deposit.',
  category:'smart-security', problem:'no-drilling-allowed', search:'renter smart security no drilling',
  intro:'Security is where renters feel the lease most: you cannot change the lock, screw a camera to the wall, or drill a doorbell into the frame — yet you still want to know who is at the door and whether home is safe while you are away. The reversible answer now covers the whole job: adhesive and bracket-mounted doorbells, freestanding indoor cameras, peel-and-stick sensors, and retrofit locks that turn your existing deadbolt. This guide builds the system in order of value.',
  angle:[
    'Start at the door. A battery video doorbell on an adhesive mount, over-door bracket or peephole fitting gives motion alerts, two-way talk and parcel visibility — the feature renters use daily, not just in emergencies. Check building rules first if your door faces a shared hallway, angle the view to your own doorstep, and set activity zones so passing neighbours do not trigger alerts all day. Keep the original peephole or doorbell parts boxed for move-out.',
    'Inside, one freestanding camera covering the entrance hall or living room, plus contact sensors on the front door and accessible windows, covers most rental risk. Sensors are the quiet heroes: they trigger welcome-home lighting, alert you if a window opens while you are out, and cost little. Choose local storage or check exactly what a subscription adds, because footage you cannot access without paying is a nasty surprise after an incident. Privacy controls — shutters, zones, auto-disarm when you are home — keep the system comfortable to live with.',
    'The lock question deserves care. Replacing the cylinder usually needs written permission; a retrofit smart lock that fits over the existing deadbolt avoids the issue entirely, keeps the landlord’s key working, and removes without trace. Whatever you install, the deposit rules apply: removable pads only, no screws in frames, originals kept, and a clean removal with photos at the end. Security that costs you the deposit has failed at its job.',
  ],
  checklist:['Check lease and building rules for doorbell cameras in shared areas.','Fit a no-drill video doorbell; set activity zones and alert sensitivity.','Place one freestanding indoor camera covering the entrance.','Stick contact sensors on front door and accessible windows.','Decide local storage vs subscription before you need footage.','Consider a retrofit lock over the existing deadbolt — never swap cylinders without permission.'],
  faqs:[
    {q:'Is adhesive-mounted security reliable?',a:'On clean, sound surfaces with quality removable pads, yes — doorbells and sensors are light. Heavier cameras belong on shelves, clamps or freestanding mounts, not adhesive.'},
    {q:'What is the best first security purchase for a renter?',a:'A no-drill video doorbell for most people: daily parcel and visitor value plus a visible deterrent. In shared buildings where doorbells are restricted, start with contact sensors and an indoor camera.'},
  ],
  related:['video-doorbell-without-drilling','how-to-choose-renter-smart-security','deposit-safe-smart-home-checklist'],
},
{
  slug:'smart-climate-control-renters', title:"The Renter's Guide to Smart Climate Control (No Installation Required)",
  description:'Smart climate control for renters with no installation: plug-in heaters and fans, smart plugs, sensors and humidity control — comfort without touching the thermostat.',
  category:'smart-climate', problem:'landlord-wont-allow-changes', search:'smart climate control renters no installation',
  intro:'Renters rarely control their heating: the thermostat is the landlord’s, the radiators are where they are, and rewiring anything is out of the question. Yet comfort is mostly about the room you are in, right now — and that is exactly what plug-in climate tech controls. Smart fans, heaters, plugs and sensors deliver scheduled, measured, room-by-room comfort with no installation at all, and they cut the bill for heating empty rooms.',
  angle:[
    'The core move is heating and cooling the person, not the property. A plug-in heater or fan in the occupied room, on a smart plug with energy monitoring and an auto-off timer, holds a target temperature for a fraction of whole-home heating. Add a temperature sensor in that room and the automation becomes honest: on below your comfort line, off above it, never running while you are out. In summer the same setup runs a fan through the night on a schedule, with a quiet mode and a display that goes dark.',
    'Humidity is the second climate battle in rentals, and the one tied to deposits. Bathrooms and kitchens without good extraction grow mould that landlords blame on tenants. A humidity sensor plus a plug-in dehumidifier on an automation — run above a set humidity, stop below it — keeps the air dry, protects paint and grout, and logs the pattern if you ever need to show the problem is the building, not your lifestyle. Ventilation still matters; the sensor tells you when it is not enough.',
    'What about the landlord’s system itself? Where radiators have standard thermostatic valves and the lease allows, battery valve controllers swap on by hand and balance heat room by room — keep the original heads labelled by room. Wired thermostat swaps, by contrast, are the change to avoid without written permission: they alter the heating system and create safety and deposit risk. Everything else in this guide unplugs and leaves with you, which is precisely the point.',
  ],
  checklist:['Put a temperature/humidity sensor in the bedroom and bathroom first — measure before buying.','Run the occupied room’s heater or fan through an energy-monitoring smart plug with auto-off.','Automate on temperature and humidity thresholds, not just clock schedules.','Add a dehumidifier where humidity stays high; log the readings.','Only swap radiator valve heads if valves are standard and the lease allows; label originals.','Never replace a wired thermostat without written landlord permission.'],
  faqs:[
    {q:'Can I control rental heating without a smart thermostat?',a:'Yes: plug-in heaters and fans, smart plugs and sensors control the room you occupy, which is where comfort and cost are decided. Valve controllers add room balancing where allowed.'},
    {q:'Is it safe to run a heater on a smart plug?',a:'Within the plug’s load rating, plugged directly into a wall socket, with tip-over and overheat protection on the heater and an auto-off timer on the plug — yes. Never use lightweight extension leads.'},
  ],
  related:['how-to-choose-smart-plug-climate','smart-home-automation-for-renters','deposit-safe-smart-home-checklist'],
},
{
  slug:'smart-home-automation-for-renters', title:'Smart Home Automation for Renters: A Connected Home You Can Take With You',
  description:'Build renter smart home automation that packs up and moves with you: platform choice, sensors, scenes and routines — all reversible, zero drilling.',
  category:'sensors-automation', problem:'moving-out-soon', search:'smart home automation renters',
  intro:'Automation is where a collection of gadgets becomes a home that looks after itself: lights that greet you, heating that follows your schedule, alerts before a leak becomes damage. For renters the design brief has one extra rule — everything must pack up, move, and reconnect in the next home without a trace left behind. That constraint is actually a gift: it forces a clean, portable system instead of a wired-in tangle you abandon at every move.',
  angle:[
    'Choose the platform before the products. One voice ecosystem — Alexa, Google Home or Apple Home — plus Matter support where possible, keeps every device controllable from one app and one set of routines. Decide where the hub lives: a smart speaker or display in the main room usually covers voice control and, on many models, the Thread or Zigbee radio sensors need. Buying across platforms because of individual deals is how renters end up with five apps and no automation at all.',
    'Build automations around triggers, not timers alone. A door sensor starts the welcome-home scene; a motion sensor lights the hallway at night and only at night; a temperature sensor runs the fan; a leak sensor shouts before damage spreads. Start with four routines you will feel daily — morning, leaving, arriving, bedtime — and live with each for a week before adding more. Automation that fights you gets switched off; automation that quietly helps becomes invisible, which is the goal.',
    'Portability is a habit, not a feature list. Keep the same Wi-Fi network name and password at the next address and every device reconnects itself. Keep chargers, mounts and spare adhesive pads in one labelled tech box. Name devices by room and function so routines rebuild quickly. And keep the removal standard: pads that release cleanly, originals boxed, photos taken. A renter automation system should be dismantlable in an afternoon and rebuilt the next — that is the whole design philosophy of the reversible home.',
  ],
  checklist:['Pick one platform; favour Matter devices for freedom to switch later.','Place one hub/speaker centrally; check sensor protocol needs.','Automate four routines first: morning, leaving, arriving, bedtime.','Use sensor triggers with time conditions, not bare timers.','Keep Wi-Fi name/password identical across moves.','Store mounts, pads and chargers in one tech box.'],
  faqs:[
    {q:'What is the best automation platform for renters?',a:'The one matching the phone and speakers you already own, with Matter devices so you are never locked in. Consistency beats marginal feature differences.'},
    {q:'How many automations should I start with?',a:'Four daily routines. Add a new one only when a repeated annoyance appears — that keeps the system helpful instead of theatrical.'},
  ],
  related:['renter-smart-home-by-room','budget-rental-smart-home-starter-kit','deposit-safe-smart-home-checklist'],
},
{
  slug:'smart-bulbs-vs-light-strips', title:'Smart Bulbs vs Light Strips: Which Should Renters Buy First?',
  description:'Smart bulbs vs LED light strips for renters compared: cost, installation, adhesive risk, light quality and where each belongs in a reversible home.',
  category:'smart-lighting', problem:'budget-rental-upgrades', search:'smart bulbs vs led light strips',
  intro:'Bulbs and strips are the two ways renters add smart light, and they do different jobs. Bulbs replace the light you have; strips add light where none exists. Choosing the order well saves money and adhesive risk — this comparison walks through cost, installation, light quality and the rooms each suits, so your first purchase is the right one.',
  angle:[
    'Smart bulbs win on simplicity and safety. They screw into existing fittings, need no adhesive, remove in seconds, and deliver proper ambient light with dimming and tunable white. Their limits are the landlord’s fittings: a single ceiling point stays a single ceiling point, and wall switches can cut their power. For living rooms and bedrooms where fittings exist, bulbs are the first buy, full stop.',
    'Light strips win on effect and placement. Under cabinets they turn a dim rental kitchen into a workspace; behind a TV or headboard they create the layered glow bulbs cannot. The costs are adhesive risk on paint, a power supply and cable to hide, and light that accents rather than illuminates a room. Strips are a second purchase, targeted at specific dark zones, fitted with removable adhesive after a test patch.',
    'The renter sequence is therefore bulbs first for ambient light, strips second for task and accent zones, and plug-in lamps where neither works. Budget-wise, bulbs cover more rooms per purchase; strips cover the spots bulbs physically cannot reach. If you can only buy one thing this month, buy bulbs for the room you live in — then let the darkest corner of the kitchen argue for the strip next month.',
  ],
  checklist:['Buy tunable bulbs for living room and bedroom fittings first.','Identify dark task zones: under cabinets, desk, wardrobe.','Fit strips only there, with removable adhesive and a test patch.','Hide strip power supplies and cables in adhesive channels.','Add plug-in lamps where fittings and strips cannot reach.'],
  faqs:[
    {q:'Are light strips bright enough as main light?',a:'Generally no — strips accent and task-light beautifully but rarely replace ambient ceiling or lamp light. Pair them with bulbs rather than choosing between them forever.'},
    {q:'Which is more deposit-safe?',a:'Bulbs: zero adhesive, zero marks. Strips are safe with removable adhesive and careful removal, but they carry the only real paint risk in smart lighting.'},
  ],
  related:['7-aesthetic-smart-lighting-upgrades','ultimate-guide-renter-smart-lighting','smart-plug-vs-smart-bulb'],
},
{
  slug:'video-doorbell-without-drilling', title:'Video Doorbell Without Drilling: The Renter’s Complete Guide',
  description:'Fit a video doorbell in a rental without drilling: adhesive mounts, over-door brackets and peephole models compared, plus lease, privacy and removal guidance.',
  category:'smart-security', problem:'no-drilling-allowed', search:'video doorbell without drilling',
  intro:'A video doorbell is the smart device renters ask about most — and the one most likely to be screwed into a rented door by mistake. It does not need to be. Adhesive mounts, over-door brackets and peephole replacements deliver the same alerts, talk and parcel view with zero holes. This guide compares the three mounting methods and covers the lease, privacy and battery details that decide whether it works in your building.',
  angle:[
    'Adhesive mounting is the simplest: a pad or plate sticks to the door or frame and the doorbell clips on. It suits smooth, sound surfaces and light battery doorbells; it struggles on textured, crumbling or very cold surfaces, and the pad must be a removable type if paint is to survive removal. Over-door brackets clamp around the door edge like a wreath hanger — no adhesive at all, very secure, but check the door closes freely and the bracket suits your door thickness. Peephole doorbells replace the existing viewer using its hole, put the camera at eye level with a screen inside, and restore perfectly when the original peephole goes back.',
    'Before choosing, check the rules of your building. Doors opening onto shared hallways, and cameras that film neighbours’ doors, are restricted in some leases and buildings; a short written request explaining the no-drill mount prevents disputes. Angle the view to your doorstep, use activity zones to ignore passing traffic, and think about audio recording settings where neighbours are close. Battery life decides daily satisfaction too: months per charge and a removable battery beat a doorbell that comes down for a day of charging every few weeks.',
    'Removal is part of the purchase decision. Adhesive pads should release with a stretch tab or gentle heat; brackets unclamp; peepholes swap back. Keep every original part — peephole, screws, blanking plates — in your labelled landlord box, and photograph the door before and after. A doorbell that leaves the door exactly as found has done its job twice: it watched the doorstep, and it protected the deposit.',
  ],
  checklist:['Check lease/building rules for cameras facing shared areas.','Choose mount: adhesive for smooth doors, bracket for security, peephole for perfect restoration.','Confirm battery life and removable-battery charging.','Set activity zones to your doorstep; respect neighbours’ privacy.','Box original peephole/fittings and photograph the door.','Test removal method on the pad type before committing.'],
  faqs:[
    {q:'Will an adhesive doorbell fall off?',a:'On a clean, smooth, sound surface with the correct removable pad and cure time, battery doorbells hold reliably. Avoid adhesive on flaking paint or heavy textured finishes — choose a bracket or peephole model instead.'},
    {q:'Do I need landlord permission for a stick-on doorbell?',a:'Often not for the device itself, but building rules may govern cameras in shared areas. When in doubt, ask in writing and emphasise the no-drill mount and clean removal.'},
  ],
  related:['smart-security-without-drilling','how-to-choose-renter-smart-security','renter-rules-guide'],
},
{
  slug:'smart-plug-vs-smart-bulb', title:'Smart Plug vs Smart Bulb: The Renter’s First Upgrade, Decided',
  description:'Smart plug vs smart bulb for renters: what each controls, dimming and colour, cost per room, and the order to buy them in a reversible home.',
  category:'smart-plugs-power', problem:'budget-rental-upgrades', search:'smart plug vs smart bulb',
  intro:'Every renter smart home starts with this fork: control the lamp at the plug, or control the light at the bulb? Both are cheap, instant and fully reversible, but they deliver different things — and buying the wrong one first is the most common beginner waste. This comparison settles it by use case, so your first purchase earns its place.',
  angle:[
    'A smart plug controls power to anything: a lamp, fan, heater, coffee maker or TV corner. It adds schedules, timers, voice control and often energy monitoring, and it works with the lamp you already love. What it cannot do is dim or change colour temperature, and it needs the appliance to resume working when power returns — true for lamps with a mechanical switch left on, false for anything needing a button press. Per device, a plug automates more of your home than any other purchase.',
    'A smart bulb controls light quality: dimming, warm-to-cool white, colour, sunrise routines. It fits the landlord’s ceiling fittings where no plug exists, and it transforms how a room feels in a way on/off control never will. Its weaknesses are the wall switch that can cut its power and a single-purpose job — it will never run your heater or coffee maker. For bedrooms and living rooms, light quality is usually the daily win.',
    'The renter verdict: plugs first if your pain is routines and appliances — lamps on timers, heater safety, coffee ready, standby costs. Bulbs first if your pain is harsh rental light. Most homes end with both, plugs on lamps and appliances, bulbs in ceiling fittings, unified by scenes. Start where the annoyance is; the other purchase will still be there next month, and both travel to the next home.',
  ],
  checklist:['List what you want to control: light quality or appliance power?','Check lamps have mechanical switches that stay on for plug control.','Buy plugs for appliances/routines, bulbs for ceiling fittings and ambience.','Keep to one platform so scenes combine both later.','Box original bulbs; plugs need no trace management at all.'],
  faqs:[
    {q:'Can a smart plug dim a lamp?',a:'No — standard smart plugs switch power on and off. Dimming needs a smart bulb or a lamp with built-in smart control.'},
    {q:'Which is cheaper per room?',a:'One plug can control a lamp or a whole power strip; bulbs are per fitting. Plugs usually cover more function per purchase, bulbs more atmosphere.'},
  ],
  related:['budget-rental-smart-home-starter-kit','smart-bulbs-vs-light-strips','how-to-choose-smart-plug-climate'],
},

{
  slug:'deposit-safe-smart-home-checklist', title:'The Deposit-Safe Smart Home Checklist for Renters',
  description:'The complete deposit-safe checklist: before you install, while you live there, and the move-out removal routine that leaves a rental exactly as found.',
  category:'sensors-automation', problem:'deposit-safe-upgrades', search:'leak sensor smart plug renter kit',
  intro:'A smart home should never cost a deposit. This checklist is the operating system of the reversible home: what to record before installing anything, the habits that keep upgrades deposit-safe while you live there, and the removal routine that hands the property back exactly as you found it. Print it, pin it, and run it at every move.',
  angle:[
    'Before installing: photograph every wall, door, frame and fitting in daylight, including close-ups of existing marks, and keep the dated photos with your tenancy paperwork. Read the lease clauses on alterations, fixtures, locks and shared areas. Set up one labelled “landlord box” for original bulbs, peepholes, valve heads, remotes and brackets — every swap you ever make goes in and out of that box. Test adhesive on a hidden patch of each surface type before trusting it with a device.',
    'While you live there: use removable pads only, respect weight limits, and never let “just two small screws” happen. Protect actively — leak sensors under sinks and appliances, humidity control in bathroom and kitchen, a robot vacuum or regular floor care for carpets and hard floors. Check under sinks monthly, respond to sensor alerts, and keep cables in adhesive channels rather than stapled or trailing where they scuff skirting. If something does mark, deal with it early while it is a cleaning job, not at move-out when it is a deduction.',
    'Move-out routine: remove devices room by room, releasing adhesive with stretch tabs or gentle heat, never levering against paint. Clean residue with a tested remover, refit every original from the landlord box, and test lights, locks, doorbell and heating controls. Delete the home from your apps, reset devices you are not taking, and photograph each room from the same angles as move-in. That photo pair — before and after, identical — is the strongest deposit evidence a renter can hold.',
  ],
  checklist:['Move-in: dated photos of walls, doors, fittings; read alteration clauses.','Set up the labelled landlord box for all original parts.','Test adhesive hidden-patch style on each surface.','Install leak sensors and humidity control in week one.','Monthly: check under sinks, sensor batteries, cable channels.','Move-out: remove, clean residue, refit originals, test, photograph.'],
  faqs:[
    {q:'What evidence protects a deposit best?',a:'Dated move-in and move-out photos from identical angles, plus the original fittings refitted and working. Photos beat arguments every time.'},
    {q:'What if adhesive does mark the paint?',a:'Gentle heat, slow peeling and a tested adhesive remover fix most marks. Touch-up paint matched early is a small job; the same mark at inspection becomes a deduction.'},
  ],
  related:['renter-rules-guide','moving-out-smart-home-removal-guide','smart-security-without-drilling'],
},
{
  slug:'renter-rules-guide', title:'Renter Rules: What You Can and Cannot Change in a Rental Smart Home',
  description:'Renter rules explained: alterations vs possessions, locks, thermostats, doorbell cameras, shared areas and how to ask your landlord for permission in writing.',
  category:'smart-security', problem:'landlord-wont-allow-changes', search:'retrofit smart lock renter no drilling',
  intro:'Most renter smart-home anxiety comes from one blurry line: what counts as changing the property, and what is simply your possessions in it? This guide draws the line clearly — the changes that need permission, the upgrades that never do, the grey areas in shared buildings, and how to ask for the borderline items so the answer is usually yes.',
  angle:[
    'The core distinction is alteration versus possession. Alterations change the property: drilling, wiring, plumbing, replacing locks, thermostats, fittings or window hardware. Those need written landlord permission, and some — lock cylinders, wired heating controls — you should simply not touch without it. Possessions change nothing: plug-in, freestanding, screw-in and removable-adhesive devices are your belongings, removable in minutes, and no lease reasonably restricts them. Build your smart home from possessions and the rules mostly take care of themselves.',
    'Grey areas cluster around shared space and other people. A doorbell camera filming a shared hallway or a neighbour’s door, sensors or cameras in communal areas, and anything affecting building systems sit in this zone: check building rules, respect neighbours’ privacy, use activity zones, and ask in writing where the lease requires it. Smart locks are the other classic: a retrofit unit over the existing deadbolt is a possession; a new cylinder is an alteration. Radiator valve heads swapped by hand sit between — standard valves and a permissive lease make it reasonable, originals labelled and refitted.',
    'Asking well is a skill. Write briefly: what the device is, that it mounts without drilling or wiring, that it removes cleanly leaving the property as found, and that you will restore everything at move-out. Offer a photo of the mount. Landlords refuse vague “smart home installation” requests and approve specific, reversible ones — because the risk you are asking them to take is visibly zero. Keep the reply with your tenancy paperwork, and your deposit conversation at move-out becomes very short.',
  ],
  checklist:['Classify every upgrade: alteration (permission) or possession (proceed).','Never change lock cylinders or wired thermostats without written permission.','Check building rules for cameras facing shared areas.','Ask in writing for borderline items, emphasising no-drill, clean removal.','Keep permissions with tenancy paperwork.','Restore everything and photograph at move-out.'],
  faqs:[
    {q:'Do I need permission for smart bulbs and plugs?',a:'No — they are possessions in existing fittings and sockets, removed without trace. Keep original bulbs to refit at move-out.'},
    {q:'Can my landlord ban a video doorbell?',a:'Lease and building rules can restrict cameras in shared areas. A no-drill mount, privacy zones and a written request first prevent most conflicts.'},
  ],
  related:['deposit-safe-smart-home-checklist','video-doorbell-without-drilling','smart-climate-control-renters'],
},
{
  slug:'how-to-choose-renter-smart-security', title:'How to Choose Renter Smart Security: Doorbell, Camera, Sensors or Lock?',
  description:'How to choose renter smart security in the right order: video doorbell, indoor camera, contact sensors and retrofit lock compared by value, mounting and privacy.',
  category:'smart-security', problem:'deposit-safe-upgrades', search:'smart security camera apartment renter',
  intro:'Renter security shopping goes wrong when it starts with a bundle. The right order depends on your building, your door and your worries: parcels and visitors point to a doorbell, break-in anxiety to sensors and a camera, convenience to a retrofit lock. This guide compares the four building blocks by daily value, mounting method and privacy cost, so you buy in the order that fits your rental.',
  angle:[
    'The video doorbell delivers the most daily value for most renters: parcel alerts, visitor screening, two-way talk and a visible deterrent, mounted by adhesive, bracket or peephole. Its constraints are building rules in shared hallways and battery charging. The indoor camera is the flexible alternative — freestanding, private, aimed at your entrance hall — and doubles as a pet camera, at the cost of filming inside your home, which privacy shutters and auto-disarm soften.',
    'Contact sensors are the highest value per pound or dollar in the system: door and window alerts, welcome-home automation, and a record of entries, all on removable pads. They detect rather than deter, which pairs naturally with a doorbell or camera that shows you what happened. The retrofit smart lock is a convenience upgrade more than a security one — keyless entry, guest codes, auto-lock — chosen when fumbling for keys or sharing access is the real pain, and only in the over-the-deadbolt form that leaves the landlord’s lock intact.',
    'Sequence it: doorbell or sensors first depending on building rules, camera second if you want visual confirmation, lock last for convenience. Decide storage before buying — local recording versus subscription — and keep everything on removable mounts with originals boxed. Security chosen this way protects the home, respects the neighbours, and leaves the deposit exactly where it belongs: with you.',
  ],
  checklist:['Check building rules before choosing a doorbell camera.','Start with doorbell (parcels/visitors) or sensors (detection value).','Add an indoor camera only with privacy controls you will use.','Choose retrofit locks only; never swap cylinders without permission.','Decide local vs subscription storage up front.','Removable mounts everywhere; originals boxed and labelled.'],
  faqs:[
    {q:'Doorbell or camera first?',a:'Doorbell if your door and building allow it — it solves daily parcel and visitor problems. Camera plus sensors if shared-hallway rules block doorbells.'},
    {q:'Are contact sensors worth it without a camera?',a:'Yes: instant alerts, automation triggers and an entry log for very little money, with zero privacy cost inside the home.'},
  ],
  related:['smart-security-without-drilling','video-doorbell-without-drilling','renter-rules-guide'],
},
{
  slug:'how-to-choose-smart-plug-climate', title:'How to Choose Smart Plugs & Plug-In Climate Control for a Rental',
  description:'How to choose smart plugs and plug-in climate control for renters: load ratings, energy monitoring, heater and fan safety, sensors and automation rules.',
  category:'smart-plugs-power', problem:'budget-rental-upgrades', search:'smart plug energy monitoring heater',
  intro:'Smart plugs look identical and behave very differently — especially when a heater, fan or air conditioner is on the other end. Choosing well means matching load ratings, deciding whether energy monitoring matters, and pairing plugs with sensors so climate runs on temperature rather than guesswork. This guide covers the specification that matters and the safety rules that keep plug-in climate deposit- and fire-safe.',
  angle:[
    'Load rating first, always. Heaters and air conditioners draw serious current; the plug must be rated comfortably above the appliance, plugged directly into a wall socket, never through a lightweight extension lead. Energy monitoring is the feature that pays for itself on climate duty: it shows what an hour of heating costs, powers “left on” alerts, and turns vague bills into decisions. For lamps and chargers, basic plugs suffice — spend the monitoring budget where the watts are.',
    'Climate automation needs a sensor in the room, not the plug’s schedule alone. Temperature and humidity readings trigger the heater, fan or dehumidifier at thresholds you set, with maximum run-time rules as the safety net. Add presence or phone-location conditions so nothing heats an empty rental, and a manual override anyone in the home can use. Quiet operation and dark displays matter for bedroom fans and heaters more than extra app screens.',
    'Platform and protocol decide longevity. Matter support, local control that survives internet outages, and schedules stored on the device keep climate running when the cloud does not. Slim plug bodies preserve neighbouring sockets in socket-poor rentals. Buy two or three good plugs for climate and main lamps rather than a drawer of cheap ones with abandoned apps — in a reversible home, every device should earn its place in the next property too.',
  ],
  checklist:['Match plug load rating to heater/air conditioner with headroom.','Plug climate appliances directly into wall sockets.','Choose energy monitoring for high-watt devices.','Pair with a room temperature/humidity sensor for threshold automation.','Set maximum run-time and away-off rules before remote use.','Prefer Matter/local control and slim bodies.'],
  faqs:[
    {q:'How many smart plugs does a rental need?',a:'Three to six covers lamps, climate and the TV/desk corner for most renters. Add only when a specific routine demands it.'},
    {q:'Do I need energy monitoring?',a:'On heaters, air conditioners and anything expensive to run — yes, it changes behaviour and catches faults. On lamps, it is optional.'},
  ],
  related:['smart-climate-control-renters','smart-plug-vs-smart-bulb','budget-rental-smart-home-starter-kit'],
},
{
  slug:'smart-curtains-blinds-renters', title:'Smart Curtains & Blinds for Renters: Blackout and Privacy Without a Drill',
  description:'Smart curtains and blinds for renters without drilling: retrofit curtain motors, blind chain motors and tension-fit blackout blinds compared, plus measuring guide.',
  category:'smart-curtains-blinds', problem:'no-drilling-allowed', search:'smart curtain motor renter no drilling',
  intro:'Window coverings are where renters feel most trapped: thin landlord curtains, streetlight through the blinds, and a lease forbidding new brackets. Smart curtains and blinds fix sleep, privacy and heat gain — and the renter versions clamp, stick or tension-fit onto what is already there. This guide compares retrofit motors, blind motors and tension-fit blinds, and covers the measuring that decides success.',
  angle:[
    'Retrofit curtain motors are the headline option: a battery unit clamps to the existing rod or track and drives the landlord’s own curtains open at sunrise and closed at dusk. Compatibility is everything — rod diameter, track type and curtain weight — so measure before ordering and choose a motor rated comfortably above your curtain weight, especially lined blackout pairs. Quiet operation and a manual override you can pull without damaging the motor are the features that decide whether you love it daily.',
    'For blinds, small motors turn the tilt wand of venetians or pull the chain of rollers, mounting with adhesive or clamps that leave the blind untouched. Where the existing covering is hopeless, tension-fit smart blinds sit inside the recess held by pressure alone — full blackout for bedrooms, no brackets, no screws. Adhesive blackout panels and removable film are the budget layer for pure darkness, paired with a sunrise lamp routine so mornings still work.',
    'The payoffs stack: blackout sleep, privacy that closes itself at dusk, summer heat rejected by closing blinds before the sun hits, winter sun welcomed on schedule. Deposit safety is in the details — clamp and tension mounts over screws, adhesive tested and removed with warmth, original finials and fittings boxed, and the landlord’s curtains running freely at inspection. Measure twice, clamp once, sleep in the dark.',
  ],
  checklist:['Measure rod diameter/track type, curtain weight, recess dimensions.','Choose motor rated above curtain weight; check quiet operation.','Confirm manual override works for guests and power cuts.','Prefer clamp/tension mounts; test any adhesive first.','Schedule sunrise open, dusk close, hot-afternoon close.','Box original finials/fittings; test landlord curtains at move-out.'],
  faqs:[
    {q:'Will a retrofit motor work on my landlord’s curtains?',a:'If the rod or track type and curtain weight are within the motor’s specification, yes — that is exactly what retrofit motors are designed for. Measuring first is non-negotiable.'},
    {q:'Smart curtains or tension-fit blackout blinds for sleep?',a:'Tension-fit blackout blinds give the darkest room; curtain motors keep the existing look with scheduled light. Light-sensitive sleepers usually choose blackout first.'},
  ],
  related:['7-aesthetic-smart-lighting-upgrades','renter-smart-home-by-room','deposit-safe-smart-home-checklist'],
},
{
  slug:'budget-rental-smart-home-starter-kit', title:'The Budget Rental Smart Home Starter Kit: Five Devices, Whole-Home Effect',
  description:'A budget renter smart home starter kit in buying order: smart plugs, bulbs, speaker hub, motion and leak sensors — maximum effect, fully reversible and portable.',
  category:'smart-plugs-power', problem:'budget-rental-upgrades', search:'smart home starter kit renter budget',
  intro:'You do not need a smart home catalogue; you need five devices in the right order. This starter kit is sequenced by daily impact per pound or dollar, every item is reversible and portable to the next rental, and nothing requires a subscription. Buy one stage at a time, live with it, and let real annoyances — not marketing — trigger the next purchase.',
  angle:[
    'Stage one is control: two to four smart plugs for lamps, the TV corner and a heater or fan, plus tunable smart bulbs for the living room and bedroom ceiling fittings. That combination alone delivers scheduled light, warm evenings, heater safety timers and standby savings. Stage two is voice: one smart speaker as the hub everyone in the home can command, chosen to match your phone platform and, ideally, with the radio your future sensors need.',
    'Stage three is automation and protection: a motion sensor for the hallway or bathroom so light follows you at night, and a leak sensor under the kitchen sink guarding the deposit. These two small devices convert remote control into a home that reacts — and the leak sensor is the cheapest insurance in renting. Stage four, only if the need is real, is the specialist layer: a no-drill doorbell, plug-in climate, or a robot vacuum, each justified by a weekly annoyance rather than a sale.',
    'The budget rules matter as much as the list. One platform, Matter where possible, no subscription-dependent core features, standard fittings that work in the next home, and brands whose apps are maintained. Keep originals boxed, pads spare, and the Wi-Fi name constant across moves. Five devices, bought in order, outperform twenty bought at random — and every one of them leaves with you.',
  ],
  checklist:['Stage 1: smart plugs + tunable bulbs for main rooms.','Stage 2: one smart speaker hub matching your platform.','Stage 3: motion sensor (hallway) + leak sensor (kitchen sink).','Stage 4: doorbell/climate/robot only for a proven weekly need.','One platform, Matter preferred, no subscription core features.','Keep originals boxed; keep Wi-Fi name across moves.'],
  faqs:[
    {q:'What if I can only buy one device?',a:'A smart plug for the lamp you use most, or tunable bulbs if rental light is the pain. Either starts the system; the sequence matters more than the start point.'},
    {q:'When should I stop buying?',a:'When a week passes with no recurring annoyance a device would fix. That is the signal the kit is complete for this home.'},
  ],
  related:['smart-plug-vs-smart-bulb','smart-home-automation-for-renters','how-to-choose-smart-plug-climate'],
},
{
  slug:'renter-smart-home-by-room', title:'The Renter Smart Home by Room: What to Put Where',
  description:'Room-by-room renter smart home guide: hallway, living room, bedroom, kitchen and bathroom upgrades that are reversible, deposit-safe and worth the money.',
  category:'smart-lighting', problem:'small-apartment', search:'smart home apartment renter essentials',
  intro:'Smart-home advice lists products; renters live in rooms. This guide walks the rental room by room — hallway, living room, bedroom, kitchen, bathroom — naming the reversible upgrades that earn their place in each, the order to add them, and the deposit traps specific to that space. Use it as a shopping map: finish one room properly before sprinkling gadgets everywhere.',
  angle:[
    'Hallway and living room set the tone. A motion sensor with a dim night light makes the hallway safe without switches; a no-drill doorbell and contact sensor guard the entrance. In the living room, tunable bulbs plus a lamp on a smart plug create scenes, mesh Wi-Fi fixes the streaming corner, a soundbar sits under the TV, and adhesive cable channels erase the spaghetti. Everything freestanding, plug-in or screw-in; nothing on the walls but removable pads.',
    'Bedroom is about sleep: blackout via tension blinds or a curtain motor, a sunrise routine from the bulb or lamp, a quiet fan or heater on a sensor-driven plug, and charging that switches itself off overnight. Kitchen is about task light and protection: under-cabinet strips, a leak sensor under the sink, countertop appliances that outcook the landlord’s oven, and a robot vacuum keeping rental floors inspection-ready. Measure counter and dock space before anything arrives.',
    'Bathroom is humidity and safety: a humidity sensor driving a dehumidifier or alerting you to open a window, motion light at night, rechargeable mirror or puck lights where fittings are poor, and leak sensing near the bath, shower and washing machine. Across every room the rules repeat — removable mounts, originals boxed, photos taken, one platform — so the whole home dismantles in an afternoon and rebuilds in the next rental room by room, exactly as it was built.',
  ],
  checklist:['Hallway: motion night light, doorbell/sensor at the entrance.','Living room: scenes from bulbs + plug lamp, mesh Wi-Fi, cable channels.','Bedroom: blackout, sunrise routine, quiet sensor-driven climate.','Kitchen: under-cabinet strips, leak sensor, measured countertop tech.','Bathroom: humidity control, motion light, leak sensing.','One platform, removable mounts, originals boxed throughout.'],
  faqs:[
    {q:'Which room should I upgrade first?',a:'The room you spend waking hours in — usually the living room — plus the hallway motion light. Sleep problems promote the bedroom to first place.'},
    {q:'What is the most overlooked room?',a:'The bathroom: humidity control there prevents the mould disputes that cost deposits, for the price of a sensor and a plug-in dehumidifier.'},
  ],
  related:['ultimate-guide-renter-smart-lighting','smart-curtains-blinds-renters','budget-rental-smart-home-starter-kit'],
},
{
  slug:'moving-out-smart-home-removal-guide', title:'Moving Out: Removing Your Smart Home and Restoring the Rental',
  description:'Move-out guide for renter smart homes: removing adhesive devices cleanly, refitting originals, resetting accounts and photographing the restored rental.',
  category:'sensors-automation', problem:'moving-out-soon', search:'removable adhesive strips damage free',
  intro:'The reversible home proves itself on moving day. Done well, removal takes an afternoon, leaves every wall, door and fitting exactly as found, and sets the next home up to reconnect itself. Done badly, it leaves adhesive ghosts, missing original bulbs and a deposit argument. This guide is the removal routine, room by room, with the account and evidence steps renters forget.',
  angle:[
    'Work room by room with three boxes: devices to keep (with chargers and mounts), the landlord box of originals to refit, and a small kit of adhesive remover, cloths and spare pads. Release adhesive by its designed method — stretch tabs pulled slowly parallel to the wall, or gentle hairdryer warmth and a shallow-angle peel for strips. Never lever against paint. Clean residue with a remover tested on a hidden spot, refit original bulbs, peepholes, valve heads and finials, and test every light, lock and control you touched.',
    'Accounts and data need the same care as walls. Remove the old home from your apps, delete camera footage and robot vacuum maps of the property, factory-reset anything you are selling or leaving, and change the Wi-Fi password if you shared it — while keeping the network name and password for your own devices at the new address so they reconnect automatically. If a device stays by agreement with the landlord, document it in writing and transfer or reset it properly.',
    'Finish with evidence: photograph each room from the same angles as your move-in photos, close-ups of every spot a device was mounted, and the refitted originals working. Keep the set with your tenancy paperwork until the deposit returns. Then rebuild in the new home in the same order you built the first time — network, plugs and bulbs, speaker, sensors — and the reversible home has done exactly what it promised: upgraded two rentals, altered neither.',
  ],
  checklist:['Three boxes ready: keep, landlord originals, removal kit.','Release adhesive by stretch tab or gentle heat; never lever paint.','Clean residue, refit originals, test lights/locks/controls.','Delete maps/footage, reset sold or left devices, secure accounts.','Photograph every room matching move-in angles.','Keep Wi-Fi name/password for instant reconnection at the new home.'],
  faqs:[
    {q:'How long does smart home removal take?',a:'An afternoon for a typical setup, if originals were boxed and adhesive was removable type. Budget extra time for light strips and residue cleaning.'},
    {q:'What if I cannot remove a pad cleanly?',a:'Warm it, peel slower at a shallower angle, and use a tested adhesive remover. If paint lifts, a small early touch-up beats a move-out deduction — photograph and address it before inspection.'},
  ],
  related:['deposit-safe-smart-home-checklist','renter-rules-guide','smart-home-automation-for-renters'],
},
{
  slug:'winter-renter-heating-guide', title:'How to Stay Warm in a Cold Rental Without Permanent Changes: The Winter Renter Heating Guide',
  description:'A renter-safe winter heating guide: heating one room affordably, stopping draughts reversibly, using electric heaters safely, and smart plugs, sensors and valve controllers without wiring — plus when to ask your landlord.',
  category:'smart-climate', problem:'landlord-wont-allow-changes', search:'electric heater thermostat tip over protection renter',
  intro:'A cold rental puts you in an unfair bind: the heating system belongs to your landlord, the energy bill is yours, and the lease forbids most permanent fixes. The reversible answer is to work in layers — keep the heat you already pay for inside the room, add safe plug-in heat only where and when you sit, measure what each room is actually doing, and document problems that are the building’s fault rather than quietly paying to mask them. Nothing in this guide needs drilling, wiring or plumbing, and everything leaves with you.',
  angle:[
    'Start with draughts, because heat you keep is cheaper than heat you make. Removable draught excluders under doors, peel-off window sealing film or removable weatherstripping on frames, heavy curtains you hang from existing rails or tension rods, and rugs over cold floors all cut the chill that makes a room feel unheatable. The renter rules still apply: test adhesive on a hidden patch, never block vents, trickle vents or extractor fans — they exist to stop condensation and mould — and never seal a room that contains a gas appliance. If windows are single-glazed and streaming with condensation, photograph it; that is evidence about the building, not a cleaning failure.',
    'Then heat the person and the one room, not the whole property. A plug-in electric heater in the room you occupy, doors closed, will usually feel warmer than a struggling whole-home system — but only run it safely: directly into a wall socket, never through a lightweight extension lead or multi-way adaptor; on a flat, stable surface away from curtains, bedding, drying clothes and furniture; with tip-over and overheat cut-offs; and never unattended or while you sleep unless the manufacturer explicitly rates it for that use. Fan heaters warm a room fast and are noisy; oil-filled radiators are slower, quieter and hold heat after switching off; infrared panels warm people and surfaces in front of them. Never use an oven, hob, barbecue or outdoor gas heater to heat a home — that is a carbon monoxide risk, not a hack. A working carbon monoxide alarm near any fuel-burning appliance is non-negotiable, and if yours is missing or expired, that is a landlord conversation today, not a purchase to postpone.',
    'Smart control is what makes plug-in heating affordable and safe instead of forgotten and expensive. A temperature sensor in the cold room tells you the truth — many renters discover one room is several degrees colder than the thermostat hallway — and a smart plug with energy monitoring and a maximum run-time rule switches a heater off even if you leave in a hurry. Check the plug’s load rating comfortably exceeds the heater’s draw, set an auto-off timer and a temperature ceiling, and use schedules that pre-warm the room shortly before you get home rather than heating it all day. Battery radiator valve controllers that swap onto existing thermostatic heads by hand can balance heat room by room where valves are standard and your lease allows — photograph the originals, label them by room, and refit them at move-out. A wired thermostat replacement, boiler work or anything involving gas or fixed wiring is never a DIY renter job: that needs written landlord permission and a qualified professional.',
    'Finally, know where your responsibility ends. If the heating system does not work, radiators stay cold while the boiler runs, there is no working heating in a habitable room, or damp and mould keep returning despite ventilation, those are repair and habitability issues to raise with your landlord in writing — politely, dated, with sensor logs and photos attached. Rules differ by country and region, so check your lease and local tenant guidance rather than assuming; what never changes is that a paper trail beats a phone call. Meanwhile, the reversible layers in this guide keep you warm tonight without spending your deposit or hiding a fault the landlord should fix.',
  ],
  checklist:['Fit removable draught excluders and window film; test adhesive first and never block vents.','Hang heavy curtains on existing rails or tension rods; add rugs over cold floors.','Heat the occupied room with a plug-in heater: wall socket only, clear of fabrics, tip-over and overheat cut-offs, never unattended.','Put a temperature sensor in the coldest room and log a week of readings.','Run the heater through a correctly rated smart plug with energy monitoring, auto-off and a temperature ceiling.','Check the carbon monoxide alarm near any fuel-burning appliance; report missing or expired alarms in writing.','Only swap radiator valve heads if valves are standard and the lease allows; label and photograph originals.','Report broken heating, cold radiators or returning mould to your landlord in writing with photos and sensor logs.'],
  faqs:[
    {q:'My rental is freezing and my landlord will not fix the heating — what can I do right now?',a:'Tonight: stop draughts reversibly, close doors, and heat the one room you are in with a safely placed plug-in heater. This week: log room temperatures with a sensor, photograph condensation or mould, and write to your landlord with dates and readings asking for repair. Heating and habitability duties vary by place, so check your lease and local tenant advice service for your exact rights — and keep every message.'},
    {q:'What is the cheapest safe way to heat one room in a rental?',a:'Keep heat in first (draught excluders, curtains, closed doors), then a plug-in heater sized for the room, run only while you are in it, through a smart plug that shows energy use and switches off automatically. Heating the person helps too: an electric blanket or heated throw used as the manufacturer directs warms you directly for far less energy than heating air — never fold it while on, never use a damaged one, and follow its washing and storage instructions.'},
    {q:'Are electric heaters safe to leave on overnight or while I am out?',a:'Treat the answer as no unless the manufacturer explicitly rates that exact model for unattended use. The safe renter pattern is a heater with tip-over and overheat cut-offs, clear space around it, a maximum run-time rule on a correctly rated smart plug, and off when you leave or sleep. Never dry clothes on or over a heater.'},
    {q:'Can I use a smart plug or smart thermostat without rewiring anything?',a:'A smart plug needs no wiring at all — it sits between socket and heater and adds schedules, energy monitoring and auto-off, provided its load rating suits the heater. A true smart thermostat usually replaces wired controls, which alters the heating system and needs written landlord permission plus professional fitting. Battery radiator valve controllers are the middle path where valves are standard and the lease allows.'},
    {q:'How do I stop draughts without damaging paint or losing my deposit?',a:'Choose removable products: under-door excluders that need no fixings, peel-off window film, and weatherstripping sold as removable — then test adhesive on a hidden patch, clean the surface first, and remove slowly with gentle warmth. Photograph frames and doors before and after. Never block vents or extractor fans to stop a draught; that trades cold for mould.'},
    {q:'Will sealing my rental up tight cause mould?',a:'It can. Warm, moist air from cooking, showers and drying clothes condenses on cold walls and windows. Ventilate after showers and cooking, use extractor fans, avoid drying clothes over radiators where you can, and watch humidity with a sensor. Persistent mould despite ventilation usually points to a building problem — leaks, cold bridging, broken extraction — which belongs in writing to your landlord.'},
    {q:'What heating changes need my landlord’s permission first?',a:'Anything wired, plumbed or fixed: replacing a thermostat, touching the boiler, changing radiators or valves beyond hand-swapped heads, and installing fixed heaters. Plug-in heaters, sensors, smart plugs, curtains and removable draught-proofing alter nothing and normally need no permission — but check your lease for clauses on appliances or condensation, and ask in writing if unsure.'},
  ],
  related:['smart-climate-control-renters','how-to-choose-smart-plug-climate','renter-rules-guide'],
},
];

export const catBySlug = (s?: string) => categories.find(c => c.slug === s);
export const probBySlug = (s?: string) => problems.find(p => p.slug === s);
export const guideBySlug = (s?: string) => guides.find(g => g.slug === s);
