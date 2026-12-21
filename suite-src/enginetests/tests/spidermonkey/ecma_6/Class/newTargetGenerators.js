/*---
description: sm ecma_6/Class/newTargetGenerators.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Class-shell.js, sm-shell.js]
flags: [noStrict]
---*/
function *generatorNewTarget(expected) {
    assertEq(new.target, expected);
    assertEq(eval('new.target'), expected);
    assertEq((() => new.target)(), expected);
    yield (() => new.target);
}

const ITERATIONS = 25;

for (let i = 0; i < ITERATIONS; i++)
    assertEq(generatorNewTarget(undefined).next().value(), undefined);

if (typeof reportCompare === 'function')
    reportCompare(0,0,"OK");

;__ce.end(undefined);
