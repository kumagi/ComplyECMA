/*---
description: jit basic/bug660204.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

eval("try { name(); } catch(e) {}");
function Employee ( name, dept ) {
  this.name=name || ""
  this.dept
}
function WorkerBee ( name, dept, projs ) {
  this.base=Employee
    this.base( name, print("WHAT"))
}
new WorkerBee;
WorkerBee();

;__ce.end(undefined);
