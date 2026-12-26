/*---
description: brimstone built-ins/Temporal/PlainMonthDay/prototype/with/year_outside_i32_range.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

const leapDay = Temporal.PlainMonthDay.from({ monthCode: "M02", day: 29 });

// Leap year outside the i32 range
assert.sameValue(leapDay.with({ year: 1000000000000004 }).day, 29);
assert.sameValue(leapDay.with({ year: 1000000000000004 }, { overflow: 'reject' }).day, 29);

// Common year outside the i32 range
assert.sameValue(leapDay.with({ year: -1000000000000005 }).day, 28);
assert.throws(RangeError, () => leapDay.with({ year: -1000000000000005 }, { overflow: 'reject' }));
