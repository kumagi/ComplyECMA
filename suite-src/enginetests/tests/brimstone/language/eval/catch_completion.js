/*---
description: brimstone language/eval/catch_completion.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.sameValue(eval("1; try { 2; throw 0 } catch (e) { }"), undefined);
assert.sameValue(eval("1; try { 2; throw 0 } catch { }"), undefined);
assert.sameValue(eval("1; try { 2; throw 0 } catch ({ x }) { }"), undefined);
assert.sameValue(eval("1; try { 2; throw 0 } catch (e) { var x; }"), undefined);
assert.sameValue(eval("1; try { 2; throw 0 } catch (e) { } finally { 3 }"), undefined);
assert.sameValue(eval("1; try { 2; throw 0 } catch (e) { 4 }"), 4);
assert.sameValue(eval("1; try { 2 } catch (e) { }"), 2);
