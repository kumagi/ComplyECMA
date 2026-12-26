/*---
description: jint TemporalTest262BumpRegressionTests::PlainMonthDayWithRejectsFebruary29InAHugeCommonYear
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try {\n  Temporal.PlainMonthDay.from('03-01').with({ year: 1000000000000005, monthCode: 'M02', day: 29 }, { overflow: 'reject' });\n  'no exception';\n} catch (e) { e.constructor.name; }"), "RangeError");

;__ce.end(undefined);
