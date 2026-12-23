---
title: Retrieval practice and spacing
minutes: 35
summary: Pulling facts out of memory, and spreading study over time, beat rereading. This lesson is also the instruction manual for how the rest of the course works.
---

Two students read the same chapter. One reads it three times. The other reads it once, closes the book, and writes down everything she can remember, twice.

Five minutes later, the rereader does a little better on a test. A week later, the order has flipped, and the gap is bigger.

Before you read on, make a guess: at the five-minute mark, which student *feels* more confident?

```check
{"id": "hook", "q": "Five minutes after studying, which student is likely to feel more confident about how much she has learned?", "options": ["The one who reread the chapter three times", "The one who closed the book and recalled it", "Both about the same"], "answer": 0, "explain": "The rereader. Rereading makes the text feel familiar and smooth, and people read that smoothness as knowledge. In the experiment below, restudying raised confidence even though it produced worse memory a week later."}
```

That mismatch, between how well study *feels* like it is going and how much actually sticks, is the most useful thing to understand before you start a long course. Almost everyone gets it wrong by instinct.

## Two words to learn first

**Retrieval practice** means pulling information out of your memory: answering a practice question, writing what you remember on a blank page, turning over a flashcard. It is the opposite of putting the information in again by rereading.

The boost that retrieval gives to later memory is called the **testing effect**. The name is slightly misleading. The point is not the score on the practice test. The act of retrieving changes the memory itself and makes it hold better.

**Spacing** (also called distributed practice) means spreading study over several sessions with gaps between them, instead of doing it all at once. The same total time, spread out, lasts longer.

## The experiment that made the case

```study
{"who": "Roediger and Karpicke", "year": "2006", "title": "Test-enhanced learning. Psychological Science, 17(3)", "method": "Students read short prose passages. Some then studied the passage again. Others tried to recall it from memory instead, with no feedback. Everyone took a final test after 5 minutes, 2 days or 1 week.", "sample": "120 undergraduates in the first experiment, 180 in the second.", "result": "After 5 minutes, restudying was slightly ahead. After 2 days and after 1 week, the students who had practised recalling remembered clearly more. Restudying also made students more confident, wrongly.", "status": "replicated", "statusNote": "Yes. Two large reviews pooling many later experiments (Rowland 2014; Adesope and colleagues 2017) find that testing beats restudying on average.", "href": "https://doi.org/10.1111/j.1467-9280.2006.01693.x"}
```

Here are the numbers from the first experiment. Look at how the order flips.

```viz bars
{"title": "How much of the passage students recalled (Roediger and Karpicke 2006, experiment 1)", "series": ["Studied twice", "Studied once, then recalled"], "groups": [{"label": "After 5 minutes", "values": [81, 75]}, {"label": "After 2 days", "values": [54, 68]}, {"label": "After 1 week", "values": [42, 56]}], "caption": "Rereading wins if the test is in five minutes. Recalling wins if the test is days away, which is the kind of memory you actually want."}
```

Two things in that chart are worth slowing down for.

First, rereading is not useless. It wins in the short run. That is exactly why it is so tempting: cramming the night before does raise tomorrow's score.

Second, both groups forgot a lot. Nobody escapes forgetting. Retrieval slows it down.

A second study pushed the idea further. Students learned 40 Swahili words. Once a student had recalled a word correctly, studying it again added nothing to how well they remembered it a week later. Testing it again added a great deal. The students' own predictions of how well they would do were unrelated to how well they actually did.

```study
{"who": "Karpicke and Roediger", "year": "2008", "title": "The critical importance of retrieval for learning. Science, 319", "method": "Students learned 40 Swahili-English word pairs. Once a pair had been recalled correctly, it was either dropped, studied again, or tested again, depending on the group.", "sample": "40 undergraduates.", "result": "Repeated studying after a first correct recall did not help later memory. Repeated testing helped a lot. Students could not predict which method would work.", "status": "replicated", "statusNote": "The general finding holds across the later reviews, though this exact experiment is one study.", "href": "https://doi.org/10.1126/science.1152408"}
```

## Why your feelings mislead you

When you reread something, your brain processes it more smoothly the second time. Psychologists call that smoothness **fluency**. Fluency feels like understanding, but it is only a sign that the page is familiar.

Retrieval feels worse. It is slow, you make mistakes, and you notice what you do not know. So learners tend to rate it as *less* effective, even in experiments where it worked better for them.

Thinking about your own thinking is called **metacognition**. When that self-monitoring gives a confidently wrong answer, as it does here, it is called a **metacognitive illusion**.

```myth
Myth: If studying felt easy and smooth, I learned it well.
Fact: A smooth feeling during study says very little about what you will remember next week. Effort and small struggles during recall are usually a sign the method is working.
```

```myth
Myth: Getting an answer wrong while practising will teach me the wrong thing.
Fact: Trying to recall, failing, and then checking the right answer still helps memory. The checking step matters: retrieval followed by feedback generally beats retrieval alone.
```

## Forgetting, and what a review does to it

The oldest scientific work on memory is Hermann Ebbinghaus's set of experiments on himself, published in 1885. He found the shape now called the **forgetting curve**: memory for new material drops fast at first, then more slowly.

A review interrupts that drop. Try a few schedules below. Start with "No review", then compare cramming with spacing. Then click on the chart to design your own.

```viz
spacing-simulator
```

The model above is a simplified picture, but the pattern is one of the best supported in psychology.

```study
{"who": "Cepeda and colleagues", "year": "2006", "title": "Distributed practice in verbal recall tasks. Psychological Bulletin, 132(3)", "method": "A meta-analysis: a study that pools the results of many earlier experiments to see the overall pattern.", "sample": "839 comparisons from 317 experiments in 184 published articles.", "result": "Spaced study beats crammed study. The best gap between sessions gets longer the longer you need to remember.", "status": "replicated", "statusNote": "Yes. This is a large and consistent body of evidence, though most of it comes from learning words and facts in a laboratory.", "href": "https://doi.org/10.1037/0033-2909.132.3.354"}
```

## How big should the gap be?

It depends on when you need the memory.

A follow-up experiment with more than 1,350 people tested this directly. People learned facts, reviewed them once after a gap of anything up to three and a half months, and were tested up to a year later. The best gap got longer as the test got further away, but it shrank *as a share* of the wait:

- For a test **one week** away, the best gap was about 20 to 40% of that week: one to three days.
- For a test **a year** away, the best gap was about 5 to 10% of the year: three to five weeks.

Treat those as rough guides from laboratory studies of facts, not as a law. The practical version is simple: **the further away you need it, the longer you can wait between reviews, and waiting until it is a bit hard to recall is fine.**

```check
{"id": "gap", "q": "You want to remember something for an exam six months from now. Compared with studying for a test next week, the gaps between your reviews should be:", "options": ["Shorter, because there is more to forget", "About the same", "Longer"], "answer": 2, "explain": "Longer. The best gap grows as the time you need to remember grows. Reviewing every day for six months would work, but it wastes most of those sessions on things you still know well."}
```

## Putting it to work

The whole method fits in one line:

**Study, close the book, recall, check, and repeat on a widening schedule.**

A reasonable default schedule is to review after 1 day, then 3 days, then 1 week, then 3 weeks. You do not need to track this by hand. When you finish a lesson in this course, its flashcards go into your review deck, and the deck schedules each card for you. Cards you find hard come back sooner. Cards you find easy drift further apart.

This is also why each lesson has questions in the middle and a quiz at the end. They are there for the retrieval, not for the marks.

```note What researchers still argue about
**Why retrieval works.** There are several explanations: that effortful recall strengthens the memory, that it builds more routes to reach it, or that it re-links the memory to the situation you learned it in. The evidence does not yet pick a winner.

**How far it stretches.** Most experiments use word lists and short texts in a laboratory. Classroom studies mostly point the same way, but the evidence for complex ideas and for memory over many months is thinner.
```
