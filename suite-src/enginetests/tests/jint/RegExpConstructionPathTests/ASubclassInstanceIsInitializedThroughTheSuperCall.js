/*---
description: jint RegExpConstructionPathTests::ASubclassInstanceIsInitializedThroughTheSuperCall
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class Tagged extends RegExp {
                constructor(pattern, flags) { super(pattern, flags); this.tag = 't'; }
            }
            var t = new Tagged('x(y)', 'g');
;
checkEval(t.tag, "t");
checkEval(t.source + '|' + t.flags, "x(y)|g");
checkEval(t.exec('axy')[1], "y");
checkEval(t instanceof Tagged && t instanceof RegExp, "true");

;__ce.end(undefined);
