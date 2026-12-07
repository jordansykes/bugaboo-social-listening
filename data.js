// ════════════════════════════════════════════════════════════════
// DASHBOARD DATA — the only file that needs editing each week.
//  1. Append one row to HISTORY (never edit past rows).
//  2. Replace CHANGES with what is NEW or MOVED this week only.
//     Anything still open but unchanged belongs in ACTIONS, not here.
//  3. Update ACTIONS: tick status, add new items, retire done ones.
//  4. Update LEGAL rows (changedThisWeek + note).
// ════════════════════════════════════════════════════════════════

const DASH = {
  weekEnding: '2026-12-07',
  weekLabel: '7 Dec 2026',
  covers: '1 – 7 Dec',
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
];

// ONLY things that are new or moved this week. impact: pos | neg | neutral
const CHANGES = [
  { brand: 'Bugaboo', impact: 'neg', title: 'Fathercraft travel-stroller guide puts Butterfly 2 in its "avoid" tier',
    detail: 'Fathercraft\'s "Best Travel Stroller 2026" (10 tested; page re-modified 6 Dec): "The fold doesn\'t work… doesn\'t lock eight out of ten times. Great ride. Terrible travel stroller." It ranks high for travel-stroller searches.',
    url: 'https://fathercraft.com/best-travel-strollers/' },
  { brand: 'Joolz', impact: 'pos', title: 'Same guide names the Joolz Aer2 best overall and best for flying',
    detail: '"Our favorite fold in a travel stroller: quick, one-handed." UPPAbaby Minu V3 is best for long walks. The guide doesn\'t mention the adapter recall.',
    url: 'https://fathercraft.com/best-travel-strollers/' },
  { brand: 'Bugaboo', impact: 'neutral', title: 'NYC "strollers as status symbol" feature shows three Bugaboos, but quotes UPPAbaby',
    detail: 'Syndicated 6 Dec (original 30 Nov). It shows Kangaroo ($1,100), Donkey 6 ($1,600) and Dragonfly ($1,349) next to UPPAbaby Vista V2, Nuna, Silver Cross, Doona, Fendi, Dior and Gucci. UPPAbaby\'s VP of product marketing is quoted; Bugaboo isn\'t.',
    url: 'https://laviezine.com/1694682/baby-strollers-have-become-nycs-latest-status-symbol' },
  { brand: 'Bugaboo', impact: 'neutral', title: 'After Black Friday, the US site moves to a gifting and winter-accessory push',
    detail: 'Holiday gift guide (3 Dec): Stardust $349, Thermolite footmuff $249.95, Giraffe high chair $264.10, changing backpack. Email "For every winter adventure" (4 Dec) leads with the 4-year warranty and 100-day trial. Note: the gift guide features the Giraffe while the SDNY class action is pending.',
    url: 'https://www.bugaboo.com/us-en/blog/holiday-gift-ideas-for-new-parents.html' },
  { brand: 'Joolz', impact: 'pos', title: 'Mumsnet "Buggy for third baby": Joolz Aer recommended twice (first picked up this week)',
    detail: '"It has a proper bassinet that folds while attached extremely compact. Loved it". "Bassinet is approved for overnight sleeping." The thread dates from Oct; it surfaced this week.',
    url: 'https://www.mumsnet.com/talk/parenting/5589200-buggy-for-third-baby' },
  { brand: 'Group', impact: 'neutral', title: 'Not tracked before: Mabē is suing Ergobaby for false advertising in N.D. Cal.',
    detail: 'Mabē, LLC v. Ergo Baby Carrier, Inc., No. 4:26-cv-04642 (Finnegan for Mabē). This opens a second front alongside Ergobaby v. Mabē (Idaho) and ITC 337-TA-1514, where Artipoppe and Bugaboo are co-respondents. Filing date and status aren\'t public; ask counsel.',
    url: 'https://www.finnegan.com/en/work/experience/mabe-llc-v-the-ergo-baby-carrier-inc-326-cv-04642-nd-cal.html' },
];

// Checked this week, nothing moved (shown as one muted line, not as alerts).
const NO_CHANGE = 'Trustpilot scores (public pages show nothing newer than late Oct; scores held) · Joolz global recall page (12th check, still "end of June") · Joolz US page / CPSC #26-568 · Giraffe class action (no MTD ruling) · ITC 337-TA-1514 (latest notice still 17 Nov) · Ergobaby v. Mabē (Idaho) · Artipoppe Trustpilot, Mumsnet & TikTok · CPSC carrier warnings (none since Bambora, 12 Nov) · stroller recalls (none Nov–Dec)';

// Prioritised CX checklist. Ongoing/unchanged issues live here, not in CHANGES.
// priority: P1 (do now) | P2 (this month) | P3 (monitor). lever = the CX metric it moves.
// since = date first flagged. status: open | in-progress | done
const ACTIONS = [
  { id: 'joo-recall-page', priority: 'P1', brand: 'Joolz', since: '2026-07-06', status: 'open',
    task: 'Update the joolz.com/global recall page — it still says the fix is "expected end of June"',
    why: '3 US law firms are recruiting claimants; one cites "failure to provide an effective remedy".', lever: 'Trust · legal exposure' },
  { id: 'joo-reply-rate', priority: 'P1', brand: 'Joolz', since: '2026-11-23', status: 'open',
    task: 'Raise the negative-review reply rate from 73% to 90%+, within 48h (adopt the Bugaboo CS playbook)',
    why: 'Biggest single lever on the 2.7★; most 1★ reviews are about not reaching anyone.', lever: 'Trustpilot ★' },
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
    why: 'No new reviews since 3 Sept; the 4.2★ rests on an ageing base of 84.', lever: 'Trustpilot ★ · volume' },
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
    why: 'The 3 Dec gift guide features the Giraffe at $264.10.', lever: 'Risk visibility'},
  { id: 'grp-legal', priority: 'P3', brand: 'Group', since: '2026-09-28', status: 'open',
    task: 'Legal: manual PACER pull on Giraffe (MTD pending since Feb) and Mabē v. Ergobaby (N.D. Cal.); get the ITC schedule from counsel',
    why: 'Docket sites block automated checks. The Mabē false-advertising suit surfaced 7 Dec.', lever: 'Risk visibility' },
];

// Legal / recall tracker. changedThisWeek drives the highlight.
const LEGAL = [
  { matter: 'Joolz Aer2 adapter recall', brand: 'Joolz', status: 'Refund live · global page stale', lastChange: '19 Nov 2026', changedThisWeek: false, note: '12th check (7 Dec): global page still "end of June"; US page and CPSC unchanged' },
  { matter: 'ITC 337-TA-1514 (Ergobaby)', brand: 'Bugaboo · Artipoppe', status: 'Pre-determination · target ~Dec 2027', lastChange: '17 Nov 2026', changedThisWeek: false, note: 'No new USITC notice since 17 Nov' },
  { matter: 'Giraffe highchair class action (SDNY)', brand: 'Bugaboo', status: 'Motion to dismiss pending', lastChange: 'Feb 2026', changedThisWeek: false, note: 'No ruling or settlement found. Giraffe featured in the 3 Dec holiday gift guide' },
  { matter: 'Ergobaby v. Mabē (Idaho)', brand: 'Competitor', status: '$16M bond motion pending', lastChange: 'Early 2026', changedThisWeek: false, note: 'No public ruling' },
  { matter: 'Mabē v. Ergobaby (N.D. Cal. 4:26-cv-04642)', brand: 'Competitor', status: 'False-advertising suit · status not public', lastChange: 'First tracked 7 Dec 2026', changedThisWeek: true, note: 'New to tracker: Mabē (Finnegan) sues Ergobaby for false advertising' },
];

// Competitor sentiment (for the competitor charts).
const COMP_STROLLERS = { labels: ['Bugaboo', 'UPPAbaby', 'BabyZen/Stokke', 'Maxi-Cosi', 'Cybex', 'Nuna', 'Joolz'], data: [0.54, 0.68, 0.60, 0.57, 0.47, 0.35, -0.04] };
const COMP_CARRIERS  = { labels: ['Tula', 'Wildbird', 'Ergobaby', 'Sakura Bloom', 'Mabe', 'Artipoppe'], data: [0.78, 0.75, 0.75, 0.65, 0.42, 0.09] };

// One-line competitor notes for this week (leave '' if nothing moved).
const COMP_CHANGES = {
  strollers: 'Fathercraft travel guide (re-modified 6 Dec): Joolz Aer2 is best overall, UPPAbaby Minu V3 best for long walks, Bugaboo Butterfly 2 "avoid". A NYC status-stroller feature (30 Nov) gave UPPAbaby (Vista V2) the only brand quote, beside Nuna, Silver Cross, Doona and fashion houses. No competitor recalls: Babylist\'s tracker shows no stroller recalls in Nov–Dec.',
  carriers: 'Mabē v. Ergobaby (N.D. Cal.), a false-advertising suit, surfaced as Mabē\'s counter-front to Ergobaby\'s Idaho suit and the ITC case. No new ITC notice since 17 Nov. No new CPSC carrier warnings since Bambora (12 Nov).',
};
