/*---
group: unreachable
title: A ShadowRealm with a large global
---*/
function step(i) {
  var sr = new ShadowRealm();
  sr.evaluate("globalThis.big=new Uint8Array(1048576).fill(1);1");
}
