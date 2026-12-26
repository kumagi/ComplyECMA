/*---
description: js_interpreter object_get_own_property_symbols::comprehensive_integration_test
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        // Create various symbols
        const s1 = Symbol('custom');
        const s2 = Symbol.for('global');
        const s3 = Symbol.iterator;
        const s4 = Symbol.toStringTag;
        
        // Create object with mixed properties
        const obj = {
          // Regular properties
          name: 'test',
          value: 42,
          
          // Symbol properties
          [s1]: 'custom value',
          [s2]: 'global value',
          [s3]: function() { return { next: () => ({ value: 1, done: false }) }; },
          [s4]: 'CustomObject',
          
          // More regular properties
          method() { return this.value; }
        };
        
        // Get symbol properties
        const symbols = Object.getOwnPropertySymbols(obj);
        
        // Verify
        const correctCount = symbols.length === 4;
        const hasS1 = symbols.includes(s1);
        const hasS2 = symbols.includes(s2);
        const hasS3 = symbols.includes(s3);
        const hasS4 = symbols.includes(s4);
        
        // Regular properties should not be in symbols
        const regularProps = Object.keys(obj);
        const regularCount = regularProps.length === 3; // name, value, method
        
        checkEval(correctCount && hasS1 && hasS2 && hasS3 && hasS4 && regularCount, "true");
      

;__ce.end(undefined);
