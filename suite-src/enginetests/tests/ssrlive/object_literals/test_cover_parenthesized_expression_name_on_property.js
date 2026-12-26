/*---
description: ssrlive/javascript object_literals::test_cover_parenthesized_expression_name_on_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var namedSym = Symbol('test262');
            var anonSym = Symbol();
            var o;

            o = {
              xId: (0, function() {}),
              id: (function() {}),
              [anonSym]: (function() {}),
              [namedSym]: (function() {})
            };

            if (o.xId.name === 'xId') throw new Error('xId should not have inferred name');

            var dId = Object.getOwnPropertyDescriptor(o.id, 'name');
            if (!(dId.value === 'id' && dId.enumerable === false && dId.writable === false && dId.configurable === true)) throw new Error('o.id name descriptor mismatch');

            var dAnon = Object.getOwnPropertyDescriptor(o[anonSym], 'name');
            if (!(dAnon.value === '' && dAnon.enumerable === false && dAnon.writable === false && dAnon.configurable === true)) throw new Error('o[anonSym] name descriptor mismatch');

            var dNamed = Object.getOwnPropertyDescriptor(o[namedSym], 'name');
            if (!(dNamed.value === '[test262]' && dNamed.enumerable === false && dNamed.writable === false && dNamed.configurable === true)) throw new Error('o[namedSym] name descriptor mismatch');

            checkEval(true, "true");
        

;__ce.end(undefined);
