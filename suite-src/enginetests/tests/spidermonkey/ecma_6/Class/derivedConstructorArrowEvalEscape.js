/*---
description: sm ecma_6/Class/derivedConstructorArrowEvalEscape.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Class-shell.js, sm-shell.js]
flags: [noStrict]
---*/
let arrow;

class foo extends class { } {
    constructor() {
        arrow = () => this;
        super();
    }
}

assertEq(new foo(), arrow());

if (typeof reportCompare === 'function')
    reportCompare(0,0,"OK");

;__ce.end(undefined);
