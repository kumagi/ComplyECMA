/*---
description: jint FastCallLaneTests::MigratedLaneEligibleBuiltinsAgreeWarmAndCold
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const out = [];
function run(f, a, b) {
    const cold = f(a, b);
    f(a, b);
    return f(a, b) === cold ? cold : "DRIFT";
}
out.push(run(function (v, p) { return "abcdef".includes(v, p); }, "cd", 1));
out.push(run(function (v, p) { return "abcdef".endsWith(v, p); }, "cd", 4));
out.push(run(function (v, p) { return [1, 2, 3].indexOf(v, p); }, 3, 1));
const box = { limit: 2 };
out.push(run(function (f, t) { return [1, 2, 3].some(f, t); }, function (v) { return v > this.limit; }, box));
out.push(run(function (f, t) { return [1, 2, 3].find(f, t); }, function (v) { return v > this.limit; }, box));
out.push(run(function (f, t) { return [1, 2, 3].findIndex(f, t); }, function (v) { return v > this.limit; }, box));
out.push(run(function (v) { return (255).toString(v); }, 16));
let brand = "";
try { const t = Number.prototype.toString; t.call({}); t.call({}); } catch (e) { brand = e.constructor.name; }
out.push(brand);
let uncallable = "";
try { [1].find(1); [1].find(1); } catch (e) { uncallable = e.constructor.name; }
out.push(uncallable);
checkEval(out.join("|"), "true|true|2|true|3|2|ff|TypeError|TypeError");

;__ce.end(undefined);
