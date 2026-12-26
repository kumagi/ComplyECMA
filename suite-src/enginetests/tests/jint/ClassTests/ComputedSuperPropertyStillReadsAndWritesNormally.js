/*---
description: jint ClassTests::ComputedSuperPropertyStillReadsAndWritesNormally
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Base { constructor() {} }
Base.prototype.value = 'from base';
class Derived extends Base {
    read(key) { return super[key]; }
    write() {
        let key = 'first';
        super[key] = (() => (key = 'second', 42))();
        return this.first + ' ' + this.second;
    }
}

var instance = new Derived();
checkEval(instance.read('value') + ' / ' + instance.write(), "from base / 42 undefined");

;__ce.end(undefined);
