---
title: "Voice Entry Latency: How We're Cutting Seven Seconds to One"
description: A field agent won't wait seven seconds for a voice entry. Where the time went, what we cut, and the benchmark numbers from our voice entry collection app.
date: 2026-12-08
author: Vasool Engineering
tags: [Engineering, AI]
keywords: voice entry collection app, voice entry latency, speech to text latency, llm latency optimisation, voice app for field agents
---

A voice entry collection app has one job: be faster than typing. Ours wasn't, always. From the moment a field agent stopped speaking to the moment the result appeared, a voice entry took **6 to 7 seconds**.

Seven seconds doesn't sound like much until you're standing at a borrower's door with eleven more houses to go. Agents start talking again before the first result arrives, or give up and type. So we set a target: **1.2 seconds**, median, from end of speech to result.

This is how far we've got, and what's left.

## 1. Measure the split first

"Voice is slow" isn't something you can fix. A voice turn has two big steps:

1. **Speech-to-text** turns the audio into a transcript.
2. **The language model** turns the transcript into a structured entry — who paid, how much, which loan.

We added one timing log line per voice turn: milliseconds for each step, plus how many prompt tokens were sent, cached and returned. We also wrote a benchmark that runs the same 24 recorded-style sentences against a 120-loan roster, so every change could be compared on the same input.

The first lesson came straight from the logs. Speech-to-text alone was about a second. **The language model was most of the rest.**

## 2. Send the model less

The biggest uncached part of every request was the **roster** — the list of today's borrowers and their loans, roughly 50 tokens per loan, sent on every tap of the mic. An agent with 120 loans was sending a small book with each sentence.

But the model only needs the rows for the **names actually spoken**. So on the new fast path:

- We match spoken words to customers first, using the same cross-script phonetic matching described in [how voice entry finds the right customer](/blog/matching-spoken-customer-names-across-scripts), and send only those rows.
- "Everyone on the Gandhi Nagar line paid" is understood as a shorthand, so it doesn't need the full list either.
- If the roster is small (under 15 rows), nothing is named, or too many rows match, we send the whole roster — guessing is worse than waiting.
- If the answer comes back with a name we couldn't place, we **retry once with the full roster** instead of guessing.

We also asked for a shorter answer (only the fields the entry needs) and cached answers for sentences that don't depend on the roster at all.

On the model we were using at the time, that alone moved the median from **2.25 s to 1.64 s**, with the same 24/24 sentences understood correctly.

## 3. Use a faster model, and prove it's as accurate

Next we tested smaller, faster models on the same benchmark. The result was clear:

| Model (fast path) | Median | Slowest 5% | Understood correctly |
|---|---|---|---|
| Previous model | 2.36 s | 8.91 s | 24/24 |
| Smaller, faster model | **1.15 s** | **1.56 s** | 24/24 |

The median halved, but the bigger win is the right-hand column of timings. A **9-second worst case became 1.6 seconds**. Agents remember the slow ones, not the average.

It was also several times cheaper per entry. And because this model is used only for voice, everything else that uses AI — such as [credit-risk scoring](/blog/why-ai-credit-risk-scoring-is-advisory-not-automatic) — kept its own model.

> The rule for every change: switch it on only when accuracy matches the old path. A fast wrong answer costs an agent more time than a slow right one.

## 4. Don't wait for a slow answer

Even a fast model has bad moments. Our provider's fallback only kicked in on **errors**, not on slowness, so a stuck request just sat there.

Now, if the first word of the answer hasn't arrived within **2.5 seconds**, the request is dropped and sent to a backup model. The limit is on the first word only, so an answer that's already being written is never cut off. Every voice turn also has one overall deadline of 15 seconds instead of a minute.

If the answer can't be read — broken format, or an intent we don't recognise — it's asked again once on the backup model, rather than failing or quietly being saved as the wrong kind of entry.

## 5. Start before the agent finishes speaking

With the model step at about a second, speech-to-text became the bigger cost. Two changes there:

- **Streaming.** The audio now streams to speech-to-text while the agent speaks, and we finish as soon as the final transcript arrives, instead of waiting for the session to formally end.
- **Context in parallel.** The app sends the roster and other context *while the agent is still talking*, so it's already on the server when they stop.

Both work with older app versions and older servers, which fall back to the previous behaviour automatically.

## 6. Let the server match the names

The latest step removes the roster from the prompt entirely. The model returns only the **names it heard**, plus spelling variants and the area. Our own code then matches them against that agent's customers.

Only a single clear match is filled in. If two customers share a name, the agent gets a picker. If nobody matches, it's flagged rather than guessed. And because the model's answer now depends only on the sentence, far more answers can be cached.

## Where we are now

- The language model step is down from most of 6–7 seconds to about **1.15 s** median.
- The fast path, faster model and streaming settings are now on for **every company using voice entry**.
- Streaming speech-to-text needs the latest app version. Phones on older versions still work — they just upload the audio after the agent stops, which is slower.

We're not at 1.2 seconds end-to-end on every phone yet. That last stretch is in speech-to-text and app updates, and the timing logs tell us exactly where each phone stands.

## Frequently asked questions

### How fast is Vasool's voice entry?

The language model step is down from most of a 6–7 second wait to about 1.15 seconds median. The end-to-end target is 1.2 seconds.

### What made voice entry slow before?

Speech-to-text took about a second, and the language model took most of the rest, partly because every request carried the whole customer roster.

### Did speeding it up reduce accuracy?

No. Each change went live only when it matched the old path's accuracy, 24 out of 24 test sentences.

### Does fast voice entry need the latest app?

Streaming speech-to-text needs the latest Vasool app. Older versions still work, just a little slower.

---

Speed is a feature field agents can feel without being told about it. Every second removed is a second they're not standing at a door, waiting for a phone. If you want to see what voice entry is like now, [see how voice collection works](/voice-entry-collection-app) — or [talk to us about Vasool](/pricing).
