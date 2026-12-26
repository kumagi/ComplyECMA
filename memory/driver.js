// Placed before every case of memory/cases/ by measure.py. ES5 only.
// step(i) handles about 1 MiB that nothing needs afterwards. What a case puts into `keep`
// is small: the question is what else stays in memory because of it.
var print_ = typeof print === "function" ? print : function (s) { console.log(s); };
var keep = [], result;
function bigBuffer() { var b = new Uint8Array(1048576); b.fill(1); return b; }
function bigString(i) { return i + ":" + "b".repeat(1048576); }
// Ask for a collection in whatever way this shell offers one.
var collect = (function () {
  var ways = [
    function () { gc(); }, function () { $262.gc(); }, function () { Bun.gc(true); },
    function () { std.gc(); }, function () { __gc(); }, function () { $boa.gc.collect(); },
    function () { Kiesel.gc.collect(); }, function () { Duktape.gc(); },
    function () { java.lang.System.gc(); }, function () { forceGC(); }, function () { CollectGarbage(); }];
  for (var i = 0; i < ways.length; i++) try { ways[i](); return ways[i]; } catch (e) {}
  return null;
})();
function drive(steps) {
  var n = 0;
  function turn() {
    try { step(n); } catch (e) { print_("ERR " + n + " " + e); return; }
    if (++n % 8 === 0 && collect) collect();
    // Every step is a turn of its own, so that engines can finish their jobs in between.
    if (n >= steps) print_("DONE " + (collect ? "gc" : "nogc"));
    else if (typeof Promise === "function") Promise.resolve().then(turn);
  }
  turn();
  if (typeof Promise !== "function") while (n < steps) { var before = n; turn(); if (n === before) break; }
}
