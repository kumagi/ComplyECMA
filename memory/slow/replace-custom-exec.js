/*---
title: RegExp split with 32 MiB of flags
---*/
var g;
RegExp.prototype[Symbol.split].call(
  {
    constructor: {
      [Symbol.species]: function (r, f) {
        g = f.length;
        return /z/y;
      }
    },
    flags: "a".repeat(32 << 20)
  },
  "x"
);
result = g;
