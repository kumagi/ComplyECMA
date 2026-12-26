/*---
description: jint ClassReEvaluationTests::ClassFactoriesProduceIndependentClasses
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function make(tag) {
        return class {
            static origin = tag;
            #secret = tag + '!';
            constructor() { this.made = tag; }
            get secret() { return this.#secret; }
            describe() { return tag + ':' + this.made; }
            static { this.stamped = tag.toUpperCase(); }
        };
    }
    const A = make('a'), B = make('b');
    const a = new A(), b = new B();
    return [
        A !== B, A.prototype !== B.prototype,
        A.prototype.describe !== B.prototype.describe,
        a.describe(), b.describe(),
        a.secret, b.secret,
        A.origin, B.origin, A.stamped, B.stamped,
        a instanceof A, a instanceof B
    ].join(',');
})(), "true,true,true,a:a,b:b,a!,b!,a,b,A,B,true,false");

;__ce.end(undefined);
