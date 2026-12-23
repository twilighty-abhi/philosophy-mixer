---
title: The body clock, light and chronotypes
minutes: 40
summary: Inside your brain is a clock that runs a little longer than 24 hours and is reset every day, mainly by light. This lesson explains how it works, why night owls struggle with early mornings, what happened when a school district started later, and what the evidence says about screens at night.
---

Why does a night owl feel like a zombie at 8 a.m., when the same person is sharp and alert at midnight? And why does flying across a few time zones leave you feeling wrecked for days, even after a good night's sleep?

```check
{"id": "hook", "q": "After a long flight east, you sleep a full eight hours but still feel awful the next day. What is the most likely reason?", "options": ["You did not sleep enough", "Your internal body clock is still set to your home time zone", "Air travel damages the inner ear"], "answer": 1, "explain": "Jet lag is mostly a clock problem, not a sleep-quantity problem. Your internal clock keeps running on home time and needs days to be reset by local light and routine."}
```

Both puzzles have the same answer. Your body runs on an internal clock, and that clock does not simply obey the clock on the wall.

## A clock in the brain

A **circadian rhythm** is a cycle in the body that repeats roughly every 24 hours. The word comes from Latin *circa diem*, "about a day". Nearly all living things, from fruit flies to people, have these internal clocks.

In mammals, the master clock is the **suprachiasmatic nucleus**, or **SCN**: a small cluster of neurons in the hypothalamus, sitting just above the point where the optic nerves cross. The SCN coordinates the timing of the rest of the body. Most organs also have their own clocks, which the SCN keeps in step.

## How long is a day, to your body?

If you lived in a cave with no clues to the time, how long would your internal day be?

```study
{"who": "Czeisler and colleagues", "year": "1999", "title": "Stability, precision, and near-24-hour period of the human circadian pacemaker. Science", "method": "A forced-desynchrony protocol: people lived in a laboratory on an artificial day of a different length, under carefully controlled light, so the internal clock ran free of the schedule and its natural period could be measured.", "sample": "Healthy young and older adults; 24 participants according to a summary of the paper.", "result": "The internal period averaged 24.18 hours, about 24 hours and 11 minutes, in both young and older adults, with very little spread between people.", "status": "replicated", "statusNote": "The research brief says later protocols agree, from general literature that was not checked paper by paper.", "href": "https://doi.org/10.1126/science.284.5423.2177"}
```

Earlier studies had estimated about 25 hours. The difference came from room light, which those studies did not control well: light itself was shifting the clock while it was being measured.

```myth
Myth: The human body clock runs on a 25-hour day.
Fact: That was an older estimate distorted by room light. Careful measurement puts it at about 24.2 hours on average.
```

A clock that runs slightly longer than 24 hours would drift a little later every day if nothing corrected it. Something has to reset it.

## Time-givers

Cues from the world that reset the clock are called **zeitgebers**, German for "time-givers". By far the strongest is **light**.

Light reaches the clock through special output cells in the retina that contain a pigment called **melanopsin**. You met them briefly in the vision lesson: they do not help you see images, but report overall brightness to the SCN. Meals, exercise and social routines also act as weaker zeitgebers.

The SCN, in turn, controls **melatonin**, a hormone released by the pineal gland at night. Bright light at night suppresses melatonin. Because its rise each evening is so regular, the timing of melatonin is used as a marker of where someone's clock is set.

```myth
Myth: Melatonin is a sleeping pill.
Fact: Melatonin is a signal that tells the body it is night. Taken as a supplement, it can shift the clock's timing, but its effect as a sedative is not strong.
```

How strongly does modern artificial light push the clock? A small study tested it with a camping trip.

```study
{"who": "Wright and colleagues", "year": "2013", "title": "Entrainment of the human circadian clock to the natural light-dark cycle. Current Biology", "method": "People's internal clocks were measured during their normal routine, then again after a week of camping in the mountains with only natural light: sunlight and campfire, no electric light or devices.", "sample": "8 participants.", "result": "After camping, every measured marker of internal time, including the evening rise in melatonin, was about 2 hours earlier. People who had been later types shifted the most. Their biological night came to line up closely with the natural night.", "status": "not-tested", "statusNote": "A small study of 8 people. It has not been tested at scale, according to the research brief.", "href": "https://doi.org/10.1016/j.cub.2013.06.039"}
```

Try the interaction of sleep pressure and the body clock below. Start with the defaults, then make yourself an owl with bright screens every evening, and look at how alert you would be an hour before bedtime. Then send yourself camping.

```viz
sleep-two-process-model
```

This is the **two-process model** from the last lesson. **Sleep pressure** builds while you are awake. The **body clock** sends a wake-promoting signal on its own roughly 24-hour schedule. You feel sleepy when pressure is high and the clock's signal has dropped. If your clock is set late, you can be tired but wired at bedtime, and groggy when the alarm goes.

## Larks and owls

People differ in when they prefer to sleep and be active. This is your **chronotype**. Morning types are called **larks**, evening types **owls**.

Chronotype is partly genetic. A 2019 genome-wide study by Jones and colleagues of 697,828 people found 351 places in the genome linked with being a morning person, up from 24 known before. Among 85,760 of those people who wore activity monitors, the 5% with the most "morning" gene variants woke about 25 minutes earlier than the 5% with the fewest. That is a real effect, but a modest one: genes nudge chronotype rather than fixing it.

Age matters too. Teenagers shift later, and people then drift earlier as they get older.

```myth
Myth: Night owls are just lazy.
Fact: Chronotype is partly biological, shaped by genes and age. An owl forced up early is fighting their own clock, not simply lacking willpower.
```

## Social jetlag

Most people's work and school schedules do not match their body clocks. They sleep to an alarm on workdays and to their natural rhythm on free days. Roenneberg and colleagues called the gap between the two **social jetlag**: every week, you fly a few time zones and back without leaving home.

In a large survey study, they found that social jetlag was linked with higher body mass index, beyond what sleep length alone would explain. But it was a cross-sectional study, taking a snapshot at one time, so it shows an association. Whether social jetlag causes weight gain is uncertain.

## What happens when school starts later?

Teenagers are the extreme case. Their clocks shift later just when schools tend to start early.

In 1998 Wolfson and Carskadon surveyed 3,120 students at four high schools in Rhode Island. Self-reported sleep fell by 40 to 50 minutes between ages 13 and 19. Students with lower grades (C, D or F) reported about 25 minutes less sleep on school nights, and later bedtimes, than students with A and B grades. That is a correlation: it cannot show which caused which.

A stronger test came when a whole school district changed its timetable.

```study
{"who": "Dunster and colleagues", "year": "2018", "title": "Sleepmore in Seattle: later school start times are associated with more sleep and better performance in high school students. Science Advances", "method": "Seattle moved its high school start time from 7:50 to 8:45 a.m. Researchers compared second-year students at two schools in spring 2016, before the change, with a different group of second-year students in spring 2017, after it. Sleep was measured with wrist activity monitors.", "sample": "Students at two Seattle public high schools, with different students in each year.", "result": "Median sleep rose by 34 minutes per night. Median grades rose by 4.5%, and attendance improved.", "status": "not-tested", "statusNote": "One district, before and after, with different students each year rather than a randomised trial. Whether it matches other start-time studies was not checked for this course.", "href": "https://doi.org/10.1126/sciadv.aau6200"}
```

Notice that moving the start by 55 minutes gave 34 more minutes of sleep, not 55. Teenagers did go to bed a little later, but most of the extra time became sleep.

## Screens at night

Screens give off light, and light at night shifts the clock. How big is the effect?

```study
{"who": "Chang and colleagues", "year": "2015", "title": "Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness. PNAS", "method": "A randomised crossover study in a 14-day live-in laboratory protocol. Each person spent five evenings reading on a light-emitting eReader and five evenings reading a printed book.", "sample": "12 healthy young adults.", "result": "Compared with print, the eReader suppressed melatonin by about 55%, delayed the evening melatonin rise by about 1.5 hours, lengthened the time taken to fall asleep by about 10 minutes, and left people sleepier the next morning.", "status": "not-tested", "statusNote": "A small, well-controlled laboratory study that has not been tested at scale. How large the effect is in everyday life is debated.", "href": "https://doi.org/10.1073/pnas.1418490112"}
```

```viz bars
{"title": "Reading on a light-emitting eReader versus a printed book (Chang and colleagues 2015)", "series": ["eReader", "Printed book"], "groups": [{"label": "Minutes to fall asleep", "values": [26, 16]}], "unit": " min", "max": 30, "caption": "Averages from 12 people in a laboratory, after five evenings of each. The eReader also suppressed melatonin by about 55% and delayed it by about 1.5 hours. Everyday screen use may differ, and what you are doing on the screen can matter as much as its light."}
```

So light-emitting screens in the evening do push the clock later, at least in a laboratory with long evening reading. In real life the effect may be smaller, and what you do on the screen, such as an exciting game or a stressful message, also affects how alert you feel.

```check
{"id": "screens", "q": "Based on Chang and colleagues' study, which conclusion is fairest?", "options": ["Any screen use at night ruins sleep for everyone", "Evening light from screens can delay the body clock and sleep, but the everyday size of the effect is uncertain", "Screens have no effect on sleep at all"], "answer": 1, "explain": "In a controlled lab, five evenings of eReader use delayed melatonin by about 1.5 hours and added about 10 minutes to falling asleep. It was a small study under unusual conditions, so the real-world effect is likely smaller and is still debated."}
```

```myth
Myth: Blue-light glasses fix sleep problems.
Fact: The research brief describes the evidence for them as weak. When you get light, and how much light in total, seem to matter more than filtering one colour.
```

## Putting it together

Your SCN runs a clock of about 24.2 hours, reset each day mainly by light reaching special retinal cells. It drives the evening rise in melatonin and, together with sleep pressure, decides when you feel alert or sleepy. Genes and age set your chronotype. When work or school timetables fight that clock, you get social jetlag, and in teenagers, measurable lost sleep.

The most practical point is about light. Bright light in the evening pushes the clock later; natural light and daytime brightness pull it earlier.

```note What researchers still argue about
**How much do screens matter in real life?** Laboratory effects are clear but come from small studies with long evening reading. The size of everyday effects is debated.

**Does social jetlag cause harm?** The links with body weight come from snapshot surveys. Whether the mismatch itself causes metabolic harm is not known.

**When should school start?** Later starts seem to give teenagers more sleep, but the best time, and how to weigh the costs of transport and timetables, are argued over.
```
