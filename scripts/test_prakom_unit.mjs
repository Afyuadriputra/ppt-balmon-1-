import assert from 'node:assert/strict';
import {
  PRAKOM_ACTIVITIES,
  PRAKOM_COMPETENCIES,
  EVIDENCE_ITEMS,
  EVIDENCE_MAP,
  REGULATIONS,
  ACTIVITY_CATEGORIES,
  getPrakomSummary,
  getActivitiesByIds,
  getActivitiesBySlide,
} from '../src/data/prakom/index.ts';

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`PASS: ${name}`);
}

test('64 unique sequential activity IDs (1-64)', () => {
  assert.equal(PRAKOM_ACTIVITIES.length, 64);
  const ids = PRAKOM_ACTIVITIES.map((a) => a.id);
  const uniqueIds = new Set(ids);
  assert.equal(uniqueIds.size, 64);
  for (let i = 1; i <= 64; i++) {
    assert.equal(ids[i - 1], i, `Expected ID ${i} at index ${i - 1}`);
  }
});

test('No duplicate official titles', () => {
  const titles = new Set(PRAKOM_ACTIVITIES.map((a) => a.officialTitle.toLowerCase()));
  assert.equal(titles.size, 64);
});

test('All statuses and categories are valid', () => {
  const validStatuses = new Set(['documented', 'partial', 'not_evidenced']);
  const validCats = new Set(ACTIVITY_CATEGORIES);
  for (const act of PRAKOM_ACTIVITIES) {
    assert.ok(validStatuses.has(act.status), `Invalid status on #${act.id}`);
    assert.ok(validCats.has(act.category), `Invalid category on #${act.id}`);
    assert.ok(act.articleReference.length > 0, `Missing articleReference on #${act.id}`);
    assert.ok(act.rationale.length > 0, `Missing rationale on #${act.id}`);
  }
});

test('All evidenceIds resolve to public-safe EVIDENCE_MAP', () => {
  assert.equal(EVIDENCE_ITEMS.length, 9);
  for (const ev of EVIDENCE_ITEMS) {
    assert.equal(ev.publicationEligible, true);
  }
  for (const act of PRAKOM_ACTIVITIES) {
    for (const evId of act.evidenceIds) {
      assert.ok(EVIDENCE_MAP.has(evId), `Missing evidenceId ${evId} on #${act.id}`);
    }
  }
});

test('Summary invariant: documented + partial + notEvidenced === 64', () => {
  const summary = getPrakomSummary();
  assert.equal(summary.total, 64);
  assert.equal(summary.documented + summary.partial + summary.notEvidenced, 64);
  assert.ok(summary.learningTargets > 0);
  const catSum = summary.byCategory.reduce((acc, c) => acc + c.total, 0);
  assert.equal(catSum, 64);
});

test('Slide mapping & ID lookup helpers work accurately', () => {
  const s2 = getActivitiesBySlide(2);
  assert.ok(s2.some((a) => a.id === 46));
  const picked = getActivitiesByIds([4, 45, 999]);
  assert.equal(picked.length, 2);
});

test('6 Competencies from SKJ.4/2024 and 3 Regulations present', () => {
  assert.equal(PRAKOM_COMPETENCIES.length, 6);
  assert.equal(REGULATIONS.length, 3);
});

console.log(`\nALL ${passed} UNIT TESTS PASSED.`);
