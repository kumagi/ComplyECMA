/*---
description: lumen tests::jit_scheduler_idle_release_replays_observable_guards_and_partial_effects_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'idle release guards: ' + message;
        }
        function oneIdle(v1) {
          var scheduler = new Scheduler();
          var current = new TaskControlBlock(null, ID_IDLE, 2, null, {});
          current.state = STATE_RUNNING;
          var target = new TaskControlBlock(null, ID_DEVICE_A, 3, null, {});
          target.state = STATE_HELD;
          scheduler.blocks[ID_DEVICE_A] = target;
          scheduler.currentTcb = current;
          return [scheduler, new IdleTask(scheduler, v1, 2), current, target];
        }

        var originalRelease = Scheduler.prototype.release, releaseCalls = 0;
        Scheduler.prototype.release = function(id) {
          releaseCalls++;
          return originalRelease.call(this, id);
        };
        var releaseCase = oneIdle(2);
        check(releaseCase[1].run(null) === releaseCase[3], 'release replacement return');
        Scheduler.prototype.release = originalRelease;
        check(releaseCalls === 1 && releaseCase[1].count === 1 &&
              releaseCase[1].v1 === 1, 'release replacement once');

        var originalMark = TaskControlBlock.prototype.markAsNotHeld, markCalls = 0;
        TaskControlBlock.prototype.markAsNotHeld = function() {
          markCalls++;
          return originalMark.call(this);
        };
        var markCase = oneIdle(2);
        markCase[1].run(null);
        TaskControlBlock.prototype.markAsNotHeld = originalMark;
        check(markCalls === 1 && markCase[3].state === STATE_RUNNING,
              'mark replacement once');

        // UpdateProp reads count, writes it, then the following GetProp reads it again.
        var countCase = oneIdle(2), countValue = 2, countGets = 0, countSets = 0;
        Object.defineProperty(countCase[1], 'count', {
          get: function() { countGets++; return countValue; },
          set: function(value) { countSets++; countValue = value; }, configurable: true
        });
        countCase[1].run(null);
        check(countGets === 2 && countSets === 1 && countValue === 1,
              'count accessor order');

        // The branch test and shift are two distinct v1 reads in the source program.
        var v1Case = oneIdle(2), v1Value = 2, v1Gets = 0, v1Sets = 0;
        Object.defineProperty(v1Case[1], 'v1', {
          get: function() { v1Gets++; return v1Value; },
          set: function(value) { v1Sets++; v1Value = value; }, configurable: true
        });
        v1Case[1].run(null);
        check(v1Gets === 2 && v1Sets === 1 && v1Value === 1,
              'v1 accessor order');

        var schedulerCase = oneIdle(2), schedulerValue = schedulerCase[0], schedulerGets = 0;
        Object.defineProperty(schedulerCase[1], 'scheduler', {
          get: function() { schedulerGets++; return schedulerValue; }, configurable: true
        });
        schedulerCase[1].run(null);
        check(schedulerGets === 1, 'scheduler accessor once');

        var stateCase = oneIdle(2), stateValue = STATE_HELD;
        var stateGets = 0, stateSets = 0;
        Object.defineProperty(stateCase[3], 'state', {
          get: function() { stateGets++; return stateValue; },
          set: function(value) { stateSets++; stateValue = value; }, configurable: true
        });
        stateCase[1].run(null);
        check(stateGets === 1 && stateSets === 1 && stateValue === STATE_RUNNING,
              'state accessor once');

        // A blocks getter runs after Idle's count/v1 writes but before markAsNotHeld.
        var blocksCase = oneIdle(2), blocksGets = 0, blocksError = '';
        Object.defineProperty(blocksCase[0], 'blocks', {
          get: function() { blocksGets++; throw 'blocks boom'; }, configurable: true
        });
        try { blocksCase[1].run(null); } catch (e) { blocksError = e; }
        check(blocksError === 'blocks boom' && blocksGets === 1, 'blocks throw once');
        check(blocksCase[1].count === 1 && blocksCase[1].v1 === 1 &&
              blocksCase[3].state === STATE_HELD, 'blocks throw prefix effects');

        // An indexed accessor declines the packed-element guard, then executes once normally.
        var elementCase = oneIdle(2), elementGets = 0;
        Object.defineProperty(elementCase[0].blocks, String(ID_DEVICE_A), {
          get: function() { elementGets++; return elementCase[3]; }, configurable: true
        });
        elementCase[1].run(null);
        check(elementGets === 1 && elementCase[3].state === STATE_RUNNING,
              'blocks element accessor once');

        // A late throwing priority getter observes the earlier count, v1, and state writes once.
        var priorityCase = oneIdle(2), priorityGets = 0, priorityError = '';
        Object.defineProperty(priorityCase[3], 'priority', {
          get: function() { priorityGets++; throw 'priority boom'; }, configurable: true
        });
        try { priorityCase[1].run(null); } catch (e) { priorityError = e; }
        check(priorityError === 'priority boom' && priorityGets === 1,
              'priority throw once');
        check(priorityCase[1].count === 1 && priorityCase[1].v1 === 1 &&
              priorityCase[3].state === STATE_RUNNING, 'priority throw prefix effects');

        var currentCase = oneIdle(2), currentGets = 0, currentError = '';
        Object.defineProperty(currentCase[2], 'priority', {
          get: function() { currentGets++; throw 'current priority boom'; }, configurable: true
        });
        try { currentCase[1].run(null); } catch (e) { currentError = e; }
        check(currentError === 'current priority boom' && currentGets === 1,
              'current priority throw once');
        check(currentCase[1].count === 1 && currentCase[1].v1 === 1 &&
              currentCase[3].state === STATE_RUNNING, 'current throw prefix effects');

        var currentTcbCase = oneIdle(2), currentTcbGets = 0, currentTcbError = '';
        Object.defineProperty(currentTcbCase[0], 'currentTcb', {
          get: function() { currentTcbGets++; throw 'current tcb boom'; }, configurable: true
        });
        try { currentTcbCase[1].run(null); } catch (e) { currentTcbError = e; }
        check(currentTcbError === 'current tcb boom' && currentTcbGets === 1,
              'current tcb throw once');
        check(currentTcbCase[1].count === 1 && currentTcbCase[1].v1 === 1 &&
              currentTcbCase[3].state === STATE_RUNNING, 'current tcb prefix effects');

        var nanPriority = oneIdle(2);
        nanPriority[3].priority = NaN;
        check(nanPriority[1].run(null) === nanPriority[2] &&
              nanPriority[3].state === STATE_RUNNING, 'NaN priority replay');
        var valueOfCalls = 0, objectPriority = oneIdle(2);
        objectPriority[3].priority = {
          valueOf: function() { valueOfCalls++; return 3; }
        };
        check(objectPriority[1].run(null) === objectPriority[3] && valueOfCalls === 1,
              'object priority coercion once');

        // Coercive values deliberately replay the baseline ToInt32/Number semantics.
        var fractional = oneIdle(2);
        fractional[1].count = 2.5;
        fractional[1].run(null);
        check(fractional[1].count === 1.5 && fractional[1].v1 === 1,
              'fractional count replay');
        var stringV1 = oneIdle('3');
        stringV1[0].blocks[ID_DEVICE_B] = stringV1[3];
        stringV1[1].run(null);
        check(stringV1[1].v1 === ((3 >> 1) ^ 0xD008), 'string v1 replay');
        var oldNotHeld = STATE_NOT_HELD;
        STATE_NOT_HELD = 1.5;
        var fractionalMask = oneIdle(2);
        fractionalMask[1].run(null);
        STATE_NOT_HELD = oldNotHeld;
        check(fractionalMask[3].state === STATE_RUNNING, 'fractional mask replay');

        // A throwing replacement is reached after the two Idle writes and only once on replay.
        var throwCase = oneIdle(2), throwCalls = 0, throwError = '';
        Scheduler.prototype.release = function() { throwCalls++; throw 'release boom'; };
        try { throwCase[1].run(null); } catch (e) { throwError = e; }
        Scheduler.prototype.release = originalRelease;
        check(throwError === 'release boom' && throwCalls === 1,
              'release throw once');
        check(throwCase[1].count === 1 && throwCase[1].v1 === 1 &&
              throwCase[3].state === STATE_HELD, 'release throw prefix effects');
        'ok'
        
});

;__ce.end(undefined);
