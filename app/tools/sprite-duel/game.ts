// @ts-nocheck
/**
 * Sprite Duel game engine, ported from the Sprite Duel artifact.
 * Plain DOM code (as originally written) wrapped in initSpriteDuel(),
 * which page.tsx calls once on mount with the site's sprite map:
 * National Dex number -> sprite URL from lib/pokedex (the same
 * sprites.regular the Pokédex pages use).
 * Website-version changes vs the artifact: the playmat theme
 * (in sprite-duel.css) and deck/discard piles in countsHTML.
 * The floating Energy orbs (floatOrbsHTML) and the fanned,
 * held-style hand (.fanrow) are the game's own rendering.
 */
export function initSpriteDuel(spriteMap) {
var POOL = [{"id":"base1-44","n":"Bulbasaur","hp":40,"t":["Grass"],"d":1,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Leech Seed","d":20,"dl":"20","c":["Grass","Grass"],"x":"Unless all damage from this attack is prevented, you may remove 1 damage counter from Bulbasaur."}],"f":"A strange seed was planted on its back at birth. Thus, a plant sprouted and now grows with this Pok\u00e9mon.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/44.png","w":"Fire \u00d72"},{"id":"base1-30","n":"Ivysaur","hp":60,"t":["Grass"],"d":2,"s":"Stage 1","ef":"Bulbasaur","rc":["Colorless"],"rs":[],"a":[{"n":"Vine Whip","d":30,"dl":"30","c":["Grass","Colorless","Colorless"],"x":""},{"n":"Poisonpowder","d":20,"dl":"20","c":["Grass","Grass","Grass"],"x":"The Defending Pok\u00e9mon is now Poisoned."}],"f":"When the bulb on its back grows large, the Pok\u00e9mon seems to lose the ability to stand on its hind legs.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/30.png","w":"Fire \u00d72"},{"id":"base1-15","n":"Venusaur","hp":100,"t":["Grass"],"d":3,"s":"Stage 2","ef":"Ivysaur","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Solarbeam","d":60,"dl":"60","c":["Grass","Grass","Grass","Grass"],"x":""}],"f":"This plant blooms when it is absorbing solar energy. It stays on the move to seek sunlight.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/15.png","w":"Fire \u00d72"},{"id":"base1-46","n":"Charmander","hp":50,"t":["Fire"],"d":4,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Scratch","d":10,"dl":"10","c":["Colorless"],"x":""},{"n":"Ember","d":30,"dl":"30","c":["Fire","Colorless"],"x":"Discard 1 Fire Energy card attached to Charmander in order to use this attack."}],"f":"Obviously prefers hot places. If it gets caught in the rain, steam is said to spout from the tip of its tail.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/46.png","w":"Water \u00d72"},{"id":"base1-24","n":"Charmeleon","hp":80,"t":["Fire"],"d":5,"s":"Stage 1","ef":"Charmander","rc":["Colorless"],"rs":[],"a":[{"n":"Slash","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""},{"n":"Flamethrower","d":50,"dl":"50","c":["Fire","Fire","Colorless"],"x":"Discard 1 Fire Energy card attached to Charmeleon in order to use this attack."}],"f":"When it swings its burning tail, it raises the temperature to unbearably high levels.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/24.png","w":"Water \u00d72"},{"id":"base1-4","n":"Charizard","hp":120,"t":["Fire"],"d":6,"s":"Stage 2","ef":"Charmeleon","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Fire Spin","d":100,"dl":"100","c":["Fire","Fire","Fire","Fire"],"x":"Discard 2 Energy cards attached to Charizard in order to use this attack."}],"f":"Spits fire that is hot enough to melt boulders. Known to unintentionally cause forest fires.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/4.png","w":"Water \u00d72"},{"id":"base1-63","n":"Squirtle","hp":40,"t":["Water"],"d":7,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Bubble","d":10,"dl":"10","c":["Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"After birth, its back swells and hardens into a shell. It powerfully sprays foam from its mouth.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/63.png","w":"Lightning \u00d72"},{"id":"base1-42","n":"Wartortle","hp":70,"t":["Water"],"d":8,"s":"Stage 1","ef":"Squirtle","rc":["Colorless"],"rs":[],"a":[{"n":"Bite","d":40,"dl":"40","c":["Water","Colorless","Colorless"],"x":""}],"f":"Often hides in water to stalk unweary prey. When swimming quickly, it moves its ears to maintain balance.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/42.png","w":"Lightning \u00d72"},{"id":"base1-2","n":"Blastoise","hp":100,"t":["Water"],"d":9,"s":"Stage 2","ef":"Wartortle","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Hydro Pump","d":40,"dl":"40+","c":["Water","Water","Water"],"x":"Does 40 damage plus 10 more damage for each Water Energy attached to Blastoise but not used to pay for this attack's Energy cost. "}],"f":"A brutal Pok\u00e9mon with pressurized water jets on its shell. They are used for high-speed tackles.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/2.png","w":"Lightning \u00d72"},{"id":"base1-45","n":"Caterpie","hp":40,"t":["Grass"],"d":10,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"String Shot","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Its short feet are tipped with suction pads that enable it to tirelessly climb slopes and walls.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/45.png","w":"Fire \u00d72"},{"id":"base1-54","n":"Metapod","hp":70,"t":["Grass"],"d":11,"s":"Stage 1","ef":"Caterpie","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Stun Spore","d":20,"dl":"20","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"It is vulnerable to attack because its shell is soft, exposing its weak and tender body.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/54.png","w":"Fire \u00d72"},{"id":"base2-33","n":"Butterfree","hp":70,"t":["Grass"],"d":12,"s":"Stage 2","ef":"Metapod","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Whirlwind","d":20,"dl":"20","c":["Colorless","Colorless"],"x":"If your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with the Defending Pok\u00e9mon. (Do the damage b"},{"n":"Mega Drain","d":40,"dl":"40","c":["Grass","Grass","Grass","Grass"],"x":"Remove a number of damage counters from Butterfree equal to half the damage done to the Defending Pok\u00e9mon (after applying Weakness"}],"f":"In battle, it flaps its wings at high speed to release highly toxic dust into the air.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/33.png","w":"Fire \u00d72"},{"id":"base1-69","n":"Weedle","hp":40,"t":["Grass"],"d":13,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Poison Sting","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."}],"f":"Often found in forests, eating leaves. It has a sharp, venomous stinger on its head.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/69.png","w":"Fire \u00d72"},{"id":"base1-33","n":"Kakuna","hp":80,"t":["Grass"],"d":14,"s":"Stage 1","ef":"Weedle","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Poisonpowder","d":20,"dl":"20","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."}],"f":"Almost incapable of moving, this Pok\u00e9mon can only harden its shell to protect itself from predators.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/33.png","w":"Fire \u00d72"},{"id":"base1-17","n":"Beedrill","hp":80,"t":["Grass"],"d":15,"s":"Stage 2","ef":"Kakuna","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Twineedle","d":30,"dl":"30\u00d7","c":["Colorless","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."},{"n":"Poison Sting","d":40,"dl":"40","c":["Grass","Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."}],"f":"Flies at high speed and attacks using the large, venomous stingers on its forelegs and tail.","set":"base1","r":"Rare","img":"https://images.pokemontcg.io/base1/17.png","w":"Fire \u00d72"},{"id":"base1-57","n":"Pidgey","hp":40,"t":["Colorless"],"d":16,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Whirlwind","d":10,"dl":"10","c":["Colorless","Colorless"],"x":"If your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with the Defending Pok\u00e9mon. (Do the damage b"}],"f":"A common sight in forests and woods. It flaps its wings at ground level to kick up blinding sand.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/57.png","w":"Lightning \u00d72"},{"id":"base1-22","n":"Pidgeotto","hp":60,"t":["Colorless"],"d":17,"s":"Stage 1","ef":"Pidgey","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Whirlwind","d":20,"dl":"20","c":["Colorless","Colorless"],"x":"If your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with the Defending Pok\u00e9mon. (Do the damage b"}],"f":"Very protective of its sprawling territory, this Pok\u00e9mon will fiercely peck at any intruder.","set":"base1","r":"Rare","img":"https://images.pokemontcg.io/base1/22.png","w":"Lightning \u00d72"},{"id":"base2-8","n":"Pidgeot","hp":80,"t":["Colorless"],"d":18,"s":"Stage 2","ef":"Pidgeotto","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Wing Attack","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Hurricane","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":"Unless this attack Knocks Out the Defending Pok\u00e9mon, return the Defending Pok\u00e9mon and all cards attached to it to your opponent's "}],"f":"When hunting, it skims the surface of water at high speed to pick off unwary prey such as Magikarp.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/8.png","w":"Lightning \u00d72"},{"id":"base1-61","n":"Rattata","hp":30,"t":["Colorless"],"d":19,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Bite","d":20,"dl":"20","c":["Colorless"],"x":""}],"f":"Bites anything when it attacks. Small and very quick, it is a common sight in many places.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/61.png","w":"Fighting \u00d72"},{"id":"base1-40","n":"Raticate","hp":60,"t":["Colorless"],"d":20,"s":"Stage 1","ef":"Rattata","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Bite","d":20,"dl":"20","c":["Colorless"],"x":""}],"f":"It uses its whiskers to maintain its balance. It seems to slow down if they are cut off.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/40.png","w":"Fighting \u00d72"},{"id":"base2-62","n":"Spearow","hp":50,"t":["Colorless"],"d":21,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Peck","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"Eats bugs in grassy areas. It has to flap its short wings at high speeds to stay airborne.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/62.png","w":"Lightning \u00d72"},{"id":"base2-36","n":"Fearow","hp":70,"t":["Colorless"],"d":22,"s":"Stage 1","ef":"Spearow","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Agility","d":20,"dl":"20","c":["Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Fearow."},{"n":"Drill Peck","d":40,"dl":"40","c":["Colorless","Colorless","Colorless","Colorless"],"x":""}],"f":"With its huge and magnificent wings, it can keep aloft without ever having to land for rest.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/36.png","w":"Lightning \u00d72"},{"id":"base3-46","n":"Ekans","hp":40,"t":["Grass"],"d":23,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Wrap","d":20,"dl":"20","c":["Grass","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Moves silently and stealthily. Eats the eggs of birds such as Pidgey and Spearow whole.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/46.png","w":"Psychic \u00d72"},{"id":"base3-31","n":"Arbok","hp":60,"t":["Grass"],"d":24,"s":"Stage 1","ef":"Ekans","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Terror Strike","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads and if your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with the Defending"},{"n":"Poison Fang","d":20,"dl":"20","c":["Grass","Grass","Colorless"],"x":"The Defending Pok\u00e9mon is now Poisoned."}],"f":"It is rumored that the ferocious warning markings on its belly differ from area to area.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/31.png","w":"Psychic \u00d72"},{"id":"base1-58","n":"Pikachu","hp":40,"t":["Lightning"],"d":25,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Gnaw","d":10,"dl":"10","c":["Colorless"],"x":""},{"n":"Thunder Jolt","d":30,"dl":"30","c":["Lightning","Colorless"],"x":"Flip a coin. If tails, Pikachu does 10 damage to itself."}],"f":"When several of these Pok\u00e9mon gather, their electricity can cause lightning storms.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/58.png","w":"Fighting \u00d72"},{"id":"base1-14","n":"Raichu","hp":80,"t":["Lightning"],"d":26,"s":"Stage 1","ef":"Pikachu","rc":["Colorless"],"rs":[],"a":[{"n":"Agility","d":20,"dl":"20","c":["Lightning","Colorless","Colorless"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Raichu."},{"n":"Thunder","d":60,"dl":"60","c":["Lightning","Lightning","Lightning","Colorless"],"x":"Flip a coin. If tails, Raichu does 30 damage to itself."}],"f":"Its long tail serves as a ground to protect itself from its own high-voltage power.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/14.png","w":"Fighting \u00d72"},{"id":"base1-62","n":"Sandshrew","hp":40,"t":["Fighting"],"d":27,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Sand-attack","d":10,"dl":"10","c":["Fighting"],"x":"If the Defending Pok\u00e9mon tries to attack during your opponent's next turn, your opponent flips a coin. If tails, that attack does "}],"f":"Burrows deep underground in arid locations far from water. It only emerges to hunt for food.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/62.png","w":"Grass \u00d72"},{"id":"base3-41","n":"Sandslash","hp":70,"t":["Fighting"],"d":28,"s":"Stage 1","ef":"Sandshrew","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Slash","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Fury Swipes","d":20,"dl":"20\u00d7","c":["Fighting","Fighting"],"x":"Flip 3 coins. This attack does 20 damage times the number of heads."}],"f":"Curls up into a spiny ball when threatened. It can roll while curled up to attack or escape.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/41.png","w":"Grass \u00d72"},{"id":"base2-57","n":"Nidoran \u2640","hp":60,"t":["Grass"],"d":29,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Fury Swipes","d":10,"dl":"10\u00d7","c":["Grass"],"x":"Flip 3 coins. This attack does 10 damage times the number of heads."}],"f":"Although small, its venomous barbs make this Pok\u00e9mon dangerous. The female has smaller horns.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/57.png","w":"Psychic \u00d72"},{"id":"base2-40","n":"Nidorina","hp":70,"t":["Grass"],"d":30,"s":"Stage 1","ef":"Nidoran \u2640","rc":["Colorless"],"rs":[],"a":[{"n":"Double Kick","d":30,"dl":"30\u00d7","c":["Grass","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."}],"f":"The female's horn develops slowly. Prefers physical attacks such as clawing and biting.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/40.png","w":"Psychic \u00d72"},{"id":"base2-7","n":"Nidoqueen","hp":90,"t":["Grass"],"d":31,"s":"Stage 2","ef":"Nidorina","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Boyfriends","d":20,"dl":"20+","c":["Grass","Colorless"],"x":"Does 20 damage plus 20 more damage for each Nidoking you have in play."},{"n":"Mega Punch","d":50,"dl":"50","c":["Grass","Grass","Colorless","Colorless"],"x":""}],"f":"Its hard scales provide strong protection. It uses its hefty bulk to execute powerful moves.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/7.png","w":"Psychic \u00d72"},{"id":"base1-55","n":"Nidoran \u2642","hp":40,"t":["Grass"],"d":32,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Horn Hazard","d":30,"dl":"30","c":["Grass"],"x":"Flip a coin. If tails, this attack does nothing."}],"f":"Stiffens its ears to sense danger. The larger, more powerful of its horns secretes venom.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/55.png","w":"Psychic \u00d72"},{"id":"base1-37","n":"Nidorino","hp":60,"t":["Grass"],"d":33,"s":"Stage 1","ef":"Nidoran \u2642","rc":["Colorless"],"rs":[],"a":[{"n":"Double Kick","d":30,"dl":"30\u00d7","c":["Grass","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."},{"n":"Horn Drill","d":50,"dl":"50","c":["Grass","Grass","Colorless","Colorless"],"x":""}],"f":"An aggressive Pok\u00e9mon that is quick to attack. The horn on its head secretes a powerful venom.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/37.png","w":"Psychic \u00d72"},{"id":"base1-11","n":"Nidoking","hp":90,"t":["Grass"],"d":34,"s":"Stage 2","ef":"Nidorino","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Thrash","d":30,"dl":"30+","c":["Grass","Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 30 damage plus 10 more damage; if tails, this attack does 30 damage and Nidoking does 10 d"},{"n":"Toxic","d":20,"dl":"20","c":["Grass","Grass","Grass"],"x":"The Defending Pok\u00e9mon is now Poisoned. It now takes 20 Poison damage instead of 10 after each player's turn (even if it was alread"}],"f":"Uses its powerful tail in battle to smash, constrict, then break its prey's bones.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/11.png","w":"Psychic \u00d72"},{"id":"gym1-25","n":"Erika's Clefairy","hp":50,"t":["Colorless"],"d":35,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Comet Slap","d":10,"dl":"10\u00d7","c":["Colorless","Colorless"],"x":"Flip 3 coins. This attack does 10 damage times the number of heads."}],"f":"","set":"gym1","r":"Rare","img":"https://images.pokemontcg.io/gym1/25.png","w":"Fighting \u00d72"},{"id":"gym1-3","n":"Erika's Clefable","hp":70,"t":["Colorless"],"d":36,"s":"Stage 1","ef":"Erika's Clefairy","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Moon Impact","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""}],"f":"","set":"gym1","r":"Rare Holo","img":"https://images.pokemontcg.io/gym1/3.png","w":"Fighting \u00d72"},{"id":"base1-68","n":"Vulpix","hp":50,"t":["Fire"],"d":37,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Confuse Ray","d":10,"dl":"10","c":["Fire","Fire"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"At the time of birth, it has just one tail. Its tail splits from the tip as it grows older.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/68.png","w":"Water \u00d72"},{"id":"base1-12","n":"Ninetales","hp":80,"t":["Fire"],"d":38,"s":"Stage 1","ef":"Vulpix","rc":["Colorless"],"rs":[],"a":[{"n":"Fire Blast","d":80,"dl":"80","c":["Fire","Fire","Fire","Fire"],"x":"Discard 1 Fire Energy card attached to Ninetales in order to use this attack."}],"f":"Very smart and very vengeful. Grabbing one of its many tails could result in a 1,000-year curse.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/12.png","w":"Water \u00d72"},{"id":"base2-54","n":"Jigglypuff","hp":60,"t":["Colorless"],"d":39,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Pound","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""}],"f":"When its huge eyes light up, it sings a mysteriously soothing melody that lulls its enemies to sleep.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/54.png","w":"Fighting \u00d72"},{"id":"base2-16","n":"Wigglytuff","hp":80,"t":["Colorless"],"d":40,"s":"Stage 1","ef":"Jigglypuff","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Do the Wave","d":10,"dl":"10+","c":["Colorless","Colorless","Colorless"],"x":"Does 10 damage plus 10 more damage for each of your Benched Pok\u00e9mon."}],"f":"The body is soft and rubbery. When angered, it will suck in air and inflate itself to an enormous size.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/16.png","w":"Fighting \u00d72"},{"id":"base3-57","n":"Zubat","hp":40,"t":["Grass"],"d":41,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Leech Life","d":10,"dl":"10","c":["Grass","Colorless"],"x":"Remove a number of damage counters from Zubat equal to the damage done to the Defending Pok\u00e9mon (after applying Weakness and Resis"}],"f":"Forms colonies in perpetually dark places. Uses ultrasonic waves to identify and approach targets.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/57.png","w":"Psychic \u00d72"},{"id":"base3-34","n":"Golbat","hp":60,"t":["Grass"],"d":42,"s":"Stage 1","ef":"Zubat","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Wing Attack","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""},{"n":"Leech Life","d":20,"dl":"20","c":["Grass","Grass","Colorless"],"x":"Remove a number of damage counters from Golbat equal to the damage done to the Defending Pok\u00e9mon (after applying Weakness and Resi"}],"f":"Once it strikes, it will not stop draining energy from the victim even if it gets too heavy to fly.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/34.png","w":"Psychic \u00d72"},{"id":"base2-58","n":"Oddish","hp":50,"t":["Grass"],"d":43,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Stun Spore","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"During the day, it keeps its face buried in the ground. At night, it wanders around sowing its seeds.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/58.png","w":"Fire \u00d72"},{"id":"base2-37","n":"Gloom","hp":60,"t":["Grass"],"d":44,"s":"Stage 1","ef":"Oddish","rc":["Colorless"],"rs":[],"a":[{"n":"Foul Odor","d":20,"dl":"20","c":["Grass","Grass"],"x":"Both the Defending Pok\u00e9mon and Gloom are now Confused (after doing damage)."}],"f":"The fluid that oozes from its mouth isn't drool; it is a nectar that is used to attract prey.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/37.png","w":"Fire \u00d72"},{"id":"base2-15","n":"Vileplume","hp":80,"t":["Grass"],"d":45,"s":"Stage 2","ef":"Gloom","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Petal Dance","d":40,"dl":"40\u00d7","c":["Grass","Grass","Grass"],"x":"Flip 3 coins. This attack does 40 damage times the number of heads. Vileplume is now Confused (after doing damage)."}],"f":"The larger its petals, the more toxic pollen it contains. Its big head is heavy and hard to hold up.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/15.png","w":"Fire \u00d72"},{"id":"base2-59","n":"Paras","hp":40,"t":["Grass"],"d":46,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Scratch","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""}],"f":"Burrows to suck tree roots. The mushrooms on its back grow by drawing nutrients from the bug host.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/59.png","w":"Fire \u00d72"},{"id":"base2-41","n":"Parasect","hp":60,"t":["Grass"],"d":47,"s":"Stage 1","ef":"Paras","rc":["Colorless"],"rs":[],"a":[{"n":"Slash","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""}],"f":"A host-parasite pair in which the parasite mushroom has taken over the host bug. Prefers damp places.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/41.png","w":"Fire \u00d72"},{"id":"base2-63","n":"Venonat","hp":40,"t":["Grass"],"d":48,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Stun Spore","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Leech Life","d":10,"dl":"10","c":["Grass","Colorless"],"x":"Remove a number of damage counters from Venonat equal to the damage done to the Defending Pok\u00e9mon (after applying Weakness and Res"}],"f":"Lives in the shadows of tall trees where it eats insects. It is attracted by light at night.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/63.png","w":"Fire \u00d72"},{"id":"base2-13","n":"Venomoth","hp":70,"t":["Grass"],"d":49,"s":"Stage 1","ef":"Venonat","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Venom Powder","d":10,"dl":"10","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused and Poisoned."}],"f":"The dust-like scales covering its wings are color coded to indicate the kinds of poison it has.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/13.png","w":"Fire \u00d72"},{"id":"base1-47","n":"Diglett","hp":30,"t":["Fighting"],"d":50,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Dig","d":10,"dl":"10","c":["Fighting"],"x":""},{"n":"Mud Slap","d":30,"dl":"30","c":["Fighting","Fighting"],"x":""}],"f":"Lives about three feet underground, where it feeds on plant roots. It sometimes appears above ground.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/47.png","w":"Grass \u00d72"},{"id":"base1-19","n":"Dugtrio","hp":70,"t":["Fighting"],"d":51,"s":"Stage 1","ef":"Diglett","rc":["Colorless","Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Slash","d":40,"dl":"40","c":["Fighting","Fighting","Colorless"],"x":""},{"n":"Earthquake","d":70,"dl":"70","c":["Fighting","Fighting","Fighting","Fighting"],"x":"Does 10 damage to each of your own Benched Pok\u00e9mon. (Don't apply Weakness and Resistance for Benched Pok\u00e9mon.)"}],"f":"A team of Diglett triplets. It triggers huge earthquakes by burrowing 60 miles underground.","set":"base1","r":"Rare","img":"https://images.pokemontcg.io/base1/19.png","w":"Grass \u00d72"},{"id":"base2-56","n":"Meowth","hp":50,"t":["Colorless"],"d":52,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Pay Day","d":10,"dl":"10","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, draw a card."}],"f":"Adores circular objects. Wanders the streets on a nightly basis to look for dropped loose change.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/56.png","w":"Fighting \u00d72"},{"id":"base2-42","n":"Persian","hp":70,"t":["Colorless"],"d":53,"s":"Stage 1","ef":"Meowth","rc":[],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Scratch","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Pounce","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":"If the Defending Pok\u00e9mon attacks Persian during your next turn, any damage done by the attack is reduced by 10 (after applying Wea"}],"f":"Although its fur has many admirers, it is tough to raise as a pet because of its fickle meanness.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/42.png","w":"Fighting \u00d72"},{"id":"base3-53","n":"Psyduck","hp":50,"t":["Water"],"d":54,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Fury Swipes","d":10,"dl":"10\u00d7","c":["Water"],"x":"Flip 3 coins. This attack does 10 damage times the number of heads."}],"f":"While lulling its enemies with its vacant look, this wily Pok\u00e9mon will use psychokinetic powers.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/53.png","w":"Lightning \u00d72"},{"id":"base3-35","n":"Golduck","hp":70,"t":["Water"],"d":55,"s":"Stage 1","ef":"Psyduck","rc":["Colorless"],"rs":[],"a":[{"n":"Psyshock","d":10,"dl":"10","c":["Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Hyper Beam","d":20,"dl":"20","c":["Water","Water","Colorless"],"x":"If the Defending Pok\u00e9mon has any Energy cards attached to it, choose 1 of them and discard it."}],"f":"Often seen swimming elegantly by lake shores. It is often mistaken for the Japanese monster, Kappa.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/35.png","w":"Lightning \u00d72"},{"id":"base2-55","n":"Mankey","hp":30,"t":["Fighting"],"d":56,"s":"Basic","ef":"","rc":[],"rs":[],"a":[{"n":"Scratch","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"Extremely quick to anger. It could be docile one moment, then thrashing away the next.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/55.png","w":"Psychic \u00d72"},{"id":"base2-43","n":"Primeape","hp":70,"t":["Fighting"],"d":57,"s":"Stage 1","ef":"Mankey","rc":["Colorless"],"rs":[],"a":[{"n":"Fury Swipes","d":20,"dl":"20\u00d7","c":["Fighting","Fighting"],"x":"Flip 3 coins. This attack does 20 damage times the number of heads."},{"n":"Tantrum","d":50,"dl":"50","c":["Fighting","Fighting","Colorless"],"x":"Flip a coin. If tails, Primeape is now Confused (after doing damage)."}],"f":"Always furious and tenacious to boot. It will not abandon chasing its quarry until its quarry is caught.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/43.png","w":"Psychic \u00d72"},{"id":"base1-28","n":"Growlithe","hp":60,"t":["Fire"],"d":58,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Flare","d":20,"dl":"20","c":["Fire","Colorless"],"x":""}],"f":"Very protective of its territory. It will bark and bite to repel intruders from its space.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/28.png","w":"Water \u00d72"},{"id":"base1-23","n":"Arcanine","hp":100,"t":["Fire"],"d":59,"s":"Stage 1","ef":"Growlithe","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Flamethrower","d":50,"dl":"50","c":["Fire","Fire","Colorless"],"x":"Discard 1 Fire Energy card attached to Arcanine in order to use this attack."},{"n":"Take Down","d":80,"dl":"80","c":["Fire","Fire","Colorless","Colorless"],"x":"Arcanine does 30 damage to itself."}],"f":"A Pok\u00e9mon that has been long admired for its beauty. It runs gracefully, as if on wings.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/23.png","w":"Water \u00d72"},{"id":"base1-59","n":"Poliwag","hp":40,"t":["Water"],"d":60,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Water Gun","d":10,"dl":"10+","c":["Water"],"x":"Does 10 damage plus 10 more damage for each Water Energy attached to Poliwag but not used to pay for this attack's Energy cost. Ex"}],"f":"Its newly grown legs prevent it from running. It appears to prefer swimming over trying to stand.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/59.png","w":"Grass \u00d72"},{"id":"base1-38","n":"Poliwhirl","hp":60,"t":["Water"],"d":61,"s":"Stage 1","ef":"Poliwag","rc":["Colorless"],"rs":[],"a":[{"n":"Doubleslap","d":30,"dl":"30\u00d7","c":["Water","Water","Colorless"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."}],"f":"Capable of living in or out of water. When out of water, it sweats to keep its body slimy.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/38.png","w":"Grass \u00d72"},{"id":"base1-13","n":"Poliwrath","hp":90,"t":["Water"],"d":62,"s":"Stage 2","ef":"Poliwhirl","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Water Gun","d":30,"dl":"30+","c":["Water","Water","Colorless"],"x":"Does 30 damage plus 10 more damage for each Water Energy attached to Poliwrath but not used to pay for this attack's Energy cost. "},{"n":"Whirlpool","d":40,"dl":"40","c":["Water","Water","Colorless","Colorless"],"x":"If the Defending Pok\u00e9mon has any Energy cards attached to it, choose 1 of them and discard it."}],"f":"An adept swimmer at both the front crawl and breaststroke. Easily overtakes the best human swimmers.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/13.png","w":"Grass \u00d72"},{"id":"base1-43","n":"Abra","hp":30,"t":["Psychic"],"d":63,"s":"Basic","ef":"","rc":[],"rs":[],"a":[{"n":"Psyshock","d":10,"dl":"10","c":["Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Using its ability to read minds, it will identify impending danger and teleport to safety.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/43.png","w":"Psychic \u00d72"},{"id":"base1-32","n":"Kadabra","hp":60,"t":["Psychic"],"d":64,"s":"Stage 1","ef":"Abra","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Super Psy","d":50,"dl":"50","c":["Psychic","Psychic","Colorless"],"x":""}],"f":"It emits special alpha waves from its body that induce headaches even to those just nearby.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/32.png","w":"Psychic \u00d72"},{"id":"base1-1","n":"Alakazam","hp":80,"t":["Psychic"],"d":65,"s":"Stage 2","ef":"Kadabra","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Confuse Ray","d":30,"dl":"30","c":["Psychic","Psychic","Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"Its brain can outperform a supercomputer. Its intelligence quotient is said to be 5000.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/1.png","w":"Psychic \u00d72"},{"id":"base1-52","n":"Machop","hp":50,"t":["Fighting"],"d":66,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Low Kick","d":20,"dl":"20","c":["Fighting"],"x":""}],"f":"Loves to build its muscles. It trains in all styles of martial arts to become even stronger.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/52.png","w":"Psychic \u00d72"},{"id":"base1-34","n":"Machoke","hp":80,"t":["Fighting"],"d":67,"s":"Stage 1","ef":"Machop","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Karate Chop","d":50,"dl":"50-","c":["Fighting","Fighting","Colorless"],"x":"Does 50 damage minus 10 damage for each damage counter on Machoke."},{"n":"Submission","d":60,"dl":"60","c":["Fighting","Fighting","Colorless","Colorless"],"x":"Machoke does 20 damage to itself."}],"f":"Its muscular body is so powerful that it must wear a power-save belt to help regulate its motions.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/34.png","w":"Psychic \u00d72"},{"id":"base1-8","n":"Machamp","hp":100,"t":["Fighting"],"d":68,"s":"Stage 2","ef":"Machoke","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Seismic Toss","d":60,"dl":"60","c":["Fighting","Fighting","Fighting","Colorless"],"x":""}],"f":"Using its amazing muscles, it throws powerful punches that can knock its victim clear over the horizon.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/8.png","w":"Psychic \u00d72"},{"id":"base2-49","n":"Bellsprout","hp":40,"t":["Grass"],"d":69,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Vine Whip","d":10,"dl":"10","c":["Grass"],"x":""}],"f":"A carnivorous Pok\u00e9mon that traps and eats bugs. It uses its root feet to soak up needed moisture.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/49.png","w":"Fire \u00d72"},{"id":"base2-48","n":"Weepinbell","hp":70,"t":["Grass"],"d":70,"s":"Stage 1","ef":"Bellsprout","rc":["Colorless"],"rs":[],"a":[{"n":"Poisonpowder","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."},{"n":"Razor Leaf","d":30,"dl":"30","c":["Grass","Grass"],"x":""}],"f":"It spits out poisonpowder to immobilize the enemy, and then finishes the enemy with a spray of acid.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/48.png","w":"Fire \u00d72"},{"id":"base2-14","n":"Victreebel","hp":80,"t":["Grass"],"d":71,"s":"Stage 2","ef":"Weepinbell","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Acid","d":20,"dl":"20","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon can't retreat during your next turn."}],"f":"Said to live in huge colonies deep in jungles, although no one has ever returned from there.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/14.png","w":"Fire \u00d72"},{"id":"base3-56","n":"Tentacool","hp":30,"t":["Water"],"d":72,"s":"Basic","ef":"","rc":[],"rs":[],"a":[{"n":"Acid","d":10,"dl":"10","c":["Water"],"x":""}],"f":"Drifts in shallow seas. Anglers who hook them by accident are often punished by its stinging acid.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/56.png","w":"Lightning \u00d72"},{"id":"base3-44","n":"Tentacruel","hp":60,"t":["Water"],"d":73,"s":"Stage 1","ef":"Tentacool","rc":[],"rs":[],"a":[{"n":"Jellyfish Sting","d":10,"dl":"10","c":["Water","Water"],"x":"The Defending Pok\u00e9mon is now Poisoned."}],"f":"The tentacles are normally kept short. On hunts, they are extended to ensnare and immobilize prey.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/44.png","w":"Lightning \u00d72"},{"id":"base3-47","n":"Geodude","hp":50,"t":["Fighting"],"d":74,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Stone Barrage","d":10,"dl":"10\u00d7","c":["Fighting","Colorless"],"x":"Flip a coin until you get tails. This attack does 10 damage times the number of heads."}],"f":"Found in fields and mountains. Mistaking them for boulders, people often step or trip on them.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/47.png","w":"Grass \u00d72"},{"id":"base3-37","n":"Graveler","hp":60,"t":["Fighting"],"d":75,"s":"Stage 1","ef":"Geodude","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Rock Throw","d":40,"dl":"40","c":["Fighting","Fighting","Colorless"],"x":""}],"f":"Rolls down slopes to move. It rolls over any obstacle without slowing or changing its direction.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/37.png","w":"Grass \u00d72"},{"id":"base3-36","n":"Golem","hp":80,"t":["Fighting"],"d":76,"s":"Stage 2","ef":"Graveler","rc":["Colorless","Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Avalanche","d":60,"dl":"60","c":["Fighting","Fighting","Fighting","Colorless"],"x":""},{"n":"Selfdestruct","d":100,"dl":"100","c":["Fighting","Fighting","Fighting","Fighting"],"x":"Does 20 damage to each Pok\u00e9mon on each player's Bench. (Don't apply Weakness and Resistance for Benched Pok\u00e9mon.) Golem does 100 d"}],"f":"Its boulder-like body is extremely hard. It can easily withstand dynamite blasts without damage.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/36.png","w":"Grass \u00d72"},{"id":"base1-60","n":"Ponyta","hp":40,"t":["Fire"],"d":77,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Smash Kick","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Flame Tail","d":30,"dl":"30","c":["Fire","Fire"],"x":""}],"f":"Its hooves are 10 times harder than diamonds. It can trample anything flat in moments.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/60.png","w":"Water \u00d72"},{"id":"base2-44","n":"Rapidash","hp":70,"t":["Fire"],"d":78,"s":"Stage 1","ef":"Ponyta","rc":[],"rs":[],"a":[{"n":"Stomp","d":20,"dl":"20+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 20 damage plus 10 more damage; if tails, this attack does 20 damage."},{"n":"Agility","d":30,"dl":"30","c":["Fire","Fire","Colorless"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Rapidash."}],"f":"Very competitive, this Pok\u00e9mon will chase anything that moves fast in the hopes of racing it.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/44.png","w":"Water \u00d72"},{"id":"base5-67","n":"Slowpoke","hp":50,"t":["Psychic"],"d":79,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Headbutt","d":10,"dl":"10","c":["Psychic"],"x":""}],"f":"Although it knows how to fish, no other intelligent behavior has been detected in it.","set":"base5","r":"Common","img":"https://images.pokemontcg.io/base5/67.png","w":"Psychic \u00d72"},{"id":"base3-43","n":"Slowbro","hp":60,"t":["Psychic"],"d":80,"s":"Stage 1","ef":"Slowpoke","rc":["Colorless"],"rs":[],"a":[{"n":"Psyshock","d":20,"dl":"20","c":["Psychic","Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"The Shellder that is latched onto Slowpoke's tail is said to feed on the host's left-over scraps.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/43.png","w":"Psychic \u00d72"},{"id":"base1-53","n":"Magnemite","hp":40,"t":["Lightning"],"d":81,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Thunder Wave","d":10,"dl":"10","c":["Lightning"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Selfdestruct","d":40,"dl":"40","c":["Lightning","Colorless"],"x":"Does 10 damage to each Pok\u00e9mon on each player's Bench. (Don't apply Weakness and Resistance for Benched Pok\u00e9mon.) Magnemite does 4"}],"f":"Uses anti-gravity to stay suspended. Appears without warning and uses attacks like Thunder Wave.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/53.png","w":"Fighting \u00d72"},{"id":"base1-9","n":"Magneton","hp":60,"t":["Lightning"],"d":82,"s":"Stage 1","ef":"Magnemite","rc":["Colorless"],"rs":[],"a":[{"n":"Thunder Wave","d":30,"dl":"30","c":["Lightning","Lightning","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Selfdestruct","d":80,"dl":"80","c":["Lightning","Lightning","Colorless","Colorless"],"x":"Does 20 damage to each Pok\u00e9mon on each player's Bench. (Don't apply Weakness and Resistance for Benched Pok\u00e9mon.) Magneton does 80"}],"f":"Formed by several Magnemites linked together. It frequently appears when sunspots flare up.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/9.png","w":"Fighting \u00d72"},{"id":"base1-27","n":"Farfetch'd","hp":50,"t":["Colorless"],"d":83,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Leek Slap","d":30,"dl":"30","c":["Colorless"],"x":"Flip a coin. If tails, this attack does nothing. Either way, you can't use this attack again as long as Farfetch'd stays in play ("},{"n":"Pot Smash","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""}],"f":"The sprig of green onions it holds is its weapon. This sprig is used much like a metal sword.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/27.png","w":"Lightning \u00d72"},{"id":"base1-48","n":"Doduo","hp":50,"t":["Colorless"],"d":84,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Fury Attack","d":10,"dl":"10\u00d7","c":["Colorless"],"x":"Flip 2 coins. This attack does 10 damage times the number of heads."}],"f":"A bird that makes up for its poor flying with its fast foot speed. Leaves giant footprints.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/48.png","w":"Lightning \u00d72"},{"id":"base2-34","n":"Dodrio","hp":70,"t":["Colorless"],"d":85,"s":"Stage 1","ef":"Doduo","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Rage","d":10,"dl":"10+","c":["Colorless","Colorless","Colorless"],"x":"Does 10 damage plus 10 more damage for each damage counter on Dodrio."}],"f":"Uses its three brains to execute complex plans. While two heads sleep, one head stays awake.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/34.png","w":"Lightning \u00d72"},{"id":"base1-41","n":"Seel","hp":60,"t":["Water"],"d":86,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Headbutt","d":10,"dl":"10","c":["Water"],"x":""}],"f":"The protruding horn on its head is very hard. This horn is used for bashing through thick ice.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/41.png","w":"Lightning \u00d72"},{"id":"base1-25","n":"Dewgong","hp":80,"t":["Water"],"d":87,"s":"Stage 1","ef":"Seel","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Aurora Beam","d":50,"dl":"50","c":["Water","Water","Colorless"],"x":""},{"n":"Ice Beam","d":30,"dl":"30","c":["Water","Water","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Stores thermal energy in its body. Swims at a steady 8 knots even in intensely cold waters.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/25.png","w":"Lightning \u00d72"},{"id":"base3-48","n":"Grimer","hp":50,"t":["Grass"],"d":88,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Nasty Goo","d":10,"dl":"10","c":["Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Appears in filthy areas. Thrives by sucking up polluted sludge that is pumped out of factories.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/48.png","w":"Psychic \u00d72"},{"id":"base3-13","n":"Muk","hp":70,"t":["Grass"],"d":89,"s":"Stage 1","ef":"Grimer","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Sludge","d":30,"dl":"30","c":["Grass","Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."}],"f":"Thickly covered with a filthy, vile sludge. It is so toxic, even its footprints contain poison.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/13.png","w":"Psychic \u00d72"},{"id":"gym1-89","n":"Misty's Shellder","hp":40,"t":["Water"],"d":90,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Tackle","d":10,"dl":"10","c":["Colorless"],"x":""},{"n":"Clamp","d":20,"dl":"20","c":["Water","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed. If tails, this attack does nothing (not even damage)."}],"f":"","set":"gym1","r":"Common","img":"https://images.pokemontcg.io/gym1/89.png","w":"Lightning \u00d72"},{"id":"base3-32","n":"Cloyster","hp":50,"t":["Water"],"d":91,"s":"Stage 1","ef":"Shellder","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Clamp","d":30,"dl":"30","c":["Water","Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed. If tails, this attack does nothing (not even damage)."},{"n":"Spike Cannon","d":30,"dl":"30\u00d7","c":["Water","Water"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."}],"f":"When attacked, it launches its horns in quick volleys. Its innards have never been seen.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/32.png","w":"Lightning \u00d72"},{"id":"base3-33","n":"Gastly","hp":50,"t":["Psychic"],"d":92,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Lick","d":10,"dl":"10","c":["Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"A mysterious Pok\u00e9mon. Some say it is a lifeform from another dimension, while other believe it is formed from smog.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/33.png","w":""},{"id":"base1-29","n":"Haunter","hp":60,"t":["Psychic"],"d":93,"s":"Stage 1","ef":"Gastly","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Dream Eater","d":50,"dl":"50","c":["Psychic","Psychic"],"x":"You can't use this attack unless the Defending Pok\u00e9mon is Asleep."}],"f":"Because of its ability to slip through block walls, it is said to be from another dimension.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/29.png","w":""},{"id":"base3-5","n":"Gengar","hp":80,"t":["Psychic"],"d":94,"s":"Stage 2","ef":"Haunter","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Dark Mind","d":30,"dl":"30","c":["Psychic","Psychic","Psychic"],"x":"If your opponent has any Benched Pok\u00e9mon, choose 1 of them and this attack does 10 damage to it. (Don't apply Weakness and Resista"}],"f":"Under a full moon, this Pok\u00e9mon likes to mimic the shadows of people and laugh at their fright.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/5.png","w":""},{"id":"base1-56","n":"Onix","hp":90,"t":["Fighting"],"d":95,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Rock Throw","d":10,"dl":"10","c":["Fighting"],"x":""}],"f":"As it grows, the stone portions of its body harden to become similar to a diamond, though colored black.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/56.png","w":"Grass \u00d72"},{"id":"base1-49","n":"Drowzee","hp":50,"t":["Psychic"],"d":96,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Pound","d":10,"dl":"10","c":["Colorless"],"x":""},{"n":"Confuse Ray","d":10,"dl":"10","c":["Psychic","Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"Puts enemies to sleep, then eats their dreams. Occasionally gets sick from eating bad dreams.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/49.png","w":"Psychic \u00d72"},{"id":"base3-8","n":"Hypno","hp":90,"t":["Psychic"],"d":97,"s":"Stage 1","ef":"Drowzee","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Dark Mind","d":30,"dl":"30","c":["Psychic","Psychic","Psychic"],"x":"If your opponent has any Benched Pok\u00e9mon, choose 1 of them and this attack does 10 damage to it. (Don't apply Weakness and Resista"}],"f":"When it locks eyes with an enemy, it will use a mix of psi moves such as Hypnosis and Confusion.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/8.png","w":"Psychic \u00d72"},{"id":"base3-51","n":"Krabby","hp":50,"t":["Water"],"d":98,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Irongrip","d":20,"dl":"20","c":["Water","Colorless"],"x":""}],"f":"Its pincers are not only powerful weapons, they are used for balance when walking sideways.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/51.png","w":"Lightning \u00d72"},{"id":"base3-38","n":"Kingler","hp":60,"t":["Water"],"d":99,"s":"Stage 1","ef":"Krabby","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Flail","d":10,"dl":"10\u00d7","c":["Water"],"x":"Does 10 damage times the number of damage counters on Kingler."},{"n":"Crabhammer","d":40,"dl":"40","c":["Water","Water","Colorless"],"x":""}],"f":"The large pincer has 10,000 horsepower of crushing power. However, its huge size makes it unwieldy to use.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/38.png","w":"Lightning \u00d72"},{"id":"base1-67","n":"Voltorb","hp":40,"t":["Lightning"],"d":100,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Tackle","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"Usually found in power plants. Easily mistaken for a Monster Ball, it has zapped many people.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/67.png","w":"Fighting \u00d72"},{"id":"base1-21","n":"Electrode","hp":80,"t":["Lightning"],"d":101,"s":"Stage 1","ef":"Voltorb","rc":["Colorless"],"rs":[],"a":[{"n":"Electric Shock","d":50,"dl":"50","c":["Lightning","Lightning","Lightning"],"x":"Flip a coin. If tails, Electrode does 10 damage to itself."}],"f":"It stores electrical energy under very high pressure. It often explodes with little or no provocation.","set":"base1","r":"Rare","img":"https://images.pokemontcg.io/base1/21.png","w":"Fighting \u00d72"},{"id":"base2-52","n":"Exeggcute","hp":50,"t":["Grass"],"d":102,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Leech Seed","d":20,"dl":"20","c":["Grass","Grass"],"x":"Unless all damage from this attack is prevented, you may remove 1 damage counter from Exeggcute."}],"f":"Often mistaken for eggs. When disturbed, they quickly gather and attack in swarms.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/52.png","w":"Fire \u00d72"},{"id":"base2-35","n":"Exeggutor","hp":80,"t":["Grass"],"d":103,"s":"Stage 1","ef":"Exeggcute","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Big Eggsplosion","d":20,"dl":"20\u00d7","c":["Colorless"],"x":"Flip a number of coins equal to the number of Energy attached to Exeggutor. This attack does 20 damage times the number of heads."}],"f":"Legend has it that on rare occasions, one of its heads will drop off and continue on as an Exeggcute.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/35.png","w":"Fire \u00d72"},{"id":"base2-50","n":"Cubone","hp":40,"t":["Fighting"],"d":104,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Rage","d":10,"dl":"10+","c":["Fighting","Fighting"],"x":"Does 10 damage plus 10 more damage for each damage counter on Cubone."}],"f":"Because it never removes its skull helmet, no one has ever seen this Pok\u00e9mon's real face.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/50.png","w":"Grass \u00d72"},{"id":"base2-39","n":"Marowak","hp":60,"t":["Fighting"],"d":105,"s":"Stage 1","ef":"Cubone","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Bonemerang","d":30,"dl":"30\u00d7","c":["Fighting","Fighting"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."}],"f":"The bone it holds is its key weapon. It throws the bone skillfully like a boomerang to K.O. targets.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/39.png","w":"Grass \u00d72"},{"id":"base3-7","n":"Hitmonlee","hp":60,"t":["Fighting"],"d":106,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"High Jump Kick","d":50,"dl":"50","c":["Fighting","Fighting","Fighting"],"x":""}],"f":"When in a hurry, its legs lengthen progressively. It runs smoothly with extra long, loping strides.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/7.png","w":"Psychic \u00d72"},{"id":"base1-7","n":"Hitmonchan","hp":70,"t":["Fighting"],"d":107,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Jab","d":20,"dl":"20","c":["Fighting"],"x":""},{"n":"Special Punch","d":40,"dl":"40","c":["Fighting","Fighting","Colorless"],"x":""}],"f":"While seeming to do nothing, it fires punches in lightning-fast volleys that are impossible to see.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/7.png","w":"Psychic \u00d72"},{"id":"base2-38","n":"Lickitung","hp":90,"t":["Colorless"],"d":108,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Tongue Wrap","d":10,"dl":"10","c":["Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Its tongue can be extended like a chameleon's. It leaves a stinging sensation when it licks enemies.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/38.png","w":"Fighting \u00d72"},{"id":"base1-51","n":"Koffing","hp":50,"t":["Grass"],"d":109,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Foul Gas","d":10,"dl":"10","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned; if tails, it is now Confused."}],"f":"Because it stores several kinds of toxic gases in its body, it is prone to exploding without warning.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/51.png","w":"Psychic \u00d72"},{"id":"base3-45","n":"Weezing","hp":60,"t":["Grass"],"d":110,"s":"Stage 1","ef":"Koffing","rc":["Colorless"],"rs":[],"a":[{"n":"Smog","d":20,"dl":"20","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."},{"n":"Selfdestruct","d":60,"dl":"60","c":["Grass","Grass","Colorless"],"x":"Does 10 damage to each Pok\u00e9mon on each player's Bench. (Don't apply Weakness and Resistance for Benched Pok\u00e9mon.) Weezing does 60 "}],"f":"Where two kinds of poison gases meet, two Koffings can fuse into a Weezing over many years.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/45.png","w":"Psychic \u00d72"},{"id":"base2-61","n":"Rhyhorn","hp":70,"t":["Fighting"],"d":111,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Horn Attack","d":30,"dl":"30","c":["Fighting","Colorless","Colorless"],"x":""}],"f":"Its massive bones are 1,000 times harder than human bones. It can easily knock a trailer flying.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/61.png","w":"Grass \u00d72"},{"id":"base2-45","n":"Rhydon","hp":100,"t":["Fighting"],"d":112,"s":"Stage 1","ef":"Rhyhorn","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Horn Attack","d":30,"dl":"30","c":["Fighting","Colorless","Colorless"],"x":""},{"n":"Ram","d":50,"dl":"50","c":["Fighting","Fighting","Fighting","Fighting"],"x":"Rhydon does 20 damage to itself. If your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with the De"}],"f":"Protected by an armor-like hide, it is capable of living in molten lava of 3600 degrees.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/45.png","w":"Grass \u00d72"},{"id":"base1-3","n":"Chansey","hp":120,"t":["Colorless"],"d":113,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Double-edge","d":80,"dl":"80","c":["Colorless","Colorless","Colorless","Colorless"],"x":"Chansey does 80 damage to itself."}],"f":"A rare and elusive Pok\u00e9mon that is said to bring happiness to those who manage to catch it.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/3.png","w":"Fighting \u00d72"},{"id":"base1-66","n":"Tangela","hp":50,"t":["Grass"],"d":114,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Bind","d":20,"dl":"20","c":["Grass","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Poisonpowder","d":20,"dl":"20","c":["Grass","Grass","Grass"],"x":"The Defending Pok\u00e9mon is now Poisoned."}],"f":"Its whole body is swathed with wide vines that are similar to seaweed. These vines shake as it walks.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/66.png","w":"Fire \u00d72"},{"id":"base2-5","n":"Kangaskhan","hp":90,"t":["Colorless"],"d":115,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Comet Punch","d":20,"dl":"20\u00d7","c":["Colorless","Colorless","Colorless","Colorless"],"x":"Flip 4 coins. This attack does 20 damage times the number of heads."}],"f":"The infant rarely ventures out of its mother's protective pouch until it is three years old.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/5.png","w":"Fighting \u00d72"},{"id":"base3-49","n":"Horsea","hp":40,"t":["Water"],"d":116,"s":"Basic","ef":"","rc":[],"rs":[],"a":[{"n":"Smokescreen","d":10,"dl":"10","c":["Water"],"x":"If the Defending Pok\u00e9mon tries to attack during your opponent's next turn, your opponent flips a coin. If tails, that attack does "}],"f":"Known to shoot down flying bugs with precision blasts of ink from the surface of the water.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/49.png","w":"Lightning \u00d72"},{"id":"base3-42","n":"Seadra","hp":60,"t":["Water"],"d":117,"s":"Stage 1","ef":"Horsea","rc":["Colorless"],"rs":[],"a":[{"n":"Water Gun","d":20,"dl":"20+","c":["Water","Colorless"],"x":"Does 20 damage plus 10 more damage for each Water Energy attached to Seadra but not used to pay for this attack's Energy cost. You"},{"n":"Agility","d":20,"dl":"20","c":["Water","Colorless","Colorless"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Seadra."}],"f":"Capable of swimming backward by rapidly flapping its wing-like pectoral fins and stout tail.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/42.png","w":"Lightning \u00d72"},{"id":"base2-53","n":"Goldeen","hp":40,"t":["Water"],"d":118,"s":"Basic","ef":"","rc":[],"rs":[],"a":[{"n":"Horn Attack","d":10,"dl":"10","c":["Water"],"x":""}],"f":"Its tail fin billows like an elegant ballroom dress, giving it the nickname \"Water Queen.\"","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/53.png","w":"Lightning \u00d72"},{"id":"base2-46","n":"Seaking","hp":70,"t":["Water"],"d":119,"s":"Stage 1","ef":"Goldeen","rc":["Colorless"],"rs":[],"a":[{"n":"Horn Attack","d":10,"dl":"10","c":["Water"],"x":""},{"n":"Waterfall","d":30,"dl":"30","c":["Water","Colorless"],"x":""}],"f":"In the autumn spawning season, they can be seen swimming powerfully up rivers and creeks.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/46.png","w":"Lightning \u00d72"},{"id":"base1-65","n":"Staryu","hp":40,"t":["Water"],"d":120,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Slap","d":20,"dl":"20","c":["Water"],"x":""}],"f":"An enigmatic Pok\u00e9mon that can effortlessly regenerate any appendage it loses in battle.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/65.png","w":"Lightning \u00d72"},{"id":"base1-64","n":"Starmie","hp":60,"t":["Water"],"d":121,"s":"Stage 1","ef":"Staryu","rc":["Colorless"],"rs":[],"a":[{"n":"Star Freeze","d":20,"dl":"20","c":["Water","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Its central core glows with the seven colors of the rainbow. Some people value this core as a gem.","set":"base1","r":"Common","img":"https://images.pokemontcg.io/base1/64.png","w":"Lightning \u00d72"},{"id":"base2-6","n":"Mr. Mime","hp":40,"t":["Psychic"],"d":122,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Meditate","d":10,"dl":"10+","c":["Psychic","Colorless"],"x":"Does 10 damage plus 10 more damage for each damage counter on the Defending Pok\u00e9mon."}],"f":"If interrupted while miming, it will slap around the enemy with its broad hands.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/6.png","w":"Psychic \u00d72"},{"id":"base2-10","n":"Scyther","hp":70,"t":["Grass"],"d":123,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Slash","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""}],"f":"With ninja-like agility and speed, it can create the illusion that there is more than one of it.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/10.png","w":"Fire \u00d72"},{"id":"base1-31","n":"Jynx","hp":70,"t":["Psychic"],"d":124,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Doubleslap","d":10,"dl":"10\u00d7","c":["Psychic"],"x":"Flip 2 coins. This attack does 10 damage times the number of heads."},{"n":"Meditate","d":20,"dl":"20+","c":["Psychic","Psychic","Colorless"],"x":"Does 20 damage plus 10 more damage for each damage counter on the Defending Pok\u00e9mon."}],"f":"Merely by meditating, the Pok\u00e9mon launches a powerful psychic energy attack.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/31.png","w":"Psychic \u00d72"},{"id":"base1-20","n":"Electabuzz","hp":70,"t":["Lightning"],"d":125,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Thundershock","d":10,"dl":"10","c":["Lightning"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Thunderpunch","d":30,"dl":"30+","c":["Lightning","Colorless"],"x":"Flip a coin. If heads, this attack does 30 damage plus 10 more damage; if tails, this attack does 30 damage plus Electabuzz does 1"}],"f":"Normally found near power plants, it can wander away and cause major blackouts in cities.","set":"base1","r":"Rare","img":"https://images.pokemontcg.io/base1/20.png","w":"Fighting \u00d72"},{"id":"base1-36","n":"Magmar","hp":50,"t":["Fire"],"d":126,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Fire Punch","d":30,"dl":"30","c":["Fire","Fire"],"x":""},{"n":"Flamethrower","d":50,"dl":"50","c":["Fire","Fire","Colorless"],"x":"Discard 1 Fire Energy card attached to Magmar in order to use this attack."}],"f":"Its body always burns with an orange glow that enables it to hide perfectly among flames.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/36.png","w":"Water \u00d72"},{"id":"base2-9","n":"Pinsir","hp":60,"t":["Grass"],"d":127,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Irongrip","d":20,"dl":"20","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Guillotine","d":50,"dl":"50","c":["Grass","Grass","Colorless","Colorless"],"x":""}],"f":"If it fails to crush the victim in its pincers, it will swing its victim around and toss it hard.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/9.png","w":"Fire \u00d72"},{"id":"base2-47","n":"Tauros","hp":60,"t":["Colorless"],"d":128,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Stomp","d":20,"dl":"20+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 20 damage plus 10 more damage; if tails, this attack does 20 damage."},{"n":"Rampage","d":20,"dl":"20+","c":["Colorless","Colorless","Colorless"],"x":"Does 20 damage plus 10 more damage for each damage counter on Tauros. Flip a coin. If tails, Tauros is now Confused (after doing d"}],"f":"When it targets an enemy, it charges furiously while whipping its body with its long tails.","set":"base2","r":"Uncommon","img":"https://images.pokemontcg.io/base2/47.png","w":"Fighting \u00d72"},{"id":"base1-35","n":"Magikarp","hp":30,"t":["Water"],"d":129,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Tackle","d":10,"dl":"10","c":["Colorless"],"x":""},{"n":"Flail","d":10,"dl":"10\u00d7","c":["Water"],"x":"Does 10 damage times the number of damage counters on Magikarp."}],"f":"In the distant past, it was stronger than its horribly weak descendants that exist today.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/35.png","w":"Lightning \u00d72"},{"id":"base1-6","n":"Gyarados","hp":100,"t":["Water"],"d":130,"s":"Stage 1","ef":"Magikarp","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Dragon Rage","d":50,"dl":"50","c":["Water","Water","Water"],"x":""},{"n":"Bubblebeam","d":40,"dl":"40","c":["Water","Water","Water","Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Rarely seen in the wild. Huge and vicious, it is capable of destroying entire cities in a rage.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/6.png","w":"Grass \u00d72"},{"id":"base3-10","n":"Lapras","hp":80,"t":["Water"],"d":131,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Water Gun","d":10,"dl":"10+","c":["Water"],"x":"Does 10 damage plus 10 more damage for each Water Energy attached to Lapras but not used to pay for this attack's Energy cost. You"},{"n":"Confuse Ray","d":10,"dl":"10","c":["Water","Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"A Pok\u00e9mon that has been overhunted almost to extinction. It can ferry people across water.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/10.png","w":"Lightning \u00d72"},{"id":"gym2-10","n":"Koga's Ditto","hp":40,"t":["Colorless"],"d":132,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Pound","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"","set":"gym2","r":"Rare Holo","img":"https://images.pokemontcg.io/gym2/10.png","w":"Fighting \u00d72"},{"id":"base2-51","n":"Eevee","hp":50,"t":["Colorless"],"d":133,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Quick Attack","d":10,"dl":"10+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 10 damage plus 20 more damage; if tails, this attack does 10 damage."}],"f":"Its genetic code is irregular. It may mutate if it is exposed to radiation from elemental stones.","set":"base2","r":"Common","img":"https://images.pokemontcg.io/base2/51.png","w":"Fighting \u00d72"},{"id":"base2-12","n":"Vaporeon","hp":80,"t":["Water"],"d":134,"s":"Stage 1","ef":"Eevee","rc":["Colorless"],"rs":[],"a":[{"n":"Quick Attack","d":10,"dl":"10+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 10 damage plus 20 more damage; if tails, this attack does 10 damage."},{"n":"Water Gun","d":30,"dl":"30+","c":["Water","Water","Colorless"],"x":"Does 30 damage plus 10 more damage for each Water Energy attached to Vaporeon but not used to pay for this attack's Energy cost. E"}],"f":"Lives close to water. Its long tail is ridged with a fin that is often mistaken for a mermaid's.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/12.png","w":"Lightning \u00d72"},{"id":"base2-4","n":"Jolteon","hp":70,"t":["Lightning"],"d":135,"s":"Stage 1","ef":"Eevee","rc":["Colorless"],"rs":[],"a":[{"n":"Quick Attack","d":10,"dl":"10+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 10 damage plus 20 more damage; if tails, this attack does 10 damage."},{"n":"Pin Missile","d":20,"dl":"20\u00d7","c":["Lightning","Lightning","Colorless"],"x":"Flip 4 coins. This attack does 20 damage times the number of heads."}],"f":"It accumulates negative ions from the atmosphere to blast out 10,000-volt lightning bolts.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/4.png","w":"Fighting \u00d72"},{"id":"base2-3","n":"Flareon","hp":70,"t":["Fire"],"d":136,"s":"Stage 1","ef":"Eevee","rc":["Colorless"],"rs":[],"a":[{"n":"Quick Attack","d":10,"dl":"10+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 10 damage plus 20 more damage; if tails, this attack does 10 damage."},{"n":"Flamethrower","d":60,"dl":"60","c":["Fire","Fire","Colorless","Colorless"],"x":"Discard 1 Fire Energy card attached to Flareon in order to use this attack."}],"f":"When storing thermal energy in its body, its temperature could soar to over 1600 degrees.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/3.png","w":"Water \u00d72"},{"id":"base5-48","n":"Porygon","hp":40,"t":["Colorless"],"d":137,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Psybeam","d":20,"dl":"20","c":["Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"More and more people play the slots every day, trying to win a Porygon.","set":"base5","r":"Uncommon","img":"https://images.pokemontcg.io/base5/48.png","w":"Fighting \u00d72"},{"id":"base3-52","n":"Omanyte","hp":40,"t":["Water"],"d":138,"s":"Stage 1","ef":"Mysterious Fossil","rc":["Colorless"],"rs":[],"a":[{"n":"Water Gun","d":10,"dl":"10+","c":["Water"],"x":"Does 10 damage plus 10 more damage for each Water Energy attached to Omanyte but not used to pay for this attack's Energy cost. Yo"}],"f":"Although long extinct, in rare cases, it can be genetically resurrected from fossils.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/52.png","w":"Grass \u00d72"},{"id":"base3-40","n":"Omastar","hp":70,"t":["Water"],"d":139,"s":"Stage 2","ef":"Omanyte","rc":["Colorless"],"rs":[],"a":[{"n":"Water Gun","d":20,"dl":"20+","c":["Water","Colorless"],"x":"Does 20 damage plus 10 more damage for each Water Energy attached to Omastar but not used to pay for this attack's Energy cost. Yo"},{"n":"Spike Cannon","d":30,"dl":"30\u00d7","c":["Water","Water"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."}],"f":"A prehistoric Pok\u00e9mon that died out when its heavy shell made it impossible for it to catch prey.","set":"base3","r":"Uncommon","img":"https://images.pokemontcg.io/base3/40.png","w":"Grass \u00d72"},{"id":"base3-50","n":"Kabuto","hp":30,"t":["Fighting"],"d":140,"s":"Stage 1","ef":"Mysterious Fossil","rc":["Colorless"],"rs":[],"a":[{"n":"Scratch","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"A Pok\u00e9mon that was resurrected from a fossil found in what was once the ocean floor eons ago.","set":"base3","r":"Common","img":"https://images.pokemontcg.io/base3/50.png","w":"Grass \u00d72"},{"id":"base3-9","n":"Kabutops","hp":60,"t":["Fighting"],"d":141,"s":"Stage 2","ef":"Kabuto","rc":["Colorless"],"rs":[],"a":[{"n":"Sharp Sickle","d":30,"dl":"30","c":["Fighting","Fighting"],"x":""},{"n":"Absorb","d":40,"dl":"40","c":["Fighting","Fighting","Fighting","Fighting"],"x":"Remove a number of damage counters from Kabutops equal to half the damage done to the Defending Pok\u00e9mon (after applying Weakness a"}],"f":"Its sleek shape is perfect for swimming. It slashes prey with its claws and drains the body fluids.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/9.png","w":"Grass \u00d72"},{"id":"base3-1","n":"Aerodactyl","hp":60,"t":["Fighting"],"d":142,"s":"Stage 1","ef":"Mysterious Fossil","rc":["Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Wing Attack","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""}],"f":"A ferocious prehistoric Pok\u00e9mon that goes for the enemy's throat with its serrated saw-like fangs.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/1.png","w":"Grass \u00d72"},{"id":"base2-11","n":"Snorlax","hp":90,"t":["Colorless"],"d":143,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Body Slam","d":30,"dl":"30","c":["Colorless","Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Very lazy. Just eats and sleeps. As its rotund bulk builds, it becomes steadily more slothful.","set":"base2","r":"Rare Holo","img":"https://images.pokemontcg.io/base2/11.png","w":"Fighting \u00d72"},{"id":"base3-2","n":"Articuno","hp":70,"t":["Water"],"d":144,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Freeze Dry","d":30,"dl":"30","c":["Water","Water","Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Blizzard","d":50,"dl":"50","c":["Water","Water","Water","Water"],"x":"Flip a coin. If heads, this attack does 10 damage to each of your opponent's Benched Pok\u00e9mon. If tails, this attack does 10 damage"}],"f":"A legendary bird Pok\u00e9mon that is said to appear to doomed people who are lost in icy mountains.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/2.png","w":""},{"id":"base1-16","n":"Zapdos","hp":90,"t":["Lightning"],"d":145,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Thunder","d":60,"dl":"60","c":["Lightning","Lightning","Lightning","Colorless"],"x":"Flip a coin. If tails, Zapdos does 30 damage to itself."},{"n":"Thunderbolt","d":100,"dl":"100","c":["Lightning","Lightning","Lightning","Lightning"],"x":"Discard all Energy cards attached to Zapdos in order to use this attack."}],"f":"A legendary bird Pok\u00e9mon said to appear from clouds while wielding enormous lightning bolts.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/16.png","w":""},{"id":"base3-12","n":"Moltres","hp":70,"t":["Fire"],"d":146,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Dive Bomb","d":80,"dl":"80","c":["Fire","Fire","Fire","Fire"],"x":"Flip a coin. If tails, this attack does nothing."}],"f":"Known as the legendary bird of fire. Every flap of its wings creates a dazzling flash of flames.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/12.png","w":""},{"id":"base1-26","n":"Dratini","hp":40,"t":["Colorless"],"d":147,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Pound","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"Long considered a mythical Pok\u00e9mon until recently, when a small colony was found living underwater.","set":"base1","r":"Uncommon","img":"https://images.pokemontcg.io/base1/26.png","w":""},{"id":"base1-18","n":"Dragonair","hp":80,"t":["Colorless"],"d":148,"s":"Stage 1","ef":"Dratini","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Slam","d":30,"dl":"30\u00d7","c":["Colorless","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."},{"n":"Hyper Beam","d":20,"dl":"20","c":["Colorless","Colorless","Colorless","Colorless"],"x":"If the Defending Pok\u00e9mon has any Energy cards attached to it, choose 1 of them and discard it."}],"f":"A mystical Pok\u00e9mon that exudes a gentle aura. Has the ability to change climate conditions.","set":"base1","r":"Rare","img":"https://images.pokemontcg.io/base1/18.png","w":""},{"id":"base3-4","n":"Dragonite","hp":100,"t":["Colorless"],"d":149,"s":"Stage 2","ef":"Dragonair","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Slam","d":40,"dl":"40\u00d7","c":["Colorless","Colorless","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 40 damage times the number of heads."}],"f":"An extremely rarely seen marine Pok\u00e9mon. Its intelligence is said to match that of humans.","set":"base3","r":"Rare Holo","img":"https://images.pokemontcg.io/base3/4.png","w":""},{"id":"base1-10","n":"Mewtwo","hp":60,"t":["Psychic"],"d":150,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Psychic","d":10,"dl":"10+","c":["Psychic","Colorless"],"x":"Does 10 damage plus 10 more damage for each Energy card attached to the Defending Pok\u00e9mon."}],"f":"A scientist created this Pok\u00e9mon after years of horrific gene-splicing and DNA engineering experiments.","set":"base1","r":"Rare Holo","img":"https://images.pokemontcg.io/base1/10.png","w":"Psychic \u00d72"},{"id":"neo1-53","n":"Chikorita","hp":40,"t":["Grass"],"d":152,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Tackle","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"A sweet aroma gently wafts from the leaf on its head. It is docile and loves to soak up the sun's rays.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/53.png","w":"Fire \u00d72"},{"id":"neo1-28","n":"Bayleef","hp":70,"t":["Grass"],"d":153,"s":"Stage 1","ef":"Chikorita","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Poisonpowder","d":20,"dl":"20","c":["Grass","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."},{"n":"Pollen Shield","d":30,"dl":"30","c":["Grass","Grass","Colorless"],"x":"During your opponent's next turn, Bayleef can't become Asleep, Confused, Paralyzed, or Poisoned. (All other effects of attacks, Po"}],"f":"A spicy aroma emanates from around its neck. The aroma acts as a stimulant to restore health.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/28.png","w":"Fire \u00d72"},{"id":"neo1-10","n":"Meganium","hp":100,"t":["Grass"],"d":154,"s":"Stage 2","ef":"Bayleef","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Body Slam","d":40,"dl":"40","c":["Grass","Grass","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Meganium's breath has the power to revive dead grass and plants. It can make them healthy again.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/10.png","w":"Fire \u00d72"},{"id":"neo1-56","n":"Cyndaquil","hp":40,"t":["Fire"],"d":155,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Swift","d":20,"dl":"20","c":["Fire","Colorless"],"x":"This attack's damage isn't affected by Weakness, Resistance, Pok\u00e9mon Powers, or any other effects on the Defending Pok\u00e9mon."}],"f":"It usually stays hunched over. If it is angry or surprised, it shoots flames out of its back.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/56.png","w":"Water \u00d72"},{"id":"neo1-46","n":"Quilava","hp":60,"t":["Fire"],"d":156,"s":"Stage 1","ef":"Cyndaquil","rc":["Colorless"],"rs":[],"a":[{"n":"Ember","d":30,"dl":"30","c":["Fire","Colorless"],"x":"Discard 1 Fire Energy card attached to Quilava in order to use this attack."},{"n":"Fire Wind","d":20,"dl":"20","c":["Fire","Fire"],"x":"If your opponent has any Benched Pok\u00e9mon, choose 1 of them. Flip 2 coins. For each heads, this attack does 10 damage to that Pok\u00e9m"}],"f":"This Pok\u00e9mon is fully covered by nonflammable fur. It can withstand any kind of fire attack.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/46.png","w":"Water \u00d72"},{"id":"neo1-17","n":"Typhlosion","hp":100,"t":["Fire"],"d":157,"s":"Stage 2","ef":"Quilava","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Flame Burst","d":60,"dl":"60+","c":["Fire","Fire","Fire","Fire"],"x":"Flip a coin. If heads, this attack does 60 damage plus 20 more damage and does 20 damage to Typhlosion. If tails, this attack does"}],"f":"If its rage peaks, it becomes so hot that anything that touches it will instantly go up in flames.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/17.png","w":"Water \u00d72"},{"id":"neo1-80","n":"Totodile","hp":40,"t":["Water"],"d":158,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Bite","d":10,"dl":"10","c":["Colorless"],"x":""},{"n":"Rage","d":10,"dl":"10+","c":["Water","Colorless"],"x":"Does 10 damage plus 10 more damage for each damage counter on Totodile."}],"f":"It is small but rough and tough. It won't hesitate to take a bite out of anything that moves.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/80.png","w":"Grass \u00d72"},{"id":"neo1-31","n":"Croconaw","hp":70,"t":["Water"],"d":159,"s":"Stage 1","ef":"Totodile","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Jaw Clamp","d":30,"dl":"30","c":["Water","Water","Colorless"],"x":"Until the end of your opponent's next turn, as long as Croconaw is your Active Pok\u00e9mon, the Defending Pok\u00e9mon can't retreat, and i"}],"f":"If it loses a fang, a new one grows back in its place. There are always 48 fangs lining its mouth.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/31.png","w":"Grass \u00d72"},{"id":"neo1-4","n":"Feraligatr","hp":100,"t":["Water"],"d":160,"s":"Stage 2","ef":"Croconaw","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Chomp","d":50,"dl":"50+","c":["Water","Water","Water","Water"],"x":"Flip a number of coins equal to the number of damage counters on Feraligatr. This attack does 50 damage plus 10 more damage for ea"}],"f":"When it bites with its massive and powerful jaws, it shakes its head and savagely tears its victim up.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/4.png","w":"Grass \u00d72"},{"id":"neo1-71","n":"Sentret","hp":40,"t":["Colorless"],"d":161,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Fury Swipes","d":10,"dl":"10\u00d7","c":["Colorless"],"x":"Flip 3 coins. This attack does 10 damage times the number of heads."}],"f":"A very cautious Pok\u00e9mon, it raises itself up using its tail to get a better view of its surroundings.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/71.png","w":"Fighting \u00d72"},{"id":"neo1-35","n":"Furret","hp":60,"t":["Colorless"],"d":162,"s":"Stage 1","ef":"Sentret","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Quick Attack","d":20,"dl":"20+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 20 damage plus 10 more damage; if tails, this attack does 20 damage."},{"n":"Slam","d":30,"dl":"30\u00d7","c":["Colorless","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."}],"f":"It makes a nest to suit its long and skinny body. The nest is impossible for other Pok\u00e9mon to enter.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/35.png","w":"Fighting \u00d72"},{"id":"neo1-60","n":"Hoothoot","hp":50,"t":["Colorless"],"d":163,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Peck","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""}],"f":"It always stands on one foot. It changes feet so fast that the movement can rarely be seen.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/60.png","w":"Lightning \u00d72"},{"id":"neo1-42","n":"Noctowl","hp":60,"t":["Colorless"],"d":164,"s":"Stage 1","ef":"Hoothoot","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Wing Attack","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":""}],"f":"Its eyes are specially adapted. They concentrate even faint light and enable it to see in the dark.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/42.png","w":"Lightning \u00d72"},{"id":"neo4-71","n":"Ledyba","hp":40,"t":["Grass"],"d":165,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Swift","d":20,"dl":"20","c":["Grass","Colorless"],"x":"This attack's damage isn't affected by Weakness, Resistance, Pok\u00e9mon Powers, or any other effects on the Defending Pok\u00e9mon."}],"f":"Sensitive to cold, Ledyba gather in groups to share warmth when the temperature drops.","set":"neo4","r":"Common","img":"https://images.pokemontcg.io/neo4/71.png","w":"Fire \u00d72"},{"id":"neo1-39","n":"Ledian","hp":60,"t":["Grass"],"d":166,"s":"Stage 1","ef":"Ledyba","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Baton Pass","d":30,"dl":"30","c":["Grass","Grass"],"x":"If you have any Grass Pok\u00e9mon on your Bench, remove all Grass Energy cards from Ledian and attach them to 1 of those Pok\u00e9mon, then"}],"f":"When the stars flicker in the night sky, Ledian flutters about, scattering a glowing powder.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/39.png","w":"Fire \u00d72"},{"id":"neo1-75","n":"Spinarak","hp":40,"t":["Grass"],"d":167,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"String Shot","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"It lies still in the same pose for days in its web, waiting for its unsuspecting prey to wander close.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/75.png","w":"Fire \u00d72"},{"id":"neo1-27","n":"Ariados","hp":60,"t":["Grass"],"d":168,"s":"Stage 1","ef":"Spinarak","rc":["Colorless"],"rs":[],"a":[{"n":"Poison Bite","d":20,"dl":"20","c":["Grass","Grass","Grass"],"x":"If this attack damages the Defending Pok\u00e9mon, the Defending Pok\u00e9mon is now Poisoned and you remove a number of damage counters fro"}],"f":"It spins string not only from its rear but also from its mouth. It's hard to tell which end is which.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/27.png","w":"Fire \u00d72"},{"id":"neo3-4","n":"Crobat","hp":90,"t":["Grass"],"d":169,"s":"Stage 2","ef":"Golbat","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Triggered Poison","d":20,"dl":"20","c":["Grass"],"x":"If your opponent attaches an Energy card to the Defending Pok\u00e9mon during his or her next turn, that Pok\u00e9mon becomes Poisoned."},{"n":"Cross Attack","d":20,"dl":"20\u00d7","c":["Grass","Grass","Colorless"],"x":"Flip 4 coins. This attack does 20 damage times the number of heads. If you get 2 or more heads, the Defending Pok\u00e9mon is now Confu"}],"f":"It flies so silently through the dark on its four wings that it may not be noticed even when nearby.","set":"neo3","r":"Rare Holo","img":"https://images.pokemontcg.io/neo3/4.png","w":"Psychic \u00d72"},{"id":"neo1-55","n":"Chinchou","hp":50,"t":["Lightning"],"d":170,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Flail","d":10,"dl":"10\u00d7","c":["Water"],"x":"Does 10 damage times the number of damage counters on Chinchou."}],"f":"It shoots positive and negative electricity between the tips of its two antennae and zaps its enemies.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/55.png","w":"Fighting \u00d72"},{"id":"neo1-38","n":"Lanturn","hp":70,"t":["Lightning"],"d":171,"s":"Stage 1","ef":"Chinchou","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Floodlight","d":20,"dl":"20","c":["Lightning","Lightning"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"The light it emits is so bright that it can illuminate the sea's surface from a depth of over three miles.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/38.png","w":"Fighting \u00d72"},{"id":"neo1-51","n":"Togepi","hp":40,"t":["Colorless"],"d":175,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Poison Barb","d":10,"dl":"10","c":["Colorless","Colorless"],"x":"The Defending Pok\u00e9mon is now Poisoned."}],"f":"A proverb claims that happiness will come to anyone who can make a sleeping Togepi stand up.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/51.png","w":""},{"id":"neo1-16","n":"Togetic","hp":60,"t":["Colorless"],"d":176,"s":"Stage 1","ef":"Togepi","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Fly","d":30,"dl":"30","c":["Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Togetic; if tai"}],"f":"They say that it will appear before kindhearted, caring people and shower them with happiness.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/16.png","w":""},{"id":"neo1-67","n":"Natu","hp":30,"t":["Psychic"],"d":177,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Peck","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"Because its wings aren't yet fully grown, it has to hop to get around. It is always staring at something.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/67.png","w":"Psychic \u00d72"},{"id":"neo1-52","n":"Xatu","hp":80,"t":["Psychic"],"d":178,"s":"Stage 1","ef":"Natu","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Confuse Ray","d":30,"dl":"30","c":["Psychic","Psychic","Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"They say that it stays still and quiet because it is seeing both the past and future at the same time.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/52.png","w":"Psychic \u00d72"},{"id":"neo1-65","n":"Mareep","hp":40,"t":["Lightning"],"d":179,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Thundershock","d":20,"dl":"20","c":["Lightning","Lightning"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"If static electricity builds in its body, its fleece doubles in volume. Touching it will shock you.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/65.png","w":"Fighting \u00d72"},{"id":"neo1-34","n":"Flaaffy","hp":60,"t":["Lightning"],"d":180,"s":"Stage 1","ef":"Mareep","rc":["Colorless"],"rs":[],"a":[{"n":"Discharge","d":30,"dl":"30\u00d7","c":["Lightning"],"x":"Discard all Lightning Energy cards attached to Flaaffy in order to use this attack. Flip a number of coins equal to the number of "},{"n":"Electric Current","d":20,"dl":"20","c":["Lightning","Lightning"],"x":"Take 1 Lightning Energy cards attached to Flaaffy and attach it to 1 of your Benched Pok\u00e9mon. If you have no Benched Pok\u00e9mon, disc"}],"f":"As a result of storing too much electricity, it developed patches where even downy wool won't grow.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/34.png","w":"Fighting \u00d72"},{"id":"neo1-1","n":"Ampharos","hp":80,"t":["Lightning"],"d":181,"s":"Stage 2","ef":"Flaaffy","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Gigaspark","d":40,"dl":"40","c":["Lightning","Lightning","Lightning"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed and this attack does 10 damage to each of your opponent's Benched Po"}],"f":"The tail's tip shines brightly and can be seen from far away. It acts as a beacon for lost people.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/1.png","w":"Fighting \u00d72"},{"id":"neo1-3","n":"Bellossom","hp":70,"t":["Grass"],"d":182,"s":"Stage 2","ef":"Gloom","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Flower Dance","d":30,"dl":"30\u00d7","c":["Grass","Grass","Colorless"],"x":"Does 30 damage times the number of cards with Bellossom in their names that you have in play (including this one)."}],"f":"Plentiful in the tropics. When it dances, its petals rub together and make a pleasant ringing sound.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/3.png","w":"Fire \u00d72"},{"id":"neo1-66","n":"Marill","hp":40,"t":["Water"],"d":183,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Bubble Bomb","d":30,"dl":"30","c":["Water","Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed. If tails, Marill does 10 damage to itself."}],"f":"The end of its tail serves as a buoy that keeps it from drowning, even in a vicious current.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/66.png","w":"Lightning \u00d72"},{"id":"neo1-2","n":"Azumarill","hp":70,"t":["Water"],"d":184,"s":"Stage 1","ef":"Marill","rc":["Colorless"],"rs":[],"a":[{"n":"Tackle","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Bubble Shower","d":30,"dl":"30","c":["Water","Water","Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed and this attack does 10 damage to each of your opponent's Benched Po"}],"f":"By keeping still and listening intently, it can tell what is in even wild, fast-moving rivers.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/2.png","w":"Lightning \u00d72"},{"id":"neo1-77","n":"Sudowoodo","hp":60,"t":["Fighting"],"d":185,"s":"Basic","ef":"","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Flail","d":10,"dl":"10\u00d7","c":["Fighting"],"x":"Does 10 damage times the number of damage counters on Sudowoodo."},{"n":"Rock Throw","d":30,"dl":"30","c":["Fighting","Colorless"],"x":""}],"f":"Although it always pretends to be a tree, its composition appears to be closer to a rock than a plant.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/77.png","w":"Water \u00d72"},{"id":"neo2-8","n":"Politoed","hp":100,"t":["Water"],"d":186,"s":"Stage 2","ef":"Poliwhirl","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Doubleslap","d":40,"dl":"40\u00d7","c":["Water","Water","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 40 damage times the number of heads."}],"f":"Whenever three or more of these get together, they sing in a loud voice that sounds like bellowing.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/8.png","w":"Grass \u00d72"},{"id":"neo1-61","n":"Hoppip","hp":50,"t":["Grass"],"d":187,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Hop","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"To keep from being blown away by the wind, they gather in clusters. They do enjoy gentle breezes, though.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/61.png","w":"Fire \u00d72"},{"id":"neo1-49","n":"Skiploom","hp":60,"t":["Grass"],"d":188,"s":"Stage 1","ef":"Hoppip","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Poisonpowder","d":10,"dl":"10","c":["Grass"],"x":"The Defending Pok\u00e9mon is now Poisoned."},{"n":"Stun Spore","d":10,"dl":"10","c":["Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"The bloom on top of its head opens and closes as the temperature fluctuates up and down.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/49.png","w":"Fire \u00d72"},{"id":"neo1-7","n":"Jumpluff","hp":70,"t":["Grass"],"d":189,"s":"Stage 2","ef":"Skiploom","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Sleep Powder","d":20,"dl":"20","c":["Grass"],"x":"The Defending Pok\u00e9mon is now Asleep."},{"n":"Leech Seed","d":20,"dl":"20","c":["Grass"],"x":"If this attack damages the Defending Pok\u00e9mon (after applying Weakness and Resistance), remove 1 damage counter from Jumpluff, if i"}],"f":"Once it catches the wind, it deftly controls its cotton-puff spores to float, even around the world.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/7.png","w":"Fire \u00d72"},{"id":"neo1-26","n":"Aipom","hp":40,"t":["Colorless"],"d":190,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Tail Rap","d":10,"dl":"10\u00d7","c":["Colorless"],"x":"Flip 2 coins. This attack does 10 damage times the number of heads."}],"f":"Its tail is so powerful that it can use it to grab a tree branch and hold itself up in the air.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/26.png","w":"Fighting \u00d72"},{"id":"neo1-78","n":"Sunkern","hp":40,"t":["Grass"],"d":191,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Mega Drain","d":30,"dl":"30","c":["Grass","Grass","Grass"],"x":"Remove a number of damage counters from Sunkern equal to half the damage done to the Defending Pok\u00e9mon (after applying Weakness an"}],"f":"It may drop out of the sky suddenly. If attacked by a Spearow, it violently shakes its leaves.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/78.png","w":"Fire \u00d72"},{"id":"neo1-50","n":"Sunflora","hp":70,"t":["Grass"],"d":192,"s":"Stage 1","ef":"Sunkern","rc":["Colorless"],"rs":[],"a":[{"n":"Petal Dance","d":30,"dl":"30\u00d7","c":["Grass","Grass","Grass"],"x":"Flip 3 coins. This attack does 30 damage times the number of heads. Sunflora is now Confused (after doing damage)."}],"f":"It converts sunlight into energy. In the darkness after sunset, it closes its petals and becomes still.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/50.png","w":"Fire \u00d72"},{"id":"neo2-17","n":"Yanma","hp":60,"t":["Grass"],"d":193,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Swift","d":30,"dl":"30","c":["Grass","Grass","Grass"],"x":"This attack's damage isn't affected by Weakness, Resistance, Pok\u00e9mon Powers, or any other effects on the Defending Pok\u00e9mon."}],"f":"If it flaps its wings really fast, it can generate shock waves that will shatter windows in the area.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/17.png","w":"Fire \u00d72"},{"id":"neo1-82","n":"Wooper","hp":50,"t":["Water"],"d":194,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Slam","d":20,"dl":"20\u00d7","c":["Colorless","Colorless"],"x":"Flip 2 coins. This attack does 20 damage times the number of heads."}],"f":"This Pok\u00e9mon lives in cold water. It leaves the water to search for food when it gets cold outside.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/82.png","w":"Grass \u00d72"},{"id":"neo1-45","n":"Quagsire","hp":70,"t":["Water"],"d":195,"s":"Stage 1","ef":"Wooper","rc":["Colorless","Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Surf","d":30,"dl":"30","c":["Water","Water"],"x":""},{"n":"Earthquake","d":60,"dl":"60","c":["Fighting","Fighting","Colorless","Colorless"],"x":"Does 10 damage to each of your own Benched Pok\u00e9mon. (Don't apply Weakness and Resistance for Benched Pok\u00e9mon.)"}],"f":"Due to its relaxed and carefree attitude, it often bumps its head on boulders and boat hulls as it swims.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/45.png","w":"Grass \u00d72"},{"id":"neo2-1","n":"Espeon","hp":80,"t":["Psychic"],"d":196,"s":"Stage 1","ef":"Eevee","rc":[],"rs":[],"a":[{"n":"Bite","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Psychic","d":30,"dl":"30+","c":["Psychic","Psychic","Colorless"],"x":"Does 30 damage plus 10 more damage for each Energy card attached to the Defending Pok\u00e9mon."}],"f":"It uses the fine hair that covers its body to sense air currents and predict its enemy's actions.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/1.png","w":"Psychic \u00d72"},{"id":"neo2-13","n":"Umbreon","hp":80,"t":["Darkness"],"d":197,"s":"Stage 1","ef":"Eevee","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Bite","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""}],"f":"When darkness falls, the rings on the body begin to glow, striking fear in the hearts of anyone nearby.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/13.png","w":""},{"id":"neo3-46","n":"Murkrow","hp":40,"t":["Darkness"],"d":198,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Flock Attack","d":10,"dl":"10+","c":["Colorless","Colorless"],"x":"Flip a number of coins equal to the number of Murkrows on your Bench. This attack does 10 damage plus 10 more damage for each head"}],"f":"Feared and loathed by many, it is believed to bring misfortune to all those who see it at night.","set":"neo3","r":"Common","img":"https://images.pokemontcg.io/neo3/46.png","w":""},{"id":"neo1-14","n":"Slowking","hp":80,"t":["Psychic"],"d":199,"s":"Stage 1","ef":"Slowpoke","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Mind Blast","d":20,"dl":"20+","c":["Psychic","Psychic","Psychic"],"x":"Flip a coin. If heads, this attack does 20 damage plus 10 more damage and the Defending Pok\u00e9mon is now Confused. If tails, this at"}],"f":"When its head was bitten, toxins entered Slowpoke's head and unlocked an extraordinary power.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/14.png","w":"Psychic \u00d72"},{"id":"neo2-14","n":"Unown [A]","hp":40,"t":["Psychic"],"d":201,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Hidden Power","d":10,"dl":"10","c":["Psychic"],"x":""}],"f":"Their shapes look like hieroglyphs on ancient tablets. It is said that the two are somehow related.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/14.png","w":"Psychic \u00d72"},{"id":"neo1-58","n":"Girafarig","hp":60,"t":["Psychic"],"d":203,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Agility","d":10,"dl":"10","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Girafarig."},{"n":"Psybeam","d":20,"dl":"20","c":["Psychic","Psychic"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"Its tail has a small brain of its own. Beware! If you get close, it may react to your scent and bite.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/58.png","w":""},{"id":"neo2-61","n":"Pineco","hp":40,"t":["Grass"],"d":204,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Burst","d":40,"dl":"40","c":["Grass"],"x":"Flip a coin. If heads, Pineco does 40 damage to itself and 10 damage to each Pok\u00e9mon on each player's Bench. (Don't apply Weakness"}],"f":"It likes to make its shell thicker by adding layers of tree bark. The additional weight doesn't bother it.","set":"neo2","r":"Common","img":"https://images.pokemontcg.io/neo2/61.png","w":"Fire \u00d72"},{"id":"neo2-2","n":"Forretress","hp":80,"t":["Metal"],"d":205,"s":"Stage 1","ef":"Pineco","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Grass","v":"-30"}],"a":[{"n":"Rapid Spin","d":30,"dl":"30","c":["Metal","Colorless","Colorless"],"x":"If your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with his or her Active Pok\u00e9mon, then, if you"}],"f":"Its entire body is shielded by a steel-hard shell. What lurks inside the armor is a total mystery.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/2.png","w":"Fire \u00d72"},{"id":"neo2-54","n":"Dunsparce","hp":30,"t":["Colorless"],"d":206,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Glare","d":10,"dl":"10","c":["Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"When spotted, this Pok\u00e9mon escapes backward by furiously boring into the ground with its tail.","set":"neo2","r":"Common","img":"https://images.pokemontcg.io/neo2/54.png","w":"Fighting \u00d72"},{"id":"neo1-59","n":"Gligar","hp":60,"t":["Fighting"],"d":207,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Poison Sting","d":10,"dl":"10","c":["Fighting"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."},{"n":"Slash","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""}],"f":"It flies straight at its target's face, then clamps down on the startled victim to inject poison.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/59.png","w":"Grass \u00d72"},{"id":"neo1-15","n":"Steelix","hp":110,"t":["Metal"],"d":208,"s":"Stage 1","ef":"Onix","rc":["Colorless","Colorless","Colorless","Colorless"],"rs":[{"t":"Grass","v":"-30"}],"a":[{"n":"Tackle","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Tail Crush","d":30,"dl":"30+","c":["Metal","Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 30 damage plus 20 more damage; if tails, this attack does 30 damage."}],"f":"Its body has been compressed deep under the ground. As a result, it is even harder than a diamond.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/15.png","w":"Fire \u00d72"},{"id":"neo1-74","n":"Snubbull","hp":50,"t":["Colorless"],"d":209,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Lick","d":10,"dl":"10","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Although it looks frightening, it is actually kind and affectionate. It is very popular.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/74.png","w":"Fighting \u00d72"},{"id":"neo1-37","n":"Granbull","hp":70,"t":["Colorless"],"d":210,"s":"Stage 1","ef":"Snubbull","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Tackle","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""},{"n":"Raging Charge","d":10,"dl":"10+","c":["Colorless","Colorless","Colorless"],"x":"This attack does 10 damage plus 10 more damage for each damage counter on Granbull. Then, Granbull does 20 damage to itself."}],"f":"It is actually timid and easily spooked. If attacked, it flails about to fend off its attacker.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/37.png","w":"Fighting \u00d72"},{"id":"neo3-49","n":"Qwilfish","hp":60,"t":["Water"],"d":211,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Poison Sting","d":10,"dl":"10","c":["Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."},{"n":"Needle Storm","d":20,"dl":"20\u00d7","c":["Colorless","Colorless"],"x":"Flip a coin until you get tails. This attack does 20 damage times the number of heads you get."}],"f":"To fire its poison spikes, it must inflate its body by drinking over 2.6 gallons of water all at once.","set":"neo3","r":"Common","img":"https://images.pokemontcg.io/neo3/49.png","w":"Lightning \u00d72"},{"id":"neo2-10","n":"Scizor","hp":80,"t":["Metal"],"d":212,"s":"Stage 1","ef":"Scyther","rc":["Colorless","Colorless"],"rs":[{"t":"Grass","v":"-30"}],"a":[{"n":"Double Claw","d":20,"dl":"20+","c":["Colorless","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 20 damage times the number of heads."}],"f":"It swings its eye patterned pincers up to scare its foes. This makes it look like it has three heads.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/10.png","w":"Fire \u00d72"},{"id":"neo1-72","n":"Shuckle","hp":50,"t":["Grass"],"d":213,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Wrap","d":20,"dl":"20","c":["Grass","Grass"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"The Berries it stores in its vaselike shell decompose and become a gooey liquid.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/72.png","w":"Fire \u00d72"},{"id":"neo1-6","n":"Heracross","hp":60,"t":["Grass"],"d":214,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Megahorn","d":60,"dl":"60","c":["Grass","Grass","Grass"],"x":"Flip a coin. If tails, this attack does nothing."}],"f":"This powerful Pok\u00e9mon thrusts its prized horn under its enemies' bellies, then lifts and throws them.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/6.png","w":"Fire \u00d72"},{"id":"neo1-25","n":"Sneasel","hp":60,"t":["Darkness"],"d":215,"s":"Basic","ef":"","rc":[],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Fury Swipes","d":10,"dl":"10\u00d7","c":["Colorless"],"x":"Flip 3 coins. This attack does 10 damage times the number of heads."},{"n":"Beat Up","d":20,"dl":"20\u00d7","c":["Darkness","Darkness"],"x":"Flip a coin for each of your Pok\u00e9mon in play (including this one). This attack does 20 damage times the number of heads."}],"f":"Its paws conceal sharp claws. If attacked, it suddenly extends the claws and startles its enemy.","set":"neo1","r":"Rare","img":"https://images.pokemontcg.io/neo1/25.png","w":""},{"id":"neo2-65","n":"Teddiursa","hp":40,"t":["Colorless"],"d":216,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Scratch","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"If it finds honey, its crescent mark glows. It always licks its paws because they are soaked with honey.","set":"neo2","r":"Common","img":"https://images.pokemontcg.io/neo2/65.png","w":"Fighting \u00d72"},{"id":"neo2-15","n":"Ursaring","hp":80,"t":["Colorless"],"d":217,"s":"Stage 1","ef":"Teddiursa","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Headpress","d":20,"dl":"20","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed. If tails, this attack does nothing (not even damage)."},{"n":"Double Lariat","d":40,"dl":"40\u00d7","c":["Colorless","Colorless","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 40 damage times the number of heads."}],"f":"Although it is a good climber, it prefers to snap trees with its forelegs and eat fallen berries.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/15.png","w":"Fighting \u00d72"},{"id":"neo3-53","n":"Slugma","hp":50,"t":["Fire"],"d":218,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Flare","d":10,"dl":"10","c":["Fire"],"x":""},{"n":"Magma Ring","d":20,"dl":"20","c":["Fire","Fire"],"x":"The Defending Pok\u00e9mon can't retreat during your opponent's next turn."}],"f":"It never sleeps. It has to keep moving because if it stopped, its magma body would cool and harden.","set":"neo3","r":"Common","img":"https://images.pokemontcg.io/neo3/53.png","w":"Water \u00d72"},{"id":"neo3-33","n":"Magcargo","hp":80,"t":["Fire"],"d":219,"s":"Stage 1","ef":"Slugma","rc":["Colorless","Colorless","Colorless"],"rs":[],"a":[{"n":"Lava Flow","d":40,"dl":"40+","c":["Fire","Fire","Fire"],"x":"You may discard any number of Fire Energy cards attached to Magcargo when you use this attack. If you do, this attack does 40 dama"}],"f":"The shell on its back is just skin that has cooled and hardened. It breaks easily with a slight touch.","set":"neo3","r":"Uncommon","img":"https://images.pokemontcg.io/neo3/33.png","w":"Water \u00d72"},{"id":"neo1-79","n":"Swinub","hp":40,"t":["Water"],"d":220,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Powder Snow","d":10,"dl":"10","c":["Water"],"x":"The Defending Pok\u00e9mon is now Asleep."}],"f":"It rubs its snout on the ground to find and dig up food. It sometimes discovers hot springs.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/79.png","w":"Grass \u00d72"},{"id":"neo1-44","n":"Piloswine","hp":80,"t":["Water"],"d":221,"s":"Stage 1","ef":"Swinub","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Freeze","d":10,"dl":"10","c":["Water","Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon can't attack. (Benching or evolving the Defending Pok\u00e9mon ends this effect.)"},{"n":"Blizzard","d":30,"dl":"30","c":["Water","Water","Water"],"x":"Flip a coin. If heads, this attack does 10 damage to each of your opponent's Benched Pok\u00e9mon; if tails, this attack does 10 damage"}],"f":"Because the long hair all over its body obscures its sight, it just keeps charging repeatedly.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/44.png","w":"Grass \u00d72"},{"id":"neo2-37","n":"Corsola","hp":50,"t":["Water"],"d":222,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Spike Cannon","d":30,"dl":"30\u00d7","c":["Fighting","Fighting"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."}],"f":"It continuously sheds and grows. The tip of its head is prized as a treasure because of its beauty.","set":"neo2","r":"Uncommon","img":"https://images.pokemontcg.io/neo2/37.png","w":"Grass \u00d72"},{"id":"neo4-80","n":"Remoraid","hp":40,"t":["Water"],"d":223,"s":"Basic","ef":"","rc":[],"rs":[],"a":[{"n":"Fury Strikes","d":10,"dl":"10\u00d7","c":["Water"],"x":"Flip 3 coins. This attack does 10 damage times the number of heads."}],"f":"It can shoot a burst of water from its mouth to propel itself backward at high speeds, allowing it to flee from surprised enemies.","set":"neo4","r":"Common","img":"https://images.pokemontcg.io/neo4/80.png","w":"Lightning \u00d72"},{"id":"neo3-34","n":"Octillery","hp":80,"t":["Water"],"d":224,"s":"Stage 1","ef":"Remoraid","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Constrict","d":10,"dl":"10","c":["Water"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."},{"n":"Octazooka","d":40,"dl":"40","c":["Water","Water","Water"],"x":"Flip a coin. If heads, whenever the Defending Pok\u00e9mon attacks, your opponent flips a coin. If tails, that attack does nothing. (Be"}],"f":"It traps enemies with its suction cupped tentacles then smashes them with its rockhard head.","set":"neo3","r":"Uncommon","img":"https://images.pokemontcg.io/neo3/34.png","w":"Lightning \u00d72"},{"id":"neo1-64","n":"Mantine","hp":60,"t":["Water"],"d":226,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Undulate","d":20,"dl":"20","c":["Water","Water"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Mantine."}],"f":"Swimming freely in open seas, it may fly out of the water and over the waves if it builds up enough speed.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/64.png","w":"Lightning \u00d72"},{"id":"neo1-13","n":"Skarmory","hp":60,"t":["Metal"],"d":227,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Grass","v":"-30"}],"a":[{"n":"Claw","d":20,"dl":"20","c":["Colorless"],"x":"Flip a coin. If tails, this attack does nothing."},{"n":"Steel Wing","d":30,"dl":"30","c":["Metal","Colorless","Colorless"],"x":"Flip a coin. If heads, all damage done by attacks to Skarmory during your opponent's next turn is reduced by 20 (after applying We"}],"f":"Its sturdy wings look heavy, but they are actually hollow and light, allowing it to fly freely in the sky.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/13.png","w":"Fire \u00d72"},{"id":"neo2-5","n":"Houndour","hp":50,"t":["Fire"],"d":228,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Smog","d":10,"dl":"10","c":["Fire"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Poisoned."},{"n":"Collect Fire","d":20,"dl":"20","c":["Fire","Fire"],"x":"If there are any Fire Energy cards in your discard pile, choose 1 of them and attach it to Houndour."}],"f":"To corner prey, they check each other's location using barks that only they can understand.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/5.png","w":"Water \u00d72"},{"id":"neo2-4","n":"Houndoom","hp":70,"t":["Darkness"],"d":229,"s":"Stage 1","ef":"Houndour","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Crunch","d":30,"dl":"30","c":["Darkness","Colorless","Colorless"],"x":"Until the end of your next turn, if an attack damages the Defending Pok\u00e9mon (after applying Weakness and Resistance), that attack "},{"n":"Flamethrower","d":50,"dl":"50","c":["Fire","Fire","Colorless"],"x":"Discard 1 Fire Energy card attached to Houndoom or this attack does nothing."}],"f":"Upon hearing its eerie howls, other Pok\u00e9mon get the shivers and head straight back to their nests.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/4.png","w":""},{"id":"neo1-8","n":"Kingdra","hp":90,"t":["Water"],"d":230,"s":"Stage 2","ef":"Seadra","rc":["Colorless","Colorless"],"rs":[],"a":[{"n":"Agility","d":30,"dl":"30","c":["Water","Water","Colorless"],"x":"Flip a coin. If heads, during your opponent's next turn, prevent all effects of attacks, including damage, done to Kingdra."},{"n":"Dragon Tornado","d":50,"dl":"50","c":["Water","Water","Water","Water"],"x":"If this attack doesn't Knock Out the Defending Pok\u00e9mon, and if there are any Pok\u00e9mon on your opponent's Bench, choose 1 of them an"}],"f":"It is said that it usually hides in underwater caves. It can create whirlpools by yawning.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/8.png","w":""},{"id":"neo1-43","n":"Phanpy","hp":40,"t":["Fighting"],"d":231,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Tackle","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"It swings its long snout around playfully, but, because it is so strong, that can be dangerous.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/43.png","w":"Grass \u00d72"},{"id":"neo1-21","n":"Donphan","hp":70,"t":["Fighting"],"d":232,"s":"Stage 1","ef":"Phanpy","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Flail","d":10,"dl":"10\u00d7","c":["Fighting"],"x":"Does 10 damage times the number of damage counters on Donphan."},{"n":"Rapid Spin","d":50,"dl":"50","c":["Fighting","Fighting","Fighting"],"x":"If your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with his or her Active Pok\u00e9mon, then, if you"}],"f":"It has sharp, hard tusks and a rugged hide. Its tackle is strong enough to knock down a house.","set":"neo1","r":"Rare","img":"https://images.pokemontcg.io/neo1/21.png","w":"Grass \u00d72"},{"id":"neo3-12","n":"Porygon2","hp":70,"t":["Colorless"],"d":233,"s":"Stage 1","ef":"Porygon","rc":["Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Delta Beam","d":20,"dl":"20","c":["Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, choose whether the Defending Pok\u00e9mon becomes Asleep, Confused, or Paralyzed."}],"f":"This upgraded version of Porygon is designed for space exploration. It can't fly, though.","set":"neo3","r":"Rare Holo","img":"https://images.pokemontcg.io/neo3/12.png","w":"Fighting \u00d72"},{"id":"neo1-76","n":"Stantler","hp":60,"t":["Colorless"],"d":234,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Stomp","d":20,"dl":"20+","c":["Colorless","Colorless"],"x":"Flip a coin. If heads, this attack does 20 damage plus 10 more damage; if tails, this attack does 20 damage."},{"n":"Mystifying Horns","d":20,"dl":"20","c":["Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Confused."}],"f":"The curved antlers subtly change the flow of air to create a strange space where reality is distorted.","set":"neo1","r":"Common","img":"https://images.pokemontcg.io/neo1/76.png","w":"Fighting \u00d72"},{"id":"neo2-66","n":"Tyrogue","hp":30,"t":["Fighting"],"d":236,"s":"Baby","ef":"","rc":[],"rs":[],"a":[{"n":"Smash Punch","d":30,"dl":"30","c":["Colorless"],"x":"Flip a coin. If tails, this attack does nothing."}],"f":"It is always bursting with energy. To make itself stronger, it keeps on fighting even if it loses.","set":"neo2","r":"Common","img":"https://images.pokemontcg.io/neo2/66.png","w":""},{"id":"neo2-3","n":"Hitmontop","hp":60,"t":["Fighting"],"d":237,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Triple Kick","d":30,"dl":"30\u00d7","c":["Fighting","Fighting","Fighting"],"x":"Flip 3 coins. This attack does 30 damage times the number of heads."}],"f":"If you become enchanted by its smooth, elegant, dancelike kicks, you may get drilled hard.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/3.png","w":"Psychic \u00d72"},{"id":"neo1-23","n":"Magby","hp":30,"t":["Fire"],"d":240,"s":"Baby","ef":"","rc":[],"rs":[],"a":[{"n":"Sputter","d":10,"dl":"10","c":["Colorless"],"x":"All Pok\u00e9mon Powers stop working until the end of your next turn."}],"f":"Each and every time it inhales and exhales, hot embers dribble out of its mouth and nostrils.","set":"neo1","r":"Rare","img":"https://images.pokemontcg.io/neo1/23.png","w":""},{"id":"neo1-41","n":"Miltank","hp":70,"t":["Colorless"],"d":241,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Body Slam","d":20,"dl":"20","c":["Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Its milk is packed with nutrition, making it the ultimate beverage for the sick or weary.","set":"neo1","r":"Uncommon","img":"https://images.pokemontcg.io/neo1/41.png","w":"Fighting \u00d72"},{"id":"neo3-2","n":"Blissey","hp":120,"t":["Colorless"],"d":242,"s":"Stage 1","ef":"Chansey","rc":["Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Body Slam","d":30,"dl":"30","c":["Colorless","Colorless","Colorless","Colorless"],"x":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Paralyzed."}],"f":"Anyone who takes even one bite of Blissey's egg becomes unfailingly caring and pleasant to everyone.","set":"neo3","r":"Rare Holo","img":"https://images.pokemontcg.io/neo3/2.png","w":"Fighting \u00d72"},{"id":"neo3-13","n":"Raikou","hp":80,"t":["Lightning"],"d":243,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Lightning Tackle","d":50,"dl":"50","c":["Lightning","Lightning","Lightning"],"x":"Flip a coin. If tails, Raikou does 20 damage to itself."}],"f":"The rain clouds it carries let it fire thunderbolts at will. They say that it descended with lightning.","set":"neo3","r":"Rare Holo","img":"https://images.pokemontcg.io/neo3/13.png","w":"Fighting \u00d72"},{"id":"neo3-6","n":"Entei","hp":80,"t":["Fire"],"d":244,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Searing Flames","d":60,"dl":"60","c":["Fire","Fire","Fire"],"x":"Discard 2 Fire Energy cards attached to Entei or this attack does nothing."}],"f":"Volcanoes erupt when it barks. Unable to restrain its extreme power, it races headlong around the land.","set":"neo3","r":"Rare Holo","img":"https://images.pokemontcg.io/neo3/6.png","w":"Water \u00d72"},{"id":"neo3-14","n":"Suicune","hp":70,"t":["Water"],"d":245,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Aurora Wave","d":30,"dl":"30","c":["Water","Water","Water"],"x":"Flip 2 coins. If both are heads, the Defending Pok\u00e9mon is now Paralyzed. If only 1 is heads, the Defending Pok\u00e9mon is now Asleep."}],"f":"Said to be the reincarnation of north winds, it can instantly purify filthy, murky water.","set":"neo3","r":"Rare Holo","img":"https://images.pokemontcg.io/neo3/14.png","w":"Lightning \u00d72"},{"id":"neo2-57","n":"Larvitar","hp":40,"t":["Fighting"],"d":246,"s":"Basic","ef":"","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Bite","d":10,"dl":"10","c":["Colorless"],"x":""}],"f":"It feeds on soil. After it has eaten a large mountain, it will fall asleep so it can grow.","set":"neo2","r":"Common","img":"https://images.pokemontcg.io/neo2/57.png","w":"Grass \u00d72"},{"id":"neo2-45","n":"Pupitar","hp":70,"t":["Fighting"],"d":247,"s":"Stage 1","ef":"Larvitar","rc":["Colorless"],"rs":[{"t":"Lightning","v":"-30"}],"a":[{"n":"Skull Bash","d":20,"dl":"20","c":["Colorless","Colorless"],"x":""}],"f":"Its shell is as hard as sheet rock, and it is also very strong. Its thrashing can topple a mountain.","set":"neo2","r":"Uncommon","img":"https://images.pokemontcg.io/neo2/45.png","w":"Grass \u00d72"},{"id":"neo2-12","n":"Tyranitar","hp":100,"t":["Darkness"],"d":248,"s":"Stage 2","ef":"Pupitar","rc":["Colorless","Colorless","Colorless"],"rs":[{"t":"Psychic","v":"-30"}],"a":[{"n":"Slam","d":30,"dl":"30\u00d7","c":["Colorless","Colorless","Colorless"],"x":"Flip 2 coins. This attack does 30 damage times the number of heads."},{"n":"Trample","d":50,"dl":"50","c":["Darkness","Darkness","Colorless","Colorless"],"x":"For each Benched Pok\u00e9mon in play (yours and your opponent's), flip a coin. If heads, this attack does 30 damage to that Pok\u00e9mon. ("}],"f":"Its body can't be harmed by any sort of attack, so it is very eager to make challenges against enemies.","set":"neo2","r":"Rare Holo","img":"https://images.pokemontcg.io/neo2/12.png","w":""},{"id":"neo1-9","n":"Lugia","hp":90,"t":["Colorless"],"d":249,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Elemental Blast","d":90,"dl":"90","c":["Fire","Water","Lightning"],"x":"Discard a Fire Energy card, a Water Energy card, and a Lightning Energy card attached to Lugia in order to use this attack."}],"f":"It is said that it quietly spends its time deep at the bottom of the sea, because its powers are too strong.","set":"neo1","r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/9.png","w":"Psychic \u00d72"},{"id":"neo3-7","n":"Ho-oh","hp":90,"t":["Fire"],"d":250,"s":"Basic","ef":"","rc":["Colorless","Colorless"],"rs":[{"t":"Fighting","v":"-30"}],"a":[{"n":"Dive Bomb","d":90,"dl":"90","c":["Fire","Fire","Fire","Fire","Fire"],"x":"Flip a coin. If tails, this attack does nothing."}],"f":"Legends claim this Pok\u00e9mon flies the world's skies continuously on its magnificent seven colored wings.","set":"neo3","r":"Rare Holo","img":"https://images.pokemontcg.io/neo3/7.png","w":"Water \u00d72"},{"id":"neo3-16","n":"Celebi","hp":50,"t":["Grass"],"d":251,"s":"Basic","ef":"","rc":["Colorless"],"rs":[],"a":[{"n":"Psychic Leaf","d":10,"dl":"10+","c":["Grass","Grass"],"x":"Flip a coin for each Energy attached to the Defending Pok\u00e9mon. This attack does 10 damage plus 10 more damage for each heads. Remo"}],"f":"When Celebi disappears deep in a forest, it is said to leave behind an egg it brought from the future.","set":"neo3","r":"Rare","img":"https://images.pokemontcg.io/neo3/16.png","w":"Fire \u00d72"}];
var SUPPORT = [{"id":"base1-70","n":"Clefairy Doll","sup":"Trainer","sub":[],"txt":"Play Clefairy Doll as if it were a Basic Pok\u00e9mon. While in play, Clefairy Doll counts as a Pok\u00e9mon (instead of a Trainer card). Clefairy Doll has no attacks, can't retreat, and can't be Asleep, Confused, Paralyzed, or Poisoned. If Clefairy Doll is Knocked Out, it doesn't count as a Knocked Out Pok\u00e9m","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/base1/70.png","isSup":0},{"id":"base1-71","n":"Computer Search","sup":"Trainer","sub":[],"txt":"Discard 2 of the other cards from your hand in order to search your deck for any card and put it into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":1,"label":"Search your deck (simplified: draw 1 card)"},"r":"Rare","img":"https://images.pokemontcg.io/base1/71.png","isSup":0},{"id":"base1-72","n":"Devolution Spray","sup":"Trainer","sub":[],"txt":"Choose 1 of your own Pok\u00e9mon in play and a Stage of Evolution. Discard all Evolution cards of that Stage or higher attached to that Pok\u00e9mon. That Pok\u00e9mon is no longer Asleep, Confused, Paralyzed, Poisoned, or anything else that might be the result of an attack (just as if you had evolved it).","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/base1/72.png","isSup":0},{"id":"base1-73","n":"Impostor Professor Oak","sup":"Trainer","sub":[],"txt":"Your opponent shuffles his or her hand into his or her deck, then draws 7 cards.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Rare","img":"https://images.pokemontcg.io/base1/73.png","isSup":0},{"id":"base1-74","n":"Item Finder","sup":"Trainer","sub":[],"txt":"Discard 2 of the other cards from your hand in order to put a Trainer card from your discard pile into your hand.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/base1/74.png","isSup":0},{"id":"base1-75","n":"Lass","sup":"Trainer","sub":[],"txt":"You and your opponent show each other your hands, then shuffle all the Trainer cards from your hands into your decks.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Rare","img":"https://images.pokemontcg.io/base1/75.png","isSup":0},{"id":"base1-76","n":"Pok\u00e9mon Breeder","sup":"Trainer","sub":[],"txt":"Put a Stage 2 Evolution card from your hand on the matching Basic Pok\u00e9mon. You can only play this card when you would be allowed to evolve that Pok\u00e9mon anyway.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/base1/76.png","isSup":0},{"id":"base1-77","n":"Pok\u00e9mon Trader","sup":"Trainer","sub":[],"txt":"Trade 1 of the Basic Pok\u00e9mon or Evolution cards in your hand for 1 of the Basic Pok\u00e9mon or Evolution cards from your deck. Show both cards to your opponent. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Rare","img":"https://images.pokemontcg.io/base1/77.png","isSup":0},{"id":"base1-78","n":"Scoop Up","sup":"Trainer","sub":[],"txt":"Choose 1 of your Pok\u00e9mon in play and return its Basic Pok\u00e9mon card to your hand. (Discard all cards attached to that card.)","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/base1/78.png","isSup":0},{"id":"base1-79","n":"Super Energy Removal","sup":"Trainer","sub":[],"txt":"Discard 1 Energy card attached to 1 of your Pok\u00e9mon in order to choose 1 of your opponent's Pok\u00e9mon and up to 2 Energy cards attached to it. Discard those Energy cards.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Rare","img":"https://images.pokemontcg.io/base1/79.png","isSup":0},{"id":"base1-80","n":"Defender","sup":"Trainer","sub":[],"txt":"Attach Defender to 1 of your Pok\u00e9mon. At the end of your opponent's next turn, discard Defender. Damage done to that Pok\u00e9mon by attacks is reduced by 20 (after applying Weakness and Resistance).","eff":{"kind":"shield","amount":20,"label":"Reduce the next damage your active takes by 20"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/80.png","isSup":0},{"id":"base1-81","n":"Energy Retrieval","sup":"Trainer","sub":[],"txt":"Trade 1 of the other cards in your hand for up to 2 basic Energy cards from your discard pile.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/81.png","isSup":0},{"id":"base1-82","n":"Full Heal","sup":"Trainer","sub":[],"txt":"Your Active Pok\u00e9mon is no longer Asleep, Confused, Paralyzed, or Poisoned.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/82.png","isSup":0},{"id":"base1-83","n":"Maintenance","sup":"Trainer","sub":[],"txt":"Shuffle 2 of the other cards from your hand into your deck in order to draw a card.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/83.png","isSup":0},{"id":"base1-84","n":"PlusPower","sup":"Trainer","sub":[],"txt":"Attach PlusPower to your Active Pok\u00e9mon. At the end of your turn, discard PlusPower. If this Pok\u00e9mon's attack does damage to the Defending Pok\u00e9mon (after applying Weakness and Resistance), the attack does 10 more damage to the Defending Pok\u00e9mon.","eff":{"kind":"boost","amount":10,"label":"Your next attack does +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/84.png","isSup":0},{"id":"base1-85","n":"Pok\u00e9mon Center","sup":"Trainer","sub":[],"txt":"Remove all damage counters from all of your own Pok\u00e9mon with damage counters on them, then discard all Energy cards attached to those Pok\u00e9mon.","eff":{"kind":"heal","amount":999,"label":"Fully heal your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/85.png","isSup":0},{"id":"base1-86","n":"Pok\u00e9mon Flute","sup":"Trainer","sub":[],"txt":"Choose 1 Basic Pok\u00e9mon card from your opponent's discard pile and put it onto his or her Bench. (You can't play Pok\u00e9mon Flute if your opponent's Bench is full.)","eff":{"kind":"revive","label":"Revive a fainted Pok\u00e9mon with half HP"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/86.png","isSup":0},{"id":"base1-87","n":"Pok\u00e9dex","sup":"Trainer","sub":[],"txt":"Look at up to 5 cards from the top of your deck and rearrange them as you like.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/87.png","isSup":0},{"id":"base1-88","n":"Professor Oak","sup":"Trainer","sub":[],"txt":"Discard your hand, then draw 7 cards.","eff":{"kind":"draw","amount":7,"label":"Draw 7 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/88.png","isSup":1},{"id":"base1-89","n":"Revive","sup":"Trainer","sub":[],"txt":"Put 1 Basic Pok\u00e9mon card from your discard pile onto your Bench. Put damage counters on that Pok\u00e9mon equal to half its HP (rounded down to the nearest 10). (You can't play Revive if your Bench is full.)","eff":{"kind":"revive","label":"Revive a fainted Pok\u00e9mon with half HP"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/89.png","isSup":0},{"id":"base1-90","n":"Super Potion","sup":"Trainer","sub":[],"txt":"Discard 1 Energy card attached to your own Pok\u00e9mon in order to remove up to 4 damage counters from that Pok\u00e9mon.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/90.png","isSup":0},{"id":"base1-91","n":"Bill","sup":"Trainer","sub":[],"txt":"Draw 2 cards.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Common","img":"https://images.pokemontcg.io/base1/91.png","isSup":1},{"id":"base1-92","n":"Energy Removal","sup":"Trainer","sub":[],"txt":"Choose 1 Energy card attached to 1 of your opponent's Pok\u00e9mon and discard it.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/base1/92.png","isSup":0},{"id":"base1-93","n":"Gust of Wind","sup":"Trainer","sub":[],"txt":"Choose 1 of your opponent's Benched Pok\u00e9mon and switch it with his or her Active Pok\u00e9mon.","eff":{"kind":"gust","label":"Force the Rival to switch their active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/base1/93.png","isSup":0},{"id":"base1-94","n":"Potion","sup":"Trainer","sub":[],"txt":"Remove up to 2 damage counters from 1 of your Pok\u00e9mon.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/base1/94.png","isSup":0},{"id":"base1-95","n":"Switch","sup":"Trainer","sub":[],"txt":"Switch 1 of your own Benched Pok\u00e9mon with your Active Pok\u00e9mon.","eff":{"kind":"switch","label":"Switch your active Pok\u00e9mon with one in hand"},"r":"Common","img":"https://images.pokemontcg.io/base1/95.png","isSup":0},{"id":"base1-96","n":"Double Colorless Energy","sup":"Energy","sub":["Special"],"txt":"Provides ColorlessColorless energy.\nDoesn't count as a basic Energy card.","eff":{"kind":"energy","amount":2,"label":"Attach: +2 Energy"},"r":"Uncommon","img":"https://images.pokemontcg.io/base1/96.png","isSup":0},{"id":"base1-97","n":"Fighting Energy","sup":"Energy","sub":["Basic"],"txt":"Provides 1 Colorless Energy.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"","img":"https://images.pokemontcg.io/base1/97.png","isSup":0},{"id":"base1-98","n":"Fire Energy","sup":"Energy","sub":["Basic"],"txt":"Provides 1 Colorless Energy.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"","img":"https://images.pokemontcg.io/base1/98.png","isSup":0},{"id":"base1-99","n":"Grass Energy","sup":"Energy","sub":["Basic"],"txt":"Provides 1 Colorless Energy.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"","img":"https://images.pokemontcg.io/base1/99.png","isSup":0},{"id":"base1-100","n":"Lightning Energy","sup":"Energy","sub":["Basic"],"txt":"Provides 1 Colorless Energy.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"","img":"https://images.pokemontcg.io/base1/100.png","isSup":0},{"id":"base1-101","n":"Psychic Energy","sup":"Energy","sub":["Basic"],"txt":"Provides 1 Colorless Energy.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"","img":"https://images.pokemontcg.io/base1/101.png","isSup":0},{"id":"base1-102","n":"Water Energy","sup":"Energy","sub":["Basic"],"txt":"Provides 1 Colorless Energy.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"","img":"https://images.pokemontcg.io/base1/102.png","isSup":0},{"id":"base2-64","n":"Pok\u00e9 Ball","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, you may search your deck for any Basic Pok\u00e9mon or Evolution card. Show that card to your opponent, then put it into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Common","img":"https://images.pokemontcg.io/base2/64.png","isSup":0},{"id":"base3-58","n":"Mr. Fuji","sup":"Trainer","sub":[],"txt":"Choose a Pok\u00e9mon on your Bench. Shuffle it and any cards attached to it into your deck.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/base3/58.png","isSup":0},{"id":"base3-59","n":"Energy Search","sup":"Trainer","sub":[],"txt":"Search your deck for a basic Energy card and put it into your hand. Shuffle your deck afterward.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/base3/59.png","isSup":0},{"id":"base3-60","n":"Gambler","sup":"Trainer","sub":[],"txt":"Shuffle your hand into your deck. Flip a coin. If heads, draw 8 cards. If tails, draw 1 card.","eff":{"kind":"draw","amount":8,"label":"Draw 8 cards"},"r":"Common","img":"https://images.pokemontcg.io/base3/60.png","isSup":0},{"id":"base3-61","n":"Recycle","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, put a card in your discard pile on top of your deck.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/base3/61.png","isSup":0},{"id":"base3-62","n":"Mysterious Fossil","sup":"Trainer","sub":[],"txt":"Play Mysterious Fossil as if it were a Basic Pok\u00e9mon. While in play, Mysterious Fossil counts as a Pok\u00e9mon (instead of a Trainer card). Mysterious Fossil has no attacks, can't retreat, and can't be Asleep, Confused, Paralyzed, or Poisoned. If Mysterious Fossil is Knocked Out, it doesn't count as a K","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/base3/62.png","isSup":0},{"id":"base4-102","n":"Imposter Professor Oak","sup":"Trainer","sub":[],"txt":"Your opponent shuffles his or her hand into his or her deck, then draws 7 cards.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Rare","img":"https://images.pokemontcg.io/base4/102.png","isSup":0},{"id":"base5-15","n":"Here Comes Team Rocket!","sup":"Trainer","sub":[],"txt":"Each player plays with his or her Prize cards face up for the rest of the game.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare Holo","img":"https://images.pokemontcg.io/base5/15.png","isSup":0},{"id":"base5-16","n":"Rocket's Sneak Attack","sup":"Trainer","sub":[],"txt":"Look at your opponent's hand. If he or she has any Trainer cards, choose 1 of them. Your opponent shuffles that card into his or her deck.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Rare Holo","img":"https://images.pokemontcg.io/base5/16.png","isSup":0},{"id":"base5-17","n":"Rainbow Energy","sup":"Energy","sub":["Special"],"txt":"Attach Rainbow Energy to 1 of your Pok\u00e9mon. While in play, Rainbow Energy counts as every type of basic Energy but only provides 1 Energy at a time. (Doesn't count as a basic Energy card when not in play.) When you attach this card from your hand to 1 of your Pok\u00e9mon, it does 10 damage to that Pok\u00e9m","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"Rare Holo","img":"https://images.pokemontcg.io/base5/17.png","isSup":0},{"id":"base5-73","n":"The Boss's Way","sup":"Trainer","sub":[],"txt":"Search your deck for an Evolution card with Dark in its name. Show it to your opponent and put it into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/base5/73.png","isSup":0},{"id":"base5-74","n":"Challenge!","sup":"Trainer","sub":[],"txt":"Ask your opponent if he or she accepts your challenge. If your opponent declines (or if both Benches are full), draw 2 cards. If your opponent accepts, each of you searches your decks for any number of Basic Pok\u00e9mon cards and puts them face down onto your Benches. (A player can't do this if his or h","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/base5/74.png","isSup":0},{"id":"base5-75","n":"Digger","sup":"Trainer","sub":["Rocket's Secret Machine"],"txt":"Flip a coin. If tails, do 10 damage to your Active Pok\u00e9mon. If heads, your opponent flips a coin. If tails, your opponent does 10 damage to his or her Active Pok\u00e9mon. If heads, you flip a coin. Keep doing this until a player gets tails.","eff":{"kind":"damage","amount":10,"label":"Do 10 damage to the Rival's active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/base5/75.png","isSup":0},{"id":"base5-76","n":"Imposter Oak's Revenge","sup":"Trainer","sub":[],"txt":"Discard a card from your hand in order to play this card. Your opponent shuffles his or her hand into his or her deck, then draws 4 cards.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/base5/76.png","isSup":0},{"id":"base5-77","n":"Nightly Garbage Run","sup":"Trainer","sub":["Rocket's Secret Machine"],"txt":"Choose up to 3 Basic Pok\u00e9mon cards, Evolution cards, and/or basic Energy cards from your discard pile. Show them to your opponent and shuffle them into your deck.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/base5/77.png","isSup":0},{"id":"base5-78","n":"Goop Gas Attack","sup":"Trainer","sub":[],"txt":"All Pok\u00e9mon Powers stop working until the end of your opponent's next turn.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/base5/78.png","isSup":0},{"id":"base5-79","n":"Sleep!","sup":"Trainer","sub":["Rocket's Secret Machine"],"txt":"Flip a coin. If heads, the Defending Pok\u00e9mon is now Asleep.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/base5/79.png","isSup":0},{"id":"base5-81","n":"Full Heal Energy","sup":"Energy","sub":["Special"],"txt":"If you play this card from your hand, the Pok\u00e9mon you attach it to is no longer Asleep, Confused, Paralyzed, or Poisoned. Full Heal Energy provides Colorless energy. (Doesn't count as a basic Energy card.)","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"Uncommon","img":"https://images.pokemontcg.io/base5/81.png","isSup":0},{"id":"base5-82","n":"Potion Energy","sup":"Energy","sub":["Special"],"txt":"If you play this card from your hand, remove 1 damage counter from the Pok\u00e9mon you attach it to, if it has any. Potion Energy provides Colorless energy. (Doesn't count as a basic Energy card.)","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"Uncommon","img":"https://images.pokemontcg.io/base5/82.png","isSup":0},{"id":"gym1-15","n":"Brock","sup":"Trainer","sub":[],"txt":"Remove 1 damage counter from each of your Pok\u00e9mon that has any damage counters on it.","eff":{"kind":"heal","amount":10,"label":"Heal 10 HP from your active Pok\u00e9mon"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym1/15.png","isSup":1},{"id":"gym1-16","n":"Erika","sup":"Trainer","sub":[],"txt":"You may draw up to 3 cards, then your opponent may draw up to 3 cards.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym1/16.png","isSup":1},{"id":"gym1-17","n":"Lt. Surge","sup":"Trainer","sub":[],"txt":"You can play this card only if you have at least 1 Basic Pok\u00e9mon card in your hand. Put a Basic Pok\u00e9mon card from your hand into play as your Active Pok\u00e9mon. Put your old Active Pok\u00e9mon onto your Bench. (You can't play this card if your Bench is full.)","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym1/17.png","isSup":1},{"id":"gym1-18","n":"Misty","sup":"Trainer","sub":[],"txt":"Discard 2 of the other cards in your hand in order to play this card. If this turn's attack does damage to the Defending Pok\u00e9mon (after applying Weakness and Resistance), and if the attacking Pok\u00e9mon has Misty in its name, the attack does 20 more damage to the Defending Pok\u00e9mon.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym1/18.png","isSup":1},{"id":"gym1-19","n":"The Rocket's Trap","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, choose up to 3 cards at random from your opponent's hand (don't look at them). Your opponent shuffles those cards into his or her deck.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym1/19.png","isSup":0},{"id":"gym1-97","n":"Blaine's Quiz #1","sup":"Trainer","sub":[],"txt":"Put a Basic Pok\u00e9mon or Evolution card from your hand face down in front of you and tell your opponent its name. Your opponent guesses the length of that Pok\u00e9mon. Flip the card over. If your opponent guessed right, he or she draws 2 cards. If your opponent guessed wrong, you draw 2 cards. Either way,","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Rare","img":"https://images.pokemontcg.io/gym1/97.png","isSup":0},{"id":"gym1-99","n":"Charity","sup":"Trainer","sub":[],"txt":"Attach Charity to your Active Pok\u00e9mon. Unless that Pok\u00e9mon gets Knocked Out, return Charity to your hand at the end of your turn. If that Pok\u00e9mon attacks and does damage to the Defending Pok\u00e9mon, you may reduce that damage by any amount (rounded to the nearest 10).","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/gym1/99.png","isSup":0},{"id":"gym1-103","n":"No Removal Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. A player must discard 2 cards from his or her hand in order to play an Energy Removal or Super Energy Removal card.","eff":{"kind":"stadium","sub":"energy","amount":1,"label":"Stadium: +1 extra Energy charge each turn"},"r":"Rare","img":"https://images.pokemontcg.io/gym1/103.png","isSup":0},{"id":"gym1-104","n":"The Rocket's Training Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Each player pays Colorless more to retreat his or her Active Pok\u00e9mon.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Rare","img":"https://images.pokemontcg.io/gym1/104.png","isSup":0},{"id":"gym1-105","n":"Blaine's Last Resort","sup":"Trainer","sub":[],"txt":"You can't play this card if you have any cards in your hand other than Blaine's Last Resort. Show your hand to your opponent, then draw 5 cards.","eff":{"kind":"draw","amount":5,"label":"Draw 5 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/105.png","isSup":0},{"id":"gym1-106","n":"Brock's Training Method","sup":"Trainer","sub":[],"txt":"Search your deck for a Basic Pok\u00e9mon or Evolution card with Brock in its name. Show that card to your opponent, then put it into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/106.png","isSup":0},{"id":"gym1-107","n":"Celadon City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. During each player's turn, that player may choose to discard an Energy card attached to 1 of his or her Pok\u00e9mon with Erika in its name. If that player does so, that Pok\u00e9mon is no longer Asleep, Confu","eff":{"kind":"stadium","sub":"energy","amount":1,"label":"Stadium: +1 extra Energy charge each turn"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/107.png","isSup":0},{"id":"gym1-108","n":"Cerulean City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Each player pays Colorless less to retreat his or her Pok\u00e9mon if it has Misty in its name.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/108.png","isSup":0},{"id":"gym1-109","n":"Erika's Maids","sup":"Trainer","sub":[],"txt":"Trade 2 of the other cards in your hand for up to 2 Basic Pok\u00e9mon and/or Evolution cards with Erika in their names from your deck. Show those cards to your opponent, then put them into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/109.png","isSup":0},{"id":"gym1-110","n":"Erika's Perfume","sup":"Trainer","sub":[],"txt":"Look at your opponent's hand. If he or she has any Basic Pok\u00e9mon cards there, you may put any number of them onto your opponent's Bench (as long as there's room).","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/110.png","isSup":0},{"id":"gym1-111","n":"Good Manners","sup":"Trainer","sub":[],"txt":"In order to play this card, you can't have any Basic Pok\u00e9mon cards in your hand. Show your hand to your opponent, then search your deck for a Basic Pok\u00e9mon card, show it to your opponent, and put it into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/111.png","isSup":0},{"id":"gym1-112","n":"Lt. Surge's Treaty","sup":"Trainer","sub":[],"txt":"Your opponent chooses 1 of the following: everyone chooses 1 of his or her own Prizes and put it into his or her hand, or you draw a card.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/112.png","isSup":0},{"id":"gym1-113","n":"Minion of Team Rocket","sup":"Trainer","sub":[],"txt":"Flip 2 coins. If both of them are heads, choose 1 of your opponent's Benched Pok\u00e9mon and return it and all cards attached to it to his or her hand. If 1 or both of them are tails, your turn ends immediately (you can't attack this turn).","eff":{"kind":"gust","label":"Force the Rival to switch their active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/113.png","isSup":0},{"id":"gym1-114","n":"Misty's Wrath","sup":"Trainer","sub":[],"txt":"Look at the top 7 cards of your deck. Choose 2 of those cards and put them into your hand. Discard the rest.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/114.png","isSup":0},{"id":"gym1-115","n":"Pewter City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Don't apply Resistance to any attacks made by Pok\u00e9mon with Brock in their names.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/115.png","isSup":0},{"id":"gym1-116","n":"Recall","sup":"Trainer","sub":[],"txt":"For your attack this turn, your Active Pok\u00e9mon can use any attack from its Basic Pok\u00e9mon card or any Evolution card attached to it. (You still have to pay for that attack's Energy cost.)","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/116.png","isSup":0},{"id":"gym1-117","n":"Sabrina's ESP","sup":"Trainer","sub":[],"txt":"Attach Sabrina's ESP to 1 of your Pok\u00e9mon with Sabrina in its name. At the end of your turn, discard Sabrina's ESP. If that Pok\u00e9mon uses and attack that involves flipping coins, Sabrina's ESP lets you re-flip those coins once. If you do, re-flip all the coins.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/117.png","isSup":0},{"id":"gym1-118","n":"Secret Mission","sup":"Trainer","sub":[],"txt":"Look at your opponent's hand. Then, you may discard as many other cards as you want from your hand and draw that many cards.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/118.png","isSup":0},{"id":"gym1-119","n":"Tickling Machine","sup":"Trainer","sub":["Rocket's Secret Machine"],"txt":"Flip a coin. If heads, your opponent sets aside all the cards in his or her hand face down. Nobody may look at those cards. At the end of your opponent's next turn, your opponent puts those cards back into his or her hand. If tails, your turn ends immediately (you can't attack this turn).","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/119.png","isSup":0},{"id":"gym1-120","n":"Vermilion City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Whenever a player attacks with a Pok\u00e9mon with Lt. Surge in its name, he or she may flip a coin. If heads, and if that Pok\u00e9mon's attack does damage to the Defending Pok\u00e9mon (after applying Weakness an","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym1/120.png","isSup":0},{"id":"gym1-121","n":"Blaine's Gamble","sup":"Trainer","sub":[],"txt":"Discard any number of other cards from your hand, then flip a coin. If heads, draw twice that many cards.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/gym1/121.png","isSup":0},{"id":"gym1-122","n":"Energy Flow","sup":"Trainer","sub":[],"txt":"For each of your Pok\u00e9mon, you may return any number of Energy cards attached to it to your hand.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/gym1/122.png","isSup":0},{"id":"gym1-123","n":"Misty's Duel","sup":"Trainer","sub":[],"txt":"You and your opponent play a game of Rock-Paper-Scissors. The winner shuffles his or her hand into his or her deck and draws a new hand of 5 cards. (If you don't know how to play Rock-Paper-Scissors, flip a coin to decide who's the winner.)","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Common","img":"https://images.pokemontcg.io/gym1/123.png","isSup":0},{"id":"gym1-124","n":"Narrow Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. No player may have more than 4 Pok\u00e9mon on his or her Bench. When this card is played, if a player has 5 Pok\u00e9mon on his or her Bench, that player chooses 1 of them and returns it and all cards attache","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Common","img":"https://images.pokemontcg.io/gym1/124.png","isSup":0},{"id":"gym1-125","n":"Sabrina's Gaze","sup":"Trainer","sub":[],"txt":"Each player shuffles his or her hand into his or her deck and draws a new hand of the same number of cards.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/gym1/125.png","isSup":0},{"id":"gym1-126","n":"Trash Exchange","sup":"Trainer","sub":[],"txt":"Count the number of cards in your discard pile and shuffle them into your deck. Then discard that many cards from the top of your deck.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/gym1/126.png","isSup":0},{"id":"gym2-17","n":"Blaine","sup":"Trainer","sub":[],"txt":"During this turn, instead of attaching your free Energy card, you may instead attach 2 Fire Energy cards to 1 of your Pok\u00e9mon with Blaine in its name. (Playing additional copies of this card this turn has no effect.)","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym2/17.png","isSup":1},{"id":"gym2-18","n":"Giovanni","sup":"Trainer","sub":[],"txt":"Choose 1 of your Pok\u00e9mon in play with Giovanni in its name. For the rest of your turn, you may evolve that Pok\u00e9mon even if you just played or evolved it this turn or if this is your first turn. This effect also applies to the Pok\u00e9mon it evolves into.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym2/18.png","isSup":1},{"id":"gym2-19","n":"Koga","sup":"Trainer","sub":[],"txt":"If an attack from a Pok\u00e9mon with Koga in its name does damage to a Defending Pok\u00e9mon this turn, that Pok\u00e9mon is then Poisoned.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym2/19.png","isSup":1},{"id":"gym2-20","n":"Sabrina","sup":"Trainer","sub":[],"txt":"Take all Energy cards attached to 1 of your Pok\u00e9mon with Sabrina in its name and attach them to another 1 of your Pok\u00e9mon with Sabrina in its name.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Rare Holo","img":"https://images.pokemontcg.io/gym2/20.png","isSup":1},{"id":"gym2-101","n":"Brock's Protection","sup":"Trainer","sub":[],"txt":"Attach Brock's Protection to 1 of your Pok\u00e9mon with Brock in its name. Energy cards attached to that Pok\u00e9mon can't be removed by your opponent's attacks or Trainer cards. (This doesn't stop the rest of the attack or Trainer card from working normally.)","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Rare","img":"https://images.pokemontcg.io/gym2/101.png","isSup":0},{"id":"gym2-102","n":"Chaos Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play after being played. Discard this card if another Stadium card comes into play. Whenever a player plays a Trainer card other than a Stadium card, he or she flips a coin. If heads, that player plays that card normally. If tails, the player can't play that card. If the card isn'","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Rare","img":"https://images.pokemontcg.io/gym2/102.png","isSup":0},{"id":"gym2-103","n":"Erika's Kindness","sup":"Trainer","sub":[],"txt":"Remove 2 damage counters from each Pok\u00e9mon (yours and your opponent's) with any damage counters on it. If a Pok\u00e9mon has just 1 damage counter, remove it.","eff":{"kind":"heal","amount":20,"label":"Heal 20 HP from your active Pok\u00e9mon"},"r":"Rare","img":"https://images.pokemontcg.io/gym2/103.png","isSup":0},{"id":"gym2-105","n":"Giovanni's Last Resort","sup":"Trainer","sub":[],"txt":"Remove all damage counters from 1 of your Pok\u00e9mon with Giovanni in its name. Then discard your hand.","eff":{"kind":"heal","amount":999,"label":"Fully heal your active Pok\u00e9mon"},"r":"Rare","img":"https://images.pokemontcg.io/gym2/105.png","isSup":0},{"id":"gym2-107","n":"Lt. Surge's Secret Plan","sup":"Trainer","sub":[],"txt":"Put 1 card from your hand face down onto your Bench. (You can't play this card if your Bench is full.) Treat that card as a Basic Pok\u00e9mon as long as it's face down. Flip the card if either player needs to know what it is in order to use an attack, a Pok\u00e9mon Power, or a Trainer card. Flip the card if","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/gym2/107.png","isSup":0},{"id":"gym2-108","n":"Misty's Wish","sup":"Trainer","sub":[],"txt":"Look at 1 of your Prize cards. Then, ask your opponent if you may switch that card with 1 of the cards in your hand. If your opponent accepts and if you have any other cards in your hand, switch those cards. If your opponent declines, return the Prize card face down and draw a card.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Rare","img":"https://images.pokemontcg.io/gym2/108.png","isSup":0},{"id":"gym2-109","n":"Resistance Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play after being played. Discard this card if another Stadium card comes into play. Each Pok\u00e9mon's Resistance is reduced by 20. (If a Pok\u00e9mon's Resistance is -30, it becomes -10.)","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Rare","img":"https://images.pokemontcg.io/gym2/109.png","isSup":0},{"id":"gym2-111","n":"Blaine's Quiz #2","sup":"Trainer","sub":[],"txt":"Put a card from your hand face down in front of you. Your opponent guesses whether it is an Energy card, a Trainer card, or a Pok\u00e9mon (Basic or Evolution) card. Flip the card over. If your opponent guessed right, he or she draws 2 cards. If your opponent guessed wrong, you draw 2 cards. Either way, ","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/111.png","isSup":0},{"id":"gym2-112","n":"Blaine's Quiz #3","sup":"Trainer","sub":[],"txt":"Put a Basic or Evolution card from your hand face down in front of you and tell your opponent the name of an attack of that card. Your opponent guesses the name of that card. Flip the card over. If your opponent guessed right, he or she draws 3 cards. If your opponent guessed wrong, you draw 3 cards","eff":{"kind":"draw","amount":3,"label":"Draw 3 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/112.png","isSup":0},{"id":"gym2-113","n":"Cinnabar City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play after being played. Discard this card if another Stadium card comes into play. Ignore Weakness when a Water Pok\u00e9mon does damage to a Pok\u00e9mon with Blaine in its name.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/113.png","isSup":0},{"id":"gym2-114","n":"Fuchsia City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play after being played. Discard this card if another Stadium card comes into play. Once during each player's turn (before attacking), that player may flip a coin. If heads, that player may shuffle 1 of his or her Pok\u00e9mon in play with Koga in its name and any cards attached to it ","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/114.png","isSup":0},{"id":"gym2-115","n":"Koga's Ninja Trick","sup":"Trainer","sub":[],"txt":"Attach Koga's Ninja Trick to your Active Pok\u00e9mon with Koga in its name. If this Pok\u00e9mon goes to your Bench, discard this card. When your opponent attacks, you may switch this Pok\u00e9mon with 1 of your Benched Pok\u00e9mon (before damage or other effects of attacks).","eff":{"kind":"gust","label":"Force the Rival to switch their active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/115.png","isSup":0},{"id":"gym2-116","n":"Master Ball","sup":"Trainer","sub":[],"txt":"Look at 7 cards from the top of your deck. You may choose a Basic Pok\u00e9mon or Evolution card from those cards, show it to your opponent, then put it into your hand. Shuffle the rest into your deck.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/116.png","isSup":0},{"id":"gym2-117","n":"Max Revive","sup":"Trainer","sub":[],"txt":"Discard 2 Energy cards from your hand in order to put 1 Basic Pok\u00e9mon from your discard pile onto your Bench. (You can't play Max Revive if your Bench is full.)","eff":{"kind":"revive","label":"Revive a fainted Pok\u00e9mon with half HP"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/117.png","isSup":0},{"id":"gym2-118","n":"Misty's Tears","sup":"Trainer","sub":[],"txt":"Discard 1 of the other cards in your hand in order to search your deck for up to 2 Water Energy cards. Show those cards to your opponent, then put them into your hand. Shuffle your deck afterward.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/118.png","isSup":0},{"id":"gym2-119","n":"Rocket's Minefield Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play after being played. Discard this card if another Stadium card comes into play. Whenever a player puts a Basic Pok\u00e9mon onto his or her Bench from his or her hand, he or she flips a coin. If tails, put damage counters on that Pok\u00e9mon.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/119.png","isSup":0},{"id":"gym2-120","n":"Rocket's Secret Experiment","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, search your deck for any card and put it into your hand. Shuffle your deck afterward. If tails, you can't play Trainer cards until the end of your next turn.","eff":{"kind":"draw","amount":1,"label":"Search your deck (simplified: draw 1 card)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/120.png","isSup":0},{"id":"gym2-121","n":"Sabrina's Psychic Control","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, choose a Trainer card in your opponent's discard pile that isn't put in play (like PlusPower or Mysterious Fossil). You may use that card as if it were in your hand, if you do everything required in order to play that card (like discarding cards). The card stays in your oppone","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/121.png","isSup":0},{"id":"gym2-122","n":"Saffron City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play after being played. Discard this card if another Stadium card comes into play. As often as each player like during his or her turn (before attacking), that player may return 1 basic Energy card attached to 1 of his or her Pok\u00e9mon with Sabrina in its name to his or her hand.","eff":{"kind":"stadium","sub":"energy","amount":1,"label":"Stadium: +1 extra Energy charge each turn"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/122.png","isSup":0},{"id":"gym2-123","n":"Viridian City Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play after being played. Discard this card if another Stadium card comes into play. Whenever a Pok\u00e9mon with Giovanni in its name evolves, its owner removes 2 damage counters from that Pok\u00e9mon (or 1 if it only has 1).","eff":{"kind":"stadium","sub":"heal","amount":10,"label":"Stadium: heal your active 10 HP each turn"},"r":"Uncommon","img":"https://images.pokemontcg.io/gym2/123.png","isSup":0},{"id":"gym2-124","n":"Fervor","sup":"Trainer","sub":[],"txt":"Show the top 3 cards of your deck to all players. Put any Fire Energy cards there into your hand and discard the rest.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/gym2/124.png","isSup":0},{"id":"gym2-125","n":"Transparent Walls","sup":"Trainer","sub":[],"txt":"Until the end of your opponent's next turn, prevent all damage from attacks done to your Benched Pok\u00e9mon. (Any other effects of attacks still happen.)","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/gym2/125.png","isSup":0},{"id":"gym2-126","n":"Warp Point","sup":"Trainer","sub":[],"txt":"If your opponent has any Benched Pok\u00e9mon, he or she chooses 1 of them and switches it with his or her Active Pok\u00e9mon, then, if you have any Benched Pok\u00e9mon, you switch 1 of them with your Active Pok\u00e9mon.","eff":{"kind":"switch","label":"Switch your active Pok\u00e9mon with one in hand"},"r":"Common","img":"https://images.pokemontcg.io/gym2/126.png","isSup":0},{"id":"neo1-19","n":"Metal Energy","sup":"Energy","sub":["Special"],"txt":"Damage done to the Pok\u00e9mon Metal Energy is attached to is reduced by 10 (after applying Weakness and Resistance). If the Pok\u00e9mon Metal Energy is attached to isn't Metal, whenever it damages a Pok\u00e9mon, reduce that damage by 10 (before applying Weakness and Resistance).\nMetal Energy provides Metal Ene","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"Rare Holo","img":"https://images.pokemontcg.io/neo1/19.png","isSup":0},{"id":"neo1-83","n":"Arcade Game","sup":"Trainer","sub":["Goldenrod Game Corner"],"txt":"Shuffle your deck, then reveal the top 3 cards of it. If at least 2 of those cards share the same name, put all the ones with that name into your hand and shuffle the rest into your deck. If none of them do, shuffle all 3 into your deck.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/83.png","isSup":0},{"id":"neo1-84","n":"Ecogym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Whenever an attack, Pok\u00e9mon Power, or Trainer card discards another player's non-Colorless Energy card from a Pok\u00e9mon, return that Energy card to its owner's hand. (Energy cards that are discarded wh","eff":{"kind":"stadium","sub":"energy","amount":1,"label":"Stadium: +1 extra Energy charge each turn"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/84.png","isSup":0},{"id":"neo1-85","n":"Energy Charge","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, shuffle up to 2 Energy cards from your discard pile into your deck.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/85.png","isSup":0},{"id":"neo1-86","n":"Focus Band","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach Focus Band to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. If the Pok\u00e9mon Focus Band is attached to would be Knocked Out by your opponent's attack, flip a coin. If heads, that Pok\u00e9mon is not Knocked Out and its remaining HP become 10 instead. Then, discard Focus Band.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/86.png","isSup":0},{"id":"neo1-87","n":"Mary","sup":"Trainer","sub":[],"txt":"Draw 2 cards. Then, shuffle 2 cards from your hand into your deck.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/87.png","isSup":1},{"id":"neo1-88","n":"Pok\u00e9Gear","sup":"Trainer","sub":[],"txt":"Look at the top 7 cards of your deck. If any of them are Trainer cards, you may show 1 of them to your opponent and put it into your hand. Shuffle your deck afterward. You can't play any more Trainer cards this turn.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/88.png","isSup":0},{"id":"neo1-89","n":"Super Energy Retrieval","sup":"Trainer","sub":[],"txt":"Trade 2 of the other cards in your hand for 4 basic Energy cards from your discard pile. If you have fewer than 4 basic Energy cards there, take all of them.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/89.png","isSup":0},{"id":"neo1-90","n":"Time Capsule","sup":"Trainer","sub":[],"txt":"Your opponent may choose 5 Basic Pok\u00e9mon, Evolution, and/or basic Energy cards in his or her discard pile. (If your opponent doesn't have that many, he or she chooses all or none of them.) If your opponent chooses any cards, he or she shuffles them into his or her deck. Either way, you may do the sa","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/90.png","isSup":0},{"id":"neo1-91","n":"Bill's Teleporter","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, draw 4 cards.","eff":{"kind":"draw","amount":4,"label":"Draw 4 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/91.png","isSup":0},{"id":"neo1-92","n":"Card-Flip Game","sup":"Trainer","sub":["Goldenrod Game Corner"],"txt":"Choose 1 of your opponent's face-down Prizes. Guess whether it is an Energy card, a Trainer card, or a Pok\u00e9mon (Basic or Evolution) card. Flip the card face up (and leave it face up). If you guessed right, draw 2 cards.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/92.png","isSup":0},{"id":"neo1-93","n":"Gold Berry","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach Gold Berry to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. At any time between turns, if there are at least 4 damage counters on the Pok\u00e9mon Gold Berry is attached to, you may remove 4 of them and discard Gold Berry. At the start of each turn, if there are at least 4 dam","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/93.png","isSup":0},{"id":"neo1-94","n":"Miracle Berry","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach Miracle Berry to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. At any time between turns, if the Pok\u00e9mon Miracle Berry is attached to is Asleep, Confused, Paralyzed, or Poisoned, you may remove all those effects from that Pok\u00e9mon and discard Miracle Berry. At the start of","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/94.png","isSup":0},{"id":"neo1-95","n":"New Pok\u00e9dex","sup":"Trainer","sub":[],"txt":"Shuffle your deck. Then, look at up to 5 cards from the top of your deck and rearrange them as you like.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/95.png","isSup":0},{"id":"neo1-96","n":"Professor Elm","sup":"Trainer","sub":[],"txt":"Shuffle your hand into your deck. Then, draw 7 cards. You can't play any more Trainer cards this turn.","eff":{"kind":"draw","amount":7,"label":"Draw 7 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/96.png","isSup":1},{"id":"neo1-97","n":"Sprout Tower","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. All damage done by Colorless Pok\u00e9mon's attacks is reduced by 30 (after applying Weakness and Resistance).","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/97.png","isSup":0},{"id":"neo1-98","n":"Super Scoop Up","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, return 1 of your Pok\u00e9mon and all cards attached to it to your hand.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo1/98.png","isSup":0},{"id":"neo1-99","n":"Berry","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach Berry to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. At any time between turns, if there are at least 2 damage counters on the Pok\u00e9mon Berry is attached to, you may remove 2 of them and discard Berry. At the start of each turn, if there are at least 2 damage counters on","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Common","img":"https://images.pokemontcg.io/neo1/99.png","isSup":0},{"id":"neo1-100","n":"Double Gust","sup":"Trainer","sub":[],"txt":"If you have any Benched Pok\u00e9mon, your opponent chooses 1 of them and switches it with your Active Pok\u00e9mon. Then, if your opponent has any Benched Pok\u00e9mon, choose 1 of them and switch it with his or her Active Pok\u00e9mon.","eff":{"kind":"gust","label":"Force the Rival to switch their active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/neo1/100.png","isSup":0},{"id":"neo1-101","n":"Moo-Moo Milk","sup":"Trainer","sub":[],"txt":"Choose 1 of your Pok\u00e9mon. Flip 2 coins. Remove 2 damage counters times the number of heads from that Pok\u00e9mon. If the Pok\u00e9mon has fewer damage counters than that, remove all of them.","eff":{"kind":"heal","amount":20,"label":"Heal 20 HP from your active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/neo1/101.png","isSup":0},{"id":"neo1-102","n":"Pok\u00e9mon March","sup":"Trainer","sub":[],"txt":"Your opponent may search his or her deck for 1 Basic Pok\u00e9mon card and put it onto his or her Bench. Then, you may search your deck for 1 Basic Pok\u00e9mon card and put it onto your Bench. Then, each player shuffles his or her deck. (A player can't do any of this if his or her Bench is full.)","eff":{"kind":"draw","amount":1,"label":"Search your deck (simplified: draw 1 card)"},"r":"Common","img":"https://images.pokemontcg.io/neo1/102.png","isSup":0},{"id":"neo1-103","n":"Super Rod","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, put an Evolution card from your discard pile, if any, into your hand. If tails, put a Basic Pok\u00e9mon card from your discard pile, if any, into your hand.","eff":{"kind":"revive","label":"Revive a fainted Pok\u00e9mon with half HP"},"r":"Common","img":"https://images.pokemontcg.io/neo1/103.png","isSup":0},{"id":"neo1-104","n":"Darkness Energy","sup":"Energy","sub":["Special"],"txt":"If the Pok\u00e9mon Darkness Energy is attached to damages the Defending Pok\u00e9mon (after applying Weakness and Resistance), the attack does 10 more damage to the Defending Pok\u00e9mon. At the end of every turn, put 1 damage counter on the Pok\u00e9mon Darkness Energy is attached to, unless it's Darkness or has Dar","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/104.png","isSup":0},{"id":"neo1-105","n":"Recycle Energy","sup":"Energy","sub":["Special"],"txt":"Recycle Energy provides Colorless Energy. (Doesn't count as a basic Energy card.) If this card is put into your discard pile from play, return it to your hand.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"Rare","img":"https://images.pokemontcg.io/neo1/105.png","isSup":0},{"id":"neo2-72","n":"Fossil Egg","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, search your deck for a card that evolves from Mysterious Fossil and put it onto your Bench or put a card that evolves from Mysterious Fossil from your hand onto your Bench. Either way, treat the new card as a Basic Pok\u00e9mon. If you searched your deck, shuffle it. (You can't pla","eff":{"kind":"draw","amount":1,"label":"Search your deck (simplified: draw 1 card)"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo2/72.png","isSup":0},{"id":"neo2-73","n":"Hyper Devolution Spray","sup":"Trainer","sub":[],"txt":"Choose 1 of your evolved Pok\u00e9mon. Take the highest Stage Evolution card from that Pok\u00e9mon and put it into your hand. (You can't evolve a Pok\u00e9mon the turn you devolve it.)","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo2/73.png","isSup":0},{"id":"neo2-74","n":"Ruin Wall","sup":"Trainer","sub":[],"txt":"Search your deck for a card with Unown in its name and put it onto your Bench. Shuffle your deck afterward. (You can't play this card if your Bench is full.)","eff":{"kind":"draw","amount":1,"label":"Search your deck (simplified: draw 1 card)"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo2/74.png","isSup":0},{"id":"neo2-75","n":"Energy Ark","sup":"Trainer","sub":[],"txt":"Flip 2 coins. For each heads, search your deck for a Basic Energy card. Show that card to your opponent, then put it into your hand. Shuffle your deck afterward.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/neo2/75.png","isSup":0},{"id":"neo3-60","n":"Balloon Berry","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach Balloon Berry to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. When the Pok\u00e9mon Balloon Berry is attached to retreats, discard Balloon Berry instead of discarding Energy cards.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo3/60.png","isSup":0},{"id":"neo3-61","n":"Healing Field","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Once during each player's turn, he or she may flip a coin. If heads, that player removes 2 damage counters from his or her Active Pok\u00e9mon (1 if it only has 1).","eff":{"kind":"stadium","sub":"heal","amount":10,"label":"Stadium: heal your active 10 HP each turn"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo3/61.png","isSup":0},{"id":"neo3-62","n":"Pok\u00e9mon Breeder Fields","sup":"Trainer","sub":[],"txt":"Flip a coin for 1 or 2 of your non-Baby Pok\u00e9mon that can evolve. For each heads, search your deck for a later-Stage card that matches that Pok\u00e9mon. Then put that card into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":1,"label":"Search your deck (simplified: draw 1 card)"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo3/62.png","isSup":0},{"id":"neo3-63","n":"Rocket's Hideout","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Each Pok\u00e9mon in play with Dark in its name (even your opponent's) gets +20 HP.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo3/63.png","isSup":0},{"id":"neo3-64","n":"Old Rod","sup":"Trainer","sub":[],"txt":"Flip 2 coins. If both are heads, put a Baby Pok\u00e9mon, Basic Pok\u00e9mon, or Evolution card from your discard pile into your hand. If both are tails, put a Trainer card from your discard pile into your hand.","eff":{"kind":"revive","label":"Revive a fainted Pok\u00e9mon with half HP"},"r":"Common","img":"https://images.pokemontcg.io/neo3/64.png","isSup":0},{"id":"neo4-16","n":"Miracle Energy","sup":"Energy","sub":["Special"],"txt":"You can't have more than 1 Miracle Energy in your deck. Attach Miracle Energy to 1 of your Shining or Light Pok\u00e9mon. At the end of your turn, discard Miracle Energy.\nWhile in play, Miracle Energy counts as every type of Energy but provides only 2 Energy at a time.","eff":{"kind":"energy","amount":1,"label":"Attach: +1 Energy"},"r":"Rare Holo","img":"https://images.pokemontcg.io/neo4/16.png","isSup":0},{"id":"neo4-92","n":"Broken Ground Gym","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Each player pays Colorless more to retreat a Baby Pok\u00e9mon or Basic Pok\u00e9mon.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Rare","img":"https://images.pokemontcg.io/neo4/92.png","isSup":0},{"id":"neo4-93","n":"EXP.ALL","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach EXP.ALL to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. During your opponent's turn, if your Active Pok\u00e9mon would be Knocked Out by your opponent's attack, you may take 1 of the basic Energy cards attached to your Active Pok\u00e9mon and attach it to the Pok\u00e9mon with EXP.ALL ","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Rare","img":"https://images.pokemontcg.io/neo4/93.png","isSup":0},{"id":"neo4-94","n":"Impostor Professor Oak's Invention","sup":"Trainer","sub":[],"txt":"Look at your opponent's Prize cards. You may have your opponent shuffle them into his or her deck. If you do, your opponent takes that many cards from the top of his or her deck and sets them aside as his or her new Prize cards (without looking at them).","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Rare","img":"https://images.pokemontcg.io/neo4/94.png","isSup":0},{"id":"neo4-95","n":"Radio Tower","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Once during each player's turn (before attacking), that player may look at the top 2 cards of his or her deck and put them back in the same order.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Rare","img":"https://images.pokemontcg.io/neo4/95.png","isSup":0},{"id":"neo4-96","n":"Thought Wave Machine","sup":"Trainer","sub":["Rocket's Secret Machine"],"txt":"Flip a coin until you get tails. For each heads, return an Energy card attached to your opponent's Active Pok\u00e9mon to your opponent's hand. If the Pok\u00e9mon has fewer attached Energy cards than that, return all of them to your opponent's hand. Your turn is over now (you don't get to attack).","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Rare","img":"https://images.pokemontcg.io/neo4/96.png","isSup":0},{"id":"neo4-97","n":"Counterattack Claws","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach Counterattack Claws to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. During your opponent's turn, if the Pok\u00e9mon Counterattack Claws is attached to is your Active Pok\u00e9mon and an opponent's attack damages it (even if it is Knocked Out), flip a coin. If heads, put 2 damage ","eff":{"kind":"damage","amount":20,"label":"Put 20 damage on the Rival's active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo4/97.png","isSup":0},{"id":"neo4-98","n":"Energy Amplifier","sup":"Trainer","sub":[],"txt":"Choose an Energy card in your hand, show it to your opponent, and shuffle it into your deck. Then flip a coin. If heads, search your deck for up to 3 basic Energy cards. Show them to your opponent, and put them into your hand. Shuffle your deck afterward.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo4/98.png","isSup":0},{"id":"neo4-99","n":"Energy Stadium","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Once during each player's turn (before attacking), that player may flip a coin. If heads, that player puts a basic Energy card from his or her discard pile into his or her hand.","eff":{"kind":"stadium","sub":"energy","amount":1,"label":"Stadium: +1 extra Energy charge each turn"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo4/99.png","isSup":0},{"id":"neo4-100","n":"Lucky Stadium","sup":"Trainer","sub":["Stadium"],"txt":"This card stays in play when you play it. Discard this card if another Stadium card comes into play. Once during each player's turn (before attacking), that player may flip a coin. If heads, that player draws a card.","eff":{"kind":"stadium","sub":"boost","amount":10,"label":"Stadium: your attacks do +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo4/100.png","isSup":0},{"id":"neo4-101","n":"Magnifier","sup":"Trainer","sub":[],"txt":"Attach Magnifier to 1 of your Pok\u00e9mon. At the end of your turn, discard Magnifier. If the Pok\u00e9mon Magnifier is attached to attacks, don't apply Resistance for that attack.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo4/101.png","isSup":0},{"id":"neo4-102","n":"Pok\u00e9mon Personality Test","sup":"Trainer","sub":[],"txt":"Put an Evolution card from your hand face down in front of you. Your opponent guesses whether it is a Pok\u00e9mon card with Light in its name, a Pok\u00e9mon card with Dark in its name, or neither one. Flip the card over. If your opponent guessed right, he or she draws 3 cards. If your opponent guessed wrong","eff":{"kind":"draw","amount":3,"label":"Draw 3 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo4/102.png","isSup":0},{"id":"neo4-103","n":"Team Rocket's Evil Deeds","sup":"Trainer","sub":[],"txt":"Look at your opponent's hand and choose a card there. Your opponent shuffles that card into his or her deck. Then, your opponent may draw up to 2 cards.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/neo4/103.png","isSup":0},{"id":"neo4-104","n":"Heal Powder","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, your Active Pok\u00e9mon is no longer Asleep, Confused, Paralyzed, or Poisoned and remove 2 damage counters from it. If your Active Pok\u00e9mon has fewer damage counters than that, remove all of them.","eff":{"kind":"heal","amount":20,"label":"Heal 20 HP from your active Pok\u00e9mon"},"r":"Common","img":"https://images.pokemontcg.io/neo4/104.png","isSup":0},{"id":"neo4-105","n":"Mail from Bill","sup":"Trainer","sub":[],"txt":"You can't play this card if you have 5 or more cards in your hand (including this one). Draw cards until you have exactly 4 cards in your hand.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Common","img":"https://images.pokemontcg.io/neo4/105.png","isSup":0},{"id":"ecard1-137","n":"Bill's Maintenance","sup":"Trainer","sub":["Supporter"],"txt":"You can play only one Supporter card each turn. When you play this card, put it next to your Active Pok\u00e9mon. When your turn ends, discard this card. If you have any cards in your hand, shuffle 1 of them into your deck, then draw 3 cards.","eff":{"kind":"draw","amount":3,"label":"Draw 3 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/137.png","isSup":1},{"id":"ecard1-138","n":"Copycat","sup":"Trainer","sub":["Supporter"],"txt":"You can play only one Supporter card each turn. When you play this card, put it next to your Active Pok\u00e9mon. When your turn ends, discard this card. Shuffle your hand into your deck. Then, count the number of cards in your opponent's hand and draw that many cards.","eff":{"kind":"draw","amount":3,"label":"Shuffle hand in and draw fresh cards (simplified: draw 3)"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/138.png","isSup":1},{"id":"ecard1-139","n":"Dual Ball","sup":"Trainer","sub":[],"txt":"Flip 2 coins. For each heads, search your deck for a Basic Pok\u00e9mon card other than a Baby Pok\u00e9mon card, show it to your opponent, and put it into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/139.png","isSup":0},{"id":"ecard1-140","n":"Energy Removal 2","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, choose 1 Energy card attached to 1 of your opponent's Pok\u00e9mon and discard it.","eff":{"kind":"charge","amount":2,"label":"Charge +2 Energy on your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/140.png","isSup":0},{"id":"ecard1-141","n":"Energy Restore","sup":"Trainer","sub":[],"txt":"Flip 3 coins. For each heads, put a Basic Energy card from your discard pile into your hand. If you don't have that many basic Energy cards in your discard pile, put all of them into your hand.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/141.png","isSup":0},{"id":"ecard1-142","n":"Mary's Impulse","sup":"Trainer","sub":["Supporter"],"txt":"You can play only one Supporter card each turn. When you play this card, put it next to your Active Pok\u00e9mon. When your turn ends, discard this card. Flip a coin until you get tails. For each heads, draw 2 cards.","eff":{"kind":"draw","amount":2,"label":"Draw 2 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/142.png","isSup":1},{"id":"ecard1-144","n":"Multi Technical Machine 01","sup":"Trainer","sub":["Technical Machine"],"txt":"Attach this card to 1 of your Pok\u00e9mon in play. That Pok\u00e9mon may use this card's attack instead of its own. At the end of your turn, discard Multi Technical Machine 01.","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/144.png","isSup":0},{"id":"ecard1-145","n":"Pok\u00e9mon Nurse","sup":"Trainer","sub":["Supporter"],"txt":"You can play only one Supporter card each turn. When you play this card, put it next to your Active Pok\u00e9mon. When your turn ends, discard this card. Remove all damage counters from 1 of your Pok\u00e9mon. Then discard all Energy cards attached to it, if any.","eff":{"kind":"heal","amount":999,"label":"Fully heal your active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/145.png","isSup":1},{"id":"ecard1-146","n":"Pok\u00e9mon Reversal","sup":"Trainer","sub":[],"txt":"Choose 1 of your opponent's Benched Pok\u00e9mon. Flip a coin. If heads, switch that Pok\u00e9mon with the Defending Pok\u00e9mon.","eff":{"kind":"gust","label":"Force the Rival to switch their active Pok\u00e9mon"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/146.png","isSup":0},{"id":"ecard1-147","n":"Power Charge","sup":"Trainer","sub":[],"txt":"Flip a coin. If heads, shuffle 2 Energy cards from your discard pile into your deck (1 if you have only 1).","eff":{"kind":"draw","amount":1,"label":"Draw 1 card"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/147.png","isSup":0},{"id":"ecard1-148","n":"Professor Elm's Training Method","sup":"Trainer","sub":["Supporter"],"txt":"You can play only one Supporter card each turn. When you play this card, put it next to your Active Pok\u00e9mon. When your turn ends, discard this card. Search your deck for an Evolution card, show it to your opponent, and put it into your hand. Shuffle your deck afterward.","eff":{"kind":"draw","amount":2,"label":"Disrupt the Rival (simplified: draw 2 cards)"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/148.png","isSup":1},{"id":"ecard1-149","n":"Professor Oak's Research","sup":"Trainer","sub":["Supporter"],"txt":"You can play only one Supporter card each turn. When you play this card, put it next to your Active Pok\u00e9mon. When your turn ends, discard this card. Shuffle your hand into your deck, then draw 5 cards.","eff":{"kind":"draw","amount":5,"label":"Draw 5 cards"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/149.png","isSup":1},{"id":"ecard1-150","n":"Strength Charm","sup":"Trainer","sub":["Pok\u00e9mon Tool"],"txt":"Attach Strength Charm to 1 of your Pok\u00e9mon that doesn't have a Pok\u00e9mon Tool attached to it. Whenever an attack from the Pok\u00e9mon that Strength Charm is attached to does damage (after applying Weakness and Resistance), the attack does 10 more damage. At the end of your turn in which this happens, disc","eff":{"kind":"boost","amount":10,"label":"Your next attack does +10 damage"},"r":"Uncommon","img":"https://images.pokemontcg.io/ecard1/150.png","isSup":0}];
var TYPE_COLORS = {Grass:"#78C850",Fire:"#F08030",Water:"#6890F0",Lightning:"#F8D030",Psychic:"#F85888",Fighting:"#C03028",Darkness:"#705848",Metal:"#B8B8D0",Colorless:"#A8A878",Dragon:"#7038F8",Fairy:"#EE99AC"};
var CARD_BG = {Grass:"linear-gradient(160deg,#cdeeb0,#8fd16a)",Fire:"linear-gradient(160deg,#ffd9ad,#f59a56)",Water:"linear-gradient(160deg,#c2dcff,#74a7f2)",Lightning:"linear-gradient(160deg,#fff3ae,#f5cf4a)",Psychic:"linear-gradient(160deg,#ffd1e3,#f285b0)",Fighting:"linear-gradient(160deg,#f3c1a5,#d97b52)",Darkness:"linear-gradient(160deg,#cbb7a6,#8a6f5c)",Metal:"linear-gradient(160deg,#e6e6f2,#a9a9c9)",Colorless:"linear-gradient(160deg,#f2ecd8,#cfc39d)",Dragon:"linear-gradient(160deg,#d3c2ff,#9270f5)",Fairy:"linear-gradient(160deg,#ffe0ec,#f2a7c3)"};
var TRAINER_BG = "linear-gradient(160deg,#dbe9fb,#a9c8ef)", SUPPORTER_BG = "linear-gradient(160deg,#ffe3c2,#f7b26a)", STADIUM_BG = "linear-gradient(160deg,#dcf5c8,#9ed67e)", TOOL_BG = "linear-gradient(160deg,#e8e2f5,#c0aee8)";
var SD_SPRITES=(typeof spriteMap!=="undefined"&&spriteMap)||{};
function spriteURL(d){return SD_SPRITES[d]||("https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/"+d+".png");}
function spriteFallback(img,d){img.onerror=function(){img.onerror=null;img.style.visibility="hidden";};}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function costDots(cost){if(!cost||!cost.length)return "";var h='<span class="cost">';for(var i=0;i<cost.length;i++){h+='<span class="cdot" title="'+esc(cost[i])+'" style="background:'+(TYPE_COLORS[cost[i]]||"#ccc")+'"></span>';}return h+"</span>";}
function speakerSVG(){return '<svg viewBox="0 0 24 24" fill="none" stroke="#2e2438" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="#2e2438" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>';}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function cloneCard(c){var o={},k;for(k in c)o[k]=c[k];o._uid=Math.random().toString(36).slice(2);return o;}
function isPokemon(c){return !!c.hp;}
function isBasic(c){return isPokemon(c)&&c.s==="Basic";}
function catOf(c){
  if(isPokemon(c))return "Pokémon";
  if(c.sup==="Energy")return "Energy";
  if(c.sub.indexOf("Stadium")>=0)return "Stadium";
  if(c.sub.indexOf("Pokémon Tool")>=0)return "Pokémon Tool";
  if(c.isSup)return "Supporter";
  return "Item";
}
function supBG(c){var cat=catOf(c);if(cat==="Energy"){var t=energyProvides(c)[0];return CARD_BG[t]||CARD_BG.Colorless;}if(cat==="Stadium")return STADIUM_BG;if(cat==="Supporter")return SUPPORTER_BG;if(cat==="Pokémon Tool")return TOOL_BG;return TRAINER_BG;}
function energyProvides(c){
  if(c.n==="Double Colorless Energy")return ["Colorless","Colorless"];
  if(c.sub.indexOf("Basic")>=0){var t=c.n.replace(" Energy","");return [t];}
  if(/rainbow/i.test(c.n))return ["Any"];
  return ["Colorless"];
}
/* ---------- speech ---------- */
var readOnTap=false;
function pokemonSpeech(c){
  var t=c.n+". "+(c.t.join(" and ")||"Colorless")+" type. "+c.hp+" HP. "+(c.s||"")+" Pokémon. Card "+c.id+", "+(c.r||"")+". ";
  if(c.ef)t+="Evolves from "+c.ef+". ";
  t+="Attacks: ";
  for(var i=0;i<c.a.length;i++){var a=c.a[i];t+=a.n+", costs "+costSpeech(a.c)+", "+a.d+" damage"+(a.x?". "+a.x:"")+"  ";}
  if(c.rc&&c.rc.length)t+="Retreat cost: "+costSpeech(c.rc)+". ";else t+="Retreat cost: free. ";
  if(c.w)t+="Weakness: "+c.w+". ";
  if(c.rs&&c.rs.length)t+="Resistance: "+c.rs.map(function(r){return r.t+" "+r.v;}).join(", ")+". ";
  if(c.f)t+=c.f;
  return t;
}
function supportSpeech(c){
  var t=c.n+". "+catOf(c)+" card. Card "+c.id+", "+(c.r||"")+". ";
  if(c.txt)t+="Card text: "+c.txt+" ";
  t+="In this game it does: "+c.eff.label+".";
  return t;
}
function cardSpeech(c){return isPokemon(c)?pokemonSpeech(c):supportSpeech(c);}
/* Energy costs are spoken in short counted form: count per type,
   count + type name, comma separated — "3 colorless", "2 grass, 1 colorless". */
function costSpeech(cost){
  if(!cost||!cost.length)return "no Energy";
  var counts={},order=[];
  for(var i=0;i<cost.length;i++){var t=cost[i];if(!(t in counts)){counts[t]=0;order.push(t);}counts[t]++;}
  return order.map(function(t){return counts[t]+" "+t.toLowerCase();}).join(", ");
}
/* Read-aloud toggle state: starting a read remembers which card is being
   read; asking for the SAME card again stops the talking instead of
   restarting it. Asking for a different card cancels the old read first
   (speak() always cancels before speaking). */
var speakSeq=0,activeSpeakKey=null;
function speak(text,key){
  if(!("speechSynthesis" in window)){addLog("This browser doesn't have text-to-speech, sorry!");return;}
  window.speechSynthesis.cancel();
  var mySeq=++speakSeq;activeSpeakKey=key||null;
  var u=new SpeechSynthesisUtterance(text);u.rate=1.0;u.pitch=1.0;
  var stopBtn=document.getElementById("stopSpeak");
  u.onend=u.onerror=function(){if(mySeq===speakSeq){activeSpeakKey=null;stopBtn.style.display="none";}};
  stopBtn.style.display="";
  window.speechSynthesis.speak(u);
}
function stopSpeaking(){
  speakSeq++;activeSpeakKey=null;
  if("speechSynthesis" in window)window.speechSynthesis.cancel();
  document.getElementById("stopSpeak").style.display="none";
}
function speakCard(c){
  var key="card:"+c.id;
  if(activeSpeakKey===key){stopSpeaking();return;}
  speak(cardSpeech(c),key);
}
document.getElementById("stopSpeak").addEventListener("click",function(){
  stopSpeaking();
});
var speechToggle=document.getElementById("speechToggle");
speechToggle.addEventListener("click",function(){
  readOnTap=!readOnTap;
  this.setAttribute("aria-pressed",readOnTap?"true":"false");
  this.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg> Read on tap: '+(readOnTap?"ON":"OFF");
  if(!readOnTap)stopSpeaking();
  addLog(readOnTap?"Read-on-tap is ON. Tap any card and I'll read it out.":"Read-on-tap is OFF. The speaker button still reads a card any time.");
});
/* ---------- retro blips ---------- */
var AC=null;
function blip(freq,dur,type,vol,slideTo){
  try{
    if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==="suspended")AC.resume();
    var o=AC.createOscillator(),g=AC.createGain();
    o.type=type||"square";o.frequency.value=freq;
    if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,AC.currentTime+dur);
    g.gain.value=vol||0.04;
    g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+dur);
    o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+dur);
  }catch(e){}
}
/* ---------- deck building: exactly 60, max 4 copies (except Basic Energy) ---------- */
function findByName(n){for(var i=0;i<POOL.length;i++)if(POOL[i].n===n)return POOL[i];return null;}
function buildDeck(pair){
  var counts={},deck=[];
  function canAdd(c,max){if(isPokemon(c)||c.sup==="Trainer"){return (counts[c.n]||0)<(max||4);}return true;}
  function add(c,max){if(!canAdd(c,max))return false;counts[c.n]=(counts[c.n]||0)+1;deck.push(cloneCard(c));return true;}
  /* evolution lines in the two types (+ Colorless basics) */
  var basics=POOL.filter(function(c){return isBasic(c)&&(c.t.indexOf(pair[0])>=0||c.t.indexOf(pair[1])>=0||c.t[0]==="Colorless");});
  basics=shuffle(basics);
  var lines=[];
  basics.forEach(function(b){
    var s1=null,s2=null,i;
    for(i=0;i<POOL.length;i++)if(POOL[i].ef===b.n){s1=POOL[i];break;}
    if(s1)for(i=0;i<POOL.length;i++)if(POOL[i].ef===s1.n){s2=POOL[i];break;}
    lines.push({b:b,s1:s1,s2:s2,score:(s1?1:0)+(s2?1:0)});
  });
  lines.sort(function(x,y){return y.score-x.score;});
  var li=0;
  while(deck.length<19&&li<lines.length){
    var L=lines[li++];
    add(L.b);add(L.b);add(L.b);
    if(L.s1){add(L.s1);add(L.s1);}
    if(L.s2)add(L.s2);
  }
  while(deck.length<20&&li<lines.length){add(lines[li++].b);}
  /* trainers: a sensible spread */
  var trainers=SUPPORT.filter(function(c){return c.sup==="Trainer";});
  function pickKind(kind,n){var cs=shuffle(trainers.filter(function(c){return c.eff.kind===kind;}));for(var i=0;i<cs.length&&n>0;i++){if(add(cs[i],2))n--;}}
  function pickCat(cat,n){var cs=shuffle(trainers.filter(function(c){return catOf(c)===cat;}));for(var i=0;i<cs.length&&n>0;i++){if(add(cs[i],2))n--;}}
  pickKind("draw",5);pickCat("Supporter",3);pickKind("heal",2);pickKind("switch",1);pickKind("gust",1);
  pickKind("boost",1);pickKind("shield",1);pickKind("revive",1);pickKind("charge",1);pickCat("Stadium",2);
  var anyT=shuffle(trainers);
  for(var ti=0;ti<anyT.length&&deck.length<38;ti++)add(anyT[ti],2);
  /* energy to exactly 60 */
  var eA=SUPPORT.filter(function(c){return c.sup==="Energy"&&c.n===pair[0]+" Energy";})[0];
  var eB=SUPPORT.filter(function(c){return c.sup==="Energy"&&c.n===pair[1]+" Energy";})[0];
  var eD=SUPPORT.filter(function(c){return c.n==="Double Colorless Energy";})[0];
  var toggle=false;
  while(deck.length<60){
    var e=toggle&&eB?eB:eA;toggle=!toggle;
    if(eD&&deck.length%9===0)deck.push(cloneCard(eD));
    else if(e)deck.push(cloneCard(e));
    else break;
  }
  return shuffle(deck).slice(0,60);
}
/* ---------- game state ---------- */
var S=null;
function newSide(deck){return {deck:deck,hand:[],active:null,bench:[],prizes:[],discard:[],name:""};}
function newGame(){
  var res=resolvePlayerDeck();
  if(res.error){
    addLog(res.error);
    var bm=document.getElementById("builderMsg");if(bm)bm.textContent=res.error;
    showTab("build");
    var bs=document.getElementById("deckBuilder");if(bs)bs.scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  var typePool=["Grass","Fire","Water","Lightning","Psychic","Fighting"];
  var pairs=shuffle([["Grass","Water"],["Fire","Lightning"],["Psychic","Fighting"],["Water","Fire"],["Lightning","Grass"],["Fighting","Psychic"]]);
  var pDeck=res.deck,cDeck=buildDeck(pairs[1]);
  S={p:newSide(pDeck),c:newSide(cDeck),phase:"setup",turn:1,busy:false,over:false,
     stadium:null,mode:null,sel:-1,selBench:null,
     flags:null,pPair:pairs[0],cPair:pairs[1]};
  S.p.name="You";S.c.name="Rival";
  dealOpening(S.p);dealOpening(S.c);
  S.p.prizes=S.p.deck.splice(0,6);
  S.c.prizes=S.c.deck.splice(0,6);
  document.getElementById("banner").className="banner";
  document.getElementById("detail").className="detail";
  logReset();
  addLog("New game! You're playing "+res.label+". The Rival's auto-built deck runs "+pairs[1].join(" + ")+".");
  addLog("You each drew 7. Tap a Basic in your hand, then tap its picture to set it as your Active or put it on your Bench, then hit Begin Duel. 6 Prize cards each!");
  setTurn("SETUP — CHOOSE YOUR ACTIVE POKÉMON");
  renderAll();
}
function dealOpening(side){
  var tries=0;
  while(true){
    side.hand=side.deck.splice(0,7);
    if(side.hand.some(isBasic)||tries>=6)break;
    side.deck=shuffle(side.deck.concat(side.hand));side.hand=[];tries++;
  }
  if(tries>0)addLog((side===S.p?"You":"Rival")+" had no Basic Pokémon — mulligan! Shuffled and redrew 7.");
  if(!side.hand.some(isBasic)){
    /* a legal deck always holds a Basic somewhere: swap one into the hand so setup can always start */
    for(var di=0;di<side.deck.length;di++){
      if(isBasic(side.deck[di])){var bc=side.deck[di];side.deck[di]=side.hand[0];side.hand[0]=bc;break;}
    }
  }
}
function resetFlags(){S.flags={energy:false,supporter:false,retreat:false,stadium:false};}
function hpLeft(f){return f.card.hp-f.dmg;}
function makeFighter(card){return {card:card,dmg:0,energies:[],boost:0,shield:0,evolveAfter:S?S.turn+1:1};}
function setTurn(t){document.getElementById("turnLine").textContent=t;}
function logReset(){document.getElementById("logLines").innerHTML="";}
function addLog(msg){
  var box=document.getElementById("logLines");
  var d=document.createElement("div");d.textContent=msg;box.appendChild(d);
  while(box.children.length>3)box.removeChild(box.firstChild);
}
/* ---------- energy ---------- */
function canPay(cost,energies){
  var pool=energies.slice();
  function take(pred){for(var i=0;i<pool.length;i++)if(pred(pool[i])){pool.splice(i,1);return true;}return false;}
  var i,t;
  for(i=0;i<cost.length;i++){t=cost[i];if(t==="Colorless")continue;
    if(!take(function(x){return x===t;})&&!take(function(x){return x==="Any";}))return false;}
  for(i=0;i<cost.length;i++){if(cost[i]!=="Colorless")continue;
    if(!take(function(){return true;}))return false;}
  return true;
}
function energyShortfall(cost,energies){
  /* how many more Energy cards must be attached before this cost can be paid */
  var pool=energies.slice(),missing=0,i,t;
  function take(pred){for(var i=0;i<pool.length;i++)if(pred(pool[i])){pool.splice(i,1);return true;}return false;}
  for(i=0;i<cost.length;i++){t=cost[i];if(t==="Colorless")continue;
    if(!take(function(x){return x===t;})&&!take(function(x){return x==="Any";}))missing++;}
  for(i=0;i<cost.length;i++){if(cost[i]!=="Colorless")continue;
    if(!take(function(){return true;}))missing++;}
  return missing;
}
function energyCostOf(a){return a.c.length;}
function stadiumBoostFor(sideKey){
  if(S.stadium&&S.stadium.owner===sideKey&&S.stadium.card.eff.sub==="boost")return S.stadium.card.eff.amount||10;
  return 0;
}
/* ---------- rendering ---------- */
function prizesHTML(side){
  var total=6,h="";
  for(var i=0;i<total;i++)h+='<span class="prize'+(i<side.prizes.length?"":" taken")+'"></span>';
  return h;
}
function countsHTML(side){return '<span class="pile deck" title="Deck: '+side.deck.length+' cards left"><span class="pile-n">'+side.deck.length+'</span></span>'+'<span class="pile discard" title="Discard pile: '+side.discard.length+' cards"><span class="pile-n">'+side.discard.length+'</span></span>'+'<span class="chip">Hand '+side.hand.length+'</span>';}
function epipsHTML(f){
  var h='<div class="epips">';
  f.energies.forEach(function(t){h+='<span class="epip" title="'+esc(t)+' Energy" style="background:'+(TYPE_COLORS[t]||"#ddd")+'"></span>';});
  if(!f.energies.length)h+="<small>No Energy attached</small>";
  h+="<small>⚡ "+f.energies.length+" attached</small>";
  var best=-1,i,s;
  for(i=0;i<f.card.a.length;i++){s=energyShortfall(f.card.a[i].c,f.energies);if(s===0){best=0;break;}if(best<0||s<best)best=s;}
  if(f.card.a.length&&best>0)h+="<small>• attach "+best+" more ⚡ to attack</small>";
  else if(f.card.a.length)h+="<small>• ready to attack ✓</small>";
  return h+"</div>";
}
function orbBackground(t){
  if(t==="Any")return "radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 16%,rgba(255,255,255,.2) 34%,transparent 52%),linear-gradient(135deg,#f08030,#f8d030,#78c850,#6890f0,#f85888)";
  return "radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 16%,rgba(255,255,255,.2) 34%,transparent 52%),"+(TYPE_COLORS[t]||"#ddd");
}
var ORB_POS=["left:28px;top:2px","left:8px;top:34px","left:32px;top:64px","right:28px;top:2px","right:8px;top:34px","right:32px;top:64px","left:58px;top:-4px","right:58px;top:-4px"];
var ORB_POS_B=["left:10px;top:0","left:1px;top:19px","right:10px;top:0","right:1px;top:19px"];
function floatOrbsHTML(f,mini){
  if(!f||!f.energies.length)return "";
  var pos=mini?ORB_POS_B:ORB_POS,cap=pos.length,h='<span class="eorbs" aria-hidden="true">';
  var show=Math.min(f.energies.length,cap);
  for(var i=0;i<show;i++){
    var t=f.energies[i];
    if(!mini&&f.energies.length>cap&&i===cap-1){
      h+='<span class="eorb more" title="'+f.energies.length+' Energy attached" style="'+pos[i]+';animation-delay:'+(i*0.18)+'s">×'+f.energies.length+"</span>";
    }else{
      h+='<span class="eorb'+(mini?" eorb-b":"")+'" title="'+esc(t)+' Energy" style="background:'+orbBackground(t)+";"+pos[i]+";animation-delay:"+(i*0.18)+'s"></span>';
    }
  }
  return h+"</span>";
}
function fieldHTML(f,sideKey){
  var sideName=sideKey==="cpu"?"cpu":"player";
  if(!f)return '<div class="empty-slot">'+(sideKey==="cpu"?"Rival is setting up…":"No Active Pokémon yet.<br>Choose a Basic from your hand!")+"</div>";
  var c=f.card,left=hpLeft(f),pct=Math.max(0,Math.round(left/c.hp*100));
  var hpColor=pct>50?"var(--hp-green)":(pct>22?"var(--hp-mid)":"var(--hp-low)");
  var atks="";
  for(var i=0;i<c.a.length;i++){
    var payable=canPay(c.a[i].c,f.energies);
    var locked=sideKey==="player"&&!payable;
    var need=payable?"":' <span class="need">needs '+energyShortfall(c.a[i].c,f.energies)+" more ⚡</span>";
    atks+='<div class="atkline'+(locked?" locked":"")+'"><span class="atkmain">'+costDots(c.a[i].c)+" "+esc(c.a[i].n)+(locked?" 🔒":"")+need+'</span><span class="dmg">'+esc(c.a[i].dl)+"</span></div>";
  }
  var extras="";
  if(f.boost)extras+=' <span title="PlusPower-style boost">⚔+'+f.boost+"</span>";
  if(f.shield)extras+=' <span title="Defender-style shield">🛡'+f.shield+"</span>";
  return '<div class="fcard" id="'+sideName+'Card">'
    +'<button class="spk" data-speak="'+sideName+'" aria-label="Read '+esc(c.n)+' aloud">'+speakerSVG()+"</button>"
    +'<div class="sprite-stand" id="'+sideName+'Stand"><span class="shadow"></span><img id="'+sideName+'Sprite" alt="'+esc(c.n)+' sprite standing on its card">'+floatOrbsHTML(f,false)+"</div>"
    +'<div class="cardbody" style="background:'+(CARD_BG[c.t[0]]||CARD_BG.Colorless)+'">'
    +'<div class="nm"><b>'+esc(c.n)+'</b><span class="hpnum">'+left+"/"+c.hp+" HP</span></div>"
    +'<div class="meta">'+esc(c.t.join("/"))+" • "+esc(c.s)+" • #"+c.d+" • "+esc(c.id)+extras+"</div>"
    +epipsHTML(f)
    +atks
    +'<div class="hpbar-wrap"><div class="hpbar"><div class="hp-fill" id="'+sideName+'HpFill" style="width:'+pct+"%;background:"+hpColor+'"></div></div>'
    +'<div class="hp-txt">HP '+left+" / "+c.hp+"</div></div>"
    +"</div></div>";
}
function benchHTML(side,sideKey){
  var h="";
  side.bench.forEach(function(f,i){
    var c=f.card,left=hpLeft(f),pct=Math.max(0,Math.round(left/c.hp*100));
    var tgt=S.mode&&S.mode.targetSide==="p"&&sideKey==="player";
    h+='<button class="bcard'+(tgt?" targetable":"")+'" data-bench="'+sideKey+":"+i+'" style="background:'+(CARD_BG[c.t[0]]||CARD_BG.Colorless)+'" aria-label="Benched '+esc(c.n)+", "+left+" of "+c.hp+' HP">'
      +'<span class="spr"><img alt="" data-bspr="'+c.d+'">'+floatOrbsHTML(f,true)+"</span>"
      +'<span class="bn">'+esc(c.n)+'</span>'
      +'<span class="bhp"><i style="width:'+pct+"%;background:"+(pct>50?"var(--hp-green)":(pct>22?"var(--hp-mid)":"var(--hp-low)"))+'"></i></span>'
      +'<span class="be" title="'+f.energies.length+' Energy attached'+(c.a.length?", cheapest attack needs "+Math.min.apply(null,c.a.map(function(a){return a.c.length;}))+" Energy":"")+'">'+left+"/"+c.hp+" HP • ⚡"+f.energies.length+(c.a.length?"/"+Math.min.apply(null,c.a.map(function(a){return a.c.length;})):"")+"</span></button>";
  });
  return h;
}
function renderField(){
  document.getElementById("oppField").innerHTML=fieldHTML(S.c.active,"cpu");
  document.getElementById("playerField").innerHTML=fieldHTML(S.p.active,"player");
  [["cpu",S.c.active],["player",S.p.active]].forEach(function(pair){
    var f=pair[1];if(!f)return;
    var img=document.getElementById(pair[0]+"Sprite");
    if(img){spriteFallback(img,f.card.d);img.src=spriteURL(f.card.d);}
    var cardEl=document.getElementById(pair[0]+"Card");
    if(cardEl&&S.mode&&S.mode.targetSide==="p"&&pair[0]==="player")cardEl.classList.add("targetable");
  });
  document.getElementById("cpuBench").innerHTML=benchHTML(S.c,"cpu");
  document.getElementById("playerBench").innerHTML=benchHTML(S.p,"player");
  document.getElementById("cpuBenchLabel").textContent=S.c.bench.length?"— RIVAL'S BENCH —":"";
  document.getElementById("playerBenchLabel").textContent=S.p.bench.length?"— YOUR BENCH (tap for targets & details) —":"";
  document.querySelectorAll("img[data-bspr]").forEach(function(img){spriteFallback(img,+img.getAttribute("data-bspr"));img.src=spriteURL(+img.getAttribute("data-bspr"));});
  document.getElementById("cpuPrizes").innerHTML=prizesHTML(S.c);
  document.getElementById("playerPrizes").innerHTML=prizesHTML(S.p);
  document.getElementById("cpuCounts").innerHTML=countsHTML(S.c);
  document.getElementById("playerCounts").innerHTML=countsHTML(S.p);
  var sz=document.getElementById("stadiumZone");
  if(S.stadium){sz.innerHTML='<div class="stadium-card">🏟 STADIUM: '+esc(S.stadium.card.n)+" — "+esc(S.stadium.owner==="p"?"yours":"Rival's")+"<small>"+esc(S.stadium.card.eff.label)+"</small></div>";}
  else sz.innerHTML="";
  document.querySelectorAll("[data-speak]").forEach(function(btn){
    btn.addEventListener("click",function(e){
      e.stopPropagation();
      var f=btn.getAttribute("data-speak")==="cpu"?S.c.active:S.p.active;
      if(f)speakCard(f.card);
    });
  });
  document.querySelectorAll("[data-bench]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var parts=btn.getAttribute("data-bench").split(":"),sk=parts[0],idx=+parts[1];
      onBenchTap(sk,idx);
    });
  });
  var pc=document.getElementById("playerCard");
  if(pc)pc.addEventListener("click",function(){onActiveTap();});
}
function renderFlags(){
  var el=document.getElementById("flagRow");
  if(S.phase!=="player"||!S.flags){el.innerHTML="";return;}
  function fl(label,done){return '<span class="flag '+(done?"done":"ok")+'">'+label+(done?" ✓ used":"")+"</span>";}
  el.innerHTML=fl("⚡ Energy attach",S.flags.energy)+fl("🗣 Supporter",S.flags.supporter)+fl("↩ Retreat",S.flags.retreat)+fl("🏟 Stadium",S.flags.stadium)
    +'<span class="flag">Turn '+S.turn+"</span>"
    +(S.turn===1?'<span class="flag">First turn: no attacking</span>':"");
}
/* Can this Trainer card be played right now, on the player's turn?
   Mirrors the gating in supportButtons() below. Energy is excluded:
   it has its own tap-to-attach flow. Used to put a clear ▶ PLAY strip
   on the card itself in the hand — Trainer play used to live only on a
   button inside the detail panel, and Amanda couldn't find a way to
   play any Supporter/Item/Stadium/Tool at all. */
function trainerPlayableNow(c){
  if(!c||isPokemon(c))return false;
  var cat=catOf(c),eff=c.eff;
  if(cat==="Energy")return false;
  if(cat==="Supporter"&&S.flags&&S.flags.supporter)return false;
  if(cat==="Stadium"&&S.flags&&S.flags.stadium)return false;
  if((eff.kind==="heal"||eff.kind==="charge"||eff.kind==="boost"||eff.kind==="shield")&&!S.p.active)return false;
  if(eff.kind==="switch"&&(!S.p.active||!S.p.bench.length))return false;
  if(eff.kind==="gust"&&!S.c.bench.length)return false;
  if(eff.kind==="revive"&&!S.p.discard.some(isPokemon))return false;
  return true;
}
function handCardHTML(c,i){
  var bg=isPokemon(c)?(CARD_BG[c.t[0]]||CARD_BG.Colorless):supBG(c);
  var inner="";
  if(isPokemon(c)){
    var atks="";
    for(var j=0;j<c.a.length;j++)atks+='<span class="at"><span class="atnm">'+costDots(c.a[j].c)+" "+esc(c.a[j].n)+'</span><span class="atdmg">'+esc(c.a[j].dl)+" dmg</span></span>";
    inner='<span class="spr"><img alt="" data-spr="'+c.d+'"></span>'
      +'<span class="nm"><b>'+esc(c.n)+'</b><span>'+c.hp+" HP</span></span>"
      +'<span class="tp">'+esc(c.t.join("/"))+" • "+esc(c.s)+(c.ef?" • evolves from "+esc(c.ef):"")+"</span>"
      +atks
      +'<span class="setid">Real TCG card • '+esc(c.id)+" • "+esc(c.r)+"</span>";
  }else{
    inner='<span class="scanthumb"><img alt="" src="'+esc(c.img)+'" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></span>'
      +'<span class="cat">'+esc(catOf(c))+"</span>"
      +'<span class="nm"><b>'+esc(c.n)+'</b></span>'
      +'<span class="eff">▶ '+esc(c.eff.label)+"</span>"
      +'<span class="setid">Real TCG card • '+esc(c.id)+" • "+esc(c.r)+"</span>";
  }
  var playtag="";
  if(!isPokemon(c)&&S.phase==="player"&&!S.busy&&!S.mode&&trainerPlayableNow(c)){
    playtag='<span class="playtag" data-play="'+i+'" role="button" aria-label="Play '+esc(c.n)+'">▶ PLAY '+esc(catOf(c)).toUpperCase()+"</span>";
  }
  return '<button class="hcard'+(S.sel===i?" sel":"")+'" data-hand="'+i+'" style="background:'+bg+'" aria-label="'+esc(c.n)+(isPokemon(c)?", "+c.hp+" HP":", "+catOf(c))+'">'
    +'<span class="spk" data-spk="'+i+'" role="button" aria-label="Read '+esc(c.n)+' aloud">'+speakerSVG()+"</span>"
    +inner+playtag+"</button>";
}
function renderHand(){
  var el=document.getElementById("hand");
  var hint=document.getElementById("handHint");
  if(S.mode){hint.textContent=S.mode.hint;}
  else if(S.phase==="setup")hint.textContent="Tap a Basic Pokémon, then tap its picture in the card view to set it Active or bench it. Then Begin Duel!";
  else if(S.phase==="promote")hint.textContent="Your Active was knocked out! Tap a Benched Pokémon to promote it.";
  else if(S.phase==="player")hint.textContent="Your turn: play cards, attach 1 Energy, then attack or end your turn.";
  else hint.textContent="Rival's turn…";
  if(!S.p.hand.length){el.innerHTML='<p style="font-weight:800">Your hand is empty.</p>';return;}
  /* fan layout: cards overlap in an arc, angled from a bottom pivot; rows keep it fitting on phones */
  var W=el.clientWidth||340;
  var cardW=W>=520?156:(W>=400?136:120);
  var pad=W<420?26:32;
  var avail=Math.max(cardW,W-pad*2);
  var perRow=Math.max(3,1+Math.floor((avail-cardW)/46));
  if(perRow>S.p.hand.length)perRow=S.p.hand.length;
  var h="",start,k;
  for(start=0;start<S.p.hand.length;start+=perRow){
    h+='<div class="fanrow">';
    for(k=start;k<Math.min(start+perRow,S.p.hand.length);k++)h+=handCardHTML(S.p.hand[k],k);
    h+="</div>";
  }
  el.innerHTML=h;
  el.querySelectorAll(".fanrow").forEach(function(row){
    var btns=row.querySelectorAll("[data-hand]"),m=btns.length;
    var stepX=m>1?Math.min(cardW*0.62,(avail-cardW)/(m-1)):0;
    var maxAbs=(m-1)/2,totAng=W<420?11:13;
    var angStep=maxAbs>0?Math.min(6,totAng/maxAbs):0;
    btns.forEach(function(btn,i){
      var off=i-maxAbs;
      btn.style.width=cardW+"px";
      if(i>0)btn.style.marginLeft=(stepX-cardW)+"px";
      btn.style.transformOrigin="50% 82%";
      btn.style.zIndex=String(i+1);
      if(!btn.classList.contains("sel"))btn.style.transform="rotate("+(off*angStep).toFixed(2)+"deg) translateY("+Math.min(26,Math.round(off*off*1.15))+"px)";
    });
  });
  el.querySelectorAll("img[data-spr]").forEach(function(img){spriteFallback(img,+img.getAttribute("data-spr"));img.src=spriteURL(+img.getAttribute("data-spr"));});
  el.querySelectorAll("[data-hand]").forEach(function(btn){
    btn.addEventListener("click",function(){selectHandCard(+btn.getAttribute("data-hand"));});
  });
  el.querySelectorAll("[data-spk]").forEach(function(btn){
    btn.addEventListener("click",function(e){e.stopPropagation();speakCard(S.p.hand[+btn.getAttribute("data-spk")]);});
  });
  el.querySelectorAll("[data-play]").forEach(function(tag){
    tag.addEventListener("click",function(e){
      e.stopPropagation();
      if(S.phase==="player"&&!S.busy&&!S.mode)playSupport(+tag.getAttribute("data-play"));
    });
  });
}
/* The explanatory line under every attack button — why it can or can't
   be used right now. Shared by the action row (#atkBtns) and the attack
   buttons in the Active Pokémon's detail view, so both paths to attack
   always say the same thing. */
function attackNote(a,energies){
  var ok=canPay(a.c,energies)&&S.turn>1;
  if(S.turn<=1)return "No attacking on the first turn";
  if(ok)return a.d+" damage • ends your turn";
  return "Costs "+a.c.join(", ")+" • you have "+energies.length+" ⚡ attached, needs "+energyShortfall(a.c,energies)+" more";
}
function anyAttackPayable(){
  if(S.phase!=="player"||S.over||S.busy||!S.p.active||!S.c.active||S.turn<=1)return false;
  return S.p.active.card.a.some(function(a){return canPay(a.c,S.p.active.energies);});
}
/* The attack row sits under the battle log, and attaching Energy scrolls
   the mat (#screen) into view — which left the action row ~300px above
   the viewport, so Amanda could see no attack button anywhere even
   though the buttons rendered fine. A control that exists but is
   off-screen counts as broken: when an attack first becomes payable, or
   a turn starts with one already payable, bring #atkBtns into view.
   Never scroll on every render, and never yank the scroll while Amanda
   is targeting an Energy attach (S.mode) or reading a card detail. */
var lastAtkPayable=false,atkScrollWanted=false;
function maybeScrollAttacks(){
  var now=anyAttackPayable();
  var fire=now&&(atkScrollWanted||!lastAtkPayable);
  lastAtkPayable=now;atkScrollWanted=false;
  if(!fire||S.mode)return;
  var d=document.getElementById("detail");
  if(d&&d.className.indexOf("show")>=0)return;
  var el=document.getElementById("atkBtns");
  if(el&&el.scrollIntoView)el.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function renderAttacks(){
  /* All main actions live together in the one action row (#atkBtns):
     Begin Duel during setup, then attacks + Retreat + End Turn during
     play. The old layout stranded Begin Duel alone in the secondary
     #utilBtns row, away from the buttons Amanda uses for everything
     else — she asked for it "with the other buttons". #utilBtns stays
     in the markup but is kept empty. */
  var el=document.getElementById("atkBtns"),u=document.getElementById("utilBtns");
  el.innerHTML="";u.innerHTML="";
  if(S.phase==="setup"){
    var b=document.createElement("button");
    b.className="atk-btn begin";b.textContent=S.p.active?"▶ Begin Duel!":"Choose an Active Pokémon first";
    b.disabled=!S.p.active;
    b.addEventListener("click",beginDuel);
    el.appendChild(b);return;
  }
  if(S.phase!=="player"||S.over)return;
  if(S.p.active&&S.c.active){
    var c=S.p.active.card;
    c.a.forEach(function(a,i){
      var ok=canPay(a.c,S.p.active.energies)&&S.turn>1;
      var btn=document.createElement("button");
      btn.className="atk-btn";btn.disabled=S.busy||!ok;
      btn.innerHTML="<span class='big'>"+esc(a.dl)+"</span><b>"+esc(a.n)+"</b><small>"+costDots(a.c)+" "+attackNote(a,S.p.active.energies)+"</small>";
      btn.addEventListener("click",function(){playerAttack(i);});
      el.appendChild(btn);
    });
  }
  var rb=document.createElement("button");
  rb.className="util-btn";rb.textContent="↩ Retreat"+(S.p.active?" (cost "+S.p.active.card.rc.length+" Energy)":"");
  rb.disabled=S.busy||!S.p.active||!S.p.bench.length||(S.flags&&S.flags.retreat);
  rb.addEventListener("click",startRetreat);
  el.appendChild(rb);
  var eb=document.createElement("button");
  eb.className="util-btn end";eb.textContent="End Turn ▶";
  eb.disabled=S.busy;
  eb.addEventListener("click",function(){if(!S.busy)cpuTurn();});
  el.appendChild(eb);
  if(S.mode){
    var cb=document.createElement("button");
    cb.className="util-btn";cb.textContent="✕ Cancel";
    cb.addEventListener("click",function(){var pt=S.mode&&S.mode.prevTurn;S.mode=null;hideDetail();renderAll();if(pt)setTurn(pt);addLog("Cancelled.");});
    el.appendChild(cb);
  }
}
function renderAll(){renderField();renderHand();renderAttacks();renderFlags();maybeScrollAttacks();}
/* ---------- inspect & detail ---------- */
function hideDetail(){document.getElementById("detail").className="detail";}
function selectHandCard(i){
  if(S.phase==="cpu"||S.busy||S.over)return;
  if(S.mode)return; /* must finish or cancel targeting */
  var c=S.p.hand[i];
  /* Tapping an Energy card on your turn goes straight to attaching:
     tap the Energy, then tap the Pokémon it goes on (Active or Bench).
     The old route hid the attach action behind a button in the card
     detail, and that detour is where Amanda got stuck — she tapped the
     Energy, then her Pokémon, and nothing ever attached. If the Energy
     can't be attached right now (already used this turn, or no Pokémon
     in play) the tap falls through to the detail, which says why. */
  if(S.phase==="player"&&c&&catOf(c)==="Energy"&&S.flags&&!S.flags.energy&&(S.p.active||S.p.bench.length)){
    S.sel=i;startAttach(i);return;
  }
  S.sel=i;S.selBench=null;
  renderHand();showHandDetail(c,i);
  if(readOnTap)speakCard(c);
}
function detailShell(c,btnsHTML,extraHTML,place){
  var d=document.getElementById("detail");
  var head,sub;
  if(isPokemon(c)){
    head=esc(c.n)+' <span style="font-family:\'Press Start 2P\',monospace;font-size:11px">'+c.hp+" HP</span>";
    sub=esc(c.t.join("/"))+" • "+esc(c.s)+" • Pokédex #"+c.d+" • Card "+esc(c.id)+" • "+esc(c.r)
      +(c.ef?"<br>Evolves from "+esc(c.ef):"")
      +(c.w?"<br>Weakness: "+esc(c.w):"")+(c.rs&&c.rs.length?"<br>Resistance: "+c.rs.map(function(r){return esc(r.t)+" "+esc(r.v);}).join(", "):"")
      +"<br>Retreat cost: "+(c.rc.length?c.rc.map(function(t){return esc(t);}).join(", "):"Free");
  }else{
    head=esc(c.n);
    sub=esc(catOf(c))+" • Card "+esc(c.id)+" • "+esc(c.r);
  }
  var body="";
  if(isPokemon(c)){
    c.a.forEach(function(a){body+="<div>⚔ <b>"+esc(a.n)+"</b> — "+esc(a.dl)+" damage "+costDots(a.c)+(a.x?"<br><span style='font-weight:600'>"+esc(a.x)+"</span>":"")+"</div>";});
    if(c.f)body+='<div class="flav">“'+esc(c.f)+'”</div>';
  }else{
    if(c.txt)body+='<div class="atkd">'+esc(c.txt)+"</div>";
    body+='<div class="effbox">In this game: '+esc(c.eff.label)+"</div>";
  }
  var imgHTML='<img class="scan" alt="Real Pokémon TCG card scan of '+esc(c.n)+'" src="'+esc(c.img)+'" loading="lazy" onerror="this.style.display=\'none\'">';
  var scanHTML=imgHTML;
  if(place&&(place.canActive||place.canBench)){
    var opts="";
    if(place.canActive)opts+='<button type="button" class="setas-opt" data-place="active">ACTIVE</button>';
    if(place.canBench)opts+='<button type="button" class="setas-opt" data-place="bench">BENCH</button>';
    scanHTML='<div class="scanwrap placeable" id="dScanWrap" tabindex="0" aria-label="Tap the picture of '+esc(c.n)+' to place it">'
      +imgHTML
      +'<div class="setas-hint">TAP PICTURE TO PLACE</div>'
      +'<div class="setas" id="dSetAs" role="group" aria-label="Set '+esc(c.n)+' as" hidden><span class="setas-label">SET AS:</span>'+opts+"</div>"
      +"</div>";
  }
  d.innerHTML='<div class="row">'+scanHTML
    +"<div><h3>"+head+'</h3><div class="sub">'+sub+'</div><div class="atkd">'+body+"</div>"
    +(extraHTML||"")
    +'<div class="btns">'+btnsHTML+'<button class="big-btn listen" id="dListen">'+speakerSVG()+" Read this card aloud</button></div>"
    +"</div></div>";
  d.className="detail show";
  document.getElementById("dListen").addEventListener("click",function(){speakCard(c);});
  if(place&&(place.canActive||place.canBench)){
    var wrap=d.querySelector("#dScanWrap"),ov=d.querySelector("#dSetAs");
    var toggleSetAs=function(){if(ov)ov.hidden=!ov.hidden;};
    wrap.addEventListener("click",function(e){
      var t=e.target,b=null;
      while(t&&t!==wrap){if(t.getAttribute&&t.getAttribute("data-place")){b=t;break;}t=t.parentNode;}
      if(b){e.stopPropagation();if(place.onPlace)place.onPlace(b.getAttribute("data-place"));return;}
      toggleSetAs();
    });
    wrap.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleSetAs();}});
    /* During setup the SET AS choice is the whole point of this view:
       open it straight away so the way to set an Active is on screen,
       not hidden behind a second tap Amanda has to discover. */
    if(place.autoOpen&&ov)ov.hidden=false;
  }
  /* The card view sits above the hand on the page; on a phone it can open
     off-screen, leaving no visible way to place the card. Bring it into
     view every time it opens. */
  if(d.scrollIntoView)d.scrollIntoView({behavior:"smooth",block:"nearest"});
  return d;
}
function showHandDetail(c,i){
  var btns="",phase=S.phase;
  var place=null;
  if(isBasic(c)){
    if(phase==="setup")place={canActive:!S.p.active,canBench:S.p.bench.length<5};
    else if(phase==="player"&&!S.busy)place={canActive:false,canBench:S.p.bench.length<5};
    if(place&&!place.canActive&&!place.canBench)place=null;
  }
  if(phase==="player"&&!S.busy){
    if(isPokemon(c)&&c.ef){
      var targets=evolveTargets(S.p,c);
      targets.forEach(function(t){
        btns+='<button class="big-btn play" data-act="evolve" data-tgt="'+t.where+":"+t.idx+'">⬆ Evolve '+esc(t.f.card.n)+"</button>";
      });
      if(!targets.length)btns+='<span style="font-weight:800;align-self:center">No '+esc(c.ef)+" in play that can evolve yet.</span>";
    }
    if(!isPokemon(c))btns+=supportButtons(c,i);
  }
  if(phase==="setup"&&!isBasic(c)&&isPokemon(c))btns+='<span style="font-weight:800;align-self:center">Only Basic Pokémon can be played during setup — this one evolves later.</span>';
  if(phase==="setup"&&!isPokemon(c))btns+='<span style="font-weight:800;align-self:center">Trainer and Energy cards are played on your turn, after you hit ▶ Begin Duel. On your turn, tap the ▶ PLAY strip on the card itself.</span>';
  var d=detailShell(c,btns,"",place?{canActive:place.canActive,canBench:place.canBench,autoOpen:phase==="setup",onPlace:function(where){
    if(where==="active")setupSetActive(i);else playToBench(i);
  }}:null);
  d.querySelectorAll("[data-act]").forEach(function(b){
    b.addEventListener("click",function(){
      var act=b.getAttribute("data-act");
      if(act==="evolve"){var p=b.getAttribute("data-tgt").split(":");doEvolve(S.p,i,p[0],+p[1]);}
      else if(act==="playSupport")playSupport(i);
      else if(act==="attachStart")startAttach(i);
    });
  });
}
function supportButtons(c,i){
  var cat=catOf(c),eff=c.eff;
  if(cat==="Energy"){
    if(S.flags.energy)return '<span style="font-weight:800;align-self:center">You already attached an Energy this turn.</span>';
    if(!S.p.active&&!S.p.bench.length)return '<span style="font-weight:800;align-self:center">No Pokémon in play to attach to.</span>';
    return '<button class="big-btn play" data-act="attachStart">⚡ Attach Energy…</button>';
  }
  if(cat==="Supporter"&&S.flags.supporter)return '<span style="font-weight:800;align-self:center">You already played a Supporter this turn.</span>';
  if(cat==="Stadium"&&S.flags.stadium)return '<span style="font-weight:800;align-self:center">You already played a Stadium this turn.</span>';
  if((eff.kind==="heal"||eff.kind==="charge"||eff.kind==="boost"||eff.kind==="shield")&&!S.p.active)
    return '<span style="font-weight:800;align-self:center">You need an Active Pokémon for this card.</span>';
  if(eff.kind==="switch"&&(!S.p.active||!S.p.bench.length))
    return '<span style="font-weight:800;align-self:center">Switch needs an Active and a Benched Pokémon.</span>';
  if(eff.kind==="gust"&&!S.c.bench.length)
    return '<span style="font-weight:800;align-self:center">The Rival has no Benched Pokémon to force in.</span>';
  if(eff.kind==="revive"&&!S.p.discard.some(isPokemon))
    return '<span style="font-weight:800;align-self:center">No fainted Pokémon in your discard to revive.</span>';
  return '<button class="big-btn play" data-act="playSupport">▶ Play '+esc(cat)+"</button>";
}
function evolveTargets(side,c){
  var out=[];
  function chk(f,where,idx){if(f&&f.card.n===c.ef&&S.turn>=f.evolveAfter)out.push({f:f,where:where,idx:idx});}
  chk(side.active,"active",0);
  side.bench.forEach(function(f,i){chk(f,"bench",i);});
  return out;
}
/* ---------- setup & bench ---------- */
function setupSetActive(i){
  var c=S.p.hand.splice(i,1)[0];
  S.p.active=makeFighter(c);S.sel=-1;hideDetail();
  renderAll();
  var spr=document.getElementById("playerSprite");if(spr)spr.classList.add("summon");
  blip(660,.12,"square",.04,990);
  addLog(c.n+" is your Active Pokémon — its sprite stands right on the card!");
  if(readOnTap)speak("Go, "+c.n+"!");
}
function playToBench(i){
  if(S.p.bench.length>=5)return;
  var c=S.p.hand.splice(i,1)[0];
  S.p.bench.push(makeFighter(c));S.sel=-1;hideDetail();
  renderAll();blip(520,.1,"square",.03,700);
  addLog(c.n+" joined your Bench.");
}
function beginDuel(){
  if(!S.p.active)return;
  /* rival setup: sturdiest basic active, other basics benched (max 3) */
  var basics=S.c.hand.map(function(c,i){return {c:c,i:i};}).filter(function(x){return isBasic(x.c);});
  basics.sort(function(a,b){return b.c.hp-a.c.hp;});
  if(basics.length){
    var actIdx=basics[0].i;
    S.c.active=makeFighter(S.c.hand.splice(actIdx,1)[0]);
    var bi=0;
    while(bi<S.c.hand.length&&S.c.bench.length<3){
      if(isBasic(S.c.hand[bi])){S.c.bench.push(makeFighter(S.c.hand.splice(bi,1)[0]));}
      else bi++;
    }
  }
  S.phase="player";resetFlags();
  addLog("The Rival leads with "+(S.c.active?S.c.active.card.n:"…")+" ("+(S.c.active?S.c.active.card.hp:0)+" HP)"+(S.c.bench.length?", with "+S.c.bench.length+" on the Bench":"")+".");
  addLog("Prize cards were set aside at the deal — 6 each. You go first, so no attacking this turn (real TCG rule). Attach Energy and set up!");
  setTurn("YOUR TURN 1 — SET UP, NO ATTACKING YET");
  renderAll();
}
/* ---------- evolution ---------- */
function doEvolve(side,handIdx,where,idx){
  var evo=side.hand.splice(handIdx,1)[0];
  var f=where==="active"?side.active:side.bench[idx];
  var old=f.card.n;
  f.card=evo;f.evolveAfter=S.turn+1;
  if(side===S.p){S.sel=-1;hideDetail();}
  renderAll();
  if(side===S.p){var spr=document.getElementById(where==="active"?"playerSprite":null);if(spr)spr.classList.add("summon");}
  blip(880,.15,"square",.04,1320);
  addLog((side===S.p?"Your ":"Rival's ")+old+" evolved into "+evo.n+"! Damage and Energy carry over.");
}
/* ---------- targeting (attach / retreat / switch / promote) ---------- */
function startAttach(i){
  var inPlay=(S.p.active?1:0)+S.p.bench.length;
  if(inPlay===1&&S.p.active){attachEnergyTo(i,"active",0);return;}
  S.mode={kind:"attach",handIdx:i,targetSide:"p",prevTurn:document.getElementById("turnLine").textContent,hint:"⚡ Tap one of YOUR Pokémon in play (Active or Bench) to attach the Energy to it."};
  hideDetail();renderAll();
  setTurn("⚡ TAP ONE OF YOUR POKÉMON — ACTIVE OR BENCH — TO ATTACH THE ENERGY");
  var scr=document.getElementById("screen");if(scr&&scr.scrollIntoView)scr.scrollIntoView({behavior:"smooth",block:"start"});
  addLog("Choose which of your Pokémon gets the Energy — tap its card on the mat.");
}
function attachEnergyTo(handIdx,where,idx){
  var pt=S.mode&&S.mode.prevTurn;
  var ec=S.p.hand.splice(handIdx,1)[0];
  var f=where==="active"?S.p.active:S.p.bench[idx];
  var provides=energyProvides(ec);
  provides.forEach(function(t){f.energies.push(t);});
  S.flags.energy=true;S.mode=null;S.sel=-1;hideDetail();
  renderAll();if(pt)setTurn(pt);blip(740,.1,"square",.035,990);
  addLog("Attached "+ec.n+" to "+f.card.n+" ("+provides.join(" + ")+" Energy). That's your 1 Energy attachment for this turn.");
}
function startRetreat(){
  if(!S.p.active||!S.p.bench.length||S.flags.retreat||S.busy)return;
  var cost=S.p.active.card.rc.length;
  if(S.p.active.energies.length<cost){addLog(S.p.active.card.n+" needs "+cost+" Energy attached to retreat, but only has "+S.p.active.energies.length+".");return;}
  S.mode={kind:"retreat",targetSide:"p",hint:"Retreat: tap a Benched Pokémon to swap it in. "+S.p.active.card.n+" pays "+cost+" Energy."};
  hideDetail();renderAll();addLog("Choose who swaps in for "+S.p.active.card.n+".");
}
function doSwapWithBench(side,benchIdx,freeLabel){
  var old=side.active;
  side.active=side.bench[benchIdx];
  side.bench[benchIdx]=old;
  return old;
}
function onBenchTap(sk,idx){
  if(sk==="player"){
    if(S.mode&&S.mode.targetSide==="p"){
      var m=S.mode;
      if(m.kind==="attach"){attachEnergyTo(m.handIdx,"bench",idx);return;}
      if(m.kind==="retreat"){
        var cost=S.p.active.card.rc.length;
        for(var k=0;k<cost;k++)S.p.active.energies.pop();
        var old=doSwapWithBench(S.p,idx);
        S.flags.retreat=true;S.mode=null;
        renderAll();addLog(old.card.n+" retreated (paid "+cost+" Energy). "+S.p.active.card.n+" is now Active!");
        return;
      }
      if(m.kind==="switch"){
        var old2=doSwapWithBench(S.p,idx);S.mode=null;
        renderAll();addLog(old2.card.n+" switched with "+S.p.active.card.n+" — free, thanks to the Trainer card!");
        return;
      }
      if(m.kind==="promote"){promotePlayer(idx);return;}
    }
    /* inspect bench pokemon */
    var f=S.p.bench[idx];
    if(f){S.selBench=idx;showInPlayDetail(f,"player");if(readOnTap)speakCard(f.card);}
  }else{
    var cf=S.c.bench[idx];
    if(cf){showInPlayDetail(cf,"cpu");if(readOnTap)speakCard(cf.card);}
  }
}
function onActiveTap(){
  if(S.mode&&S.mode.targetSide==="p"&&S.mode.kind==="attach"&&S.p.active){attachEnergyTo(S.mode.handIdx,"active",0);return;}
  if(S.p.active){showInPlayDetail(S.p.active,"player");if(readOnTap)speakCard(S.p.active.card);}
}
function showInPlayDetail(f,who){
  var c=f.card,left=hpLeft(f);
  var extra='<div class="effbox">'+esc(c.n)+" in play: "+left+"/"+c.hp+" HP • "+f.dmg+' damage on it • Energy attached: '+(f.energies.length?f.energies.join(", "):"none")+" ("+f.energies.length+" ⚡)"
    +(f.boost?" • Next attack +"+f.boost:"")+(f.shield?" • Shielded −"+f.shield:"")+"</div>";
  if(c.a.length){
    extra+='<div class="effbox">Energy check:<br>'+c.a.map(function(a){
      var s=energyShortfall(a.c,f.energies);
      return costDots(a.c)+" "+esc(a.n)+": "+(s===0?"ready ✓":"needs "+s+" more ⚡ attached");
    }).join("<br>")+"</div>";
  }
  /* Second visible path to attack: your own Active's detail view carries
     the same attack buttons as the action row, with the same enabled /
     disabled logic and the same explanatory text. The action row alone
     stranded Amanda once already — it can sit off-screen after the mat
     scrolls, while this view is right in front of her. */
  var btns="";
  if(who==="player"&&f===S.p.active&&S.phase==="player"&&!S.over){
    c.a.forEach(function(a,i){
      var ok=canPay(a.c,f.energies)&&S.turn>1;
      btns+='<button class="big-btn play" data-atk="'+i+'"'+((S.busy||!ok)?" disabled":"")+">⚔ "+esc(a.n)+"<br><small>"+costDots(a.c)+" "+attackNote(a,f.energies)+"</small></button>";
    });
  }
  var d=detailShell(c,btns,extra);
  d.querySelectorAll("[data-atk]").forEach(function(b){
    b.addEventListener("click",function(){playerAttack(+b.getAttribute("data-atk"));});
  });
}
/* ---------- trainer / energy card effects (simplified from real text) ---------- */
function drawCards(side,n,label){
  var drew=0;
  while(drew<n&&side.deck.length){side.hand.push(side.deck.shift());drew++;}
  if(drew)addLog((side===S.p?"You":"Rival")+" drew "+drew+" card"+(drew>1?"s":"")+(label?" ("+label+")":"")+".");
  return drew;
}
function playSupport(i){
  var c=S.p.hand[i],cat=catOf(c),eff=c.eff;
  if(cat==="Supporter")S.flags.supporter=true;
  if(cat==="Stadium"){
    S.flags.stadium=true;
    if(S.stadium){var oldOwner=S.stadium.owner==="p"?S.p:S.c;oldOwner.discard.push(S.stadium.card);addLog("The old Stadium, "+S.stadium.card.n+", was discarded.");}
    S.stadium={card:c,owner:"p"};
    S.p.hand.splice(i,1)[0];S.sel=-1;hideDetail();renderAll();
    addLog("Stadium in play: "+c.n+" — "+eff.label+".");
    blip(600,.12,"square",.035,800);return;
  }
  S.p.hand.splice(i,1)[0];
  S.sel=-1;hideDetail();
  applyTrainerEffect(S.p,S.c,c,"p");
  S.p.discard.push(c);
  renderAll();
}
function applyTrainerEffect(me,foe,c,ownerKey){
  var eff=c.eff,cat=catOf(c),mine=ownerKey==="p";
  var who=mine?"You":"Rival",poss=mine?"your":"their";
  switch(eff.kind){
    case "heal":{
      var targets=[me.active].concat(me.bench).filter(Boolean);
      targets.sort(function(a,b){return b.dmg-a.dmg;});
      var t=targets[0];
      if(t&&t.dmg>0){var healed=Math.min(t.dmg,eff.amount>=999?t.dmg:eff.amount);t.dmg-=healed;addLog(who+" played "+c.n+": healed "+healed+" HP from "+t.card.n+".");}
      else addLog(who+" played "+c.n+", but no Pokémon was hurt. It fizzles.");
      break;}
    case "draw":drawCards(me,eff.amount||1,c.n);addLog(who+" played "+c.n+".");break;
    case "charge":{
      if(me.active){me.active.energies.push("Colorless","Colorless");addLog(who+" played "+c.n+": "+me.active.card.n+" gained +2 Energy ("+eff.label+").");}
      break;}
    case "boost":{
      if(me.active){me.active.boost+=(eff.amount||10);addLog(who+" played "+c.n+": "+me.active.card.n+"'s next attack does +"+(eff.amount||10)+" damage!");}
      break;}
    case "shield":{
      if(me.active){me.active.shield=Math.max(me.active.shield,eff.amount||20);addLog(who+" played "+c.n+": "+me.active.card.n+" will take "+(eff.amount||20)+" less damage from the next hit.");}
      break;}
    case "damage":{
      if(foe.active){dealDamage(me,foe,foe.active,eff.amount||20,c.n,ownerKey==="p"?"cpu":"player",true);}
      break;}
    case "switch":{
      if(mine){
        S.mode={kind:"switch",targetSide:"p",hint:"Switch: tap a Benched Pokémon to swap it with your Active — no Energy cost."};
        addLog("Played "+c.n+"! Choose a Benched Pokémon to swap in.");
        renderAll();
      }else if(me.bench.length){
        var best=0;me.bench.forEach(function(f,bi){if(hpLeft(f)>hpLeft(me.bench[best]))best=bi;});
        var old=doSwapWithBench(me,best);
        addLog("Rival played "+c.n+" and switched to "+me.active.card.n+".");
      }
      break;}
    case "gust":{
      if(foe.bench.length){
        var gi=Math.floor(Math.random()*foe.bench.length);
        var o=doSwapWithBench(foe,gi);
        addLog(who+" played "+c.n+"! "+foe.name+"'s "+o.card.n+" was dragged out — "+foe.active.card.n+" is now Active!");
      }else addLog(who+" played "+c.n+", but "+foe.name+" has no Bench. It fizzles.");
      break;}
    case "revive":{
      var di=-1;
      for(var k=me.discard.length-1;k>=0;k--)if(isPokemon(me.discard[k])&&isBasic(me.discard[k])){di=k;break;}
      if(di>=0&&(me.active||me.bench.length<5)){
        var rc=me.discard.splice(di,1)[0];
        var f=makeFighter(rc);f.dmg=Math.floor(rc.hp/2);
        if(!me.active)me.active=f;else me.bench.push(f);
        addLog(who+" played "+c.n+": "+rc.n+" is back with "+hpLeft(f)+" HP!");
      }else addLog(who+" played "+c.n+", but there's nothing to revive. It fizzles.");
      break;}
    default:drawCards(me,1,c.n);break;
  }
}
/* ---------- damage, knockouts, prizes ---------- */
function calcDamageFor(atkF,defF,atk,atkSideKey){
  var mult=1,res=0;
  if(defF.card.w){var wt=defF.card.w.split(" ")[0];if(atkF.card.t.indexOf(wt)>=0)mult=2;}
  if(defF.card.rs)defF.card.rs.forEach(function(r){if(atkF.card.t.indexOf(r.t)>=0)res=Math.abs(parseInt(r.v,10))||0;});
  var dmg=atk.d*mult-res+(atkF.boost||0)+stadiumBoostFor(atkSideKey);
  if(defF.shield){dmg-=defF.shield;}
  return {dmg:Math.max(0,dmg),mult:mult,res:res};
}
function updateHpBar(sideName,f){
  var fill=document.getElementById(sideName+"HpFill");
  if(!fill)return;
  var left=Math.max(0,hpLeft(f)),pct=Math.max(0,Math.round(left/f.card.hp*100));
  fill.style.width=pct+"%";
  fill.style.background=pct>50?"var(--hp-green)":(pct>22?"var(--hp-mid)":"var(--hp-low)");
  var cardEl=document.getElementById(sideName+"Card");
  if(cardEl){var n=cardEl.querySelector(".hpnum");if(n)n.textContent=left+"/"+f.card.hp+" HP";
    var t=cardEl.querySelector(".hp-txt");if(t)t.textContent="HP "+left+" / "+f.card.hp;}
}
function popDamage(sideName,amount,cls,label){
  var stand=document.getElementById(sideName+"Stand");
  if(!stand)return;
  var s=document.createElement("span");
  s.className="dmg-pop"+(cls?" "+cls:"");
  s.textContent=label||("-"+amount);
  stand.appendChild(s);
  setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s);},1100);
}
function animateHit(atkSideName,defSideName,dmg,isSuper,done){
  var atkSpr=document.getElementById(atkSideName+"Sprite");
  var defSpr=document.getElementById(defSideName+"Sprite");
  var screen=document.getElementById("screen");
  if(atkSpr)atkSpr.classList.add(atkSideName==="player"?"lunge-up":"lunge-down");
  blip(520,.08,"square",.03,760);
  setTimeout(function(){
    if(defSpr)defSpr.classList.add(defSideName==="cpu"?"hit-up":"hit-down");
    screen.classList.add("screen-shake");
    blip(160,.18,"sawtooth",.05,60);
    if(navigator.vibrate)navigator.vibrate(60);
    popDamage(defSideName,dmg,isSuper?"super":"");
    var defF=defSideName==="cpu"?S.c.active:S.p.active;
    if(defF)updateHpBar(defSideName,defF);
    setTimeout(function(){
      if(defSpr)defSpr.classList.remove("hit-up","hit-down");
      if(atkSpr)atkSpr.classList.remove("lunge-up","lunge-down");
      screen.classList.remove("screen-shake");
      done();
    },620);
  },330);
}
function faintSequence(sideName,done){
  var spr=document.getElementById(sideName+"Sprite");
  popDamage(sideName,0,"ko","KNOCK OUT!");
  blip(400,.7,"triangle",.05,50);
  if(navigator.vibrate)navigator.vibrate([80,40,120]);
  if(spr)spr.classList.add("fainting");
  setTimeout(done,1050);
}
function discardFighter(side,f){
  side.discard.push(f.card);
  f.energies.forEach(function(){});
  f.energies=[];
}
function resolveKO(loserSide,winnerSide,after){
  var loserKey=loserSide===S.p?"p":"c";
  var f=loserSide.active;
  var sideName=loserKey==="p"?"player":"cpu";
  faintSequence(sideName,function(){
    addLog(loserSide.name+"'s "+f.card.n+" was Knocked Out!");
    discardFighter(loserSide,f);
    loserSide.active=null;
    /* winner takes a prize */
    if(winnerSide.prizes.length){
      var prize=winnerSide.prizes.shift();
      winnerSide.hand.push(prize);
      addLog(winnerSide.name+" took a Prize card ("+winnerSide.prizes.length+" left to take)!");
      if(winnerSide.prizes.length===0){endGame(winnerSide===S.p,"All 6 Prize cards taken!");renderAll();after&&after(true);return;}
    }
    renderAll();
    /* loser must promote or lose */
    if(!loserSide.active&&loserSide.bench.length===0){endGame(winnerSide===S.p,loserSide.name+" has no Pokémon left in play!");after&&after(true);return;}
    after&&after(false);
  });
}
function dealDamage(atkSide,defSide,defF,dmg,label,defSideName,isTrainer){
  defF.dmg+=dmg;
  updateHpBar(defSideName,defF);
  addLog(label+" did "+dmg+" damage to "+defF.card.n+".");
  if(hpLeft(defF)<=0&&defSide.active===defF){
    resolveKO(defSide,atkSide,function(ended){
      if(!ended&&defSide===S.c&&!S.c.active&&S.c.bench.length)promoteCPU();
      renderAll();
    });
  }
}
/* ---------- player attack ---------- */
function playerAttack(ai){
  if(S.busy||S.over||S.phase!=="player"||!S.p.active||!S.c.active)return;
  var atkF=S.p.active,defF=S.c.active,atk=atkF.card.a[ai];
  if(!canPay(atk.c,atkF.energies))return;
  S.busy=true;hideDetail();renderAttacks();
  var calc=calcDamageFor(atkF,defF,atk,"p");
  var shieldUsed=defF.shield;defF.shield=0;
  var boostUsed=atkF.boost;atkF.boost=0;
  addLog("Your "+atkF.card.n+" used "+atk.n+"!");
  setTurn("YOUR "+atk.n.toUpperCase()+"!");
  defF.dmg+=calc.dmg;
  animateHit("player","cpu",calc.dmg,calc.mult>1,function(){
    if(calc.mult>1)addLog("Super effective! Weakness ×2"+(calc.res?" — but Resistance cut "+calc.res:"")+" — "+calc.dmg+" damage!");
    else if(calc.res)addLog(atk.n+" dealt "+calc.dmg+" damage (Resistance −"+calc.res+").");
    else addLog(atk.n+" dealt "+calc.dmg+" damage to "+defF.card.n+".");
    if(shieldUsed)addLog(defF.card.n+"'s shield soaked up part of the hit.");
    if(hpLeft(defF)<=0){
      resolveKO(S.c,S.p,function(gameEnded){
        S.busy=false;
        if(gameEnded){renderAll();return;}
        /* rival promotes */
        promoteCPU();
        renderAll();
        cpuTurn();
      });
    }else{
      S.busy=false;renderAll();
      setTimeout(cpuTurn,650);
    }
  });
}
function promoteCPU(){
  if(S.c.active||!S.c.bench.length)return;
  var best=0;
  S.c.bench.forEach(function(f,i){if(hpLeft(f)>hpLeft(S.c.bench[best]))best=i;});
  S.c.active=S.c.bench.splice(best,1)[0];
  addLog("Rival sent out "+S.c.active.card.n+" ("+hpLeft(S.c.active)+" HP)!");
}
function promotePlayer(idx){
  S.p.active=S.p.bench.splice(idx,1)[0];
  S.mode=null;S.phase="player";
  renderAll();
  var spr=document.getElementById("playerSprite");if(spr)spr.classList.add("summon");
  addLog("Go, "+S.p.active.card.n+"! It's your new Active Pokémon.");
  startPlayerTurn(true);
}
/* ---------- turn flow ---------- */
function stadiumTurnEffects(side,sideKey){
  if(!S.stadium||S.stadium.owner!==sideKey)return;
  var eff=S.stadium.card.eff;
  if(eff.sub==="heal"&&side.active&&side.active.dmg>0){
    var h=Math.min(side.active.dmg,eff.amount||10);side.active.dmg-=h;
    addLog("Stadium "+S.stadium.card.n+": healed "+h+" HP from "+side.name+"'s "+side.active.card.n+".");
  }else if(eff.sub==="energy"&&side.active){
    side.active.energies.push("Colorless");
    addLog("Stadium "+S.stadium.card.n+": +1 Energy on "+side.name+"'s Active.");
  }
}
function startPlayerTurn(fromPromotion){
  if(S.over)return;
  S.turn++;
  S.phase="player";resetFlags();
  stadiumTurnEffects(S.p,"p");
  if(S.p.deck.length===0){endGame(false,"You couldn't draw a card at the start of your turn — your deck ran out!");renderAll();return;}
  drawCards(S.p,1);
  setTurn("YOUR TURN "+S.turn+" — PLAY CARDS, THEN ATTACK");
  atkScrollWanted=true; /* if an attack is already payable, show the buttons */
  renderAll();
}
function cpuTurn(){
  if(S.over)return;
  S.phase="cpu";S.busy=true;hideDetail();
  setTurn("RIVAL'S TURN…");
  renderAll();
  setTimeout(function(){cpuStepDraw();},650);
}
function cpuStepDraw(){
  if(S.over)return;
  if(S.c.deck.length===0){endGame(true,"The Rival couldn't draw at the start of their turn — deck out! You win!");renderAll();return;}
  drawCards(S.c,1);
  stadiumTurnEffects(S.c,"c");
  renderAll();
  setTimeout(cpuStepMain,600);
}
function cpuStepMain(){
  if(S.over)return;
  var me=S.c;
  /* play basics to bench */
  var bi=0;
  while(bi<me.hand.length){
    if(isBasic(me.hand[bi])&&me.bench.length<5){me.bench.push(makeFighter(me.hand.splice(bi,1)[0]));addLog("Rival benched a Pokémon.");}
    else bi++;
  }
  /* evolve first eligible */
  for(var hi=0;hi<me.hand.length;hi++){
    var hc=me.hand[hi];
    if(isPokemon(hc)&&hc.ef){
      var tg=evolveTargets(me,hc);
      if(tg.length){doEvolve(me,hi,tg[0].where,tg[0].idx);break;}
    }
  }
  /* attach energy (1 per turn) to active, else neediest bench */
  var ei=me.hand.findIndex(function(c){return !isPokemon(c)&&catOf(c)==="Energy";});
  if(ei>=0&&me.active){
    var ec=me.hand.splice(ei,1)[0];
    energyProvides(ec).forEach(function(t){me.active.energies.push(t);});
    addLog("Rival attached "+ec.n+" to "+me.active.card.n+".");
  }
  /* trainers: heal if hurt, draw, boost, stadium, shield */
  var used=0,guard=0;
  while(used<3&&guard++<8){
    var played=false;
    for(var ti=0;ti<me.hand.length;ti++){
      var tc=me.hand[ti];
      if(isPokemon(tc)||catOf(tc)==="Energy")continue;
      var cat=catOf(tc),eff=tc.eff;
      var want=(eff.kind==="draw")||(eff.kind==="boost"&&me.active)||(eff.kind==="shield"&&me.active)
        ||(eff.kind==="heal"&&me.active&&me.active.dmg>=30)||(cat==="Stadium"&&!S.stadium)
        ||(eff.kind==="charge"&&me.active)||(eff.kind==="revive"&&me.discard.some(isPokemon));
      if(!want)continue;
      me.hand.splice(ti,1);
      if(cat==="Stadium"){
        if(S.stadium){(S.stadium.owner==="p"?S.p:S.c).discard.push(S.stadium.card);}
        S.stadium={card:tc,owner:"c"};addLog("Rival played the Stadium "+tc.n+"!");
      }else{
        applyTrainerEffect(me,S.p,tc,"c");
        me.discard.push(tc);
      }
      used++;played=true;break;
    }
    if(!played)break;
  }
  /* retreat if active is nearly out and bench is healthier */
  if(me.active&&me.bench.length&&hpLeft(me.active)<=Math.ceil(me.active.card.hp*0.25)){
    var cost=me.active.card.rc.length;
    if(me.active.energies.length>=cost){
      var best=0;me.bench.forEach(function(f,ix){if(hpLeft(f)>hpLeft(me.bench[best]))best=ix;});
      if(hpLeft(me.bench[best])>hpLeft(me.active)){
        for(var k=0;k<cost;k++)me.active.energies.pop();
        var old=doSwapWithBench(me,best);
        addLog("Rival retreated "+old.card.n+" and sent in "+me.active.card.n+".");
      }
    }
  }
  renderAll();
  setTimeout(cpuStepAttack,650);
}
function cpuStepAttack(){
  if(S.over)return;
  var me=S.c,foe=S.p;
  if(!foe.active&&foe.bench.length){
    S.phase="promote";S.busy=false;
    S.mode={kind:"promote",targetSide:"p",hint:"Your Active was Knocked Out! Tap a Benched Pokémon to make it your new Active."};
    setTurn("CHOOSE YOUR NEW ACTIVE POKÉMON");renderAll();return;
  }
  if(!me.active||!foe.active){endPlayerTurnCleanup();return;}
  var bestAi=-1,bestDmg=-1;
  me.active.card.a.forEach(function(a,i){
    if(!canPay(a.c,me.active.energies))return;
    var d=calcDamageFor(me.active,foe.active,a,"c").dmg;
    if(d>bestDmg){bestDmg=d;bestAi=i;}
  });
  if(bestAi<0){
    addLog("Rival's "+me.active.card.n+" doesn't have the Energy to attack yet. Rival ends their turn.");
    endPlayerTurnCleanup();return;
  }
  var atk=me.active.card.a[bestAi];
  var calc=calcDamageFor(me.active,foe.active,atk,"c");
  foe.active.shield=0;me.active.boost=0;
  addLog("Rival's "+me.active.card.n+" used "+atk.n+"!");
  foe.active.dmg+=calc.dmg;
  animateHit("cpu","player",calc.dmg,calc.mult>1,function(){
    if(calc.mult>1)addLog("Super effective against your "+foe.active.card.n+"! "+calc.dmg+" damage!");
    else addLog(atk.n+" dealt "+calc.dmg+" damage to your "+foe.active.card.n+".");
    if(hpLeft(foe.active)<=0){
      resolveKO(S.p,S.c,function(gameEnded){
        S.busy=false;
        if(gameEnded){renderAll();return;}
        if(S.p.bench.length){
          S.phase="promote";
          S.mode={kind:"promote",targetSide:"p",hint:"Your Active was Knocked Out! Tap a Benched Pokémon to make it your new Active."};
          setTurn("CHOOSE YOUR NEW ACTIVE POKÉMON");
          renderAll();
        }
      });
    }else{
      S.busy=false;
      startPlayerTurn(false);
    }
  });
}
function endPlayerTurnCleanup(){
  S.busy=false;
  startPlayerTurn(false);
}
function endGame(won,reason){
  S.over=true;S.phase="over";S.busy=false;S.mode=null;
  renderAll();
  var b=document.getElementById("banner");
  document.getElementById("bannerTitle").textContent=won?"★ YOU WIN! ★":"YOU LOSE…";
  document.getElementById("bannerText").textContent=reason+" "+(won?"Champion stuff!":"Shuffle up and try a fresh 60!");
  b.className="banner show";
  setTurn(won?"VICTORY!":"GAME OVER");
  addLog(won?"You win the duel!":"You lost the duel. Hit New Game to play again!");
  blip(won?784:220,.5,"square",.04,won?1318:110);
  b.scrollIntoView({behavior:"smooth",block:"nearest"});
}
/* ---------- deck builder, saved decks & top decks ---------- */
var ALL_CARDS=POOL.concat(SUPPORT);
var BY_ID={},BY_NAME={};
ALL_CARDS.forEach(function(c){BY_ID[c.id]=c;BY_NAME[c.n]=c;});
function isBasicEnergy(c){return !!c&&c.sup==="Energy"&&c.sub&&c.sub.indexOf("Basic")>=0;}
function deckFromIds(ids){return shuffle(ids.map(function(id){return BY_ID[id];}).filter(Boolean).map(function(c){return cloneCard(c);}));}
function validateDeckIds(ids){
  var cards=ids.map(function(id){return BY_ID[id];}).filter(Boolean);
  var byName={},byCat={},basics=0,i;
  for(i=0;i<cards.length;i++){var c=cards[i];byName[c.n]=(byName[c.n]||0)+1;var cat=catOf(c);byCat[cat]=(byCat[cat]||0)+1;if(isBasic(c))basics++;}
  var errors=[];
  if(cards.length!==60)errors.push(cards.length<60?("It has "+cards.length+" cards — add "+(60-cards.length)+" more to reach exactly 60."):("It has "+cards.length+" cards — remove "+(cards.length-60)+" to get down to exactly 60."));
  for(var n in byName){if(byName[n]>4&&!isBasicEnergy(BY_NAME[n]))errors.push(byName[n]+" copies of "+n+" — max 4 copies of any card (only Basic Energy is unlimited).");}
  if(basics<1)errors.push("No Basic Pokémon yet — a playable deck needs at least 1 Basic Pokémon.");
  return {total:cards.length,byName:byName,byCat:byCat,basics:basics,errors:errors,playable:errors.length===0};
}
function typeBreakdown(ids){
  var v=validateDeckIds(ids),t=v.byCat;
  var trainers=(t["Item"]||0)+(t["Supporter"]||0)+(t["Stadium"]||0)+(t["Pokémon Tool"]||0);
  return (t["Pokémon"]||0)+" Pokémon • "+trainers+" Trainers • "+(t["Energy"]||0)+" Energy";
}
/* famous real decks from the classic era, rebuilt only from cards in this game's pool */
var TOP_DECKS=[
  {name:"Haymaker",desc:"The original tournament terror (1999). Cheap, fast Basics — Hitmonchan, Electabuzz, Scyther and Magmar — hit hard from turn one while PlusPower, Gust of Wind and Energy Removal keep the other side off balance.",list:[["Hitmonchan",4],["Electabuzz",4],["Scyther",3],["Magmar",3],["Professor Oak",4],["Bill",4],["PlusPower",4],["Energy Removal",4],["Gust of Wind",4],["Computer Search",2],["Item Finder",2],["Switch",2],["Scoop Up",2],["Super Energy Removal",2],["Fighting Energy",7],["Lightning Energy",6],["Double Colorless Energy",3]]},
  {name:"Raindance",desc:"Blastoise's Rain Dance pours Water Energy onto the whole team, so Lapras, Articuno and Gyarados attack at full power right away. Pokémon Breeder skips Wartortle and gets Blastoise out fast.",list:[["Squirtle",4],["Wartortle",2],["Blastoise",3],["Lapras",3],["Articuno",2],["Magikarp",3],["Gyarados",2],["Professor Oak",3],["Bill",4],["Pokémon Breeder",3],["Computer Search",3],["Item Finder",2],["Pokémon Trader",2],["Gust of Wind",2],["Energy Retrieval",2],["Water Energy",20]]},
  {name:"Do the Wave",desc:"Wigglytuff's Do the Wave hits harder for every Pokémon on your Bench, so the deck floods the Bench with sturdy Basics like Scyther, Hitmonchan and Chansey, then waves for big damage.",list:[["Jigglypuff",4],["Wigglytuff",3],["Scyther",3],["Hitmonchan",3],["Electabuzz",2],["Chansey",2],["Professor Oak",4],["Bill",4],["PlusPower",4],["Gust of Wind",3],["Computer Search",3],["Item Finder",2],["Switch",2],["Energy Removal",3],["Double Colorless Energy",4],["Fighting Energy",5],["Lightning Energy",5],["Grass Energy",4]]},
  {name:"Damage Swap",desc:"Alakazam moves damage counters around like chess pieces while Chansey soaks up hits and Mr. Mime blocks big attacks. Pokémon Center then wipes all that moved damage away in one play.",list:[["Abra",4],["Kadabra",3],["Alakazam",3],["Mr. Mime",3],["Chansey",3],["Kangaskhan",2],["Professor Oak",3],["Bill",4],["Pokémon Center",3],["Pokémon Breeder",2],["Computer Search",3],["Item Finder",2],["Scoop Up",3],["Switch",2],["Gust of Wind",2],["Psychic Energy",16],["Double Colorless Energy",2]]},
  {name:"Feraligatr Riptide",desc:"A Neo Genesis favourite. Feraligatr's Riptide grows stronger for every Water Energy in the discard pile, with Gyarados and Suicune backing it up and Item Finder recycling your best Trainers.",list:[["Totodile",4],["Croconaw",3],["Feraligatr",3],["Magikarp",3],["Gyarados",2],["Suicune",2],["Professor Elm",4],["Bill",3],["Computer Search",2],["Item Finder",3],["Pokémon Trader",3],["Gust of Wind",2],["Energy Charge",2],["Gold Berry",2],["Focus Band",2],["Water Energy",20]]},
  {name:"Sneasel Beatdown",desc:"Neo-era speed and disruption. Sneasel's Beat Up can swing for huge damage with a full Bench, Slowking's Mind Games messes with the Rival's plans, and Murkrow locks a hurt Pokémon in place.",list:[["Sneasel",4],["Murkrow",3],["Jigglypuff",3],["Wigglytuff",2],["Slowpoke",3],["Slowking",2],["Professor Elm",4],["PlusPower",4],["Gust of Wind",3],["Item Finder",3],["Gold Berry",3],["Computer Search",2],["Energy Charge",2],["Mary",2],["Darkness Energy",4],["Rainbow Energy",4],["Double Colorless Energy",4],["Psychic Energy",8]]},
  {name:"Charizard Fire Spin",desc:"The theme-deck favourite, tuned up. Build to Charizard's 100-damage Fire Spin and Arcanine's Take Down, with Pokémon Breeder as a shortcut and plenty of Fire Energy to feed them.",list:[["Charmander",4],["Charmeleon",3],["Charizard",3],["Growlithe",3],["Arcanine",2],["Magmar",3],["Professor Oak",4],["Bill",4],["Pokémon Breeder",2],["Computer Search",3],["Item Finder",2],["Pokémon Trader",2],["Switch",2],["Energy Retrieval",3],["Gust of Wind",2],["Fire Energy",18]]},
  {name:"Meganium Wild Growth",desc:"Meganium doubles every Grass Energy attached to your Grass Pokémon, powering up Scyther, Heracross and Pinsir in a hurry. Professor Elm and Pokémon Trader keep the evolution line flowing.",list:[["Chikorita",4],["Bayleef",3],["Meganium",3],["Scyther",3],["Heracross",3],["Pinsir",2],["Professor Elm",4],["Bill",4],["Pokémon Breeder",2],["Computer Search",2],["Item Finder",2],["Pokémon Trader",3],["Gust of Wind",2],["Gold Berry",2],["Switch",2],["Grass Energy",19]]}
];
function topDeckIds(entry){
  var ids=[];
  entry.list.forEach(function(pair){var c=BY_NAME[pair[0]];if(!c)return;for(var i=0;i<pair[1];i++)ids.push(c.id);});
  return ids;
}
/* which deck the player starts the next duel with */
var deckSelection={kind:"auto"};
function resolvePlayerDeck(){
  if(deckSelection.kind==="saved"){
    var sd=null,i;
    for(i=0;i<savedDecks.length;i++)if(savedDecks[i].id===deckSelection.id)sd=savedDecks[i];
    if(!sd)return {error:"That saved deck could not be found any more — pick a different deck for this duel."};
    var v=validateDeckIds(sd.cards);
    if(!v.playable)return {error:"\""+sd.name+"\" isn't playable yet: "+v.errors.join(" ")};
    return {deck:deckFromIds(sd.cards),label:"your saved deck \""+sd.name+"\""};
  }
  if(deckSelection.kind==="top"){
    var td=null,j;
    for(j=0;j<TOP_DECKS.length;j++)if(TOP_DECKS[j].name===deckSelection.name)td=TOP_DECKS[j];
    if(!td)return {error:"That Top Deck could not be found — pick a different deck for this duel."};
    return {deck:deckFromIds(topDeckIds(td)),label:"the Top Deck \""+td.name+"\""};
  }
  if(deckSelection.kind==="custom"){
    var v2=validateDeckIds(deckSelection.ids||[]);
    if(!v2.playable)return {error:"The deck in your builder isn't playable yet: "+v2.errors.join(" ")};
    return {deck:deckFromIds(deckSelection.ids),label:"your deck \""+(deckSelection.label||"My Deck")+"\""};
  }
  var pr=shuffle([["Grass","Water"],["Fire","Lightning"],["Psychic","Fighting"],["Water","Fire"],["Lightning","Grass"],["Fighting","Psychic"]])[0];
  return {deck:buildDeck(pr),label:"the auto-built deck ("+pr.join(" + ")+")"};
}
/* ---------- saved decks & draft (kept in this browser) ---------- */
var savedDecks=[];
function loadSavedDecks(){
  try{var raw=window.localStorage.getItem("spriteDuel.savedDecks.v1");if(raw){var arr=JSON.parse(raw);if(arr&&arr.length)savedDecks=arr.filter(function(d){return d&&d.name&&d.cards;});}}catch(e){}
}
function storeSavedDecks(){try{window.localStorage.setItem("spriteDuel.savedDecks.v1",JSON.stringify(savedDecks));}catch(e){}}
var builderDeck=[],builderName="";
function saveDraft(){try{window.localStorage.setItem("spriteDuel.draft.v1",JSON.stringify({name:builderName,cards:builderDeck}));}catch(e){}}
function loadDraft(){
  try{var raw=window.localStorage.getItem("spriteDuel.draft.v1");if(raw){var d=JSON.parse(raw);if(d){builderName=d.name||"";builderDeck=(d.cards||[]).filter(function(id){return BY_ID[id];});}}}catch(e){}
}
/* ---------- builder rendering ---------- */
function builderMsg(t){document.getElementById("builderMsg").textContent=t||"";}
function countInBuilder(c){var n=0;for(var i=0;i<builderDeck.length;i++)if(BY_ID[builderDeck[i]]&&BY_ID[builderDeck[i]].n===c.n)n++;return n;}
function addBlockReason(c){
  if(builderDeck.length>=60)return "Your deck is full at 60 cards — remove a card first.";
  if(countInBuilder(c)>=4&&!isBasicEnergy(c))return c.n+" is already at 4 copies, the max. Only Basic Energy has no limit.";
  return null;
}
function renderBuilderStatus(){
  var v=validateDeckIds(builderDeck);
  document.getElementById("bldTotal").textContent=v.total;
  document.getElementById("bldProg").style.width=Math.min(100,Math.round(v.total/60*100))+"%";
  document.getElementById("bldBasics").innerHTML="<small>BASIC POKÉMON: "+v.basics+"</small>";
  var checks="";
  checks+='<li class="'+(v.total===60?"ok":"")+'">'+(v.total===60?"✓":"✗")+" Exactly 60 cards ("+v.total+"/60)</li>";
  checks+='<li class="'+(v.basics>=1?"ok":"")+'">'+(v.basics>=1?"✓":"✗")+" At least 1 Basic Pokémon ("+v.basics+")</li>";
  var over=[];for(var n in v.byName)if(v.byName[n]>4&&!isBasicEnergy(BY_NAME[n]))over.push(n);
  checks+='<li class="'+(over.length?"":"ok")+'">'+(over.length?("✗ Over 4 copies: "+esc(over.join(", "))):"✓ Max 4 copies per card (Basic Energy unlimited)")+"</li>";
  checks+='<li class="'+(v.playable?"ok":"")+'">'+(v.playable?"✓ Ready to play!":"Not playable yet")+"</li>";
  document.getElementById("bldChecks").innerHTML=checks;
  var cats=["Pokémon","Item","Supporter","Stadium","Pokémon Tool","Energy"],tc="";
  cats.forEach(function(cat){tc+='<span class="tc">'+esc(cat)+": "+(v.byCat[cat]||0)+"</span>";});
  document.getElementById("bldTypeCounts").innerHTML=tc;
  document.getElementById("playDeckBtn").disabled=!v.playable;
  document.getElementById("playDeckBtn").textContent=v.playable?"▶ Play with this deck":"▶ Play with this deck (needs a legal 60 first)";
}
function renderMyDeck(){
  var el=document.getElementById("myDeckList");
  if(!builderDeck.length){el.innerHTML='<p class="mydeck-empty">No cards yet — search the pool below and tap + Add.</p>';return;}
  var order=[],seen={};
  builderDeck.forEach(function(id){if(!seen[id]){seen[id]=true;order.push(id);}});
  var h="";
  order.forEach(function(id){
    var c=BY_ID[id];if(!c)return;var n=countInBuilder(c);
    h+='<div class="drow"><span class="dn">'+esc(c.n)+"<small>"+esc(isPokemon(c)?(c.t.join("/")+" • "+c.s+" • "+c.hp+" HP"):catOf(c))+" • "+esc(c.id)+'</small></span>'
      +'<span class="dc">×'+n+'</span>'
      +'<button class="mini-btn" data-minus="'+id+'" aria-label="Remove one '+esc(c.n)+'">−</button>'
      +'<button class="mini-btn" data-plus="'+id+'" aria-label="Add one more '+esc(c.n)+'"'+(addBlockReason(c)?" disabled":"")+'>+</button></div>';
  });
  el.innerHTML=h;
  el.querySelectorAll("[data-minus]").forEach(function(b){b.addEventListener("click",function(){
    var id=b.getAttribute("data-minus"),ix=builderDeck.lastIndexOf(id);
    if(ix>=0)builderDeck.splice(ix,1);
    saveDraft();renderBuilder();builderMsg("Removed one "+(BY_ID[id]?BY_ID[id].n:"card")+".");
  });});
  el.querySelectorAll("[data-plus]").forEach(function(b){b.addEventListener("click",function(){
    var c=BY_ID[b.getAttribute("data-plus")];if(!c)return;var r=addBlockReason(c);
    if(r){builderMsg(r);return;}
    builderDeck.push(c.id);saveDraft();renderBuilder();builderMsg("Added "+c.n+" (×"+countInBuilder(c)+").");
  });});
}
function builderCardHTML(c){
  var bg=isPokemon(c)?(CARD_BG[c.t[0]]||CARD_BG.Colorless):supBG(c);
  var inDeck=countInBuilder(c),block=addBlockReason(c);
  var thumb=isPokemon(c)?'<span class="spr"><img alt="" data-bspr2="'+c.d+'"></span>':'<span class="scanthumb"><img alt="" src="'+esc(c.img)+'" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></span>';
  var sub=isPokemon(c)?(esc(c.t.join("/")+" • "+c.s+" • "+c.hp+" HP • "+c.id)):(esc(catOf(c)+" • "+c.eff.label+" • "+c.id));
  return '<div class="bld-card" data-bcard="'+c.id+'" style="background:'+bg+'">'
    +'<button class="spk" data-bspk="'+c.id+'" aria-label="Read '+esc(c.n)+' aloud">'+speakerSVG()+"</button>"
    +thumb+'<span class="nm">'+esc(c.n)+'</span><span class="sub2">'+sub+'</span>'
    +'<span class="addrow"><button class="add-btn" data-add="'+c.id+'"'+(block?" disabled":"")+">"+(block?"Can't add":"＋ Add")+'</button>'
    +(inDeck?'<span class="indeck">×'+inDeck+" IN DECK</span>":"")+"</span></div>";
}
function renderBuilderGrid(){
  var q=(document.getElementById("builderSearch").value||"").toLowerCase();
  var f=document.getElementById("builderFilter").value;
  var el=document.getElementById("builderGrid"),prevScroll=el.scrollTop,h="",shown=0,total=0;
  for(var i=0;i<ALL_CARDS.length;i++){
    var c=ALL_CARDS[i];
    if(f&&catOf(c)!==f)continue;
    if(q&&c.n.toLowerCase().indexOf(q)<0&&c.id.toLowerCase().indexOf(q)<0&&catOf(c).toLowerCase().indexOf(q)<0&&(!isPokemon(c)||c.t.join(" ").toLowerCase().indexOf(q)<0))continue;
    total++;
    if(shown<120){h+=builderCardHTML(c);shown++;}
  }
  el.innerHTML=h||'<p class="mydeck-empty">No cards match that search.</p>';
  el.scrollTop=prevScroll;
  document.getElementById("builderGridNote").textContent=total>shown?("Showing the first "+shown+" of "+total+" matching cards — search or filter to narrow it down."):total+" matching cards.";
  el.querySelectorAll("img[data-bspr2]").forEach(function(img){spriteFallback(img,+img.getAttribute("data-bspr2"));img.src=spriteURL(+img.getAttribute("data-bspr2"));});
  el.querySelectorAll("[data-bspk]").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();var c=BY_ID[b.getAttribute("data-bspk")];if(c)speakCard(c);});});
  el.querySelectorAll("[data-add]").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();addToBuilder(b.getAttribute("data-add"));});});
  el.querySelectorAll("[data-bcard]").forEach(function(card){card.addEventListener("click",function(){addToBuilder(card.getAttribute("data-bcard"));});});
}
function addToBuilder(id){
  var c=BY_ID[id];if(!c)return;
  var r=addBlockReason(c);
  if(r){builderMsg(r);return;}
  builderDeck.push(id);saveDraft();renderBuilder();
  builderMsg("Added "+c.n+" — now ×"+countInBuilder(c)+" in your deck ("+builderDeck.length+"/60).");
  blip(620,.08,"square",.03,880);
}
function renderBuilder(){renderBuilderStatus();renderMyDeck();renderBuilderGrid();}
/* ---------- saved decks UI ---------- */
function renderSaved(){
  var el=document.getElementById("savedList");
  if(!savedDecks.length){el.innerHTML='<p class="mydeck-empty">No saved decks yet. Build one above and tap Save deck, or save a copy of a Top Deck.</p>';return;}
  var h="";
  savedDecks.forEach(function(d){
    var v=validateDeckIds(d.cards);
    h+='<div class="saved-row"><div class="sn">'+esc(d.name)+'</div><div class="sm">'+v.total+" cards • "+typeBreakdown(d.cards)+" • "+(v.playable?"✓ Legal &amp; playable":"Not playable yet: "+esc(v.errors[0]||""))+'</div>'
      +'<div class="btns"><button class="small-btn blue" data-load="'+d.id+'">Open in builder</button>'
        +'<button class="small-btn play" data-play="'+d.id+'"'+(v.playable?"":" disabled")+">▶ Play with this deck</button>"
      +'<button class="small-btn" data-del="'+d.id+'">Delete</button></div></div>';
  });
  el.innerHTML=h;
  el.querySelectorAll("[data-load]").forEach(function(b){b.addEventListener("click",function(){
    var d=savedDecks.filter(function(x){return x.id===b.getAttribute("data-load");})[0];if(!d)return;
    builderDeck=d.cards.slice();builderName=d.name;document.getElementById("deckName").value=d.name;
    saveDraft();renderBuilder();builderMsg("Opened \""+d.name+"\" in the builder — swap any cards you like, then Save deck to keep your changes.");
  });});
  el.querySelectorAll("[data-play]").forEach(function(b){b.addEventListener("click",function(){
    deckSelection={kind:"saved",id:b.getAttribute("data-play")};renderDeckChoice();showTab("duel");newGame();
    document.getElementById("screen").scrollIntoView({behavior:"smooth",block:"start"});
  });});
  el.querySelectorAll("[data-del]").forEach(function(b){b.addEventListener("click",function(){
    var id=b.getAttribute("data-del");
    var d=savedDecks.filter(function(x){return x.id===id;})[0];
    savedDecks=savedDecks.filter(function(x){return x.id!==id;});
    if(deckSelection.kind==="saved"&&deckSelection.id===id)deckSelection={kind:"auto"};
    storeSavedDecks();renderSaved();renderDeckChoice();
    builderMsg("Deleted \""+(d?d.name:"that deck")+"\".");
  });});
}
function saveCurrentDeck(){
  var name=(document.getElementById("deckName").value||"").trim()||"My Deck";
  builderName=name;
  if(!builderDeck.length){builderMsg("Your deck is empty — add some cards first, then save.");return;}
  var existing=null,i;
  for(i=0;i<savedDecks.length;i++)if(savedDecks[i].name.toLowerCase()===name.toLowerCase())existing=savedDecks[i];
  if(existing){existing.cards=builderDeck.slice();}
  else savedDecks.push({id:"d"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:name,cards:builderDeck.slice()});
  storeSavedDecks();saveDraft();renderSaved();renderDeckChoice();
  var v=validateDeckIds(builderDeck);
  builderMsg("Saved \""+name+"\" ("+v.total+"/60) in this browser."+(v.playable?" It's legal and ready to play!":" It isn't playable yet: "+v.errors.join(" ")));
}
/* ---------- deck chooser ---------- */
function renderDeckChoice(){
  var sel=document.getElementById("deckChoice"),hint=document.getElementById("deckChoiceHint");
  var cur=deckSelection.kind==="saved"?("saved:"+deckSelection.id):deckSelection.kind;
  var h='<option value="auto">Auto-built deck (random types)</option>';
  if(deckSelection.kind==="custom")h+='<option value="custom">▶ "'+esc(deckSelection.label||"My Deck")+'" (from the deck builder)</option>';
  if(deckSelection.kind==="top")h+='<option value="top">▶ Top Deck: '+esc(deckSelection.name)+"</option>";
  savedDecks.forEach(function(d){
    var v=validateDeckIds(d.cards);
    h+='<option value="saved:'+d.id+'">💾 '+esc(d.name)+" ("+v.total+"/60"+(v.playable?", playable":", not playable yet")+")</option>";
  });
  sel.innerHTML=h;
  sel.value=cur==="auto"||cur==="custom"||cur==="top"?cur:cur;
  if(sel.selectedIndex<0)sel.value="auto";
  if(deckSelection.kind==="saved"){
    var sd=savedDecks.filter(function(x){return x.id===deckSelection.id;})[0];
    hint.textContent=sd?("Next duel: your saved deck \""+sd.name+"\". The Rival always plays an auto-built deck."):"Pick a deck for your next duel. The Rival always plays an auto-built deck.";
  }else if(deckSelection.kind==="top")hint.textContent="Next duel: the Top Deck \""+deckSelection.name+"\". The Rival always plays an auto-built deck.";
  else if(deckSelection.kind==="custom")hint.textContent="Next duel: the deck you just built, \""+(deckSelection.label||"My Deck")+"\". The Rival always plays an auto-built deck.";
  else hint.textContent="Next duel: a fresh auto-built deck. Pick one of your saved decks here to play it instead. The Rival always plays an auto-built deck.";
}
/* ---------- top decks UI ---------- */
function renderTopDecks(){
  var el=document.getElementById("topList"),h="";
  TOP_DECKS.forEach(function(td,ix){
    var ids=topDeckIds(td),v=validateDeckIds(ids);
    h+='<div class="top-row"><div class="sn">'+esc(td.name)+'</div><div class="sm">60 cards • '+typeBreakdown(ids)+(v.playable?" • ✓ Legal":"")+'</div><p class="sd">'+esc(td.desc)+'</p>'
      +'<div class="btns"><button class="small-btn play" data-topplay="'+ix+'">▶ Play this deck</button>'
      +'<button class="small-btn blue" data-topcopy="'+ix+'">💾 Save a copy to my decks</button></div></div>';
  });
  el.innerHTML=h;
  el.querySelectorAll("[data-topplay]").forEach(function(b){b.addEventListener("click",function(){
    var td=TOP_DECKS[+b.getAttribute("data-topplay")];
    deckSelection={kind:"top",name:td.name};renderDeckChoice();showTab("duel");newGame();
    document.getElementById("screen").scrollIntoView({behavior:"smooth",block:"start"});
  });});
  el.querySelectorAll("[data-topcopy]").forEach(function(b){b.addEventListener("click",function(){
    var td=TOP_DECKS[+b.getAttribute("data-topcopy")];
    var name=td.name,taken=function(nm){return savedDecks.some(function(d){return d.name.toLowerCase()===nm.toLowerCase();});};
    if(taken(name)){name=td.name+" (my copy)";var k=2;while(taken(name)){name=td.name+" (my copy "+k+")";k++;}}
    var entry={id:"d"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:name,cards:topDeckIds(td)};
    savedDecks.push(entry);storeSavedDecks();
    builderDeck=entry.cards.slice();builderName=entry.name;document.getElementById("deckName").value=entry.name;
    saveDraft();renderBuilder();renderSaved();renderDeckChoice();
    builderMsg("Saved a copy of \""+td.name+"\" as \""+name+"\" and opened it here in the builder — swap any cards you don't like, then tap Save deck to keep your version.");
    showTab("build");
    document.getElementById("deckBuilder").scrollIntoView({behavior:"smooth",block:"start"});
  });});
}
/* ---------- tabs (Duel / Build a Deck / Top Decks) ---------- */
function showTab(name){
  ["duel","build","top"].forEach(function(t){
    var p=document.getElementById("tab-"+t);if(p)p.hidden=(t!==name);
  });
  document.querySelectorAll(".tabbtn").forEach(function(b){
    var on=b.getAttribute("data-tab")===name;
    b.classList.toggle("active",on);b.setAttribute("aria-selected",on?"true":"false");
  });
}
document.querySelectorAll(".tabbtn").forEach(function(b){
  b.addEventListener("click",function(){showTab(b.getAttribute("data-tab"));});
});
/* ---------- builder wiring & init ---------- */
document.getElementById("deckName").addEventListener("input",function(){builderName=this.value;saveDraft();});
document.getElementById("builderSearch").addEventListener("input",renderBuilderGrid);
document.getElementById("builderFilter").addEventListener("change",renderBuilderGrid);
document.getElementById("saveDeckBtn").addEventListener("click",saveCurrentDeck);
document.getElementById("clearDeckBtn").addEventListener("click",function(){
  builderDeck=[];saveDraft();renderBuilder();builderMsg("Cleared your deck. Saved decks were not touched.");
});
document.getElementById("playDeckBtn").addEventListener("click",function(){
  var v=validateDeckIds(builderDeck);
  if(!v.playable){builderMsg("This deck isn't playable yet: "+v.errors.join(" "));return;}
  deckSelection={kind:"custom",ids:builderDeck.slice(),label:(document.getElementById("deckName").value||"").trim()||"My Deck"};
  renderDeckChoice();showTab("duel");newGame();
  document.getElementById("screen").scrollIntoView({behavior:"smooth",block:"start"});
});
document.getElementById("deckChoice").addEventListener("change",function(){
  var val=this.value;
  if(val==="auto")deckSelection={kind:"auto"};
  else if(val.indexOf("saved:")===0)deckSelection={kind:"saved",id:val.slice(6)};
  /* "custom" / "top" keep the selection that created them */
  renderDeckChoice();
});
loadSavedDecks();loadDraft();
document.getElementById("deckName").value=builderName;
renderTopDecks();renderSaved();renderDeckChoice();renderBuilder();
/* ---------- pool browser (all 412 cards) ---------- */
var ALLP=[];
POOL.forEach(function(c){ALLP.push({c:c,poke:true});});
SUPPORT.forEach(function(c){ALLP.push({c:c,poke:false});});
function renderPool(filter){
  var el=document.getElementById("poolList");
  var f=(filter||"").toLowerCase(),shown=0,h="";
  for(var i=0;i<ALLP.length&&shown<300;i++){
    var it=ALLP[i],c=it.c;
    if(f&&c.n.toLowerCase().indexOf(f)<0&&(it.poke?String(c.d):catOf(c).toLowerCase()).indexOf(f)<0)continue;
    shown++;
    var thumb=it.poke?'<img alt="" data-pspr="'+c.d+'">':'<img class="scanth" alt="" src="'+esc(c.img)+'" loading="lazy" onerror="this.style.display=\'none\'">';
    var sub=it.poke?(c.hp+" HP • "+esc(c.id)):(esc(catOf(c))+" • "+esc(c.id));
    h+='<div class="pool-item">'+thumb+"<span>"+esc(c.n)+"<br><small>"+sub+"</small></span>"
      +'<button data-poolspk="'+i+'" aria-label="Read '+esc(c.n)+' aloud">'+speakerSVG()+"</button></div>";
  }
  el.innerHTML=h||"<p>No cards match that search.</p>";
  el.querySelectorAll("img[data-pspr]").forEach(function(img){spriteFallback(img,+img.getAttribute("data-pspr"));img.src=spriteURL(+img.getAttribute("data-pspr"));});
  el.querySelectorAll("[data-poolspk]").forEach(function(btn){
    btn.addEventListener("click",function(){speakCard(ALLP[+btn.getAttribute("data-poolspk")].c);});
  });
}
document.getElementById("poolSearch").addEventListener("input",function(){renderPool(this.value);});
document.querySelector("details.pool").addEventListener("toggle",function(){if(this.open)renderPool(document.getElementById("poolSearch").value);});
var fanResizeT=null;
window.addEventListener("resize",function(){if(fanResizeT)clearTimeout(fanResizeT);fanResizeT=setTimeout(function(){if(S)renderHand();},160);});
document.getElementById("newDuel").addEventListener("click",newGame);
document.getElementById("againBtn").addEventListener("click",newGame);
document.getElementById("poolPill").textContent=ALLP.length+" REAL TCG CARDS";
document.getElementById("poolSummary").textContent="📖 BROWSE ALL "+ALLP.length+" LEGAL TCG CARDS IN THE POOL";
newGame();
}
