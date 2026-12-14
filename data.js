// ════════════════════════════════════════════════════════════════
// DASHBOARD DATA — the only file that needs editing each week.
//  1. Append one row to HISTORY (never edit past rows).
//  2. Replace CHANGES with what is NEW or MOVED this week only.
//     Anything still open but unchanged belongs in ACTIONS, not here.
//  3. Update ACTIONS: tick status, add new items, retire done ones.
//  4. Update LEGAL rows (changedThisWeek + note).
// ════════════════════════════════════════════════════════════════

const DASH = {
  weekEnding: '2026-12-14',
  weekLabel: '14 Dec 2026',
  covers: '8 – 14 Dec',
};

// Weekly snapshots. sent = sentiment (−1…+1), tp = Trustpilot ★, rev = Trustpilot review count.
// null = not measured that week.
const HISTORY = [
  { week: '6 Jul',  bug: { sent: 0.73, tp: 4.0, rev: 2700 }, joo: { sent: 0.24, tp: 3.1, rev: 999 },  art: { sent: 0.23, tp: null, rev: null } },
  { week: '13 Jul', bug: { sent: 0.65, tp: 4.0, rev: 2600 }, joo: { sent: 0.20, tp: 3.1, rev: 999 },  art: { sent: 0.17, tp: null, rev: null } },
  { week: '20 Jul', bug: { sent: 0.68, tp: 4.0, rev: 2614 }, joo: { sent: 0.18, tp: 3.1, rev: 1040 }, art: { sent: 0.15, tp: null, rev: null } },
  { week: '6 Aug',  bug: { sent: 0.66, tp: 4.0, rev: 2614 }, joo: { sent: 0.14, tp: 3.1, rev: 1035 }, art: { sent: 0.14, tp: null, rev: null } },
  { week: '10 Aug', bug: { sent: 0.58, tp: 4.0, rev: 2614 }, joo: { sent: 0.12, tp: 3.1, rev: 1035 }, art: { sent: 0.12, tp: null, rev: null } },
  { week: '1 Sep',  bug: { sent: 0.58, tp: 4.0, rev: 2706 }, joo: { sent: 0.06, tp: 2.9, rev: 1171 }, art: { sent: 0.12, tp: null, rev: null } },
  { week: '7 Sep',  bug: { sent: 0.57, tp: 4.0, rev: 2706 }, joo: { sent: 0.03, tp: 2.9, rev: 1171 }, art: { sent: 0.10, tp: null, rev: null } },
  { week: '14 Sep', bug: { sent: 0.58, tp: 4.0, rev: 2707 }, joo: { sent: 0.02, tp: 2.9, rev: 1171 }, art: { sent: 0.09, tp: null, rev: null } },
  { week: '21 Sep', bug: { sent: 0.60, tp: 4.0, rev: 2712 }, joo: { sent: 0.01, tp: 2.9, rev: 1192 }, art: { sent: 0.08, tp: null, rev: null } },
  { week: '28 Sep', bug: { sent: 0.58, tp: 4.0, rev: 2712 }, joo: { sent: 0.00, tp: 2.8, rev: 1235 }, art: { sent: 0.07, tp: null, rev: null } },
  { week: '23 Nov', bug: { sent: 0.55, tp: 4.0, rev: 2745 }, joo: { sent: -0.05, tp: 2.7, rev: 1345 }, art: { sent: 0.09, tp: 4.2, rev: 84 } },
  { week: '30 Nov', bug: { sent: 0.55, tp: 4.0, rev: 2745 }, joo: { sent: -0.05, tp: 2.7, rev: 1345 }, art: { sent: 0.09, tp: 4.2, rev: 84 } },
  { week: '7 Dec',  bug: { sent: 0.54, tp: 4.0, rev: 2745 }, joo: { sent: -0.04, tp: 2.7, rev: 1345 }, art: { sent: 0.09, tp: 4.2, rev: 84 } },
  { week: '14 Dec', bug: { sent: 0.53, tp: 4.0, rev: 2745 }, joo: { sent: -0.10, tp: 2.7, rev: 1545 }, art: { sent: 0.10, tp: 4.2, rev: 84 } },
];

// ONLY things that are new or moved this week. impact: pos | neg | neutral
const CHANGES = [
  { brand: 'Joolz', impact: 'neg', title: 'Trustpilot: +200 reviews in six weeks, mostly 1★ about late or incomplete holiday orders; reply rate drops to 66%',
    detail: 'Count rose from 1,345 to 1,545 (score holds at 2.7★). Reviews dated 23 Nov – 5 Dec: about 9 of 20 are 1★, with themes like "Still haven\'t received my order", "I\'m missing one piece" and "Terrible ecommerce operations" (3 Dec). Joolz replied to 7 of them, all on 1–2 Dec in one batch. Negative-review reply rate fell from 73% to 66%. Sentiment −0.04 → −0.10.',
    url: 'https://uk.trustpilot.com/review/www.joolz.com?page=2' },
  { brand: 'Artipoppe', impact: 'pos', title: 'Late catch: Anne Hathaway photographed wearing the Zeitgeist Java (organic velvet)',
    detail: 'Hello! US (18 Nov): "proud mom Anne was carrying her baby in Artipoppe\'s Zeitgeist Java baby carrier in organic velvet." Vogue Korea followed on 24 Nov with a winter-carrier piece. This is the quarter\'s strongest earned-media moment for the brand, and earlier checks missed it. Sentiment +0.09 → +0.10.',
    url: 'https://www.hellomagazine.com/us/935928/anne-hathaway-twins-with-newborn-baby-in-first-pictures-as-close-friend-accidentally-reveals-sex/' },
  { brand: 'Bugaboo', impact: 'neutral', title: 'Last holiday email (12 Dec) leads with Pretty Perfect refurbished strollers, not new models',
    detail: '"Last call for holiday orders": free shipping ends 12 Dec, and refurbished Pretty Perfect is the hero offer. Earlier emails: Butterfly 2 Plus "Holiday travel, simplified" (8 Dec); "Give the gift of Bugaboo" with Stardust and the Giraffe (11 Dec). Leading with refurbished may reflect Fox 5 Renew / Donkey 6 backorders; that is our inference, not confirmed.',
    url: 'https://www.brandsninja.com/brands/bugaboo/9235965d-96b4-4e23-8c78-7fff4ad60332' },
  { brand: 'Bugaboo', impact: 'neutral', title: 'Correction: two October Mumsnet threads were missed. Both are head-to-heads against rivals',
    detail: '"Cybex Priam or bugaboo fox 5" (8 Oct; a Fox 5 owner praises the storage but calls it "big and heavy" for a house with stairs) and "Bugaboo butterfly 2 or iCandy pip?" (26 Oct, no replies). Neither has December activity. Sentiment +0.54 → +0.53.',
    url: 'https://www.mumsnet.com/talk/pushchair_chat/5587056-cybex-priam-or-bugaboo-fox-5' },
  { brand: 'Artipoppe', impact: 'neg', title: 'Correction: a Feb 2026 Mumsnet thread exists, and it cites the brand\'s "dreadful" Trustpilot reviews',
    detail: '"Baby carriers" (21–22 Feb): the original poster calls Artipoppe "SO expensive" and says its reviews are dreadful; a reply says it is "nowhere near as good as my Ergobaby". Old reputation still shapes how buyers judge the brand, which supports the review-invite action.',
    url: 'https://www.mumsnet.com/talk/parenting/5494027-baby-carriers' },
];

// Checked this week, nothing moved (shown as one muted line, not as alerts).
const NO_CHANGE = 'Joolz global recall page (13th check, still "end of June") · CPSC #26-568 · Joolz adapter litigation (no new firm or filed suit) · Giraffe class action (TINA.org still "Pending"; no ruling) · ITC 337-TA-1514 (latest notice still 17 Nov) · Ergobaby v. Mabē (Idaho) · Mabē v. Ergobaby (N.D. Cal.) · CPSC carrier warnings (none since Bambora, 12 Nov) · stroller recalls (none in Dec) · competitor news (nothing dated 8–14 Dec) · Bugaboo & Artipoppe Trustpilot (only cached copies reachable; scores carried forward)';

// Prioritised CX checklist. Ongoing/unchanged issues live here, not in CHANGES.
// priority: P1 (do now) | P2 (this month) | P3 (monitor). lever = the CX metric it moves.
// since = date first flagged. status: open | in-progress | done
const ACTIONS = [
  { id: 'joo-recall-page', priority: 'P1', brand: 'Joolz', since: '2026-07-06', status: 'open',
    task: 'Update the joolz.com/global recall page — it still says the fix is "expected end of June"',
    why: '3 US law firms are recruiting claimants; one cites "failure to provide an effective remedy".', lever: 'Trust · legal exposure' },
  { id: 'joo-reply-rate', priority: 'P1', brand: 'Joolz', since: '2026-11-23', status: 'open',
    task: 'Raise the negative-review reply rate from 66% to 90%+, within 48h (adopt the Bugaboo CS playbook)',
    why: 'Reply rate fell from 73% to 66% (14 Dec) while ~200 new reviews landed; replies now come in batches.', lever: 'Trustpilot ★' },
  { id: 'joo-holiday-fulfil', priority: 'P1', brand: 'Joolz', since: '2026-12-14', status: 'open',
    task: 'Clear the backlog of late-order and missing-part tickets from Black Friday / November orders, and reply to each of those Trustpilot reviews',
    why: 'About half of the reviews dated 23 Nov – 5 Dec are 1★ about fulfilment ("Terrible ecommerce operations").', lever: 'Trustpilot ★' },
  { id: 'joo-adapter-guide', priority: 'P1', brand: 'Joolz', since: '2026-11-30', status: 'open',
    task: 'Publish a "how to tell the S2 adapter from a recalled NL311- unit" guide and link it in review replies',
    why: 'Customers think the replacement carries the same product number.', lever: 'Trustpilot ★ · recall trust' },
  { id: 'joo-geo3', priority: 'P1', brand: 'Joolz', since: '2026-11-23', status: 'open',
    task: 'Publicly reply to the Geo3 "veered onto a road" review and log a QA case',
    why: 'Safety-framed 1★ (28 Oct) still has no visible reply.', lever: 'Safety perception' },
  { id: 'bug-bf-delays', priority: 'P1', brand: 'Bugaboo', since: '2026-11-30', status: 'open',
    task: 'Send proactive shipping-delay comms to backordered Black Friday buyers (Fox 5 Renew, Donkey 6)',
    why: 'Delayed holiday orders are a classic December 1★ driver. The sale has ended; backorders now land in the gifting window.', lever: 'Trustpilot ★' },
  { id: 'bug-butterfly-fold', priority: 'P2', brand: 'Bugaboo', since: '2026-12-07', status: 'open',
    task: 'Respond to Fathercraft\'s "avoid" verdict on the Butterfly 2 fold: offer a re-test, publish a fold-lock how-to and check CS data for a fold-lock fault pattern',
    why: 'A high-ranking travel guide says the fold "doesn\'t lock eight out of ten times" and names the Joolz Aer2 the winner.', lever: 'Consideration · travel share'},
  { id: 'bug-chassis', priority: 'P1', brand: 'Bugaboo', since: '2026-11-23', status: 'open',
    task: 'Run a cross-model chassis/frame warranty review and set a replacement-parts SLA',
    why: 'Frame failures reported on Butterfly 2, Donkey 5 and Kangaroo; replacements stall.', lever: 'Sentiment · Trustpilot ★' },
  { id: 'joo-phone-returns', priority: 'P2', brand: 'Joolz', since: '2026-11-23', status: 'open',
    task: 'Publish phone hours / a callback option and fix the UK returns flow',
    why: 'Dropped calls, 11-day form waits and rejected UK returns dominate October reviews.', lever: 'Trustpilot ★' },
  { id: 'bug-secondhand', priority: 'P2', brand: 'Bugaboo', since: '2026-11-23', status: 'open',
    task: 'Offer a paid repair path for second-hand owners (warranty is non-transferable)',
    why: 'Second-hand Kangaroo owner offered only an ~$800 chassis.', lever: 'Sentiment' },
  { id: 'art-review-invites', priority: 'P2', brand: 'Artipoppe', since: '2026-11-30', status: 'open',
    task: 'Send post-purchase Trustpilot invites to holiday buyers',
    why: 'No new reviews since 3 Sept; the 4.2★ rests on an ageing base of 84, and a Mumsnet thread cites "dreadful" Trustpilot reviews.', lever: 'Trustpilot ★ · volume' },
  { id: 'art-hathaway', priority: 'P2', brand: 'Artipoppe', since: '2026-12-14', status: 'open',
    task: 'Use the Anne Hathaway Zeitgeist Java sighting in a velvet or winter gifting edit (check rights and celebrity-usage rules first)',
    why: 'Hello! US (18 Nov) and Vogue Korea (24 Nov) named the exact carrier; the brand has not used it yet as far as we can see.', lever: 'Consideration · earned reach' },
  { id: 'art-fading', priority: 'P2', brand: 'Artipoppe', since: '2026-11-23', status: 'open',
    task: 'Add fabric-fading care guidance and clarify the warranty',
    why: 'Fading/discolouration is the recurring product complaint.', lever: 'Sentiment' },
  { id: 'bug-kona', priority: 'P3', brand: 'Bugaboo', since: '2026-11-23', status: 'open',
    task: 'Brief editorial partners on Dragonfly Plus vs UPPAbaby Kona (overhead-bin fit vs gate-check)',
    why: 'No Kona vs Dragonfly content yet; get ahead of it.', lever: 'Consideration' },
  { id: 'bug-pr-sov', priority: 'P3', brand: 'Bugaboo', since: '2026-12-07', status: 'open',
    task: 'Offer a Bugaboo spokesperson to lifestyle press for "stroller as status symbol" stories',
    why: 'The 30 Nov NYC piece showed three Bugaboos but quoted only UPPAbaby.', lever: 'Share of voice'},
  { id: 'bug-giraffe-promo', priority: 'P3', brand: 'Bugaboo', since: '2026-12-07', status: 'open',
    task: 'Check with legal that featuring the Giraffe in holiday promos is fine while the SDNY motion is pending, and link the recall-repair info from the product page',
    why: 'The 3 Dec gift guide and the 11 Dec "Give the gift of Bugaboo" email both feature the Giraffe.', lever: 'Risk visibility'},
  { id: 'grp-legal', priority: 'P3', brand: 'Group', since: '2026-09-28', status: 'open',
    task: 'Legal: manual PACER pull on Giraffe (MTD pending since Feb) and Mabē v. Ergobaby (N.D. Cal.); get the ITC schedule from counsel',
    why: 'Docket sites block automated checks. The Mabē false-advertising suit surfaced 7 Dec.', lever: 'Risk visibility' },
];

// Legal / recall tracker. changedThisWeek drives the highlight.
const LEGAL = [
  { matter: 'Joolz Aer2 adapter recall', brand: 'Joolz', status: 'Refund live · global page stale', lastChange: '19 Nov 2026', changedThisWeek: false, note: '13th check (14 Dec): global page still "end of June"; CPSC unchanged; no new law firm or suit' },
  { matter: 'ITC 337-TA-1514 (Ergobaby)', brand: 'Bugaboo · Artipoppe', status: 'Pre-determination · target ~Dec 2027', lastChange: '17 Nov 2026', changedThisWeek: false, note: 'No new USITC notice since 17 Nov' },
  { matter: 'Giraffe highchair class action (SDNY)', brand: 'Bugaboo', status: 'Motion to dismiss pending', lastChange: 'Feb 2026', changedThisWeek: false, note: 'TINA.org still lists it as Pending. Giraffe featured again in the 11 Dec gift email' },
  { matter: 'Ergobaby v. Mabē (Idaho)', brand: 'Competitor', status: '$16M bond motion pending', lastChange: 'Early 2026', changedThisWeek: false, note: 'No public ruling' },
  { matter: 'Mabē v. Ergobaby (N.D. Cal. 4:26-cv-04642)', brand: 'Competitor', status: 'False-advertising suit · status not public', lastChange: 'First tracked 7 Dec 2026', changedThisWeek: false, note: 'No new coverage; Finnegan case page is still the only source' },
];

// Competitor sentiment (for the competitor charts).
const COMP_STROLLERS = { labels: ['Bugaboo', 'UPPAbaby', 'BabyZen/Stokke', 'Maxi-Cosi', 'Cybex', 'Nuna', 'Joolz'], data: [0.53, 0.68, 0.61, 0.57, 0.48, 0.35, -0.10] };
const COMP_CARRIERS  = { labels: ['Tula', 'Wildbird', 'Ergobaby', 'Sakura Bloom', 'Mabe', 'Artipoppe'], data: [0.78, 0.75, 0.75, 0.65, 0.42, 0.09] };

// One-line competitor notes for this week (leave '' if nothing moved).
const COMP_CHANGES = {
  strollers: 'Quiet week: no competitor news dated 8–14 Dec and no CPSC stroller recalls in December. Late catch: Stokke launched the YOYO⁵ (one-hand fold, from $549) on 20 Oct. On Mumsnet, the Cybex Priam is now the Fox 5\'s named head-to-head rival ("Cybex Priam or bugaboo fox 5", Oct). New-year "best strollers 2027" guides have not appeared yet.',
  carriers: 'Quiet week: no ITC notice since 17 Nov, no ruling in either Ergobaby/Mabē case and no new CPSC carrier warnings. No competitor carrier news dated 8–14 Dec. Older awards still circulating: Ergobaby Omni Deluxe (Forbes Vetted 2026 best carrier), Tula Lite (Good Housekeeping 2026 travel award).',
};
