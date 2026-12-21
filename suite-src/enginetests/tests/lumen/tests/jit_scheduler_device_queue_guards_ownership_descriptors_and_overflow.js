/*---
description: lumen tests::jit_scheduler_device_queue_guards_ownership_descriptors_and_overflow
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();

        function oneQueue(link, queued, targetPriority, currentPriority) {
          var scheduler = new Scheduler();
          var device = new DeviceTask(scheduler);
          var packet = new Packet(link, ID_HANDLER_A, KIND_DEVICE);
          var targetTask = {
            seen: null,
            run: function(packet) { this.seen = packet; return null; }
          };
          var target = new TaskControlBlock(null, ID_HANDLER_A,
                                            targetPriority == null ? 1 : targetPriority,
                                            queued, targetTask);
          var current = new TaskControlBlock(null, ID_DEVICE_A,
                                             currentPriority == null ? 2 : currentPriority,
                                             null, device);
          current.state = STATE_RUNNING;
          for (var id = 0; id < NUMBER_OF_IDS; id++) scheduler.blocks[id] = target;
          scheduler.blocks[ID_DEVICE_A] = current;
          scheduler.list = current;
          device.v1 = packet;
          return [scheduler, device, current, target, packet, targetTask];
        }

        var oldLink = new Packet(null, ID_WORKER, KIND_WORK);
        oldLink.a1 = 77;
        var direct = oneQueue(oldLink, null, 1, 2);
        direct[0].schedule();
        var directResult = [direct[0].queueCount, direct[3].state,
                            direct[3].queue === direct[4], direct[4].link === null,
                            direct[4].id, direct[1].v1 === null, oldLink.a1,
                            direct[2].state, direct[0].currentTcb === null];

        var selfLink = oneQueue(null, null, 1, 2);
        selfLink[4].link = selfLink[4];
        selfLink[0].schedule();
        var selfLinkResult = [selfLink[0].queueCount,
                              selfLink[3].queue === selfLink[4],
                              selfLink[4].link === null,
                              selfLink[1].v1 === null,
                              selfLink[3].state,
                              selfLink[0].currentTcb === null];

        var lastOwner = oneQueue(new Packet(null, ID_WORKER, KIND_WORK),
                                 null, 1, 2);
        lastOwner[0].schedule();
        var lastOwnerResult = [lastOwner[0].queueCount,
                               lastOwner[3].queue === lastOwner[4],
                               lastOwner[4].link === null,
                               lastOwner[1].v1 === null];

        var preempt = oneQueue(null, null, 3, 2);
        preempt[0].schedule();
        var preemptResult = [preempt[0].queueCount,
                             preempt[5].seen === preempt[4],
                             preempt[3].queue === null,
                             preempt[3].state,
                             preempt[4].id,
                             preempt[4].link === null,
                             preempt[1].v1 === null,
                             preempt[0].currentTcb === null];

        var originalQueue = Scheduler.prototype.queue, queueHits = 0;
        Scheduler.prototype.queue = function(packet) {
          queueHits++;
          return originalQueue.call(this, packet);
        };
        oneQueue(null, null, 1, 2)[0].schedule();
        Scheduler.prototype.queue = originalQueue;

        var originalCheck = TaskControlBlock.prototype.checkPriorityAdd, checkHits = 0;
        TaskControlBlock.prototype.checkPriorityAdd = function(task, packet) {
          checkHits++;
          return originalCheck.call(this, task, packet);
        };
        oneQueue(null, null, 1, 2)[0].schedule();
        TaskControlBlock.prototype.checkPriorityAdd = originalCheck;

        var originalMark = TaskControlBlock.prototype.markAsRunnable, markHits = 0;
        TaskControlBlock.prototype.markAsRunnable = function() {
          markHits++;
          return originalMark.call(this);
        };
        oneQueue(null, null, 1, 2)[0].schedule();
        TaskControlBlock.prototype.markAsRunnable = originalMark;

        var oldRunnable = STATE_RUNNABLE;
        STATE_RUNNABLE = 8;
        var globalCase = oneQueue(null, null, 1, 2);
        globalCase[0].schedule();
        var globalState = globalCase[3].state;
        STATE_RUNNABLE = oldRunnable;

        var holeLink = new Packet(null, ID_WORKER, KIND_WORK);
        var hole = oneQueue(holeLink, null, 1, 2);
        delete hole[0].blocks[ID_HANDLER_A];
        hole[0].schedule();
        var holeResult = [hole[0].queueCount, hole[3].queue === null,
                          hole[1].v1 === null, hole[4].link === holeLink,
                          hole[4].id];

        var tail = new Packet(null, ID_HANDLER_A, KIND_DEVICE);
        var queued = new Packet(tail, ID_HANDLER_A, KIND_DEVICE);
        var replacedLink = new Packet(null, ID_WORKER, KIND_WORK);
        var nonempty = oneQueue(replacedLink, queued, 1, 2);
        nonempty[0].schedule();
        var nonemptyResult = [nonempty[0].queueCount,
                              nonempty[3].queue === queued,
                              tail.link === nonempty[4],
                              nonempty[4].link === null,
                              nonempty[4].id,
                              nonempty[3].state,
                              replacedLink.id];

        var overflow = oneQueue(null, null, 1, 2);
        overflow[0].queueCount = 2147483647;
        overflow[0].schedule();
        var overflowCount = overflow[0].queueCount;

        var countCase = oneQueue(null, null, 1, 2), count = 0;
        var countGets = 0, countSets = 0;
        Object.defineProperty(countCase[0], 'queueCount', {
          get: function() { countGets++; return count; },
          set: function(x) { countSets++; count = x; }, configurable: true
        });
        countCase[0].schedule();

        var linkCase = oneQueue(null, null, 1, 2), storedLink = oldLink;
        var linkGets = 0, linkSets = 0;
        Object.defineProperty(linkCase[4], 'link', {
          get: function() { linkGets++; return storedLink; },
          set: function(x) { linkSets++; storedLink = x; }, configurable: true
        });
        linkCase[0].schedule();

        var idCase = oneQueue(null, null, 1, 2), storedId = ID_HANDLER_A;
        var idGets = 0, idSets = 0;
        Object.defineProperty(idCase[4], 'id', {
          get: function() { idGets++; return storedId; },
          set: function(x) { idSets++; storedId = x; }, configurable: true
        });
        idCase[0].schedule();

        var blocksCase = oneQueue(null, null, 1, 2), storedBlocks = blocksCase[0].blocks;
        var blocksGets = 0;
        Object.defineProperty(blocksCase[0], 'blocks', {
          get: function() { blocksGets++; return storedBlocks; }, configurable: true
        });
        blocksCase[0].schedule();

        var targetQueueCase = oneQueue(null, null, 1, 2), storedQueue = null;
        var queueGets = 0, queueSets = 0;
        Object.defineProperty(targetQueueCase[3], 'queue', {
          get: function() { queueGets++; return storedQueue; },
          set: function(x) { queueSets++; storedQueue = x; }, configurable: true
        });
        targetQueueCase[0].schedule();

        var stateCase = oneQueue(null, null, 1, 2), storedState = stateCase[3].state;
        var stateGets = 0, stateSets = 0;
        Object.defineProperty(stateCase[3], 'state', {
          get: function() { stateGets++; return storedState; },
          set: function(x) { stateSets++; storedState = x; }, configurable: true
        });
        stateCase[0].schedule();

        var priorityCase = oneQueue(null, null, 1, 2);
        var targetPriority = priorityCase[3].priority;
        var currentPriority = priorityCase[2].priority;
        var targetPriorityGets = 0, currentPriorityGets = 0;
        Object.defineProperty(priorityCase[3], 'priority', {
          get: function() { targetPriorityGets++; return targetPriority; },
          configurable: true
        });
        Object.defineProperty(priorityCase[2], 'priority', {
          get: function() { currentPriorityGets++; return currentPriority; },
          configurable: true
        });
        priorityCase[0].schedule();

        [directResult, selfLinkResult, lastOwnerResult, preemptResult,
         queueHits, checkHits, markHits, globalState,
         holeResult, nonemptyResult, overflowCount,
         countGets, countSets, count,
         linkGets, linkSets, storedLink === null, oldLink.a1,
         idGets, idSets, storedId,
         blocksGets, blocksCase[3].queue === blocksCase[4],
         queueGets, queueSets, storedQueue === targetQueueCase[4],
         stateGets, stateSets, storedState,
         targetPriorityGets, currentPriorityGets].flat().join('|')
        
});

;__ce.end(undefined);
