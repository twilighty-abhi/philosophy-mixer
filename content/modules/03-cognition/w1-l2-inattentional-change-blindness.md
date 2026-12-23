---
title: Inattentional blindness and change blindness
minutes: 35
summary: Why something large and obvious can pass in front of your eyes without reaching awareness, and what these famous findings do and do not say about how well we see.
---

Imagine watching a short video of two teams, one in white shirts and one in black, passing basketballs. Your job is to count the passes made by the white team. Partway through, a person in a gorilla suit walks into the middle of the scene, faces the camera, beats their chest and walks off.

It sounds impossible to miss. Make a guess before reading on.

```check
{"id": "hook", "q": "In the original study, observers counted passes in videos like this one. Across all versions, about what share of them failed to notice the unexpected person (a gorilla or a woman with an umbrella)?", "options": ["Fewer than 1 in 20", "Almost half", "Nearly all of them"], "answer": 1, "explain": "Almost half: 46% of the 192 observers analysed missed the unexpected event. How many missed it depended strongly on the version of the video and the difficulty of the counting task."}
```

## Looking is not the same as seeing

**Inattentional blindness** is failing to notice a fully visible but unexpected object because your attention is busy with something else. Nothing is wrong with the eyes. The light from the gorilla reaches them as well as the light from the ball. What fails is awareness.

Simons and Chabris made this famous in 1999 with exactly the video described above. They varied four things, giving 16 versions of the experiment:

- the unexpected event: a person in a gorilla suit, or a woman carrying an umbrella;
- the video: the two teams filmed together, or overlaid as see-through images;
- which team the observer watched: white or black;
- the counting task: easy (count all the passes) or hard (keep separate counts of passes through the air and passes that bounce).

```study
{"who": "Simons and Chabris", "year": "1999", "title": "Gorillas in our midst: sustained inattentional blindness for dynamic events. Perception, 28(9)", "method": "Observers counted basketball passes in a video. An unexpected person walked through: a gorilla or a woman with an umbrella. The video type, the team watched and the difficulty of the count were varied.", "sample": "228 observers recruited, 192 analysed, 12 in each of 16 conditions.", "result": "46% missed the unexpected event overall. The gorilla was noticed by 44% of observers and the umbrella woman by 65%. Noticing ranged from 8% to 83% across conditions. How far the object was from where people were looking did not matter.", "status": "replicated", "statusNote": "The paper itself confirmed an earlier study (Neisser and Becklen 1975, where about half showed no sign of noticing), and later work extended it to experts. No direct replication project was read for this course, so the exact rates are less certain than the effect itself.", "href": "https://doi.org/10.1068/p281059"}
```

The overall figure hides most of the story. Look at how much noticing changed with the conditions.

```viz bars
{"title": "Share of observers who noticed the unexpected event (Simons and Chabris 1999)", "series": ["Noticed it"], "groups": [{"label": "Umbrella woman, all conditions", "values": [65]}, {"label": "Gorilla, all conditions", "values": [44]}, {"label": "Gorilla, hardest condition", "values": [8]}, {"label": "Gorilla, easiest condition", "values": [83]}], "caption": "Hardest: watching the white team in the see-through video. Easiest: watching the black team in the filmed-together video with the easy count. The gorilla was dark, so it stood out to people tracking black shirts and was filtered out by people tracking white ones."}
```

Two things drove those differences. The first was **similarity**: an unexpected object that looked like the things people were tracking was more likely to be noticed. Observers who were tuning out black shirts also tuned out a black gorilla. The second was **task difficulty**: a harder count left fewer people noticing.

Something that did *not* matter much was how close the object came to where people were looking. That is the surprising part. The gorilla was not missed because it was off to the side.

```myth
Myth: Only careless or distracted people miss the gorilla.
Fact: The people who miss it are usually the ones concentrating hardest on the task they were given. Their focus is what filters the gorilla out.
```

## Experts are not immune

You might think trained observers would do better. Drew, Vo and Wolfe tested this with radiologists, doctors who are trained to search medical scans for small abnormalities.

```study
{"who": "Drew, Vo and Wolfe", "year": "2013", "title": "The invisible gorilla strikes again: sustained inattentional blindness in expert observers. Psychological Science, 24(9)", "method": "Radiologists searched lung scans for nodules (small lumps). In the last case, an image of a gorilla 48 times the size of an average nodule had been inserted. Their eye movements were tracked.", "sample": "24 radiologists.", "result": "83% did not notice the gorilla. Eye tracking showed that most of those who missed it had looked directly at where it was.", "status": "not-tested", "statusNote": "No exact repeat was found for this course. It is a small sample, but it extends the 1999 result to skilled observers doing their own job.", "href": "https://doi.org/10.1177/0956797613479386"}
```

The radiologists were looking *for* nodules. A gorilla is not a nodule, so it did not match what their attention was tuned to find, even when their eyes landed on it.

```check
{"id": "experts", "q": "Most radiologists who missed the gorilla had looked straight at it. What does that suggest?", "options": ["Their eyesight was poorer than average", "Pointing your eyes at something does not guarantee you become aware of it", "The gorilla was too small to see"], "answer": 1, "explain": "Their eyes were on it, but attention was tuned to nodules. The gorilla was 48 times the size of a typical nodule, so size was not the problem."}
```

## Change blindness

A close cousin of inattentional blindness is **change blindness**: failing to notice a large change in a scene when the change happens during a disruption, such as an eye movement, a blink, a cut in a film or a brief flash.

Rensink, O'Regan and Clark studied it with the **flicker task**. A picture and a changed version of it alternate on a screen, with a blank flash between them. Even big changes can take many seconds to find, unless attention happens to land on the changing item.

The two effects are related but not the same. In inattentional blindness, something new appears and you never notice it at all. In change blindness, you may have been looking at the whole scene, but you fail to notice that one part of it is now different. The first is about an unexpected object; the second is about comparing one moment with the next.

Normally a change produces a little flicker of motion that grabs attention for free. The blank flash wipes out that signal. Now you have to find the change by checking things one at a time.

Try it. Do each scene with the flash on first. Then turn the flash off and notice the difference.

```viz
change-blindness-flicker
```

```study
{"who": "Rensink, O'Regan and Clark", "year": "1997", "title": "To see or not to see: the need for attention to perceive changes in scenes. Psychological Science, 8(5)", "method": "The flicker task: an original and a changed picture alternate, with a brief blank between them, until the viewer finds the change.", "sample": "Not confirmed in the sources used for this course.", "result": "Spotting a change required attention to the item that changed. Large changes could go unnoticed for a long time.", "status": "replicated", "statusNote": "A later review (Simons and Rensink 2005) describes change blindness as a robust effect. That review is not a direct replication of this paper, and the original sample sizes were not checked.", "href": "https://doi.org/10.1111/j.1467-9280.1997.tb00427.x"}
```

## The door study

Change blindness also happens with people, face to face. In Simons and Levin's field study on a university campus, an experimenter stopped a pedestrian to ask for directions. Mid-conversation, two people carrying a door walked between them. Hidden by the door, a different experimenter took the first one's place and carried on the conversation.

```study
{"who": "Simons and Levin", "year": "1998", "title": "Failure to detect changes to people during a real-world interaction. Psychonomic Bulletin and Review, 5", "method": "A field experiment. While a stranger gave directions, a door carried between them hid a swap of the person asking.", "sample": "15 pedestrians in the first experiment, 12 students in the second.", "result": "In the first experiment only 7 of 15 noticed the swap. In the second, with the experimenters dressed as construction workers, only 4 of 12 noticed.", "status": "replicated", "statusNote": "A review (Simons and Rensink 2005) found that change blindness is robust across many methods. That is a review, not an exact repeat of this study, and it gives no pooled effect size.", "href": "https://doi.org/10.3758/BF03208840"}
```

There was a pattern in who noticed. In the first experiment, all the noticers were students of about the experimenters' age. The people who missed it were older, roughly 35 to 65. The authors framed this in terms of social groups: the younger pedestrians may have seen the experimenter as one of their own. In the second experiment the experimenters dressed as construction workers, and only 4 of 12 students noticed. With samples this small, the social group idea is a suggestion, not a settled finding.

## How both can be true

You feel as if you see a rich, complete scene. These studies say you keep far less than that. Both can be true at once.

The explanation offered is that you do not store a detailed picture of the world in your head. You do not need to, because the world is still there. Whenever you wonder about a detail, your eyes and attention go and fetch it, very fast. Because the answer arrives the moment you ask, it feels as if it was there all along. Some researchers call this the **grand illusion** of seeing.

Think about reading this page. You feel as if the whole page is there in your mind. Yet by the logic of the flicker task, if a word a few lines up changed during a blink, you would probably not notice unless you happened to be attending to that word. Most of the time the fetch-it-when-needed system works perfectly well, which is why the illusion is so convincing.

That is why a change during a flash goes unnoticed: nothing in your head held the old version to compare against, unless you happened to be attending to that item.

```myth
Myth: If it was right in front of your eyes, you saw it.
Fact: Whether you become aware of something, and remember it, depends on attention, not just on where your eyes point.
```

## What these studies do not show

These are some of the most quoted findings in psychology, and they are often stretched.

They do not show that people are blind to everything, or that attention is poor in daily life. People notice more when the unexpected thing is relevant to them, similar to what they are looking for, or distinctive in a way that matches their task. The gorilla was noticed by most people who were tracking black shirts.

```myth
Myth: The gorilla study proves you cannot trust any observation, so eyewitnesses are always unreliable.
Fact: The study shows one specific limit: focused attention can filter out unexpected things. How reliable a witness is depends on the conditions, which week 4 looks at.
```

The useful lesson is narrower and more practical. When you are concentrating hard on one thing, you are least likely to notice what you were not expecting. That is worth keeping in mind whenever you are searching hard for one particular thing.

```note What researchers still argue about
**Blind or forgetful?** When someone misses the gorilla, did they never consciously see it, or did they see it and forget it at once (sometimes called "inattentional amnesia")? The two accounts are very hard to tell apart.

**How often in real life?** Laboratory rates may overstate or understate how often this happens in settings such as driving.

**Who notices?** Whether noticing depends on personal traits, such as working memory capacity, has produced mixed results.
```
