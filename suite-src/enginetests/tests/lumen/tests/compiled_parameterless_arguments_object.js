/*---
description: lumen tests::compiled_parameterless_arguments_object
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

      function collect() {
        return arguments.length + ":" + arguments[0] + ":" + arguments[2] + ":" +
          (arguments.callee === collect) + ":" + Array.prototype.join.call(arguments, ",");
      }
      function fresh() { return arguments; }
      function strictArgs() { "use strict"; try { return arguments.callee; } catch (e) { return e.constructor.name; } }
      checkEval(collect("a", "b", "c") + "|" + (fresh() !== fresh()) + "|" + strictArgs(), "3:a:c:true:a,b,c|true|TypeError");
    

;__ce.end(undefined);
