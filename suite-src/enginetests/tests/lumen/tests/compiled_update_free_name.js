/*---
description: lumen tests::compiled_update_free_name
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

      var g = 4;
      function outer() {
        let x = 7;
        return function bump() {
          var old = x++;
          ++g;
          g += x;
          var scaled = (g *= 2);
          return old + ":" + x + ":" + g + ":" + scaled;
        };
      }
      var bump = outer();
      checkEval(bump() + "|" + bump(), "7:8:26:26|8:9:72:72");
    

;__ce.end(undefined);
