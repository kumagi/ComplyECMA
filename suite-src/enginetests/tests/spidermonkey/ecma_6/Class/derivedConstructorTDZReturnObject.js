/*---
description: sm ecma_6/Class/derivedConstructorTDZReturnObject.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Class-shell.js, sm-shell.js]
flags: [noStrict]
---*/
class foo extends null {
    constructor() {
        // If you return an object, we don't care that |this| went
        // uninitialized
        return {};
    }
}

for (let i = 0; i < 1100; i++)
    new foo();

if (typeof reportCompare === 'function')
    reportCompare(0,0,"OK");

;__ce.end(undefined);
