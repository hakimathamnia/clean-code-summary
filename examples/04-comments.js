// Chapter 4 – Comments
// Author: Hakim Athamnia (github.com/hakimathamnia)
// Replace comments that explain bad code with code that explains itself,
// and keep only the comments that add real information.

// ---------------------------------------------------------------
// BEFORE: noisy, redundant and journal comments + commented-out code
// ---------------------------------------------------------------

// 2026-11-20 Hakim: created the function
// 2026-11-25 Hakim: fixed the bug
// function used to check the employee
function chk(e) {
  // check if employee is full time (type 1) and has more than 5 years
  if (e.t === 1 && e.y > 5) {
    // return true
    return true;
  } // end if
  // return false
  return false;
  // console.log("debug", e);
}

// ---------------------------------------------------------------
// AFTER: the code says WHAT, comments only say WHY or WARN
// ---------------------------------------------------------------
const CONTRACT_FULL_TIME = 1;

// Company policy (HR rule 2026): the loyalty bonus starts after
// 5 *complete* years, so exactly 5 years is not enough.
const MIN_YEARS_FOR_LOYALTY_BONUS = 5;

const isFullTime = (employee) => employee.contractType === CONTRACT_FULL_TIME;

const isEligibleForLoyaltyBonus = (employee) =>
  isFullTime(employee) && employee.yearsOfService > MIN_YEARS_FOR_LOYALTY_BONUS;

/**
 * Public API comment (useful because other developers will call it).
 * Matches dates in the ISO format YYYY-MM-DD, e.g. "2026-12-02".
 * @param {string} text
 * @returns {boolean}
 */
const isIsoDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text);

// TODO: load MIN_YEARS_FOR_LOYALTY_BONUS from the HR configuration file.

// ---------------------------------------------------------------
console.log("Chapter 4 - Comments");
console.log("Before:", chk({ t: 1, y: 7 }), chk({ t: 2, y: 10 }));
console.log(
  "After :",
  isEligibleForLoyaltyBonus({ contractType: 1, yearsOfService: 7 }),
  isEligibleForLoyaltyBonus({ contractType: 2, yearsOfService: 10 })
);
console.log("isIsoDate('2026-12-02'):", isIsoDate("2026-12-02"));
