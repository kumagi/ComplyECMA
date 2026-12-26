/*---
description: ssrlive/javascript object_literals::test_test262_class_expression_property_names
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var namedSym = Symbol('test262');
            var anonSym = Symbol();
            var o;

            o = {
              xId: class x {},
              id: class {},
              [anonSym]: class {},
              [namedSym]: class {}
            };

            // Assert the named-class case does not use inferred property name
            if (o.xId.name === 'xId') throw new Error('xId should not have inferred name');

            // Property-initializer class expressions should get name from property key
            var dId = Object.getOwnPropertyDescriptor(o.id, 'name');
            if (!(dId.value === 'id' && dId.enumerable === false && dId.writable === false && dId.configurable === true)) throw new Error('o.id name descriptor mismatch');

            var dAnon = Object.getOwnPropertyDescriptor(o[anonSym], 'name');
            if (!(dAnon.value === '' && dAnon.enumerable === false && dAnon.writable === false && dAnon.configurable === true)) throw new Error('o[anonSym] name descriptor mismatch');

            var dNamed = Object.getOwnPropertyDescriptor(o[namedSym], 'name');
            if (!(dNamed.value === '[test262]' && dNamed.enumerable === false && dNamed.writable === false && dNamed.configurable === true)) throw new Error('o[namedSym] name descriptor mismatch');

            checkEval(true, "true");
        

;__ce.end(undefined);
