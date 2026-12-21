/*---
description: lumen tests::private_elements_on_non_extensible_receivers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
'use strict';
             class Base { constructor(seal) { if (seal) Object.preventExtensions(this); } }
             class F extends Base { #v; constructor(s) { super(s); } }
             class M extends Base { constructor(s) { super(s); } #m() {} }
             var out = [];
             for (var K of [F, M]) {
               try { new K(true); out.push('no'); } catch (e) { out.push(e.constructor.name); }
             }
             try {
               class S { static #g = (Object.preventExtensions(S), 1); }
               out.push('no');
             } catch (e) { out.push(e.constructor.name); }
             checkEval(out.join(','), "TypeError,TypeError,TypeError");

;__ce.end(undefined);
