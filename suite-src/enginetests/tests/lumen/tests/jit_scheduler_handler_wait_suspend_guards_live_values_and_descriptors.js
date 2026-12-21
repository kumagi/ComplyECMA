/*---
description: lumen tests::jit_scheduler_handler_wait_suspend_guards_live_values_and_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();

        var originalRun = HandlerTask.prototype.run, runHits = 0;
        HandlerTask.prototype.run = function(packet) {
          runHits++;
          return originalRun.call(this, packet);
        };
        runRichards();
        HandlerTask.prototype.run = originalRun;

        var originalSuspend = Scheduler.prototype.suspendCurrent, suspendHits = 0;
        Scheduler.prototype.suspendCurrent = function() {
          suspendHits++;
          return originalSuspend.call(this);
        };
        runRichards();
        Scheduler.prototype.suspendCurrent = originalSuspend;

        var originalMark = TaskControlBlock.prototype.markAsSuspended, markHits = 0;
        TaskControlBlock.prototype.markAsSuspended = function() {
          markHits++;
          return originalMark.call(this);
        };
        runRichards();
        TaskControlBlock.prototype.markAsSuspended = originalMark;

        function oneWait(a1, v2) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          if (a1 !== null) {
            var packet = new Packet(null, ID_HANDLER_A, KIND_WORK);
            packet.a1 = a1;
            handler.v1 = packet;
          } else {
            var packet = null;
          }
          handler.v2 = v2;
          var current = new TaskControlBlock(null, ID_HANDLER_A, 1, null, handler);
          current.state = STATE_RUNNING;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          return [scheduler, handler, current, packet];
        }

        var nullCase = oneWait(null, null);
        nullCase[0].schedule();

        var oldLink = new Packet(null, ID_WORKER, KIND_WORK);
        var objectCase = oneWait(1, null);
        objectCase[3].link = oldLink;
        objectCase[0].schedule();

        var oldDataSize = DATA_SIZE;
        var fractionalGlobal = oneWait(1, null);
        DATA_SIZE = 4.5;
        fractionalGlobal[0].schedule();
        DATA_SIZE = oldDataSize;

        var fractionalA1 = oneWait(1.5, null);
        fractionalA1[0].schedule();

        var oldSuspended = STATE_SUSPENDED;
        STATE_SUSPENDED = 8;
        var globalState = oneWait(1, null);
        globalState[0].schedule();
        STATE_SUSPENDED = oldSuspended;

        var undefinedCase = oneWait(null, null);
        undefinedCase[1].v1 = undefined;
        undefinedCase[0].schedule();
        var ddaCase = oneWait(null, null);
        ddaCase[1].v1 = $262.IsHTMLDDA;
        ddaCase[0].schedule();

        var v1Case = oneWait(null, null), storedV1 = null, v1Gets = 0;
        Object.defineProperty(v1Case[1], 'v1', {
          get: function() { v1Gets++; return storedV1; }, configurable: true
        });
        v1Case[0].schedule();

        var a1Case = oneWait(1, null), storedA1 = 1, a1Gets = 0;
        Object.defineProperty(a1Case[3], 'a1', {
          get: function() { a1Gets++; return storedA1; }, configurable: true
        });
        a1Case[0].schedule();

        var v2Case = oneWait(1, null), storedV2 = null, v2Gets = 0;
        Object.defineProperty(v2Case[1], 'v2', {
          get: function() { v2Gets++; return storedV2; }, configurable: true
        });
        v2Case[0].schedule();

        var schedulerCase = oneWait(1, null), storedScheduler = schedulerCase[0];
        var schedulerGets = 0;
        Object.defineProperty(schedulerCase[1], 'scheduler', {
          get: function() { schedulerGets++; return storedScheduler; }, configurable: true
        });
        schedulerCase[0].schedule();

        var stateCase = oneWait(1, null), storedState = STATE_RUNNING;
        var stateGets = 0, stateSets = 0;
        Object.defineProperty(stateCase[2], 'state', {
          get: function() { stateGets++; return storedState; },
          set: function(x) { stateSets++; storedState = x; }, configurable: true
        });
        stateCase[0].schedule();

        var currentCase = oneWait(1, null), storedCurrent = currentCase[0].currentTcb;
        var currentGets = 0, currentSets = 0;
        Object.defineProperty(currentCase[0], 'currentTcb', {
          get: function() { currentGets++; return storedCurrent; },
          set: function(x) { currentSets++; storedCurrent = x; }, configurable: true
        });
        currentCase[0].schedule();

        [runHits, suspendHits, markHits,
         nullCase[2].state, nullCase[0].currentTcb === null,
         objectCase[2].state, objectCase[1].v1 === objectCase[3],
         objectCase[3].a1, objectCase[3].link === oldLink,
         objectCase[0].currentTcb === null,
         fractionalGlobal[2].state, fractionalA1[2].state,
         globalState[2].state, undefinedCase[2].state, ddaCase[2].state,
         v1Gets, v1Case[2].state,
         a1Gets, a1Case[2].state,
         v2Gets, v2Case[2].state,
         schedulerGets, schedulerCase[2].state,
         stateGets > 0, stateSets, storedState,
         currentGets > 0, currentSets > 0, storedCurrent === null].join('|')
        
});

;__ce.end(undefined);
