/*---
description: sm ecma_5/Object/15.2.3.6-dictionary-redefinition-14-of-32.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js, sm-ecma_5-Object-defineProperty-setup.js]
flags: [noStrict]
---*/
// |reftest| skip-if(!xulRuntime.shell) -- uses shell load() function
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/

load("ecma_5/Object/defineProperty-setup.js");
runDictionaryPropertyPresentTestsFraction(14, 32);

;__ce.end(undefined);
