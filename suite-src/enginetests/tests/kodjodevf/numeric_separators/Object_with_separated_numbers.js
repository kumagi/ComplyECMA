/*---
description: js_interpreter numeric_separators::Object_with_separated_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            decimal: 1_000_000,
            binary: 0b1111_0000,
            octal: 0o755,
            hex: 0xDEAD_BEEF
          };
          checkEval([obj.decimal, obj.binary, obj.octal, obj.hex], "1000000,240,493,3735928559");
        

;__ce.end(undefined);
