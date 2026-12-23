# Trivia verification

General-knowledge facts embedded in interactive exercises, checked on 2026-12-23 against Wikipedia reference articles fetched during this pass (with the second sources noted where a figure is contested). Outcome "confirmed" means the keyed answer matched the source. No item needed correction, rewording or replacement, and no component file was edited.

Caveats, stated plainly:
- A few figures were not returned verbatim by the fetch and rest on well-established values: the Moon's mean distance (the article gave only the 356,400 to 406,700 km range), Greenland's area (about 2.17 million km2), Paris's latitude (about 48.9 N), Australia's area (about 7.7 million km2). They are marked "partial".
- The UN Africa share (54 of 193) rests on the Africa article's 54 sovereign states and the UN member count of 193; the UN regional-group page was not fetched.
- Figures that vary by method are noted (Baikal 1,642 vs 1,637 m; London to New York 5,540 to 5,585 km; Mont Blanc 4,806 vs 4,807 m).

## src/components/viz/m03/d-calibration-game.tsx (20 items)

| Item | Keyed answer | Source | Outcome |
|---|---|---|---|
| Legs | Spider (8) over ant (6) | https://en.wikipedia.org/wiki/Spider | confirmed |
| Closer to Sun | Venus over Mars | https://en.wikipedia.org/wiki/Venus ; https://en.wikipedia.org/wiki/Mars | confirmed |
| Larger area | Australia over Greenland | https://en.wikipedia.org/wiki/Australia ; https://en.wikipedia.org/wiki/Greenland | confirmed (partial, areas not quoted) |
| Older university | Oxford (1096) over Harvard (1636) | https://en.wikipedia.org/wiki/University_of_Oxford ; https://en.wikipedia.org/wiki/Harvard_University | confirmed |
| Lower boiling point | Ethanol (78.2 C) over water (100 C) | https://en.wikipedia.org/wiki/Ethanol | confirmed |
| More people | Japan (about 123M) over Canada (about 41.8M) | https://en.wikipedia.org/wiki/Japan ; https://en.wikipedia.org/wiki/Canada | confirmed |
| Further north | London (51.5 N) over Paris (about 48.9 N) | https://en.wikipedia.org/wiki/London | confirmed (partial, Paris not quoted) |
| Taller mountain | Kilimanjaro (5,895 m) over Mont Blanc (4,806 m) | https://en.wikipedia.org/wiki/Mount_Kilimanjaro ; https://en.wikipedia.org/wiki/Mont_Blanc | confirmed |
| Symbol K | Potassium | https://en.wikipedia.org/wiki/Potassium | confirmed |
| Longer | Marathon (42.195 km) over 40 km | https://en.wikipedia.org/wiki/Marathon | confirmed |
| Larger ocean | Atlantic (85.1M km2) over Indian (70.6M km2) | https://en.wikipedia.org/wiki/Ocean | confirmed |
| Closer to equator | Madrid (40.42 N) over Rome (41.89 N) | https://en.wikipedia.org/wiki/Madrid ; https://en.wikipedia.org/wiki/Rome | confirmed |
| Longer river | Danube (2,850 km) over Rhine (1,230 km) | https://en.wikipedia.org/wiki/Danube ; https://en.wikipedia.org/wiki/Rhine | confirmed |
| Capital of Australia | Canberra | https://en.wikipedia.org/wiki/Australia | confirmed |
| Hotter surface | Venus (464 C mean, hottest planet) over Mercury | https://en.wikipedia.org/wiki/Venus ; https://en.wikipedia.org/wiki/Mercury_(planet) | confirmed |
| Further west | Reno (119.81 W) over Los Angeles (118.25 W) | https://en.wikipedia.org/wiki/Reno,_Nevada ; https://en.wikipedia.org/wiki/Los_Angeles | confirmed |
| More moons | Mars (2) over Earth (1) | https://en.wikipedia.org/wiki/Mars | confirmed |
| Larger area | Africa (30.3M km2) over North America (24.7M km2) | https://en.wikipedia.org/wiki/Africa ; https://en.wikipedia.org/wiki/North_America | confirmed |
| Denser | Liquid water over ice | https://en.wikipedia.org/wiki/Ice | confirmed |
| Adult skeleton | More than 200 bones (about 206) | https://en.wikipedia.org/wiki/Human_skeleton | confirmed |

## src/components/labs/anchoring.tsx (12 items)

| Item | Keyed answer | Source | Outcome |
|---|---|---|---|
| Everest height | 8,849 m (2020 survey 8,848.86 m) | https://en.wikipedia.org/wiki/Mount_Everest | confirmed |
| Africa share of UN members | 28% (54 of 193) | https://en.wikipedia.org/wiki/Africa ; https://en.wikipedia.org/wiki/Member_states_of_the_United_Nations | confirmed (partial, see caveats) |
| Eiffel Tower with antennas | 330 m | https://en.wikipedia.org/wiki/Eiffel_Tower | confirmed |
| Bones in adult body | 206 | https://en.wikipedia.org/wiki/Human_skeleton | confirmed |
| Earth-Moon distance | 384,400 km | https://en.wikipedia.org/wiki/Moon | confirmed (partial, mean not quoted; standard figure) |
| Piano keys | 88 | https://en.wikipedia.org/wiki/Piano | confirmed |
| Burj Khalifa | 828 m (architectural height; 829.8 m to tip) | https://en.wikipedia.org/wiki/Burj_Khalifa | confirmed |
| Chemical elements | 118 | https://en.wikipedia.org/wiki/Periodic_table | confirmed |
| Speed of sound, 20 C | 343 m/s | https://en.wikipedia.org/wiki/Speed_of_sound | confirmed |
| Lake Baikal max depth | 1,642 m (1,637 m also cited) | https://en.wikipedia.org/wiki/Lake_Baikal | confirmed |
| Statue of Liberty, ground to torch tip | 93 m (305 ft 1 in) | https://en.wikipedia.org/wiki/Statue_of_Liberty | confirmed |
| London to New York | 5,570 km straight line (sources 5,540 to 5,585) | https://distancefyi.com/distance/london-gb-to-new-york-city/ | confirmed |

## src/components/viz/m04/b-forecast-calibration.tsx (20 items)

Each statement was checked against `library/modules/04-judgment-decisions/lessons/` and `verification-report.md`. All 20 keys are supported, and none sits on a row marked "still unconfirmed".

| Item | Keyed | Library source | Outcome |
|---|---|---|---|
| Ernst and Banks 2002, four observers | true | verification-report (w4-l1: four observers aged 22-33) | confirmed |
| Tetlock, more than 1,000 experts | false | w6-l3 (284 experts) | confirmed |
| Tetlock, about 29,000 predictions | true | w6-l3; report (about 29,000, corrected from 28,000) | confirmed |
| 87% of gynaecologists before training | false | w5-l1; report (21% before, 87% after, 160 doctors) | confirmed |
| Mammography, 9 of 98 positives | true | w5-l1 ("9 of the 98 who test positive") | confirmed |
| Four flips, 50% after a head | false | w5-l3; report (17/42 = 40.5%) | confirmed |
| Nudge units 1.4 points | true | w6-l1 (DellaVigna and Linos, 1.4 vs 8.7) | confirmed |
| Mertens corrected d = 0.62 | false | w6-l1; report (0.43 overall; 0.62 defaults) | confirmed |
| Maier adjusted estimate 0.04 | true | w6-l1 (0.04, CI 0.00 to 0.14) | confirmed |
| Grove, clinicians win about half | false | w6-l3; report (6-16% vs 33-47%) | confirmed |
| Always 50% gives Brier 0.25 | true | arithmetic | confirmed |
| Hot hand +30 after correction | false | w5-l3; report (+13, up from +3) | confirmed |
| Johnson and Goldstein, 161 respondents | true | w6-l1; report (161; 42/82/79%; read from figure labels) | confirmed |
| Lichtenstein, underestimate rare causes | false | w5-l2 (rare overestimated) | confirmed |
| Madrian and Shea 37.4% to 85.9% | true | w6-l1; report (secondary source, marked) | confirmed |
| Superforecasters regressed | false | w6-l3; report (Mellers 2015) | confirmed |
| Gilovich et al., 26 Cornell players | true | w5-l3; report (secondary) | confirmed |
| DellaVigna and Linos, 126 trials | true | w6-l1 (126 RCTs, 23 million) | confirmed |
| Gigerenzer and Hoffrage 1995, 60 participants | true | w4-l1; report (60 participants, 15 problems) | confirmed |
| Finucane second study, 213 | true | w5-l2; report (213, Oregon) | confirmed |

## Other items checked

| File | Item | Keyed answer | Source | Outcome |
|---|---|---|---|---|
| src/components/viz/m04/a-anchoring-wheel.tsx | Tversky and Kahneman (1974) medians for percentage of African UN countries | 25 (anchor 10) and 45 (anchor 65) | library/modules/04-judgment-decisions/lessons/w1-l1-three-shortcuts.md | confirmed |
| src/components/viz/m03/c-warmth.tsx | Puzzle answers: pine/crab/sauce = apple; 17 x 24 = 408; 1 to 20 sums to 210; 3 pencils 45p so 7 cost 105p; same-day non-twins = triplets | as keyed | arithmetic checked directly; riddles are standard | confirmed |

## Not checked

- `src/components/viz/m12/b-calibration-quiz.tsx`: psychology findings drawn from Module 12 briefs, outside this task's scope.
- Sorters and scenario exercises across m01 to m11 (invented scenarios, no factual claim) and `d-calibration-resolution.tsx` (explicitly simulated data).
