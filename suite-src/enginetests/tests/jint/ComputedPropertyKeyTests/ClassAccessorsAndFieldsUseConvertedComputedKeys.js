/*---
description: jint ComputedPropertyKeyTests::ClassAccessorsAndFieldsUseConvertedComputedKeys
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

class C {
    [/f/] = 1;
    get [/g/]() { return 2; }
    static [/s/]() { return 3; }
}
var c = new C();
checkEval(c[/f/] + '|' + c[/g/] + '|' + C[/s/]() + '|' + Object.getOwnPropertyDescriptor(C.prototype, '/g/').get.name, "1|2|3|get /g/");

;__ce.end(undefined);
