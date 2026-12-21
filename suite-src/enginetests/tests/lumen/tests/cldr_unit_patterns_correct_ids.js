/*---
description: lumen tests::cldr_unit_patterns_correct_ids
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Intl.NumberFormat('en',{style:'unit',unit:'second',unitDisplay:'long'}).format(5)
;
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'second',unitDisplay:'short'}).format(5), "5 sec");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'meter',unitDisplay:'long'}).format(5), "5 meters");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'meter',unitDisplay:'short'}).format(5), "5 m");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'centimeter',unitDisplay:'long'}).format(5), "5 centimeters");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'minute',unitDisplay:'long'}).format(5), "5 minutes");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'mile',unitDisplay:'long'}).format(5), "5 miles");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'liter',unitDisplay:'long'}).format(5), "5 liters");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'gallon',unitDisplay:'long'}).format(5), "5 gallons");
checkEval(new Intl.NumberFormat('en',{style:'unit',unit:'kilometer-per-hour',unitDisplay:'long'}).format(5), "5 kilometers per hour");
checkEval(new Intl.DurationFormat('en',{style:'long'}).format({hours:1,minutes:46,seconds:40}), "1 hour, 46 minutes, 40 seconds");

;__ce.end(undefined);
