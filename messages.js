// What the reminders say. Each line is [who says it, the line].
// {p} is the name of a drooping priority, {f} its flower, {d} the days since it was watered, {n} days away from the garden.
// Add lines anywhere: a line is only repeated once every other line in its group has been used.
const WHO = { owl: 'The owl', monkey: 'The monkey', robin: 'The robin', fox: 'The fox', snail: 'The snail', garden: 'Your garden' };
const LINES = {
  // any ordinary day with something left to water
  general: [
    ['owl', 'I have reviewed the evidence. You should come and water something.'],
    ['owl', 'One missed day barely matters, according to the research. I am still looking at you, though.'],
    ['owl', 'I stayed awake all day for this. I am an owl. Please appreciate it.'],
    ['owl', 'Hypothesis: you will open the garden in the next five minutes. Let us test it.'],
    ['owl', 'My sample size is one, and it is you.'],
    ['owl', 'I turned my head all the way round and still could not see you.'],
    ['owl', 'Correlation is not causation. But you water things and they grow. Suspicious.'],
    ['owl', 'I would like to report a significant absence of watering.'],
    ['owl', 'Peer review is in. Reviewer two says water the plants.'],
    ['owl', 'You do not need motivation. You need about forty seconds and a thumb.'],
    ['owl', 'Who? You. That is who.'],
    ['owl', 'I prepared a lecture on follow-through. Water something and I will spare you.'],
    ['owl', 'The control group did nothing today. Do not be the control group.'],
    ['owl', 'I asked the fox for a second opinion. We regret asking the fox.'],
    ['monkey', 'I have your watering can. Come and get it.'],
    ['monkey', 'I did not take anything today. Do not check.'],
    ['monkey', 'Somebody ate a petal. It was not me. It was delicious.'],
    ['monkey', 'I am holding one of your tulips hostage. My demand is water.'],
    ['monkey', 'I learned to use the tap. Nobody is happy about it. Please hurry.'],
    ['monkey', 'I read your notes. I have questions.'],
    ['monkey', 'Bring snacks. Or water. Mostly snacks.'],
    ['monkey', 'I am in charge until you get here. I have made changes.'],
    ['monkey', 'I found something shiny. It was a drop of water. We need more.'],
    ['monkey', 'The owl says I am not allowed to message you. Hello!'],
    ['monkey', 'I swapped all the name signs. Joking. Come and check, though.'],
    ['monkey', 'Quick, while the owl is not looking. Water something.'],
    ['monkey', 'I have been sitting on this fence for hours. Do something interesting.'],
    ['monkey', 'I put it back. Whatever you think is missing, I put it back.'],
    ['robin', 'I noticed you have not been in yet. I notice everything. It is my whole thing.'],
    ['robin', 'You looked at your phone. I noticed. You are looking at it now.'],
    ['robin', 'It is quiet out here. A little too quiet.'],
    ['robin', 'Something is dry. I will not say what. I am just mentioning it.'],
    ['robin', 'I counted the drops today. It was a short count.'],
    ['robin', 'There is a gap in today shaped exactly like you.'],
    ['robin', 'You usually do this. I have it written down.'],
    ['robin', 'Small update from the fence. Still waiting. Lovely view.'],
    ['robin', 'I sang your song twice. You missed it. I will do it once more.'],
    ['robin', 'The soil has opinions. I am only passing them on.'],
    ['robin', 'Did you do one of them already? You have to come and tell us.'],
    ['robin', 'Not to gossip, but the plants have been asking about you.'],
    ['fox', 'I dare you to water something before you finish reading this. Too late.'],
    ['fox', 'Bet you cannot open the garden with your other thumb.'],
    ['fox', 'Do the smallest one. Then act as if it was enormous.'],
    ['fox', 'Close this and do nothing. See? Now you want to.'],
    ['fox', 'I have huge ears and I still have not heard any watering.'],
    ['fox', 'Five minutes. Any priority. Winner gets nothing.'],
    ['fox', 'Pick a plant with your eyes closed. Do that one.'],
    ['fox', 'Water something in total silence, like a spy.'],
    ['fox', 'I will race you. I have already started.'],
    ['fox', 'Tell nobody. Just go in, water one thing, and leave.'],
    ['fox', 'The snail thinks you will not come today. I have money on you.'],
    ['fox', 'Do the boring one first. Dramatically.'],
    ['snail', 'I moved. Did you?'],
    ['snail', 'No rush. Honestly. None at all.'],
    ['snail', '...'],
    ['snail', 'One more step today, if you water something. I have my shoes on.'],
    ['snail', 'I am the slowest one here and I still arrived before you.'],
    ['snail', 'I can see December from here. Just about.'],
    ['snail', 'I packed for the journey. Then I remembered I am the house.'],
    ['snail', 'Slow is fine. Parked is different.'],
    ['snail', 'I have been leaning forward since this morning.'],
    ['garden', 'Your garden is open. No ticket needed.'],
    ['garden', 'A small drama is unfolding in the flower bed. You had better come.'],
    ['garden', 'Today still has room for one good thing.'],
    ['garden', 'We saved you a sunny spot.'],
    ['garden', 'Somebody in here is thirsty, and it is not the monkey this time.'],
    ['garden', 'This is your sign. An actual wooden one, stuck in the soil.'],
    ['garden', 'Roots do not grow themselves. Well, they do. But it is nicer with you here.'],
    ['garden', 'Breaking news: local garden still waiting. More at the gate.'],
    ['garden', 'The bees held a meeting. You came up.'],
    ['garden', 'You did something good today, did you not? Come and put it on the record.'],
    ['garden', 'We are not saying it is an emergency. The tulips are saying that.'],
  ],
  // everything is already watered
  done: [
    ['owl', 'Everything is watered. I have nothing to add, which is rare.'],
    ['owl', 'Results are in. You did the thing. Highly significant.'],
    ['owl', 'All watered. I will be citing you.'],
    ['monkey', 'All watered? Then nobody will miss the watering can.'],
    ['monkey', 'You finished everything. Suspicious. I respect it.'],
    ['monkey', 'Good work today. I stole you a medal. Do not ask whose.'],
    ['robin', 'I noticed what you did today. All of it.'],
    ['robin', 'Not one dry plant. I checked twice.'],
    ['robin', 'You were here already. The leaves told me.'],
    ['fox', 'Everything done? Fine. I dare you to rest.'],
    ['fox', 'You win today. I demand a rematch tomorrow.'],
    ['snail', 'We moved today. Both of us.'],
    ['snail', 'One step. Good step.'],
    ['garden', 'Nothing needed. We just wanted to say well done.'],
    ['garden', 'All quiet, all watered. Enjoy the rest of your day.'],
    ['garden', 'Full marks, full flower beds, full monkey.'],
  ],
  // one priority is drooping
  droop: [
    ['owl', 'My diagnosis for “{p}”: thirst. The treatment is simple.'],
    ['owl', '“{p}” has gone {d} days without water. The prognosis is excellent if you come today.'],
    ['owl', 'I examined “{p}”. The roots are fine. The attitude needs work.'],
    ['owl', 'A very small amount of “{p}” would count. I checked.'],
    ['monkey', '“{p}” is drooping. I tried to prop it up with a stick. Please come.'],
    ['monkey', 'I promise I did not touch “{p}”. It is just like that now.'],
    ['monkey', '“{p}” looked at me and sighed. Plants should not be able to do that.'],
    ['monkey', 'If you do not want “{p}”, I will take it. That was a threat. Water it.'],
    ['robin', 'I have noticed “{p}”. It has noticed you too.'],
    ['robin', '“{p}” has been dry for {d} days. I only count. I do not judge.'],
    ['robin', 'Everyone in here is pretending not to look at “{p}”.'],
    ['robin', 'The {f} by the fence is leaning. The sign says “{p}”.'],
    ['fox', 'I dare you to do the tiniest possible bit of “{p}”. Embarrassingly tiny.'],
    ['fox', 'Two minutes of “{p}”. Then you may walk away like a legend.'],
    ['fox', '“{p}” thinks you forgot. Prove it wrong.'],
    ['fox', 'Do “{p}” badly today. Badly still counts as water.'],
    ['snail', 'I walked past “{p}”. It took me a while. It is very droopy.'],
    ['snail', '“{p}” is lying down. I know the feeling.'],
    ['garden', 'Your {f} is being very dramatic about “{p}”. One watering fixes it.'],
    ['garden', '“{p}” is drooping, but the roots are holding. It only needs you once.'],
    ['garden', 'One drink and “{p}” stands straight up again. It is quite something to watch.'],
    ['garden', 'Lost: one owner of “{p}”. Last seen {d} days ago. Much loved.'],
    ['garden', 'The {f} has fainted onto its neighbour. Please collect “{p}”.'],
    ['garden', '“{p}” would like a word. The word is water.'],
  ],
  // nothing watered for five days or more
  away: [
    ['owl', '{n} days. I have grown a whole theory about where you went.'],
    ['owl', 'A gap in the data is not the end of the study. Come back in.'],
    ['owl', 'I kept your place in the book.'],
    ['monkey', 'You have been gone {n} days. I live in your shed now.'],
    ['monkey', 'I have been signing for your parcels.'],
    ['monkey', 'I told everyone you are on a secret mission. Please do not make me a liar.'],
    ['robin', 'I still check the gate every morning. No reason.'],
    ['robin', 'It has been {n} days. The garden kept every root.'],
    ['fox', 'I dare you to come back as if nothing happened. We will all play along.'],
    ['fox', 'One plant. That is the whole comeback.'],
    ['snail', 'I waited. I am good at it.'],
    ['snail', 'You are not behind. I would know.'],
    ['garden', 'No catching up needed. One plant is plenty today.'],
    ['garden', 'We left the gate open for you.'],
    ['garden', 'These reminders are clearly not working. We will keep sending them, because we like you.'],
    ['garden', 'It is a bit wild in here now. Honestly, it suits us. Come and see.'],
  ],
  empty: [
    ['garden', 'Your garden is ready for its first seed.'],
    ['monkey', 'There is nothing in here to steal yet. Plant something.'],
    ['snail', 'It is a very long walk with nothing to look at. Plant something?'],
  ],
};
// one-off lines for particular days (month-day). These only appear while something still needs water.
const DATES = {
  '01-01': ['snail', 'Day one. I am setting off. Are you coming?'],
  '02-14': ['garden', 'We got you flowers. Technically they are yours. Come and water them.'],
  '02-28': ['snail', 'Two months down. My feet do not hurt, because I have one and it is my stomach.'],
  '04-01': ['monkey', 'All your plants have turned into cabbages. Come and see.'],
  '07-02': ['snail', 'Halfway through the year. I would like a biscuit.'],
  '09-01': ['garden', 'It is spring. Everyone in here is being unbearable about it.'],
  '10-31': ['owl', 'I am told I am decorative today. I have never been so insulted. Water something.'],
  '12-25': ['monkey', 'I wrapped you a present. It was already yours.'],
  '12-31': ['snail', 'Last day. Walk the final bit with me?'],
};
const FLOWER = { sunflower: 'sunflower', tulip: 'tulip', lily: 'lily', lavender: 'lavender', cherry: 'cherry tree', protea: 'protea', monstera: 'monstera', aloe: 'aloe' };

const dayNo = k => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };

// Days a plant has been drooping, by the same rule the garden uses to draw it. 0 means it is fine.
function drooping(x, day) {
  if (!x.l) return 0;
  const from = Math.max(dayNo(x.l), x.w ? dayNo(x.w) : 0), gap = Math.ceil(7 / (x.o || 7)), dry = day - from;
  return (dry - gap) / (4 + gap) > 0.15 ? dry : 0;
}

// Picks a message and returns it with the memory to save: lines used, who spoke last, and which voices get you to tap.
function compose(list, mem, now, rnd = Math.random) {
  const p = n => String(n).padStart(2, '0'), md = p(now.getMonth() + 1) + '-' + p(now.getDate()), key = now.getFullYear() + '-' + md, day = dayNo(key);
  const m = { used: {}, last: '', shown: {}, taps: {}, plants: {}, kind: '', ...mem };
  m.used = { ...m.used }; m.shown = { ...m.shown }; m.taps = { ...m.taps }; m.plants = { ...m.plants };
  const due = list.filter(x => x.l !== key), last = list.map(x => x.l).sort().pop(), away = last ? day - dayNo(last) : 0;
  const dry = due.map(x => ({ x, d: drooping(x, day) })).filter(y => y.d);
  let kind = 'general', who = null;
  if (!list.length) kind = 'empty';
  else if (!due.length) kind = 'done';
  else if (dry.length) {
    // the one we have not mentioned for longest, then the driest
    const seen = y => m.plants[y.x.id] || 0, y = dry.sort((a, b) => seen(a) - seen(b) || b.d - a.d)[0];
    // never nag about the same plant two days running
    if (day - seen(y) >= 2 && !(away >= 5 && m.kind === 'droop')) { kind = 'droop'; who = y; }
    else if (away >= 5) kind = 'away';
  }
  let line = kind === 'general' && DATES[md];
  if (!line) {
    const used = m.used[kind] || [], all = LINES[kind];
    let pool = all.filter(l => !used.includes(l[1]));
    if (!pool.length) { m.used[kind] = used.slice(-Math.min(8, Math.floor(all.length / 2))); pool = all.filter(l => !m.used[kind].includes(l[1])); }
    const other = pool.filter(l => l[0] !== m.last); if (other.length) pool = other;
    // voices you tap on speak a little more often, but nobody goes silent
    const w = pool.map(l => 1 + 2 * (m.taps[l[0]] || 0) / ((m.shown[l[0]] || 0) + 3));
    let u = rnd() * w.reduce((a, b) => a + b, 0), i = 0; while (i < pool.length - 1 && (u -= w[i]) > 0) i++;
    line = pool[i]; m.used[kind] = [...(m.used[kind] || []), line[1]];
  }
  m.last = line[0]; m.kind = kind; m.shown[line[0]] = (m.shown[line[0]] || 0) + 1; if (who) m.plants[who.x.id] = day;
  const fill = { p: who && who.x.n, f: who && (FLOWER[who.x.s] || 'plant'), d: who && who.d, n: away };
  return { title: WHO[line[0]], body: line[1].replace(/\{(\w)\}/g, (_, k) => fill[k]), voice: line[0], kind, mem: m };
}
if (typeof module !== 'undefined') module.exports = { compose, drooping, LINES };
