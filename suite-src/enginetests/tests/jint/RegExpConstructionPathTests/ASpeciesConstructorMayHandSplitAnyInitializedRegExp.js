/*---
description: jint RegExpConstructionPathTests::ASpeciesConstructorMayHandSplitAnyInitializedRegExp
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var shared = /;/y;
            class Odd extends RegExp {
                static get [Symbol.species]() { return function() { return shared; }; }
            }
;
checkEval('a;b;c'.split(new Odd('ignored')).join('|'), "a|b|c");

;__ce.end(undefined);
