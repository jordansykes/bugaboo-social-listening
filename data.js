// ════════════════════════════════════════════════════════════════
// DASHBOARD DATA — the only file that needs editing each week.
//  1. Append one row to HISTORY (never edit past rows).
//  2. Replace CHANGES with what is NEW or MOVED this week only.
//     Anything still open but unchanged belongs in ACTIONS, not here.
//  3. Update ACTIONS: tick status, add new items, retire done ones.
//  4. Update LEGAL rows (changedThisWeek + note).
// ════════════════════════════════════════════════════════════════

const DASH = {
  weekEnding: '2026-11-30',
  weekLabel: '30 Nov 2026',
  covers: '24 – 30 Nov',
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
];

// ONLY things that are new or moved this week. impact: pos | neg | neutral
const CHANGES = [
  { brand: 'Bugaboo', impact: 'pos', title: 'Korea premium-stroller boom names Bugaboo',
    detail: 'JoongAng Daily: Bugaboo, Cybex and Stokke opened standalone stores at Hyundai Dept Store. Japan Times follow-up feature on 26 Nov.',
    url: 'https://www.koreajoongangdaily.com/business/baby-rebound-sends-department-stores-chasing-family-wallets/12914006' },
  { brand: 'Bugaboo', impact: 'pos', title: 'MadeForMums pushes a Donkey 6 UK Black Friday deal (27 Nov)',
    detail: 'Donkey 6 Double £1,326 (−£234) at John Lewis. "Scored 4.8 out of 5 in our original testing."',
    url: 'https://madeformums.com/news/product-news/bugaboo-donkey-6-black-friday-deal' },
  { brand: 'Bugaboo', impact: 'pos', title: 'Mumsnet editorial review of the Bugaboo Cub',
    detail: 'RRP £749 · 5/5 for ease of use and fold · basket access and canopy flagged as weak spots.',
    url: 'https://www.mumsnet.com/reviews/bugaboo-cub-2-in-1-pushchair-review' },
  { brand: 'Joolz', impact: 'neg', title: 'Recall-adapter confusion showing up in reviews',
    detail: 'Trustpilot reviewers say the replacement adapter "has the same product number" as the recalled one, and refund confirmation is slow.',
    url: 'https://www.trustpilot.com/review/www.joolz.com' },
  { brand: 'Artipoppe', impact: 'neutral', title: 'ITC: Xiamen New Baby default confirmed on USITC',
    detail: 'Confirmed on the 19 Oct notice. No change to Bugaboo/Artipoppe status; one less respondent contesting.',
    url: 'https://www.usitc.gov/fed_reg_notices/section_337_notices/certain_adjustable_child_carriers_and_components_101926.htm' },
];

// Checked this week, nothing moved (shown as one muted line, not as alerts).
const NO_CHANGE = 'Trustpilot scores · sentiment scores · Joolz global recall page (11th check) · CPSC #26-568 · Aer2 law-firm solicitations · Giraffe class action · competitor pricing';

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
    why: 'Delayed holiday orders are a classic December 1★ driver.', lever: 'Trustpilot ★' },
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
  { id: 'grp-legal', priority: 'P3', brand: 'Group', since: '2026-09-28', status: 'open',
    task: 'Legal: manual PACER pull on Giraffe (MTD pending since Feb) and get the ITC schedule from counsel',
    why: 'Docket sites block automated checks.', lever: 'Risk visibility' },
];

// Legal / recall tracker. changedThisWeek drives the highlight.
const LEGAL = [
  { matter: 'Joolz Aer2 adapter recall', brand: 'Joolz', status: 'Refund live · global page stale', lastChange: '19 Nov 2026', changedThisWeek: false, note: '11th check: page, US page and CPSC unchanged' },
  { matter: 'ITC 337-TA-1514 (Ergobaby)', brand: 'Bugaboo · Artipoppe', status: 'Pre-determination · target ~Dec 2027', lastChange: '17 Nov 2026', changedThisWeek: true, note: 'Xiamen NBB default confirmed on USITC (19 Oct notice)' },
  { matter: 'Giraffe highchair class action (SDNY)', brand: 'Bugaboo', status: 'Motion to dismiss pending', lastChange: 'Feb 2026', changedThisWeek: false, note: 'No ruling or settlement found' },
  { matter: 'Ergobaby v. Mabe (Idaho)', brand: 'Competitor', status: '$16M bond motion pending', lastChange: 'Early 2026', changedThisWeek: false, note: 'No public ruling' },
];

// Competitor sentiment (for the competitor charts).
const COMP_STROLLERS = { labels: ['Bugaboo', 'UPPAbaby', 'BabyZen/Stokke', 'Maxi-Cosi', 'Cybex', 'Nuna', 'Joolz'], data: [0.55, 0.68, 0.60, 0.57, 0.47, 0.35, -0.05] };
const COMP_CARRIERS  = { labels: ['Tula', 'Wildbird', 'Ergobaby', 'Sakura Bloom', 'Mabe', 'Artipoppe'], data: [0.78, 0.75, 0.75, 0.65, 0.42, 0.09] };

// One-line competitor notes for this week (leave '' if nothing moved).
const COMP_CHANGES = {
  strollers: 'No competitor launches, recalls or litigation this week. Black Friday pricing carried into Cyber Monday. Korea press groups Bugaboo with Cybex and Stokke as the premium brands with Seoul standalone stores.',
  carriers: 'Quiet week: no new ITC notice, Idaho ruling or competitor launch. The Xiamen New Baby default (an ITC co-respondent) is now confirmed on USITC.',
};
