/*---
description: lumen tests::jit_scheduler_handler_queue_transfers_owners_and_replays_before_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();

        function check(value, message) {
          if (!value) throw 'handler queue: ' + message;
        }
        function linked(a1) {
          var packet = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
          packet.a1 = a1;
          return packet;
        }
        function oneHandlerQueue(link, queued, targetPriority, currentPriority, a1) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var packet = new Packet(link, ID_WORKER, KIND_WORK);
          packet.a1 = a1 === undefined ? DATA_SIZE : a1;
          var targetTask = {
            seen: null,
            run: function(packet) { this.seen = packet; return null; }
          };
          var target = new TaskControlBlock(null, ID_WORKER,
                                            targetPriority == null ? 1 : targetPriority,
                                            queued, targetTask);
          var current = new TaskControlBlock(null, ID_HANDLER_A,
                                             currentPriority == null ? 2 : currentPriority,
                                             null, handler);
          current.state = STATE_RUNNING;
          scheduler.blocks[ID_WORKER] = target;
          // A Handler self-link queues once, then the rewritten Handler id deliberately misses.
          scheduler.blocks[ID_HANDLER_A] = null;
          scheduler.list = current;
          handler.v1 = packet;
          return [scheduler, handler, current, target, packet, targetTask];
        }

        var direct = oneHandlerQueue(null, null);
        direct[0].schedule();
        check(direct[0].queueCount === 1, 'direct count');
        check(direct[3].queue === direct[4] && direct[3].state === 3, 'direct target');
        check(direct[1].v1 === null && direct[4].link === null, 'direct source');
        check(direct[2].state === STATE_SUSPENDED && direct[0].currentTcb === null,
              'direct suspension');

        var oldLink = linked(1);
        oldLink.a2[0] = 77;
        var transfer = oneHandlerQueue(oldLink, null);
        transfer[0].schedule();
        check(transfer[1].v1 === oldLink && oldLink.a2[0] === 77, 'object transfer');
        check(transfer[3].queue === transfer[4] && transfer[4].link === null,
              'object packet move');

        var selfLink = oneHandlerQueue(null, null);
        selfLink[4].link = selfLink[4];
        selfLink[0].schedule();
        check(selfLink[0].queueCount === 1, 'self count');
        check(selfLink[3].queue === selfLink[4] && selfLink[4].link === null,
              'self packet');
        check(selfLink[1].v1 === null && selfLink[0].currentTcb === null, 'self source');

        var lastOwner = oneHandlerQueue(null, null);
        lastOwner[4].link = linked(1);
        lastOwner[4].link.a2[0] = 91;
        lastOwner[0].schedule();
        check(lastOwner[1].v1.a2[0] === 91 && lastOwner[4].link === null,
              'last-owner link');

        var missingLink = linked(2);
        var missing = oneHandlerQueue(missingLink, null);
        missing[0].blocks[ID_WORKER] = null;
        missing[0].schedule();
        check(missing[0].queueCount === 0 && missing[1].v1 === missingLink,
              'missing target source effect');
        check(missing[4].link === missingLink && missing[4].id === ID_WORKER,
              'missing target packet untouched');

        var queued = linked(0), replaced = linked(1);
        var nonempty = oneHandlerQueue(replaced, queued);
        nonempty[0].schedule();
        check(nonempty[3].queue === queued && queued.link === nonempty[4],
              'nonempty append');
        check(nonempty[1].v1 === replaced && nonempty[4].link === null,
              'nonempty source');

        var preempt = oneHandlerQueue(null, null, 3, 2);
        preempt[0].schedule();
        check(preempt[0].queueCount === 1 && preempt[5].seen === preempt[4],
              'preempt run');
        check(preempt[3].queue === null && preempt[3].state === STATE_RUNNING,
              'preempt consume');

        var undefinedLink = oneHandlerQueue(null, null);
        undefinedLink[4].link = undefined;
        undefinedLink[0].schedule();
        check(undefinedLink[1].v1 === undefined && undefinedLink[3].queue === undefinedLink[4],
              'undefined link fallback');
        var ddaLink = oneHandlerQueue(null, null);
        ddaLink[4].link = $262.IsHTMLDDA;
        ddaLink[0].schedule();
        check(ddaLink[1].v1 === $262.IsHTMLDDA && ddaLink[3].queue === ddaLink[4],
              'HTMLDDA link fallback');

        var undefinedQueue = oneHandlerQueue(null, undefined);
        undefinedQueue[0].schedule();
        check(undefinedQueue[3].queue === undefinedQueue[4], 'undefined target queue');
        var ddaQueue = oneHandlerQueue(null, $262.IsHTMLDDA);
        ddaQueue[0].schedule();
        check(ddaQueue[3].queue === ddaQueue[4], 'HTMLDDA target queue');

        var originalRun = HandlerTask.prototype.run, runHits = 0;
        HandlerTask.prototype.run = function(packet) {
          runHits++;
          return originalRun.call(this, packet);
        };
        var runCase = oneHandlerQueue(null, null);
        runCase[0].schedule();
        HandlerTask.prototype.run = originalRun;
        check(runHits > 0 && runCase[3].queue === runCase[4], 'run replacement');

        var originalQueue = Scheduler.prototype.queue, queueHits = 0;
        Scheduler.prototype.queue = function(packet) {
          queueHits++;
          return originalQueue.call(this, packet);
        };
        var queueCase = oneHandlerQueue(null, null);
        queueCase[0].schedule();
        Scheduler.prototype.queue = originalQueue;
        check(queueHits === 1 && queueCase[3].queue === queueCase[4], 'queue replacement');

        var originalCheck = TaskControlBlock.prototype.checkPriorityAdd, checkHits = 0;
        TaskControlBlock.prototype.checkPriorityAdd = function(task, packet) {
          checkHits++;
          return originalCheck.call(this, task, packet);
        };
        var checkCase = oneHandlerQueue(null, null);
        checkCase[0].schedule();
        TaskControlBlock.prototype.checkPriorityAdd = originalCheck;
        check(checkHits === 1 && checkCase[3].queue === checkCase[4], 'check replacement');

        var originalMark = TaskControlBlock.prototype.markAsRunnable, markHits = 0;
        TaskControlBlock.prototype.markAsRunnable = function() {
          markHits++;
          return originalMark.call(this);
        };
        var markCase = oneHandlerQueue(null, null);
        markCase[0].schedule();
        TaskControlBlock.prototype.markAsRunnable = originalMark;
        check(markHits === 1 && markCase[3].state === 3, 'mark replacement');

        var oldRunnable = STATE_RUNNABLE;
        STATE_RUNNABLE = 8;
        var runnableCase = oneHandlerQueue(null, null);
        runnableCase[0].schedule();
        STATE_RUNNABLE = oldRunnable;
        check(runnableCase[3].state === 10, 'live runnable global');

        var oldDataSize = DATA_SIZE;
        DATA_SIZE = 5;
        var waitCase = oneHandlerQueue(null, null, 1, 2, 4);
        waitCase[0].schedule();
        DATA_SIZE = oldDataSize;
        check(waitCase[0].queueCount === 0 && waitCase[1].v1 === waitCase[4],
              'live DATA_SIZE branch');

        var v1Case = oneHandlerQueue(null, null), storedV1 = v1Case[4];
        var v1Gets = 0, v1Sets = 0;
        Object.defineProperty(v1Case[1], 'v1', {
          get: function() { v1Gets++; return storedV1; },
          set: function(value) { v1Sets++; storedV1 = value; }, configurable: true
        });
        v1Case[0].schedule();
        check(v1Gets > 0 && v1Sets > 0 && storedV1 === null, 'v1 accessor');

        var linkCase = oneHandlerQueue(null, null), storedLink = linked(1);
        var linkGets = 0, linkSets = 0;
        Object.defineProperty(linkCase[4], 'link', {
          get: function() { linkGets++; return storedLink; },
          set: function(value) { linkSets++; storedLink = value; }, configurable: true
        });
        linkCase[0].schedule();
        check(linkGets > 0 && linkSets > 0 && storedLink === null, 'link accessor');
        check(linkCase[1].v1.a1 === 1, 'link accessor transfer');

        var schedulerCase = oneHandlerQueue(null, null), storedScheduler = schedulerCase[0];
        var schedulerGets = 0;
        Object.defineProperty(schedulerCase[1], 'scheduler', {
          get: function() { schedulerGets++; return storedScheduler; }, configurable: true
        });
        schedulerCase[0].schedule();
        check(schedulerGets > 0 && schedulerCase[3].queue === schedulerCase[4],
              'scheduler accessor');

        var currentCase = oneHandlerQueue(null, null), storedCurrent = null;
        var currentGets = 0, currentSets = 0;
        Object.defineProperty(currentCase[0], 'currentTcb', {
          get: function() { currentGets++; return storedCurrent; },
          set: function(value) { currentSets++; storedCurrent = value; }, configurable: true
        });
        currentCase[0].schedule();
        check(currentGets > 0 && currentSets > 0 && storedCurrent === null,
              'current accessor');
        check(currentCase[3].queue === currentCase[4], 'current accessor effects');
        'ok'
        
});

;__ce.end(undefined);
