# Technical plan for later

Siddh has not approved this plan yet. He chose to build only the website first. Show him the relevant part and get a yes before building from it.

## Changes when login arrives
- Replace adapter-static with adapter-node. Hosting must then run Node 22.17+ all the time, not PHP-only.
- Add Drizzle (stable 0.45 line on 26 Dec 2026; 1.0 was a release candidate), mysql2, Valibot, Arctic for Google sign-in, idb for phone storage.
- Uploaded pictures live outside the build folder, so an update never deletes them.

## Database
Times in UTC. Money in paise.

| Group | Tables |
|---|---|
| People | users, sessions, parent_consents |
| Content | items, sets, set_items, piq_questions, docs, test_rules, switches |
| Practice | attempts, answers, marks, rewrites, piq_profiles |
| Money | plans, orders, passes, payment_events, refunds |
| Running | daily_counts, admin_log |

- `attempts`: id made on the phone, user, set, copy of the rules, started_at, ends_at, status, paper_mode, time_verified, device_key.
- `answers`: one row per attempt and position, item version, text (encrypted), revision, written_at, received_at.
- `passes`: unique order_id, copy of the limits, start and end.
- `payment_events`: unique Razorpay event id.
- Answers and PIQ are encrypted. The key stays outside the database.

## Routes
- Public: `/`, `/try`, `/tests`, `/plans`, `/docs`, `/docs/[module]`, `/drill`, `/privacy`, `/terms`, `/refunds`, `/support`
- Student: `/login`, `/parent`, `/home`, `/practice`, `/test/[attempt]`, `/debrief/[attempt]`, `/record`, `/piq`, `/me`, `/me/data`, `/me/delete`
- Paying: `/checkout/[plan]`, `/checkout/status/[order]`
- Admin: `/admin` with rules, content, sets, docs, plans, orders, switches, counts
- Server: start, sync and finish an attempt; start and save a guest drill; create and verify an order; Razorpay webhook; export; delete; add to a daily count

## Timer
1. The server saves the start time and a copy of the timings. Deadlines come from those.
2. Refreshing, locking the phone or changing its clock gives no extra time.
3. Late answers are kept. If the time can't be checked, show "Time not verified".
4. An admin change never affects a test already running.

## Autosave
1. Load all words and pictures before the clock starts.
2. Save on the phone while typing, then sync. Offline, the test continues.
3. Newest revision wins. Repeating a sync changes nothing.
4. One phone per test. A guest drill is saved to an account only when the student asks.

## Payments
1. The browser sends only the plan. The server sets the price and creates the order.
2. Open a pass only after checking the signature, the captured status and the amount.
3. Checkout return and webhook share one function. One order opens one pass.
4. Check webhook signatures on the raw body, ignore repeats by `x-razorpay-event-id`, reply within 5 seconds.
5. Upgrade: pay the difference. New end date = old start + new plan's days.
6. A pass that ends during a test lets the student finish.

Razorpay docs: https://razorpay.com/docs/webhooks/validate-test

## Build order (one launch)
1. Database and base
2. Admin: rules, content, sets, switches
3. Test engine with WAT
4. SRT, TAT, SD, paper mode, mini drill, full set
5. Debrief, rewrite, record
6. Accounts, under-18, export, delete
7. PPDT, GPE, Lecturette, rapid-fire, PIQ
8. Plans, payments, refunds
9. Docs, user guide
10. Full check on a low-cost Android and a slow network

## Tests that must exist
- Timer: refresh, locked phone, changed clock, admin edit during a test, late answer, pass ending mid-test.
- Autosave: network lost and back, closed tab, same batch twice, wrong order, second phone, full storage.
- Payments: wrong signature, changed price, webhook first, webhook twice, page closed after paying, failed then paid, upgrade, refund.
- Access: another student's test, normal user in admin, locked content by link, complete export, complete delete.

## Waiting for Siddh's yes
1. Limits mean how many different sets open. Repeating an opened set is unlimited while the plan is active.
2. Full refund within 3 days if no paid test was started.
3. Claude drafts the 14 docs and Siddh corrects them.
4. Support by email at launch.
