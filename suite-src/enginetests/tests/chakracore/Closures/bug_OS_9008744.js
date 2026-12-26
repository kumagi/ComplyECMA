/*---
description: chakracore Closures/bug_OS_9008744.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function XLFuzzTest() {
  try {
    do {
      function apInitTest() {
        do {
          function apEndTest() {
            do {
              apInitTest:
                if (false) {
                  return;
                }
              return;
            } while (false);
          }
        } while (false);
      }
    } while (false);
  } catch (e) {}
}
for (var i = 0; i < 1; i++) {
  XLFuzzTest();
}
print("PASSED");

;__ce.end(undefined);
