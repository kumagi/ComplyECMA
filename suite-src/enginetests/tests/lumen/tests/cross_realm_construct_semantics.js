/*---
description: lumen tests::cross_realm_construct_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const other = $262.createRealm().global;
             var nt = new other.Function(); nt.prototype = 'str';
             var bound = Function.prototype.bind.call(nt);
             var date = Reflect.construct(Date, [], bound);
             String(Object.getPrototypeOf(date) === other.Date.prototype
                    && date instanceof other.Date)
;
var C = $262.createRealm().global.eval(
                 '0, class extends Object { constructor() { return null; } }');
             try { new C(); 'no' } catch (e) { String(e.constructor === TypeError) }
;
checkEval((0, eval)("var h = Proxy.revocable(function(){}, { get() { h.revoke(); } });\n             try { new h.proxy(); 'no' } catch (e) { e.constructor.name }"), "TypeError");

;__ce.end(undefined);
