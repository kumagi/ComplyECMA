/*---
description: lumen tests::jit_scheduler_device_hold_guards_methods_ownership_and_numeric_updates
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();

        var originalHold = Scheduler.prototype.holdCurrent, holdHits = 0;
        Scheduler.prototype.holdCurrent = function() {
          holdHits++;
          return originalHold.call(this);
        };
        runRichards();
        Scheduler.prototype.holdCurrent = originalHold;

        var originalMark = TaskControlBlock.prototype.markAsHeld, markHits = 0;
        TaskControlBlock.prototype.markAsHeld = function() {
          markHits++;
          return originalMark.call(this);
        };
        runRichards();
        TaskControlBlock.prototype.markAsHeld = originalMark;

        function oneHold(link) {
          var scheduler = new Scheduler();
          var device = new DeviceTask(scheduler);
          var packet = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
          var tcb = new TaskControlBlock(link, ID_DEVICE_A, 1, packet, device);
          scheduler.list = tcb;
          return [scheduler, device, tcb, packet];
        }

        var oldHeld = STATE_HELD;
        STATE_HELD = 8;
        var globalScheduler = new Scheduler();
        var globalDevice = new DeviceTask(globalScheduler);
        var globalPacket = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        var tail = new TaskControlBlock(null, 0, 1, null, globalDevice);
        var globalTcb = new TaskControlBlock(tail, ID_DEVICE_A, 1,
                                             globalPacket, globalDevice);
        tail.state = 8;
        globalScheduler.list = globalTcb;
        globalScheduler.schedule();
        var globalResult = [globalScheduler.holdCount, globalTcb.state,
                            globalDevice.v1 === globalPacket,
                            globalScheduler.currentTcb === null, tail.state];
        STATE_HELD = oldHeld;

        var v1Case = oneHold(null), v1 = null, v1Gets = 0, v1Sets = 0;
        Object.defineProperty(v1Case[1], 'v1', {
          get: function() { v1Gets++; return v1; },
          set: function(x) { v1Sets++; v1 = x; },
          configurable: true
        });
        v1Case[0].schedule();

        var countCase = oneHold(null), count = 0, countGets = 0, countSets = 0;
        Object.defineProperty(countCase[0], 'holdCount', {
          get: function() { countGets++; return count; },
          set: function(x) { countSets++; count = x; },
          configurable: true
        });
        countCase[0].schedule();

        var stateCase = oneHold(null), state = stateCase[2].state;
        var stateGets = 0, stateSets = 0;
        Object.defineProperty(stateCase[2], 'state', {
          get: function() { stateGets++; return state; },
          set: function(x) { stateSets++; state = x; },
          configurable: true
        });
        stateCase[0].schedule();

        var linkCase = oneHold(null), link = linkCase[2].link, linkGets = 0;
        Object.defineProperty(linkCase[2], 'link', {
          get: function() { linkGets++; return link; }, configurable: true
        });
        linkCase[0].schedule();

        var overflow = oneHold(null);
        overflow[0].holdCount = 2147483647;
        overflow[0].schedule();

        [holdHits, markHits, globalResult,
         v1Gets, v1Sets, v1 === v1Case[3], v1Case[0].holdCount, v1Case[2].state,
         countGets, countSets, count,
         stateGets, stateSets, state,
         linkGets, linkCase[0].holdCount, linkCase[1].v1 === linkCase[3],
         overflow[0].holdCount].flat().join('|')
        
});

;__ce.end(undefined);
