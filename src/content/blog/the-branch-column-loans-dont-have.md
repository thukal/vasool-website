---
title: "The Branch Column Loans Don't Have"
description: Adding branches to a lending book is easy until you reach the reports. The interesting decision was refusing to put a branch column on the loan.
date: 2026-11-25
author: Vasool Engineering
tags: [Engineering, Reports]
keywords: multi branch loan management software, branch wise collection report, nbfc branch software, loan software multiple branches, branch wise profit and loss
---

A lender with offices in two towns has one book and two realities. The owner wants the whole picture at month end, and the Madurai manager wants Madurai — not as a mental subtraction, but as a number on a screen.

Until this month our answer was filters that didn't exist. You could narrow a report by staff, by route, by date. Not by office.

Branch tracking adds that. What took the work wasn't the filter chip.

## One fact, one place

The obvious schema is a `branch_id` on every loan. It's obvious because it makes each report trivial: add a `WHERE` clause, ship it.

We didn't do that. A branch lives on the **customer**, and loans reach it through the customer they belong to. There is no branch column on `daily_loans`, or on any of the other seven loan tables.

The reason is what happens when something changes. A customer transfers from Trichy to Madurai — they moved house, or the branch boundary was redrawn. With a column per loan, that's eight tables to update and a decision to make about loans that closed last year. Miss one and the branch totals quietly stop reconciling with the whole-book total, which is the kind of error nobody finds until an auditor does.

With the branch on the customer, the transfer is one `UPDATE` of one field, and every report follows immediately because every report resolves branch the same way.

That choice has a consequence we should name rather than bury: **moving a customer moves their entire history.** Last year's closed loans re-attribute to the new branch too. For a lender whose branches are service territories — which is what they are for the businesses asking — that is the behaviour they expect. For one doing per-branch P&L attribution on historic performance, it isn't. If that becomes a real need, the answer is a per-loan override on top of the inherited default, not a column that duplicates the fact everywhere by default.

The schema is small enough to read in one go:

```sql
CREATE TABLE branches (
    id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name      TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    ...
);

CREATE UNIQUE INDEX branches_name_active_uq
    ON branches (LOWER(name)) WHERE is_active;

ALTER TABLE customers ADD COLUMN branch_id UUID NULL REFERENCES branches(id);
```

That partial index is doing more than it looks. Branch names are unique case-insensitively — nobody wants "Trichy" and "trichy" side by side in a filter — but only **among active branches**. Close a branch and the name is released. Open it again two years later and you can have the name back, while the old branch's customers keep pointing at the old row and the old reports still resolve correctly.

A plain unique index would have forced the owner to invent "Trichy 2".

## The reports were the actual work

A branch chip on the Customers and Loans lists is an afternoon. Making every report mean something per branch is not, because a report is rarely one query.

Portfolio Summary doesn't compute a portfolio; it computes a dozen things and adds them up — a case per loan type, plus separate interest sub-queries that run on their own. Narrowing the outer query and leaving the sub-queries alone gives you a report that looks filtered and isn't: the loan counts move, the interest doesn't, and the two halves of the same screen describe different businesses.

So the branch predicate had to be pushed into each one. Day Book's remaining buckets. Profit & Loss across gold, rental and expected collection. Gold Sale. Cash Flow by Account on the Money IN side. The Daily Report. Each one its own commit, because each one was its own set of queries to find.

This is the unglamorous half of any filter feature, and it's where filters usually break. A chip that silently applies to 80% of a page is worse than no chip, because the number looks narrowed and is believed.

## Off by default, as usual

`branch_tracking` is a flag, off by default. With it off the routes aren't registered, the Manage Branches screen doesn't exist, no chip renders, and every report runs the query it ran before — [no two customers run the same app](/blog/no-two-customers-run-the-same-app), and a single-office lender should not pay in screen space for a feature about offices they don't have.

With it on: a branch picker on Create Customer, a chip on the Customers and Loans lists, Manage Branches in Settings, and that chip on every report page on both web and mobile.

## Frequently asked questions

### Can I see reports for each branch separately?

Yes. With branch tracking on, Vasool adds a branch filter to the Customers and Loans lists and to every report, on web and mobile.

### Where does Vasool store a loan's branch?

On the customer. Each loan reaches its branch through its customer, so every report works out the branch the same way.

### What happens when a customer moves branch?

It's one change on the customer, and every report follows straight away. Their entire history, including closed loans, moves with them.

### Can I reuse a closed branch's name?

Yes. Vasool keeps branch names unique only among active branches, so a new branch can reuse a closed one's name.

---

If you run more than one office and your month-end involves exporting everything and splitting it by hand, this is the filter that removes that step. [See the reporting stack](/features), or [talk to us about Vasool](/pricing).
