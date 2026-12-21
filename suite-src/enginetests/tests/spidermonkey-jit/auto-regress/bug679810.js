/*---
description: jit auto-regress/bug679810.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-2d95fc517e57-linux
// Flags: -m -n
//

function WorkerBee(name, dept, projs) {
    this.projects &= projs || new Array();
}
function Engineer(name, projs, machine) {
    this.base = WorkerBee;
    this.base(name, "engineering", projs)
    this.machine = machine || "";
}
Engineer.prototype = {};
var les = new Engineer("Morris, Les", new Array("JavaScript"), "indy");

;__ce.end(undefined);
