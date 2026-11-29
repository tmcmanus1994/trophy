---
slug: grand-theft-auto-vi
title: Grand Theft Auto VI
platform: PS5
developer: Rockstar Games
released: 2026-11-19
platinumName: "Vice Got a Price!"
difficulty: 4
hoursToPlat: 200
playthroughs: 1
missableCount: 0
psnProfilesGameId: 43531
accent: "#FF4F8B"

phases:
  - id: p1
    title: "Story + Optional Missions, Scan Vehicles & Animals"
    summary: "Play all 5 chapters (60 to 80 hrs), do optional missions as they pop, and scan every new vehicle and animal along the way."
  - id: p2
    title: "100% Checklist & 70 of 80 Challenges"
    summary: "After the credits the 100% checklist unlocks in free-roam; work it down, which pops most of the remaining list on its own (about 100 hrs)."
  - id: p3
    title: "Strangers & Freaks + Misc Cleanup"
    summary: "Finish the Strangers & Freaks strands (not part of 100%) and grab the one-off easter egg and stunt trophies (about 10 hrs)."

trophies:
  - id: vice-got-a-price
    name: "Vice Got a Price!"
    type: platinum
    description: "Congratulations! You're a Leonida Legend."
    phase: p3
    missable: false
    dlc: false
    requires: []

  - id: just-like-paradise
    name: "Just Like Paradise"
    type: bronze
    description: "Complete Gone Fishing."
    phase: p1
    missable: false
    dlc: false
    requires: []

  - id: paradise-lost
    name: "Paradise Lost"
    type: bronze
    description: "Complete Chapter 1."
    phase: p1
    missable: false
    dlc: false
    requires: [just-like-paradise]
    note: |
      Pops after the first Chapter 2 mission (What's in the Bag?), not at the end of Chapter 1 itself.

  - id: ts-ass-drug-money
    name: "T**s Ass Drug Money"
    type: bronze
    description: "Complete Chapter 2."
    phase: p1
    missable: false
    dlc: false
    requires: [paradise-lost]
    note: |
      Pops after the first Chapter 3 mission, Welcome to Vice City.

  - id: vice-city-baby
    name: "Vice City, Baby!"
    type: bronze
    description: "Complete Chapter 3."
    phase: p1
    missable: false
    dlc: false
    requires: [ts-ass-drug-money]
    note: |
      Pops after the first two Chapter 4 missions (Ocean Beach and Another Life).

  - id: top-of-the-world-ma
    name: "Top Of The World, Ma"
    type: bronze
    description: "Complete Chapter 4."
    phase: p1
    missable: false
    dlc: false
    requires: [vice-city-baby]

  - id: you-gotta-know-when-to-get-off
    name: "You Gotta Know When to Get Off"
    type: gold
    description: "Complete the final mission."
    phase: p1
    missable: false
    dlc: false
    requires: [top-of-the-world-ma]
    note: |
      **There is no mission replay.** Keep a manual save at the start and end of every chapter (15 slots plus 1 autosave). Free-roam continues after the credits.

  - id: trust
    name: "Trust"
    type: bronze
    description: "Complete Breakfast Run."
    phase: p1
    missable: false
    dlc: false
    requires: []
    note: |
      Chapter 2 main mission.

  - id: break-the-bank
    name: "Break the Bank"
    type: bronze
    description: "Complete The Cartel Heist."
    phase: p1
    missable: false
    dlc: false
    requires: []
    note: |
      Chapter 3 main mission.

  - id: family-matters
    name: "Family Matters"
    type: bronze
    description: "Complete Child's Play."
    phase: p1
    missable: false
    dlc: false
    requires: []
    note: |
      Chapter 4 main mission.

  - id: dwnfall
    name: "DWNFALL"
    type: bronze
    description: "Complete Headliners."
    phase: p1
    missable: false
    dlc: false
    requires: []
    note: |
      Chapter 4 main mission.

  - id: hi-jacked
    name: "Hi-Jacked"
    type: bronze
    description: "Complete VCIA Takedown."
    phase: p1
    missable: false
    dlc: false
    requires: []
    note: |
      Chapter 4 main mission.

  - id: snow-storm
    name: "Snow Storm"
    type: bronze
    description: "Complete Operation Savage Glory."
    phase: p1
    missable: false
    dlc: false
    requires: []
    note: |
      Chapter 5 main mission.

  - id: a-long-road
    name: "A Long Road"
    type: gold
    description: "Attain 100% Completion."
    phase: p2
    missable: false
    dlc: false
    requires: [you-gotta-know-when-to-get-off]
    steps:
      - id: s1
        text: "Optional Missions (purple icons and black icons with pink letters)"
        target: 100
      - id: s2
        text: "Base model vehicles scanned with WAiNK (of 277)"
        target: 200
      - id: s3
        text: "Animals studied with binoculars (of 255)"
        target: 100
      - id: s4
        text: "Stunts completed"
        target: 300
      - id: s5
        text: "Challenges completed (of 80)"
        target: 70
      - id: s6
        text: "All Robberies, incl. all 8 Large Bank Jobs and all 39 Gang Operations"
      - id: s7
        text: "All Underwater Discoveries"
      - id: s8
        text: "All Shooting Ranges and all Drone Races"
      - id: s9
        text: "Bret's Target Decks"
        target: 15
      - id: s10
        text: "Meditations (of 18)"
        target: 15
    note: |
      The checklist only shows up under Progress > Stats > 100% Completion **after the story**, but anything you do during the story already counts. It works out to about 60% true completion: most side quests aren't needed and many collectibles are only partly required. **Avoid the Irredeemable criminal profile**: it's permanent and makes cops more aggressive.

  - id: cunning-stunts
    name: "Cunning Stunts"
    type: silver
    description: "Complete 250 Stunts."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 250
    note: |
      Do any 250 of 397, mixed across Stunt Jumps (130), Under the Bridges (202), Knife Flights (40) and Base Jumps (25). Under the Bridges are the fastest. 100% needs 300, so keep going. The optional stunt sub-challenges don't count.

  - id: master-of-none
    name: "Master of None"
    type: bronze
    description: "Try each type of activity once."
    phase: p2
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Fishing"
      - id: s2
        text: "Hunting"
      - id: s3
        text: "Golf"
      - id: s4
        text: "Shooting Ranges"
      - id: s5
        text: "Pool"
      - id: s6
        text: "Basketball"
      - id: s7
        text: "Play a video game"
      - id: s8
        text: "Win a car race, race challenge or drone race"
      - id: s9
        text: "Perform a stunt"

  - id: the-shootist
    name: "The Shootist"
    type: silver
    description: "Earn a gold medal in all Shooting Range challenges."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 42
    note: |
      12 ranges, 42 gold medals. Shooting ranges also raise Focus, which helps with Gunslinger.

  - id: top-fun
    name: "Top Fun"
    type: bronze
    description: "Win a Top Fun Drone Race at every location."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 14
    note: |
      14 locations (42 drone races total). All are needed for 100% anyway.

  - id: earn-cash-not-kudos
    name: "Earn Cash, Not Kudos"
    type: bronze
    description: "Win 20 different races."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 20
    note: |
      Any 20 of the 40 unique race locations.

  - id: baited-my-tackle
    name: "Baited My Tackle"
    type: bronze
    description: "Beat Cal in a fishing challenge."
    phase: p1
    missable: false
    dlc: false
    requires: []

  - id: stick-fiddler
    name: "Stick Fiddler"
    type: bronze
    description: "Complete an arcade game."
    phase: p1
    missable: false
    dlc: false
    requires: []
    note: |
      Reach the end of any one of the 4 games. Three of them are on the TV at home, and Bang For Your Buck is on arcade cabinets around the world. You don't need its challenges.

  - id: road-to-rehabilitation
    name: "Road to Rehabilitation"
    type: bronze
    description: "Complete the final mission for Andy."
    phase: p1
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Climbing the Cellerichain (Parts 1 to 3)"
      - id: s2
        text: "Pay the Cellerica Fee"
      - id: s3
        text: "Peach!"
      - id: s4
        text: "Read the Label"
      - id: s5
        text: "Puff Puff Pass"
    note: |
      **Lucia only.** Andy calls during Chapter 3, and her questline is in Belville.

  - id: this-was-no-boat-accident
    name: "This Was No Boat Accident"
    type: bronze
    description: "Complete the final mission for Kenton."
    phase: p1
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Search the Dive Sites (shipwreck treasure sets)"
      - id: s2
        text: "Check in with Kenton"
      - id: s3
        text: "Maritime Dispute"
    note: |
      Kenton goes quiet after Chapter 1, and that's normal. He texts Jason again in Chapter 2 or 3 (calling Brian as Jason speeds it up). Maritime Dispute seems to need Chapter 3.

  - id: the-lone-rider
    name: "The Lone Rider"
    type: bronze
    description: "Complete the final mission for Billy."
    phase: p1
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Thrillbillies"
      - id: s2
        text: "Twist Wrist, Smash, Grab"
      - id: s3
        text: "Mall Rats"
      - id: s4
        text: "The Impaler"
      - id: s5
        text: "Hometown Heroes"
    note: |
      Unlocks after Coffee Break (Chapter 2) at the Thrillbilly Mudclub in Kelly County.

  - id: strangers-and-freaks
    name: "Strangers & Freaks"
    type: silver
    description: "Complete 8 mission strands for strangers across the state of Leonida."
    phase: p3
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Kirk (Skunk Ape / Mr. Mangrove)"
      - id: s2
        text: "Kyle"
      - id: s3
        text: "Alvan (Missing Tourists)"
      - id: s4
        text: "Yago"
      - id: s5
        text: "Pilot Pete"
      - id: s6
        text: "Dr. Merle (No Flushers)"
      - id: s7
        text: "Freddie"
      - id: s8
        text: "Papa Audacity (Unknown Stuntman)"
    note: |
      **Named questlines like Moses, Tyrone, Yasmani, Andy, Billy and Eddie don't count.** Only the 8 strands listed here do. These aren't part of 100%, so they're easy to forget.

  - id: supply-and-demand
    name: "Supply & Demand"
    type: bronze
    description: "Complete the final mission for Randy."
    phase: p1
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Randy's Wish List (16 cars)"
      - id: s2
        text: "Dale Mamba"
      - id: s3
        text: "Mansion Thrax"
      - id: s4
        text: "Delivery Day"
    note: |
      Opens after Clonin' Keys, Makin' Gs (Chapter 3), which also gives you the Key Cloner. Scan sports cars with WAiNK to check if they're on the list. Cars delivered in good condition pay more.

  - id: spin-on-this
    name: "Spin On This!"
    type: bronze
    description: "Complete the final mission for Tyrone."
    phase: p1
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Take Out Kitty Litter (destroy the labs)"
      - id: s2
        text: "Spin On This"
    note: |
      **Jason only.** Opens after Here, Kitty Kitty (Chapter 3).

  - id: positive-mental-attitude
    name: "Positive Mental Attitude"
    type: bronze
    description: "Meditate at every spot across Leonida."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 18
    note: |
      There are 18 spots across 10 locations. Meditate with both Jason and Lucia at each one. The Chapter 1 tutorial meditation at Jason's house is NOT needed. Only the purple open-world icons count.

  - id: fair-game
    name: "Fair Game"
    type: bronze
    description: "Hunt a unique animal for Bret."
    phase: p2
    missable: false
    dlc: false
    requires: []
    note: |
      **Jason only.** Bret texts after Coffee Break (Chapter 2). Use his Killtelligence SM-69 rifle and one clean weakspot shot for pristine pelts. The unique animals are in the last 3 Target Decks. Shortcut: photograph one of the 9 Snapmatic animals and call Bret. All 15 decks are needed for 100% anyway.

  - id: dont-touch-my-deck
    name: "Don't Touch My Deck"
    type: silver
    description: "Complete 3 Collectible Card sets."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 3
    note: |
      Any 3 of the 18 card sets.

  - id: you-wainker
    name: "You WAiNKer!"
    type: silver
    description: "WAiNK It at 100 locations."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 100
    note: |
      Scan any 100 of the Landmarks (31), Curiosities (35), Sculptures (23), Peewees Billboards (4) and No Flusher Tags (15).

  - id: one-last-thing
    name: "One Last Thing"
    type: bronze
    description: "Complete 50 Challenges."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 50
    note: |
      100% needs 70 of 80, so this pops along the way. Skip the hardest 10.

  - id: hot-together
    name: "Hot Together"
    type: bronze
    description: "Lose a 4 star Wanted Level with your partner and escape the heat."
    phase: p2
    missable: false
    dlc: false
    requires: []
    note: |
      Possible from Coffee Break (Chapter 2) on. A fast bike plus the train tunnel north of Ambrosia works well. It pops once you leave the red heat zone. Bank vault jobs will give it to you anyway.

  - id: retail-therapy
    name: "Retail Therapy"
    type: bronze
    description: "Rob 3 shops back-to-back with your partner without losing your Wanted Level."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      **Keep the flashing wanted level the whole time** (the heat level alone doesn't count). The 3 jewelry stores in north Vice City work well after Yasmani's Jewelry Jobs. Bring armor and sticky bombs. The trophy pops about 30 seconds after the 3rd store; hit a 4th if it doesn't.

  - id: whip-it-good
    name: "Whip It Good"
    type: bronze
    description: "Discover 100 vehicles."
    phase: p1
    missable: false
    dlc: false
    requires: []
    counter: 100
    note: |
      Just scan traffic with WAiNK. You don't need to drive them.

  - id: gunslinger
    name: "Gunslinger"
    type: bronze
    description: "Take down 5 enemies in a single use of Combat Focus."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      Buff Focus first (food, shower) and pop Adrenaline. Use a shotgun at close range with body armor. **Cops, soldiers and civilians don't seem to count.** Good spot: the roof at Irons Building Supply in Ambrosia, where bikers bunch up. Save first so you can retry. It gets easier at Focus level 4.

  - id: catch-me-if-you-can
    name: "Catch Me If You Can"
    type: bronze
    description: "Make an unscheduled departure at VCIA."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      It has to be a jet docked at a boarding bridge (E3/E4 is easiest), not one out on the airfield. Fly about 1 km away for the delayed pop.

  - id: challenging-tank
    name: "Challenging Tank"
    type: bronze
    description: "Kinda hot in these Rhinos."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      Steal a tank from the south side of Mile Zero Air Station (Mariana County) and shoot a few enemies.

  - id: sneakthief
    name: "Sneakthief"
    type: bronze
    description: "Rob a jewelry store without being detected."
    phase: p2
    missable: false
    dlc: false
    requires: []
    note: |
      Needs the Snap Gun from Yasmani's Jewelry Jobs (Chapter 3). Go in the back door, use the safe code from the note, and **destroy the footage and disable the alarm** in the back room. Richardson Jewelry & Diamonds is a good target.

  - id: maximum-withdrawal
    name: "Maximum Withdrawal"
    type: silver
    description: "Rob 5 Bank Vaults and escape."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 5
    note: |
      Opens with the Chapter 4 optional mission That's Where The Money Is.... Buy security van tips from Yasmani ($10k), and bring your partner to carry the second bag. 100% needs all 8 banks. This is the best money in the game (up to $205k a bank).

  - id: a-classic-blitz-play
    name: "A Classic Blitz Play"
    type: bronze
    description: "Rob an Armored Truck and escape."
    phase: p2
    missable: false
    dlc: false
    requires: []
    note: |
      Any large bank vault job counts. You can get it early by sticky-bombing the back door of an armored truck.

  - id: the-goodtime-state
    name: "The Goodtime State"
    type: bronze
    description: "Explore all of Leonida."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 52
    note: |
      Unfog the entire map (52 regions). Flying a plane is the fastest way.

  - id: pest-control
    name: "Pest Control"
    type: bronze
    description: "Rob an Illegal Operation belonging to each gang."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 9
    note: |
      9 gangs, 39 operations. You need one per gang here; 100% needs all 39.

  - id: in-the-beginning
    name: "In The Beginning…"
    type: bronze
    description: "Enjoy a cocktail with a view on Ocean Beach."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      Order an Apple Martini at the Ocean View Rooftop Bar and drink it at the bar.

  - id: capital-offense
    name: "Capital Offense"
    type: bronze
    description: "Smash your way out of a vehicle showroom in classic style."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      **It only works with the blue Banshee** in the south Vice City showroom. Needs the Key Cloner (Chapter 3). Drive it through the window; the trophy pops a little way down the street.

  - id: lets-go-bowling
    name: "Let’s Go Bowling"
    type: bronze
    description: "Follow-through at the Kolt & Associates' bowling alley."
    phase: p1
    missable: false
    dlc: false
    requires: []
    steps:
      - id: s1
        text: "Luxury watch (south-east office)"
      - id: s2
        text: "Gutterball Moreland 850 shotgun (north-east table)"
      - id: s3
        text: "Safe in the north-east hallway office (code 0300)"
    note: |
      Kingpin Bowling, Port Gellhorn (Chapter 2 optional mission). Pops after you escape the police. You can come back for any valuables you missed once the robbery respawns.

  - id: personal-best
    name: "Personal Best"
    type: bronze
    description: "A partnership with mass appeal."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      Max Strength on both Jason and Lucia. Always work out with your partner along so you both gain progress at once.

  - id: actions-speak-louder
    name: "Actions Speak Louder"
    type: bronze
    description: "Choices made (for better or worse)."
    phase: p3
    missable: false
    dlc: false
    requires: []
    counter: 500
    note: |
      500 criminal-profile actions. Turn on Criminal Profile HUD notifications. This mostly comes naturally; farm it at the end if needed.

  - id: bad-luck-i-guess
    name: "Bad Luck, I Guess"
    type: bronze
    description: "Second time's the charm."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      After Credit Check (Chapter 3), rob the Little Cuba Payday Loans again **as Lucia, solo, and escape on foot** (a vehicle won't count). The pop is delayed.

  - id: the-truth-is-out-there
    name: "The Truth Is Out There"
    type: bronze
    description: "What the hell just happened?"
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      UFO easter egg on the road north-west of Starlet Motel (Kelly County) **after 2 AM, solo**. It only triggers when a blinking car is parked by the road; drive off and come back if it isn't there. Help the woman back to her car.

  - id: ten-pin
    name: "Ten Pin"
    type: bronze
    description: "Bowl 'em over with a melee drive-by."
    phase: p3
    missable: false
    dlc: false
    requires: []
    note: |
      Kick 10 pedestrians off a bike within 60 seconds. Busy spots like Ocean Beach work best.

  - id: dime-on-the-dollar
    name: "Dime on the Dollar"
    type: bronze
    description: "Earn $250,000 laundering Marked Bills through your contacts."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 250000
    note: |
      Needs the Dye Pack Jammer from Credit Check (Chapter 3). Yasmani pays the most. Bank vaults get you there fast.

  - id: treat-yo-self
    name: "Treat Yo Self"
    type: bronze
    description: "Spend $100,000 across all shops."
    phase: p3
    missable: false
    dlc: false
    requires: []
    counter: 100000
    note: |
      Guns, car mods and tattoos are the fastest way to spend.

  - id: little-boxes
    name: "Little Boxes"
    type: bronze
    description: "Purchase all garage properties."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 8
    note: |
      8 purchasable garages, $160k total, bought through the Vice City Real Estate app (after Daily Driver, Chapter 2).

  - id: on-the-spot
    name: "On the Spot"
    type: bronze
    description: "Register 10 vehicles to the Scooter Bros app."
    phase: p2
    missable: false
    dlc: false
    requires: []
    counter: 10
    note: |
      Each garage adds parking slots, so buy garages first. Register at Moses (and later at Pay 'n' Sprays). Cheap cars keep the cost down.
---

Mid-run pickup: Chapter 2 is done (5 of 55, including Trust and Baited My
Tackle), so Chapter 3 is next. Nothing is missable and there are no mission
medals, so the plan is to play the story naturally. Along the way I'll scan
every new car and animal and take optional missions and questlines (Andy,
Kenton, Billy, Randy, Tyrone) as they show up. Hard saves at every chapter
start and end, since there's no mission replay. After the credits it's the
100% checklist, which pops most of the list, then Strangers & Freaks and the
one-off easter eggs to close it out.
