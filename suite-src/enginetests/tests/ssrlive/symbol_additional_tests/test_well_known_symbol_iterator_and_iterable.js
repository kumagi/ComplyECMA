/*---
description: ssrlive/javascript symbol_additional_tests::test_well_known_symbol_iterator_and_iterable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

            checkEval(typeof Symbol.iterator, "symbol");
        
});

testCase(1, function () {

            let s = Symbol.iterator;
            let o = {};
            o[s] = function() {
                let i = 1;
                return { next: function() { if (i <= 3) { return { value: i++, done: false } } else { return { done: true } } } };
            };
            let sum = 0;
            for (let x of o) { sum = sum + x; }
            checkEval(sum, "6");
        
});

;__ce.end(undefined);
