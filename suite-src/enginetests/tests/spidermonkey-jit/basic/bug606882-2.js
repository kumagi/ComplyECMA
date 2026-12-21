/*---
description: jit basic/bug606882-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash
var book = 'Ps';
var pattern =   "(?:"
+                   "(?:"
+                       "(?:"
+                           "(?:-|)"
+                           "\\s?"
+                       ")"
+                       "|"
+                   ")"
+                   " ?"
+                   "\\d+"
+                   "\\w?"
+               ")*";
var re = new RegExp(pattern);
'8:5-8'.match(re);

;__ce.end(undefined);
