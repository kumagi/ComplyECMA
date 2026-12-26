/*---
description: jint RegExpConstructionPathTests::ANewTargetsPrototypeLookupRunsScriptBeforeTheObjectIsAllocated
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var nested;
            var newTarget = new Proxy(function() {}, {
                get(target, key, receiver) {
                    if (key === 'prototype') {
                        nested = new RegExp('nes+t', 'y');
                        return RegExp.prototype;
                    }
                    return Reflect.get(target, key, receiver);
                }
            });
            var built = Reflect.construct(RegExp, ['bui+lt', 'g'], newTarget);
;
checkEval(built.source, "bui+lt");
checkEval(built.exec('xbuiilt')[0], "buiilt");
checkEval(nested.exec('nesst')[0], "nesst");

;__ce.end(undefined);
