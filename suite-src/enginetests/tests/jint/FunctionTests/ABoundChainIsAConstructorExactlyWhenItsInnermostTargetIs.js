/*---
description: jint FunctionTests::ABoundChainIsAConstructorExactlyWhenItsInnermostTargetIs
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function chain(target) { return target.bind(null).bind(null).bind(null); }
    function isConstructor(f) {
        try { Reflect.construct(function () {}, [], f); return true; } catch (e) { return false; }
    }
    return [
        isConstructor(chain(function () {})),
        isConstructor(chain(() => {})),
        isConstructor(chain(new Proxy(function () {}, {}))),
        isConstructor(chain(new Proxy(() => {}, {}))),
        isConstructor(chain(class {})),
        isConstructor(chain(function* () {})),
    ].join();
})(), "true,false,true,false,true,false");

;__ce.end(undefined);
