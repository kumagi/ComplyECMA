/*---
description: lumen tests::inline_recompile_preserves_monomorphic_and_polymorphic_property_sites
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function A(x) { this.x = x; }
             function B(x) { this.x = x; this.pad = 1; }
             function C(x) { this.x = x; this.pad = 1; this.more = 2; }
             A.prototype.run = function(n) { return this.x + n; };
             B.prototype.run = function(n) { return this.x - n; };
             C.prototype.run = function(n) { return this.x * n; };
             function dispatch(task, n) { return task.run(n); }
             function mono(task, n) { return task.x + n; }
             var tasks = [new A(10), new B(20), new C(3)];
             var sum = 0;
             for (var i = 0; i < 600; i++) {
               sum += dispatch(tasks[i % 3], 2);
               sum += mono(tasks[0], 1);
             }
             checkEval(sum, "13800");

;__ce.end(undefined);
