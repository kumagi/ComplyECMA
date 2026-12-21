/*---
description: sm js1_8_5/regress/regress-592202-4.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

function p() { }

function test()
{
  var counter = 0;

  function f(x) {
      try
      { 
        throw 42;
      }
      catch(e)
      { 
        assertEq(counter, 0);
        p(function(){x;});
        counter = 1;
      }
  }

  f(2);
  assertEq(counter, 1);
}

test();

reportCompare(0, 0, "ok");

;__ce.end(undefined);
