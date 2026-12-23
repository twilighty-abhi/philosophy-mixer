---
module: 10
week: 7
lesson: 1
title: The Turing test
objectives:
  - Explain the imitation game.
  - Report what recent studies show.
  - Explain why passing the test is not the same as thinking.
---

## Hook
In a five-minute text chat, could you tell a person from a machine? In 2025 a preregistered study found that people often picked the machine as the human.

## Core ideas
1. **Turing's move.** In "Computing machinery and intelligence" (1950) Alan Turing set aside "Can machines think?" as too vague and proposed a test: the **imitation game**. An interrogator chats by text with a hidden human and a hidden machine, and tries to say which is which. If the machine is often mistaken for the human, it passes.
2. **Why behavioural?** It sidesteps arguments about inner states. We ground judgments about other minds in behaviour (lesson w6-l1), so why hold machines to a stricter standard?
3. **Turing's predictions.** He guessed that in about fifty years (so around the year 2000) an average interrogator would have no more than a 70% chance of right identification after five minutes of questioning. Most commentators say this was not met by 2000 (Copeland disputes how exactly "about fifty years" should be read). He also listed nine objections (including the theological, "heads in the sand", consciousness, and Lady Lovelace's "machines cannot originate anything" objections) and replied to them. His game began with a man and a woman, and the machine version is the usual reading.
4. **Early chatbots.** ELIZA (Weizenbaum, 1966) showed that simple pattern-matching can persuade people, the so-called **ELIZA effect**: we readily attribute understanding to systems that produce fluent text.
5. **Recent evidence.** Jones and Bergen (2025) ran two pre-registered, randomised three-party Turing tests (a person talks to a human and a system at once). GPT-4.5, prompted to play a humanlike persona, was judged to be the human 73% of the time, more often than the real human. A second system, LLaMa-3.1 with the same prompt, was chosen 56% of the time, and the baselines ELIZA and GPT-4o were chosen 23% and 21% of the time. The authors call this first evidence of a system passing a standard three-party test.
6. **What passing shows.** It shows that the machine can imitate human conversational behaviour in a short exchange. It does not show understanding, experience or consciousness. Critics note that the test rewards deception and persona-playing, and measures the judges as much as the machine.
7. **Limits.** Short tests, uninformed judges, humans playing along badly, and the possibility that the best strategy is mimicry of human errors rather than intelligence.
8. **A better question?** Many researchers prefer a battery of tests of specific abilities (reasoning, memory, planning), plus architectural analysis (next lessons), over a single conversational test.

## Key studies
- **Turing, A. M. (1950). Computing machinery and intelligence. *Mind*, 59(236), 433-460.** DOI 10.1093/mind/LIX.236.433. Argument: replace "think" with a behavioural game; respond to nine objections. Objections: Searle's Chinese room (lesson 2), Block's "Blockhead" (a lookup table that passes but has no intelligence). Verified: true (Crossref earlier; SEP "The Turing Test" confirms the 70% and five-minute prediction, the nine objections, the man-and-woman origin of the game and Block's Blockhead).
- **Jones, C. R., & Bergen, B. K. (2025). Large language models pass the Turing test. arXiv:2503.23674.** Design: randomised, controlled, preregistered three-party tests on independent populations; five-minute conversations; systems ELIZA, GPT-4o, LLaMa-3.1-405B, GPT-4.5. Result: 73% (GPT-4.5 with persona), 56% (LLaMa-3.1), 23% (ELIZA), 21% (GPT-4o) judged human. Sample size not stated in the abstract and not extracted. Replication status: not-tested (a preprint, single research group; the abstract says the two tests ran on independent populations). Verified: true (abstract read: GPT-4.5 with persona 73%, LLaMa-3.1 56%, ELIZA 23%, GPT-4o 21%; the authors call it the first empirical evidence that any artificial system passes a standard three-party test).
- **Weizenbaum, J. (1966). ELIZA: a computer program for the study of natural language communication between man and machine. *Communications of the ACM*, 9(1).** DOI 10.1145/365153.365168. Verified: true (several bibliographic records agree on *Communications of the ACM*, 9(1), 36-45, January 1966; the SEP Turing Test entry cites it for ELIZA).
- **Block, N. (1981). Psychologism and behaviorism. *Philosophical Review*.** Blockhead. DOI 10.2307/2184371, *Philosophical Review*, 90(1), 5-43. Verified: true (Crossref confirms title, journal, volume, issue and first page; SEP attributes Blockhead to Block 1981).

## Common misconceptions
- "The Turing test is a test of consciousness." Turing proposed it as a replacement for the question "can machines think?", not as a consciousness detector.
- "ELIZA passed the Turing test." In the 2025 study ELIZA was usually picked as the machine.
- "Passing proves intelligence." It proves successful imitation in the tested setting.

## Disagreements and open questions
- Is behaviour enough to attribute thought?
- Is the test too easy (judges are fooled) or too hard (it tests human-likeness, not intelligence)?
- What should replace it?

## Visual and lab ideas
- **Imitation game demo.** The learner reads four anonymised chat transcripts (some human, some machine, clearly marked as scripted examples) and votes; a reveal shows which, with a tally of how often readers are fooled.
- **ELIZA effect widget.** A tiny rule-based chatbot (scripted, not an AI) that the learner talks to, followed by a prompt: "Did it seem to understand?"
- Feeds Lab 7.

## Quiz seeds
1. Turing's imitation game is (a) a three-party text conversation test; (b) a chess match; (c) an IQ test; (d) a brain scan. Answer: a.
2. Turing replaced "Can machines think?" with (a) a question about behaviour; (b) one about souls; (c) a mathematical proof; (d) a question about programs only. Answer: a.
3. The ELIZA effect is (a) people attributing understanding to simple conversational programs; (b) a bug; (c) a measure of speed; (d) a type of illusion in vision. Answer: a.
4. Jones and Bergen found GPT-4.5 with a persona was judged human (a) 73% of the time; (b) 5%; (c) never; (d) 50% exactly. Answer: a.
5. Written: Give two reasons passing a short Turing test does not show a machine understands.

## Flashcard seeds
- Q: Who proposed the imitation game? A: Alan Turing, 1950.
- Q: Turing's forecast? A: Machines would fool average interrogators about 30% of the time after five minutes by about 2000.
- Q: ELIZA? A: A 1960s pattern-matching chatbot.
- Q: ELIZA effect? A: Over-attributing understanding to fluent systems.
- Q: 2025 result? A: GPT-4.5 judged human 73% of the time in a three-party test.
- Q: Blockhead? A: A giant lookup-table machine that passes but lacks intelligence.
- Q: What does passing show? A: Convincing imitation in the tested setting only.

## Go deeper
- Paper: Turing (1950), https://doi.org/10.1093/mind/LIX.236.433, short, witty and still readable.
- Book chapter: SEP "The Turing Test" (https://plato.stanford.edu/entries/turing-test/).
- Lecture: MIT OCW 24.09 session 5, "The Turing test (cont.)" (lecture notes, text only, not video: https://ocw.mit.edu/courses/24-09-minds-and-machines-fall-2011/resources/mit24_09f11_lec05/); Crash Course Philosophy #23, "Artificial Intelligence & Personhood" (https://thecrashcourse.com/courses/artificial-intelligence-personhood-crash-course-philosophy-23/; title from the course library listing, page not fetched). For the modern test, the Jones and Bergen preprint (https://arxiv.org/abs/2503.23674).

## Sources
turing1950, jonesbergen2025, weizenbaum1966, sep_turing_test
