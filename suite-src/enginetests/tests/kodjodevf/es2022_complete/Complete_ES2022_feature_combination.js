/*---
description: js_interpreter es2022_complete::Complete_ES2022_feature_combination
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class DataProcessor {
            static data = ['a', 'b', 'c', 'd', 'e'];
            static pattern = /[bd]/dg;
            static result;
            
            static {
              const matches = [];
              let match;
              while ((match = this.pattern.exec(this.data.join(''))) !== null) {
                const index = match.indices[0][0];
                const char = this.data.join('').at(index);
                matches.push(char);
              }
              this.result = matches.join(',');
            }
          }
          
          checkEval(DataProcessor.result, "b,d");
        

;__ce.end(undefined);
