/*---
description: lumen tests::listformat_to_parts_and_temporal_removed_methods
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const lf = new Intl.ListFormat('en-US', {type: 'disjunction'});
             lf.formatToParts(['f','o','o']).map(p => p.type[0] + p.value).join('|')
;
checkEval(['withPlainDate' in Temporal.PlainDateTime.prototype,
             'epochSeconds' in Temporal.ZonedDateTime.prototype,
             'toPlainMonthDay' in Temporal.ZonedDateTime.prototype].join(','), "false,false,false");

;__ce.end(undefined);
