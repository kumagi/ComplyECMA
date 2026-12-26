/*---
description: jint NonIsoCalendarRangeTests::TheRefusalPastTemporalsOwnRangeIsAJavaScriptErrorAScriptCanCatch
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
                try {
                    Temporal.PlainDate.from('2000-01-01').withCalendar('chinese').add({ years: 300000 });
                    return 'no error';
                } catch (e) {
                    return (e instanceof RangeError) + '|' + (e.message.length > 0);
                }
            })(), "true|true");

;__ce.end(undefined);
