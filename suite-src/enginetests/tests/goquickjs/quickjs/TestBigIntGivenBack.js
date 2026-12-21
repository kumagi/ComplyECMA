/*---
description: go-quickjs TestBigIntGivenBack
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
  var out = [];
  function g(v) { out.push(String(v)); return v; }
  function run(n) {
    var a = (1n << 200n) + 12345n, b = (1n << 300n) - 1n, c = 7n ** 90n, t, u, keep = [];
    for (var i = 0; i < n; i++) {
      t = a * b;                       // stored: never given back
      u = t + c;                       // t is a local's, not fresh
      keep.push(a * b + c, u - t, t);  // fresh sums go to an array
      keep.push((a * b) * (a * b) % c);
      keep.push(((a * b) + g(a * c)) - (b * c));
      keep.push((a * b) + (i & 1 ? b * b : c * c));
      try { keep.push((a * b) / (c - c)); } catch (e) { keep.push(e.constructor.name); }
      keep.push(((a << 100n) ^ (b >> 3n)) & (c | (a * 3n)));
      keep.push(String((a * b) + c) + ":" + ((a * b) - c));
      var p = 1n;
      for (var k = 0; k < 20; k++) p = p * (a + BigInt(k)) % b;
      keep.push(p, t, u);
      a = a + b * 3n;
      b = ((b * b) >> 300n) + 977n;
      c = c * 5n + (a % 1000n);
    }
    return keep;
  }
  var r = run(30).join(",");
  var h = 0;
  for (var i = 0; i < r.length; i++) h = (h * 31 + r.charCodeAt(i)) | 0;
  return out.length + " " + r.length + " " + h;
})(), "30 54386 -538156609");

;__ce.end(undefined);
