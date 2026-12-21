// JerryScript's runner: assert() is truthy, createRealm() returns the global.
__ce.def("assert", function (cond, msg) {
  if (!cond) __ce.fail(msg || "assertion failed: " + String(cond));
});
__ce.def("createRealm", function () { return __ce.realm().global; });
