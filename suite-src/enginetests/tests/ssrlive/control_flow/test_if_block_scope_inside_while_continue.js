/*---
description: ssrlive/javascript control_flow::test_if_block_scope_inside_while_continue
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const validate = function(source) {
              let pos = 0;
              const eatWhitespace = () => {
                while (pos < source.length) {
                  const c = source[pos];
                  if (c === "/") {
                    if (source[pos + 1] === "*") {
                      const end = pos + 2;
                      pos = end;
                      continue;
                    }
                  }
                  break;
                }
              };
              eatWhitespace();
              return pos;
            };
            checkEval(validate("function"), "0");
        

;__ce.end(undefined);
