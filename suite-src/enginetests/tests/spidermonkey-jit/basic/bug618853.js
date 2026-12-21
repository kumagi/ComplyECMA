/*---
description: jit basic/bug618853.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

try { new isNaN; } catch (e) {}
new Array;
new Boolean;
new Date;
new Number;
new Object;
new String;
try { new [].push(4); } catch (e) {}
try { new [1,2,3].pop(); } catch (e) {}
try { new "a,b,c".split(","); } catch (e) {}
try { new Array.concat(3); } catch (e) {}

;__ce.end(undefined);
