/*---
description: jint ErrorMessageSideEffectTests::SetLikeWithNonCallableHasDoesNotRunUserCodeWhileBuildingTheError
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var target = {
    size: 0,
    has: {},
    keys: function () { throw new Error('keys must not be reached'); }
};
var setLike = new Proxy(target, {
    get: function (t, pk, r) {
        log.push(typeof pk === 'symbol' ? 'symbol:' + String(pk.description) : pk);
        return Reflect.get(t, pk, r);
    }
});
var threw = null;
try { new Set().union(setLike); } catch (e) { threw = e; }
;
checkEval(threw instanceof TypeError, "true");
checkEval(log.join(','), "size,has");

;__ce.end(undefined);
