/*---
description: jint ClassTests::CanDestructureNestedMembers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class Board {
                constructor () {
                    this.grid = {width: 10, height: 10}
                }

                get width () {
                    const {grid} = this
                    return grid.width
                }

                get doubleWidth () {
                    const {width} = this
                    return width * 2
                }
            }
;
var board = new Board()
;
checkEval(board.width, "10");
checkEval(board.doubleWidth, "20"); 

;__ce.end(undefined);
