/*---
description: duk bi-json/test-bi-json-enc-slowpath-loopdetect.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Loop detection in slow path uses a hybrid approach since Duktape 1.4.0,
 *  exercise its corner cases using loops of different depth.
 */

/*===
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
78
85
92
99
106
113
120
127
134
141
148
155
162
169
176
183
190
197
204
211
218
225
232
239
246
253
260
267
274
281
288
295
302
309
316
323
330
337
344
351
358
365
372
379
386
393
400
407
414
421
428
435
442
449
456
463
470
477
484
491
498
505
512
519
526
533
540
547
554
561
568
575
582
589
596
603
610
617
624
631
638
645
652
659
666
673
680
687
694
701
708
715
722
729
736
743
750
757
764
771
778
785
792
799
806
813
820
827
834
841
848
855
862
869
876
883
890
897
904
911
918
925
932
939
946
953
960
967
974
981
988
995
expected errors: 3117
===*/

// identity replacer to forcibly avoid fast path
function id(k, v) {
    return v;
}

function mkloop(depth, loopDepth) {
    var objects = [];
    var i;

    for (i = 0; i < depth; i++) {
        objects.push({ myDepth: i });
    }

    // Link objects linearly.
    for (i = 0; i < depth - 1; i++) {
        objects[i].ref = objects[i + 1];
    }

    // Add loop link to specified object.
    objects[depth - 1].loopRef = objects[loopDepth];

    return objects[0];
}

function test() {
    var i, j, j_step;
    var obj;
    var match = 0;

    for (i = 1; i < 1000;) {
        print(i);

        // visiting[] is now 64 entries, so go over that a bit densely,
        // then skip.
        j_step = (i <= 70 ? 1 : i >>> 2);

        for (j = 0; j < i; j += j_step) {
            obj = mkloop(i, j);

            try {
                print(JSON.stringify(obj, id, 4));
            } catch (e) {
                if (e.name === 'TypeError' &&
                    (e.message.toLowerCase().indexOf('cyclic') >= 0 ||
                     e.message.toLowerCase().indexOf('circular') >= 0)) {
                    match++;
                } else {
                    print(e.stack);
                    throw new Error('no cyclic error, i=' + i + ', j=' + j + ': ' + e);
                }
            }
        }

        // Sample i densely over the visiting[] size, then skip.
        if (i <= 70) {
            i++;
        } else {
            i += 7;
        }
    }

    print('expected errors: ' + match);
}

test();


;__ce.end("1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n78\n85\n92\n99\n106\n113\n120\n127\n134\n141\n148\n155\n162\n169\n176\n183\n190\n197\n204\n211\n218\n225\n232\n239\n246\n253\n260\n267\n274\n281\n288\n295\n302\n309\n316\n323\n330\n337\n344\n351\n358\n365\n372\n379\n386\n393\n400\n407\n414\n421\n428\n435\n442\n449\n456\n463\n470\n477\n484\n491\n498\n505\n512\n519\n526\n533\n540\n547\n554\n561\n568\n575\n582\n589\n596\n603\n610\n617\n624\n631\n638\n645\n652\n659\n666\n673\n680\n687\n694\n701\n708\n715\n722\n729\n736\n743\n750\n757\n764\n771\n778\n785\n792\n799\n806\n813\n820\n827\n834\n841\n848\n855\n862\n869\n876\n883\n890\n897\n904\n911\n918\n925\n932\n939\n946\n953\n960\n967\n974\n981\n988\n995\nexpected errors: 3117\n");
