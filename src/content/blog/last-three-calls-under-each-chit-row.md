---
title: "The Last Three Calls, Under Each Chit Row"
description: Call a chit member and nobody picks up. We now carry the last three attempts onto the collection sheet — and found the PDF still thought every row was a loan.
date: 2026-11-30
author: Vasool Engineering
tags: [Engineering, Collections]
keywords: chit fund collection app, chit fund software call tracking, agent chit collection sheet, chit due reminder whatsapp, call audit collection software, chit fund management app
---

A chit member owes this cycle's installment. You call on Tuesday; it rings out. On Wednesday a different collector picks up the same list, calls the same number, and gets the same silence. On Thursday the owner asks why that seat is still unpaid, and the honest answer — *we've tried three times* — exists only in three people's heads.

We already log the calls. [Skipping the form is also an answer](/blog/skipping-the-form-is-also-an-answer) covered that: tap Call in the app and a short modal asks what happened — attended, not attended, switched off — and records it even when the collector dismisses it without picking one.

The gap was where that history lived. It sat on the customer's profile, two taps away, while the thing a collector actually works from is today's list. So the log answered the question only if you already suspected the answer.

## Putting it on the row

Today's Collections now carries the **last three call attempts under each row**, newest first — on the phone, and on the printed sheet.

Each one shows the outcome, when it happened, and the note the collector typed. Notes come through only for calls marked *attended*, which is deliberate: a note on a call nobody answered is a note about nothing, and padding the row with empty quotes would make the useful ones harder to spot.

Three is not a configurable number. It is the number that fits under a row without turning a one-page collection sheet into three pages, and in practice the fourth-oldest attempt has stopped changing what you do next.

Underneath it is a single query — one `ROW_NUMBER()` window over `call_audit_logs`, partitioned by customer, newest first, cut at three. One round trip whether the sheet has eight rows or eighty. With the `call_audit` flag off, the method returns immediately and fires no SQL at all, so a tenant that doesn't use call logging gets a byte-identical PDF.

## The business that got a blank sheet

Then a chit-only business — Agent Chit, no loan products at all — downloaded their sheet and found no call history under any customer. The same customers, on the same day, showed their full call history on the phone.

[When the PDF and the app disagree](/blog/when-the-pdf-and-the-app-disagree), one of them is lying about your business. This time it was the paper, and the reason was structural rather than cosmetic.

The call-history fetch ran once, inside the function that builds today's collections, keyed off the **loan** item list. For a business running nothing but chit, that list is empty — so the fetch saw nothing to do and skipped. The PDF handler then appended the Agent Chit and Savings Chit customers to the result afterwards. Those rows arrived after the only moment anything had gone looking for call history.

Nobody wrote a rule saying chit members don't get call history. The code simply still believed that a collection is a loan collection, and that chit is something you add on at the end. Every calculation that ran over "the items" before the append silently excluded an entire product — and for a business with no loans, that is the whole list.

The fix pulls the inline block out into one reusable method and calls it a second time, after every chit append, skipping rows whose history was already filled in on the first pass. The mobile response still calls it once and is unchanged.

That shape is worth keeping in mind in any system where one product was added after another: it is not enough for the new product to have the data. Everything that walks the list has to run after the list is complete.

## Headers that know what they're printing

The same sheet had a second problem, and this one the owner reported first.

A chit-only tenant was printing loan-world headers: **Loan #**, **EMI Due**, and a **Loan Amt** column showing ₹0 on every row, because a chit has no principal amount. Fifteen-plus rows of ₹0 down the page — not wrong exactly, just meaningless, and meaningless columns are what train people to stop reading a report.

The headers now branch on what is actually in the response:

| What the sheet contains | What it prints |
|---|---|
| Only chit rows | **Chit Group** and **Due**; the Loan Amt column is dropped entirely, freeing about a tenth of the page width |
| Loans and chits together | Neutral **Reference** and **Due**; Loan Amt stays because the loans need it, and chit rows print an em-dash rather than a misleading ₹0 |
| Only loans | Exactly what it printed before |

A zero and a dash are not the same claim. ₹0 says *we measured this and it came to nothing*. An em-dash says *this column does not apply to this row*. On a chit line, only one of those is true.

## One more button beside Call

The call is often not the last step. If nobody answers, the next move is usually a message — so unpaid Agent Chit rows can now carry a WhatsApp button beside Call, behind its own sub-flag, off by default.

It opens the same preview and the same templated message as the cycle screen — late fee, winner, standard, pre-auction, with the prompt-discount line where that applies — because the two screens now share one send helper. Two places that compose a message to the same member is exactly how the two slowly start saying different things.

It sends through the tenant's own WhatsApp provider when that's configured, and falls back to a plain `wa.me` link when it isn't. Afterwards it records the timestamp against the collection, so the next person can see a reminder already went today.

One deliberate asymmetry: if recording that timestamp fails — a network blip, or a staff member without edit rights — the message is still sent and the failure is swallowed. The reminder has genuinely left the device. A system that reported otherwise, or made the collector send it twice to clear an error, would be lying about the world to keep its own bookkeeping tidy.

## Frequently asked questions

### Can collectors see previous call attempts?

Yes. Vasool's Today's Collections shows the last three call attempts under each row, on the phone and on the printed sheet.

### Why show only three calls?

Three fit under a row without turning a one-page sheet into three, and older attempts rarely change what you do next.

### Do chit-only businesses get call history on the PDF?

Yes. Vasool now adds call history after chit rows are listed, so chit-only sheets show it too.

### Can collectors send a WhatsApp reminder from the list?

Yes. Unpaid Agent Chit rows in Vasool can carry a WhatsApp button beside Call, switched on per company.

---

What ties the three changes together is small: the person doing the collecting should be able to see what has already been tried, on whatever surface they happen to be holding.

If you run chit groups and your collectors work from a printed list, [see how Agent Chit works](/blog/agent-chit-fund-management-app) or [talk to us about Vasool](/pricing).
