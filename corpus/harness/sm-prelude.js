// Runs before Mozilla's shell.js files (and the jit-test library).
var dump, gFailureExpected, libdir = "";
var version = function () { return 0; };
var assertEq = function (actual, expected, message) {
  if (actual === expected ? (actual !== 0 || 1 / actual === 1 / expected)
      : (actual !== actual && expected !== expected)) return;
  var show = function (v) { try { return String(v); } catch (e) { return "[unprintable]"; } };
  __ce.fail("assertEq: got " + show(actual) + ", expected " + show(expected) + (message ? ": " + show(message) : ""));
};
__ce.def("load", function () {});  // resolved at build time, see `includes`
// Mozilla's helpers call uneval() to word their messages and to tell symbols
// apart; tests that check uneval() itself are excluded from the suite.
if (typeof uneval === "undefined") __ce.def("uneval", function uneval(v) {
  if (typeof v === "string") return JSON.stringify(v);
  if (v === 0 && 1 / v < 0) return "-0";
  try { return typeof v === "object" && v ? Object.prototype.toString.call(v) : String(v); }
  catch (e) { return "[unprintable]"; }
});
