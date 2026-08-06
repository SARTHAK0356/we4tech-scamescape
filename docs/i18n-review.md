# Translation review sheet

> **Generated — do not edit.** Run `npm run i18n:report` to regenerate.
> Edit the source files instead: `src/data/i18n/*.json` (UI chrome) and
> `src/data/{levels,knowledge,questions}/*.json` (content).

Every translatable string with its English source. Drafted by Claude and
**pending native-speaker review** — this is safety guidance about OTP, UPI and
LPG fraud, so accuracy matters more than fluency. A blank cell falls back to
English at runtime, which is always safe.

| Locale | Translated | Missing | Coverage |
| --- | ---: | ---: | ---: |
| hi | 511 | 45 | 92% |
| mr | 511 | 45 | 92% |

Total strings: **556**


## UI chrome

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `app.tagline` | Learn to spot scams — one maze at a time. | घोटालों को पहचानना सीखें — एक बार में एक भूलभुलैया। | घोटाळे ओळखायला शिका — एका वेळी एक चक्रव्यूह. |
| `action.play` | Play | खेलें | खेळा |
| `action.continue` | Continue | जारी रखें | सुरू ठेवा |
| `action.start` | Start | शुरू करें | सुरू करा |
| `action.back` | ← Back | ← वापस | ← मागे |
| `action.close` | Close | बंद करें | बंद करा |
| `action.resume` | Resume | फिर से शुरू करें | पुन्हा सुरू करा |
| `action.gotIt` | Got it! | समझ गया! | समजले! |
| `action.understood` | Understood | समझ गया | समजले |
| `menu.library` | Knowledge Library | ज्ञान पुस्तकालय | ज्ञान ग्रंथालय |
| `menu.dailyBrief` | Daily Threat Brief | दैनिक ख़तरा रिपोर्ट | दैनिक धोका अहवाल |
| `menu.fullscreen` | Fullscreen | पूर्ण स्क्रीन | पूर्ण स्क्रीन |
| `menu.exitFullscreen` | Exit Fullscreen | पूर्ण स्क्रीन बंद करें | पूर्ण स्क्रीन बंद करा |
| `menu.install` | Install App | ऐप इंस्टॉल करें | अ‍ॅप इंस्टॉल करा |
| `menu.installIosHint` | Tap Share, then "Add to Home Screen" to install. | इंस्टॉल करने के लिए Share दबाएँ, फिर "Add to Home Screen" चुनें। | इंस्टॉल करण्यासाठी Share दाबा, नंतर "Add to Home Screen" निवडा. |
| `menu.language` | Language | भाषा | भाषा |
| `menu.rankEyebrow` | SECURITY RANK // LVL {level} | सुरक्षा रैंक // स्तर {level} | सुरक्षा दर्जा // स्तर {level} |
| `menu.xpToNext` | {current} / {max} XP to next clearance | अगली क्लीयरेंस तक {current} / {max} XP | पुढील क्लिअरन्ससाठी {current} / {max} XP |
| `menu.intelFiles` | INTEL FILES | जानकारी फ़ाइलें | माहिती फाइल्स |
| `menu.intelCollected` | {collected}/{total} collected | {collected}/{total} एकत्रित | {collected}/{total} गोळा केले |
| `menu.streak` | STREAK {days} | लगातार {days} | सलग {days} |
| `menu.streakLabel` | day mission streak | दिनों से लगातार खेल रहे हैं | दिवसांपासून सलग खेळत आहात |
| `levelSelect.title` | Select a Level | स्तर चुनें | स्तर निवडा |
| `levelSelect.notRated` | {mode}: Not rated | {mode}: कोई रेटिंग नहीं | {mode}: रेटिंग नाही |
| `levelSelect.rating` | {mode}: {stars} | {mode}: {stars} | {mode}: {stars} |
| `mode.guided` | Guided | निर्देशित | मार्गदर्शित |
| `mode.explorer` | Explorer | खोजी | शोधक |
| `mode.guidedDescription` | Guided — relaxed pace, everything visible | निर्देशित — आरामदायक गति, पूरा नक्शा दिखता है | मार्गदर्शित — निवांत वेग, संपूर्ण नकाशा दिसतो |
| `mode.explorerDescription` | Explorer — fog of war, faster and sharper-eyed bots, no checkpoints | खोजी — धुंध में सीमित दृश्य, तेज़ और पैनी नज़र वाले बॉट, कोई चेकपॉइंट नहीं | शोधक — धुक्यात मर्यादित दृश्य, वेगवान आणि तीक्ष्ण नजरेचे बॉट, चेकपॉइंट नाहीत |
| `preLevel.notRated` | Not rated yet | अभी कोई रेटिंग नहीं | अद्याप रेटिंग नाही |
| `preLevel.rating` | Rating: {stars} | रेटिंग: {stars} | रेटिंग: {stars} |
| `pause.title` | Paused | रुका हुआ | थांबवले |
| `pause.levelCards` | This level's cards | इस स्तर के कार्ड | या स्तराची कार्डे |
| `pause.quit` | Quit to Level Select | स्तर सूची पर लौटें | स्तर यादीकडे परत जा |
| `hud.keys` | 🔑 {collected}/{total} | 🔑 {collected}/{total} | 🔑 {collected}/{total} |
| `hud.pause` | ⏸ |  |  |
| `library.title` | Knowledge Library | ज्ञान पुस्तकालय | ज्ञान ग्रंथालय |
| `library.search` | Search cards… | कार्ड खोजें… | कार्डे शोधा… |
| `library.progress` | {collected} / {total} collected | {collected} / {total} एकत्रित | {collected} / {total} गोळा केले |
| `library.all` | All | सभी | सर्व |
| `library.locked` | 🔒 Found in {level} | 🔒 {level} में मिलेगा | 🔒 {level} मध्ये मिळेल |
| `quiz.hint` | 50/50 Hint | 50/50 संकेत | 50/50 इशारा |
| `quiz.reviewCard` | 📖 Review card | 📖 कार्ड दोबारा देखें | 📖 कार्ड पुन्हा पहा |
| `quiz.perfect` | Perfect! | बिल्कुल सही! | अगदी बरोबर! |
| `quiz.next` | Next | आगे | पुढे |
| `quiz.seeResults` | See results | परिणाम देखें | निकाल पहा |
| `results.passed` | 🎉 Level cleared | 🎉 स्तर पूरा हुआ | 🎉 स्तर पूर्ण झाला |
| `results.failed` | Quiz not passed yet | क्विज़ अभी पास नहीं हुई | क्विझ अजून पास झाली नाही |
| `results.summary` | {correct}/{total} correct ({pct}%) · {catches} · {seconds}s | {correct}/{total} सही ({pct}%) · {catches} · {seconds} सेकंड | {correct}/{total} बरोबर ({pct}%) · {catches} · {seconds} सेकंद |
| `results.catchCount` | {count} catch | {count} बार पकड़े गए | {count} वेळा पकडले गेले |
| `results.catchCountPlural` | {count} catches | {count} बार पकड़े गए | {count} वेळा पकडले गेले |
| `results.retryNote` | You need {passPct}% to unlock the door. Retries are unlimited — review the cards, or just try again. | दरवाज़ा खोलने के लिए {passPct}% चाहिए। कोशिशें असीमित हैं — कार्ड दोबारा पढ़ें, या फिर से कोशिश करें। | दरवाजा उघडण्यासाठी {passPct}% हवे. प्रयत्न अमर्याद आहेत — कार्डे पुन्हा वाचा, किंवा पुन्हा प्रयत्न करा. |
| `results.reviewCards` | Review Cards | कार्ड दोबारा देखें | कार्डे पुन्हा पहा |
| `results.retry` | Retry Quiz | क्विज़ फिर से दें | क्विझ पुन्हा द्या |
| `results.backToMaze` | Back to Maze | भूलभुलैया में लौटें | चक्रव्यूहात परत जा |
| `brief.eyebrow` | DAILY THREAT BRIEF | आज की ख़तरा रिपोर्ट | आजचा धोका अहवाल |
| `toast.savedToLibrary` | Saved to Knowledge Library 📚 ({collected}/{total}) | ज्ञान पुस्तकालय में सहेजा गया 📚 ({collected}/{total}) | ज्ञान ग्रंथालयात जतन केले 📚 ({collected}/{total}) |
| `toast.collectKeys` | Collect all keys before exiting ({collected}/{total}) | बाहर निकलने से पहले सभी चाबियाँ इकट्ठी करें ({collected}/{total}) | बाहेर पडण्यापूर्वी सर्व चाव्या गोळा करा ({collected}/{total}) |
| `rotate.title` | Rotate your device | अपना फ़ोन घुमाएँ | तुमचा फोन फिरवा |
| `rotate.body` | Scam Scape is played in landscape. Turn your phone sideways to start. | स्कैम स्केप लैंडस्केप में खेला जाता है। शुरू करने के लिए फ़ोन को आड़ा घुमाएँ। | स्कॅम स्केप आडव्या स्क्रीनवर खेळला जातो. सुरू करण्यासाठी फोन आडवा फिरवा. |
| `rank.rookie` | Rookie Analyst | नया विश्लेषक | नवा विश्लेषक |
| `rank.analyst` | Scam Analyst | घोटाला विश्लेषक | घोटाळा विश्लेषक |
| `rank.hunter` | Threat Hunter | ख़तरा खोजी | धोका शोधक |
| `rank.sentinel` | Network Sentinel | नेटवर्क प्रहरी | नेटवर्क प्रहरी |
| `topic.how-to-play` | How to Play | खेलना कैसे है | कसे खेळायचे |
| `topic.passwords` | Passwords | पासवर्ड | पासवर्ड |
| `topic.phishing` | Phishing | फ़िशिंग | फिशिंग |
| `topic.phishing-basics` | Phishing Basics | फ़िशिंग की बुनियाद | फिशिंगची मूलतत्त्वे |
| `topic.lpg-scams` | LPG Scams | LPG घोटाले | LPG घोटाळे |
| `levelCards.title` | This level's cards | इस स्तर के कार्ड | या स्तराची कार्डे |
| `levelCards.empty` | You haven't collected any cards in this level yet. | आपने अभी इस स्तर में कोई कार्ड इकट्ठा नहीं किया है। | तुम्ही अजून या स्तरात कोणतेही कार्ड गोळा केलेले नाही. |
| `quiz.timer` | {seconds}s | {seconds} से | {seconds} से |
| `brief.otp.title` | OTP Harvesting | OTP की उगाही | OTP ची वसुली |
| `brief.otp.body` | Callers posing as bank staff ask you to "confirm" a one-time password to stop a fraudulent transaction. The OTP is the transaction — reading it out authorises the payment. | बैंक कर्मचारी बनकर कॉल करने वाले कहते हैं कि किसी फ़र्ज़ी लेन-देन को रोकने के लिए OTP "पुष्टि" करें। असल में वह OTP ही लेन-देन है — उसे बताते ही भुगतान मंज़ूर हो जाता है। | बँक कर्मचारी असल्याचे भासवून फोन करणारे सांगतात की फसवा व्यवहार थांबवण्यासाठी OTP ची "खात्री" करा. प्रत्यक्षात तो OTP हाच व्यवहार असतो — तो सांगताच पेमेंट मंजूर होते. |
| `brief.otp.action` | No real bank, wallet, or delivery service ever needs your OTP. Not once. | किसी भी असली बैंक, वॉलेट या डिलीवरी सेवा को आपका OTP कभी नहीं चाहिए। एक बार भी नहीं। | कोणत्याही खऱ्या बँक, वॉलेट किंवा डिलिव्हरी सेवेला तुमचा OTP कधीही लागत नाही. एकदाही नाही. |
| `brief.urgency.title` | Manufactured Urgency | बनावटी जल्दबाज़ी | बनावट घाई |
| `brief.urgency.body` | Your account will be blocked in 30 minutes. Your parcel is being returned. Your electricity is cut tonight. The deadline is the weapon — panic stops people from checking. | आपका खाता 30 मिनट में बंद हो जाएगा। आपका पार्सल लौटाया जा रहा है। आज रात बिजली कट जाएगी। समय-सीमा ही हथियार है — घबराहट में लोग जाँचना छोड़ देते हैं। | तुमचे खाते 30 मिनिटांत बंद होईल. तुमचे पार्सल परत जात आहे. आज रात्री वीज कापली जाईल. मुदत हेच शस्त्र आहे — घाबरून लोक तपासणे सोडून देतात. |
| `brief.urgency.action` | Hang up and call the official number yourself. A genuine problem survives the wait. | फ़ोन काटें और ख़ुद आधिकारिक नंबर पर कॉल करें। असली समस्या इंतज़ार से ख़त्म नहीं होती। | फोन ठेवा आणि स्वतः अधिकृत क्रमांकावर फोन करा. खरी अडचण वाट पाहिल्याने संपत नाही. |
| `brief.links.title` | Lookalike Links | हूबहू दिखने वाले लिंक | हुबेहूब दिसणाऱ्या लिंक |
| `brief.links.body` | A message links to a page that looks exactly like your bank. The address is a near-miss — an extra hyphen, a swapped letter, a different ending. | कोई संदेश ऐसे पेज पर ले जाता है जो हूबहू आपके बैंक जैसा दिखता है। पता बस ज़रा सा अलग होता है — एक अतिरिक्त हाइफ़न, एक बदला अक्षर, या अलग अंत। | एखादा संदेश अशा पानावर नेतो जे हुबेहूब तुमच्या बँकेसारखे दिसते. पत्ता फक्त किंचित वेगळा असतो — एक जादा हायफन, एक बदललेले अक्षर, किंवा वेगळा शेवट. |
| `brief.links.action` | Never sign in through a link someone sent you. Open the app or type the address yourself. | किसी के भेजे लिंक से कभी लॉग-इन न करें। ऐप खोलें या पता ख़ुद टाइप करें। | कोणी पाठवलेल्या लिंकवरून कधीही लॉग-इन करू नका. ॲप उघडा किंवा पत्ता स्वतः टाइप करा. |
| `brief.upi.title` | UPI Collect Requests | UPI कलेक्ट रिक्वेस्ट | UPI कलेक्ट विनंत्या |
| `brief.upi.body` | A "buyer" sends a request to complete your refund or payment. Approving it with your PIN sends money out of your account — it never brings money in. | कोई "ख़रीदार" आपका रिफ़ंड या भुगतान पूरा करने के नाम पर रिक्वेस्ट भेजता है। PIN डालकर उसे मंज़ूर करना आपके खाते से पैसे भेजता है — इससे पैसे कभी आते नहीं। | एखादा "खरेदीदार" तुमचा परतावा किंवा पेमेंट पूर्ण करण्याच्या नावाखाली विनंती पाठवतो. PIN टाकून ती मंजूर करणे तुमच्या खात्यातून पैसे पाठवते — यातून पैसे कधीच येत नाहीत. |
| `brief.upi.action` | Receiving money never needs your UPI PIN. If it asks for the PIN, it is taking, not giving. | पैसे पाने के लिए UPI PIN कभी नहीं लगता। PIN माँगा जाए, तो पैसे लिए जा रहे हैं, दिए नहीं। | पैसे मिळवण्यासाठी UPI PIN कधीही लागत नाही. PIN मागितला जात असेल, तर पैसे घेतले जात आहेत, दिले जात नाहीत. |
| `brief.callerid.title` | Spoofed Caller ID | नक़ली कॉलर ID | बनावट कॉलर ID |
| `brief.callerid.body` | Numbers are trivially faked. A call that displays your bank name, a government helpline, or a local police station proves nothing about who is actually speaking. | नंबर बदलना बेहद आसान है। स्क्रीन पर आपके बैंक का नाम, सरकारी हेल्पलाइन या स्थानीय थाना दिखना यह साबित नहीं करता कि बात कौन कर रहा है। | क्रमांक बदलणे अत्यंत सोपे आहे. स्क्रीनवर तुमच्या बँकेचे नाव, सरकारी हेल्पलाइन किंवा स्थानिक पोलिस ठाणे दिसणे हे कोण बोलत आहे याचा पुरावा नाही. |
| `brief.callerid.action` | Treat the caller as unverified until you call back on a number you looked up. | जब तक आप ख़ुद खोजे हुए नंबर पर वापस कॉल न कर लें, कॉल करने वाले को अपुष्ट ही मानें। | तुम्ही स्वतः शोधलेल्या क्रमांकावर परत फोन करेपर्यंत फोन करणाऱ्याला अपुष्टच माना. |
| `brief.remote.title` | Remote Access Traps | रिमोट एक्सेस का जाल | रिमोट ॲक्सेसचे सापळे |
| `brief.remote.body` | "Support" asks you to install an app so they can fix your phone or process a refund. That app hands them your screen, your keystrokes, and your banking session. | "सपोर्ट" कहता है कि फ़ोन ठीक करने या रिफ़ंड करने के लिए एक ऐप इंस्टॉल कर लीजिए। वह ऐप उन्हें आपकी स्क्रीन, आपकी टाइपिंग और आपका बैंकिंग सत्र सौंप देता है। | "सपोर्ट" सांगतो की फोन दुरुस्त करण्यासाठी किंवा परतावा देण्यासाठी एक ॲप इंस्टॉल करा. ते ॲप त्यांना तुमची स्क्रीन, तुमचे टायपिंग आणि तुमचे बँकिंग सत्र देऊन टाकते. |
| `brief.remote.action` | Never install screen-sharing software because an incoming caller asked you to. | किसी आई हुई कॉल के कहने पर स्क्रीन-शेयर सॉफ़्टवेयर कभी इंस्टॉल न करें। | आलेल्या फोनवरून सांगितले म्हणून स्क्रीन-शेअर सॉफ्टवेअर कधीही इंस्टॉल करू नका. |
| `brief.returns.title` | Too-Good Returns | हद से ज़्यादा मुनाफ़ा | अवाजवी परतावा |
| `brief.returns.body` | Guaranteed daily profits, a task-based earning scheme, a job that pays upfront. Small early payouts exist only to justify a much larger deposit later. | गारंटीड रोज़ाना मुनाफ़ा, टास्क वाली कमाई योजना, पहले पैसे देने वाली नौकरी। शुरू के छोटे भुगतान सिर्फ़ इसलिए होते हैं ताकि आगे बड़ी रक़म जमा करवाई जा सके। | हमखास रोजचा नफा, टास्कवर आधारित कमाईची योजना, आधी पैसे देणारी नोकरी. सुरुवातीचे छोटे पेमेंट फक्त पुढे मोठी रक्कम भरून घेण्यासाठीच असतात. |
| `brief.returns.action` | Guaranteed high returns do not exist. The first payout is the bait, not the proof. | गारंटीड ऊँचा मुनाफ़ा होता ही नहीं। पहला भुगतान सबूत नहीं, चारा है। | हमखास मोठा परतावा असतोच नाही. पहिले पेमेंट हा पुरावा नाही, आमिष आहे. |
| `toast.keysLost` | Caught! Keys dropped — collect them again. | पकड़े गए! चाबियाँ गिर गईं — उन्हें दोबारा इकट्ठा करें। | पकडले गेलात! चाव्या पडल्या — त्या पुन्हा गोळा करा. |
| `help.title` | Report a Scam | ठगी की शिकायत करें | फसवणुकीची तक्रार करा |
| `help.intro` | If you have lost money or shared an OTP, report it immediately. Reporting within the first few hours gives the best chance of freezing the transfer. | अगर आपके पैसे गए हैं या आपने OTP साझा कर दिया है, तो तुरंत शिकायत करें। पहले कुछ घंटों में की गई शिकायत से रक़म रुकवाने की सबसे अच्छी संभावना बनती है। | तुमचे पैसे गेले असतील किंवा तुम्ही OTP सांगितला असेल, तर तात्काळ तक्रार करा. पहिल्या काही तासांत केलेल्या तक्रारीने रक्कम थांबवण्याची सर्वोत्तम शक्यता राहते. |
| `help.helplineLabel` | National Cyber Crime Helpline | राष्ट्रीय साइबर अपराध हेल्पलाइन | राष्ट्रीय सायबर गुन्हे हेल्पलाइन |
| `help.helplineNote` | Toll-free, available 24×7 across India. | टोल-फ़्री, पूरे भारत में 24×7 उपलब्ध। | टोल-फ्री, संपूर्ण भारतात 24×7 उपलब्ध. |
| `help.portalLabel` | Report online | ऑनलाइन शिकायत करें | ऑनलाइन तक्रार करा |
| `help.portalNote` | Official Government of India cybercrime portal. | भारत सरकार का आधिकारिक साइबर अपराध पोर्टल। | भारत सरकारचे अधिकृत सायबर गुन्हे पोर्टल. |
| `help.emergencyLabel` | Emergency (police / ambulance / fire) | आपातकाल (पुलिस / एम्बुलेंस / अग्निशमन) | आणीबाणी (पोलिस / रुग्णवाहिका / अग्निशमन) |
| `help.womenLabel` | Women's Helpline | महिला हेल्पलाइन | महिला हेल्पलाइन |
| `help.bankNote` | Also call your bank's number — the one printed on your card or passbook — and ask them to freeze the account. | अपने बैंक के उस नंबर पर भी कॉल करें जो आपके कार्ड या पासबुक पर छपा है, और खाता रुकवाने को कहें। | तुमच्या कार्डावर किंवा पासबुकवर छापलेल्या बँकेच्या क्रमांकावरही फोन करा आणि खाते गोठवायला सांगा. |
| `help.callAction` | Call {number} | {number} पर कॉल करें | {number} वर फोन करा |
| `help.openPortal` | Open {domain} | {domain} खोलें | {domain} उघडा |
| `menu.help` | Report a Scam | ठगी की शिकायत करें | फसवणुकीची तक्रार करा |

## Level names

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `level1.name` | The Vault District | तिजोरी नगर | तिजोरी नगर |
| `level2.name` | The Bait Harbor | चारा बंदरगाह | आमिष बंदर |
| `level3.name` | The Pipeline Yard | पाइपलाइन यार्ड | पाइपलाइन यार्ड |
| `test-room.name` | Training Room |  |  |
| `tutorial.name` | Training Grounds | प्रशिक्षण मैदान | प्रशिक्षण मैदान |

## Cards — level1

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `l1_weak_password.title` | Why "123456" Fails in Seconds | "123456" सेकंडों में क्यों टूट जाता है | "123456" काही सेकंदांत का फुटतो |
| `l1_weak_password.explanation` | Attackers try the most common passwords first — simple, short passwords are cracked almost instantly. | हमलावर सबसे आम पासवर्ड पहले आज़माते हैं — छोटे और आसान पासवर्ड लगभग तुरंत टूट जाते हैं। | हल्लेखोर सर्वात सामान्य पासवर्ड आधी वापरून पाहतात — छोटे आणि सोपे पासवर्ड जवळपास लगेच फुटतात. |
| `l1_weak_password.example` | "123456" and "password" top every leaked-password list every year. | "123456" और "password" हर साल लीक हुए पासवर्डों की सूची में सबसे ऊपर रहते हैं। | "123456" आणि "password" दरवर्षी लीक झालेल्या पासवर्डच्या यादीत सर्वात वर असतात. |
| `l1_weak_password.takeaway` | Never use a password you could guess yourself. | ऐसा पासवर्ड कभी न रखें जिसका आप ख़ुद अंदाज़ा लगा सकें। | तुम्हीच ओळखू शकाल असा पासवर्ड कधीही ठेवू नका. |
| `l1_passphrase.title` | Passphrases Beat Passwords | पासफ़्रेज़ पासवर्ड से बेहतर हैं | पासफ्रेज पासवर्डपेक्षा सरस |
| `l1_passphrase.explanation` | A long string of unrelated words is harder to crack than a short, complex-looking password. | असंबंधित शब्दों की लंबी शृंखला, छोटे और जटिल दिखने वाले पासवर्ड से तोड़ना कहीं कठिन है। | असंबंधित शब्दांची लांब मालिका, छोट्या आणि गुंतागुंतीच्या दिसणाऱ्या पासवर्डपेक्षा फोडणे खूप कठीण असते. |
| `l1_passphrase.example` | "Blue-Horse-Battery-42!" beats "P@ssw0rd" despite looking simpler. | "Blue-Horse-Battery-42!" आसान दिखने के बावजूद "P@ssw0rd" से कहीं मज़बूत है। | "Blue-Horse-Battery-42!" सोपा दिसत असूनही "P@ssw0rd" पेक्षा खूप मजबूत आहे. |
| `l1_passphrase.takeaway` | Go long, not just complicated. | सिर्फ़ जटिल नहीं, लंबा रखें। | फक्त गुंतागुंतीचा नको, लांब ठेवा. |
| `l1_reuse.title` | One Account, One Password | एक खाता, एक पासवर्ड | एक खाते, एक पासवर्ड |
| `l1_reuse.explanation` | If one site leaks your password, reusing it lets attackers into every other account with the same one. | अगर एक साइट से आपका पासवर्ड लीक हो जाए, तो वही पासवर्ड दोहराने पर हमलावर आपके बाक़ी सभी खातों तक पहुँच जाते हैं। | एका साइटवरून तुमचा पासवर्ड लीक झाला, तर तोच पासवर्ड पुन्हा वापरल्याने हल्लेखोर तुमच्या इतर सर्व खात्यांपर्यंत पोहोचतात. |
| `l1_reuse.example` | A leaked shopping-site password gets tried on your email and banking apps automatically. | किसी शॉपिंग साइट से लीक हुआ पासवर्ड अपने आप आपके ईमेल और बैंकिंग ऐप पर आज़माया जाता है। | शॉपिंग साइटवरून लीक झालेला पासवर्ड आपोआप तुमच्या ईमेल आणि बँकिंग ॲपवर वापरून पाहिला जातो. |
| `l1_reuse.takeaway` | Never reuse a password across accounts. | अलग-अलग खातों में एक ही पासवर्ड कभी न दोहराएँ। | वेगवेगळ्या खात्यांसाठी एकच पासवर्ड कधीही वापरू नका. |
| `l1_2fa.title` | What 2FA Is | 2FA क्या है | 2FA म्हणजे काय |
| `l1_2fa.explanation` | Two-factor authentication adds a second proof — like a code on your phone — so a stolen password alone isn't enough. | टू-फ़ैक्टर ऑथेंटिकेशन एक दूसरा प्रमाण जोड़ता है — जैसे आपके फ़ोन पर आया कोड — ताकि चोरी हुआ पासवर्ड अकेले काफ़ी न हो। | टू-फॅक्टर ऑथेंटिकेशन दुसरा पुरावा जोडते — जसे तुमच्या फोनवर आलेला कोड — त्यामुळे चोरलेला पासवर्ड एकटा पुरेसा ठरत नाही. |
| `l1_2fa.example` | Even with your password, a thief still needs the code sent to your phone. | आपका पासवर्ड होने पर भी चोर को आपके फ़ोन पर भेजा गया कोड चाहिए ही होगा। | तुमचा पासवर्ड असूनही चोराला तुमच्या फोनवर आलेला कोड लागतोच. |
| `l1_2fa.takeaway` | Turn on 2FA wherever it's offered. | जहाँ भी उपलब्ध हो, 2FA चालू करें। | जिथे उपलब्ध असेल तिथे 2FA सुरू करा. |
| `l1_password_manager.title` | Password Managers, in One Line | पासवर्ड मैनेजर, एक पंक्ति में | पासवर्ड मॅनेजर, एका ओळीत |
| `l1_password_manager.explanation` | A password manager remembers a unique strong password per site, so you only remember one master password. | पासवर्ड मैनेजर हर साइट के लिए अलग मज़बूत पासवर्ड याद रखता है, इसलिए आपको सिर्फ़ एक मास्टर पासवर्ड याद रखना होता है। | पासवर्ड मॅनेजर प्रत्येक साइटसाठी वेगळा मजबूत पासवर्ड लक्षात ठेवतो, त्यामुळे तुम्हाला फक्त एकच मास्टर पासवर्ड लक्षात ठेवावा लागतो. |
| `l1_password_manager.example` | It fills your login automatically — no more reusing the same password everywhere. | यह आपका लॉगिन अपने आप भर देता है — हर जगह एक ही पासवर्ड दोहराने की ज़रूरत ख़त्म। | तो तुमचा लॉगिन आपोआप भरतो — सर्वत्र एकच पासवर्ड वापरण्याची गरज संपते. |
| `l1_password_manager.takeaway` | Let a password manager do the remembering. | याद रखने का काम पासवर्ड मैनेजर को करने दें। | लक्षात ठेवण्याचे काम पासवर्ड मॅनेजरला करू द्या. |
| `l1_shared_devices.title` | "Remember Me" on Shared Devices | साझा डिवाइस पर "Remember Me" | सामायिक उपकरणावर "Remember Me" |
| `l1_shared_devices.explanation` | Staying logged in on a shared or public computer leaves your account open to whoever uses it next. | साझा या सार्वजनिक कंप्यूटर पर लॉग-इन बने रहना आपके खाते को अगले इस्तेमाल करने वाले के लिए खुला छोड़ देता है। | सामायिक किंवा सार्वजनिक संगणकावर लॉग-इन राहणे म्हणजे तुमचे खाते पुढच्या वापरकर्त्यासाठी उघडे ठेवणे. |
| `l1_shared_devices.example` | A cybercafe or a friend's phone left logged in is an open account, not a convenience. | साइबर कैफ़े या दोस्त के फ़ोन पर लॉग-इन छोड़ा गया खाता सुविधा नहीं, खुला दरवाज़ा है। | सायबर कॅफे किंवा मित्राच्या फोनवर लॉग-इन ठेवलेले खाते ही सोय नाही, उघडा दरवाजा आहे. |
| `l1_shared_devices.takeaway` | Never check "Remember me" on a device that isn't yours. | जो डिवाइस आपका नहीं है, उस पर "Remember me" कभी न चुनें। | जे उपकरण तुमचे नाही, त्यावर "Remember me" कधीही निवडू नका. |

## Cards — level2

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `l2_check_address.title` | Check the Address, Not the Name | नाम नहीं, पता जाँचें | नाव नाही, पत्ता तपासा |
| `l2_check_address.explanation` | Scammers fake the display name. Always open and read the actual address behind it. | ठग दिखने वाला नाम नक़ली बना लेते हैं। उसके पीछे का असली पता हमेशा खोलकर पढ़ें। | फसवणूक करणारे दिसणारे नाव बनावट ठेवतात. त्यामागचा खरा पत्ता नेहमी उघडून वाचा. |
| `l2_check_address.example` | "Amazon Support" can hide behind support@amaz0n-help.com. | "Amazon Support" के पीछे support@amaz0n-help.com छिपा हो सकता है। | "Amazon Support" च्या मागे support@amaz0n-help.com लपलेला असू शकतो. |
| `l2_check_address.takeaway` | Verify the real address before you trust a message. | किसी संदेश पर भरोसा करने से पहले असली पता जाँचें। | एखाद्या संदेशावर विश्वास ठेवण्यापूर्वी खरा पत्ता तपासा. |
| `l2_hover_links.title` | Hover Before You Tap | टैप करने से पहले देखें | टॅप करण्यापूर्वी पहा |
| `l2_hover_links.explanation` | Hovering (or long-pressing on mobile) reveals a link's real destination before you commit to opening it. | लिंक पर कर्सर रखने से (या मोबाइल पर देर तक दबाने से) खुलने से पहले ही उसका असली ठिकाना दिख जाता है। | लिंकवर कर्सर ठेवल्यास (किंवा मोबाइलवर दाबून धरल्यास) ती उघडण्यापूर्वीच तिचे खरे ठिकाण दिसते. |
| `l2_hover_links.example` | A link labeled "Track your package" can point anywhere — check first. | "अपना पार्सल ट्रैक करें" लिखा लिंक कहीं भी ले जा सकता है — पहले जाँचें। | "तुमचे पार्सल ट्रॅक करा" असे लिहिलेली लिंक कुठेही नेऊ शकते — आधी तपासा. |
| `l2_hover_links.takeaway` | Preview a link's real address before tapping. | टैप करने से पहले लिंक का असली पता देख लें। | टॅप करण्यापूर्वी लिंकचा खरा पत्ता पाहून घ्या. |
| `l2_urgency_hook.title` | Urgency Is the Hook | जल्दबाज़ी ही असली चारा है | घाई हेच खरे आमिष |
| `l2_urgency_hook.explanation` | Manufactured deadlines push you to act before you think — that pressure is the scam, not the message. | बनावटी समय-सीमा आपको सोचने से पहले क़दम उठाने पर मजबूर करती है — वह दबाव ही ठगी है, संदेश नहीं। | बनावट मुदत तुम्हाला विचार करण्यापूर्वीच कृती करायला भाग पाडते — तोच दबाव म्हणजे फसवणूक, संदेश नव्हे. |
| `l2_urgency_hook.example` | "Your account closes in 24 hours!" is designed to rush you past caution. | "आपका खाता 24 घंटे में बंद हो जाएगा!" आपको सावधानी से आगे धकेलने के लिए ही बनाया गया है। | "तुमचे खाते 24 तासांत बंद होईल!" हे तुम्हाला सावधगिरी सोडायला लावण्यासाठीच तयार केलेले असते. |
| `l2_urgency_hook.takeaway` | Slow down when a message pressures you to hurry. | जब कोई संदेश जल्दी करने को कहे, तब और धीमे चलें। | एखादा संदेश घाई करायला सांगत असेल, तेव्हा अधिक सावकाश व्हा. |
| `l2_lookalike_domains.title` | Lookalike Domains | हूबहू दिखने वाले डोमेन | हुबेहूब दिसणारे डोमेन |
| `l2_lookalike_domains.explanation` | Scam domains swap letters or add words to look almost identical to the real one. | ठगी वाले डोमेन अक्षर बदलकर या शब्द जोड़कर असली से लगभग एक जैसे दिखते हैं। | फसवे डोमेन अक्षरे बदलून किंवा शब्द जोडून खऱ्यासारखेच जवळपास दिसतात. |
| `l2_lookalike_domains.example` | "amaz0n.co" (zero, wrong ending) is not "amazon.com". | "amaz0n.co" (शून्य, और ग़लत अंत) "amazon.com" नहीं है। | "amaz0n.co" (शून्य, आणि चुकीचा शेवट) म्हणजे "amazon.com" नव्हे. |
| `l2_lookalike_domains.takeaway` | Read domains letter by letter when something feels off. | कुछ भी अटपटा लगे तो डोमेन एक-एक अक्षर पढ़ें। | काही खटकले तर डोमेन एक-एक अक्षर वाचा. |
| `l2_attachments.title` | Unexpected Attachments | बिन माँगे अटैचमेंट | न मागवलेली जोडपत्रे |
| `l2_attachments.explanation` | An attachment you didn't ask for, from someone unexpected, is a common way to install malware. | किसी अनजान की ओर से बिना माँगे आया अटैचमेंट, मैलवेयर डालने का आम तरीक़ा है। | अनोळखी व्यक्तीकडून न मागता आलेले जोडपत्र हा मालवेअर घुसवण्याचा नेहमीचा मार्ग आहे. |
| `l2_attachments.example` | "Invoice_2847.exe" from an unknown sender is never a real invoice. | अनजान भेजने वाले से आया "Invoice_2847.exe" कभी असली बिल नहीं होता। | अनोळखी पाठवणाऱ्याकडून आलेले "Invoice_2847.exe" कधीही खरे बिल नसते. |
| `l2_attachments.takeaway` | Don't open attachments you didn't expect. | जिसकी उम्मीद न हो, वह अटैचमेंट न खोलें। | अपेक्षित नसलेले जोडपत्र उघडू नका. |
| `l2_never_asks_password.title` | Banks Never Ask by Mail or SMS | बैंक कभी मेल या SMS से नहीं पूछते | बँक कधीही मेल किंवा SMS ने विचारत नाही |
| `l2_never_asks_password.explanation` | Legitimate banks and companies never request your password or OTP through email or text. | असली बैंक और कंपनियाँ आपका पासवर्ड या OTP कभी ईमेल या मैसेज से नहीं माँगतीं। | खऱ्या बँका आणि कंपन्या तुमचा पासवर्ड किंवा OTP कधीही ईमेल किंवा मेसेजने मागत नाहीत. |
| `l2_never_asks_password.example` | A text asking you to "confirm your password below" is always fake. | "नीचे अपना पासवर्ड डालकर पुष्टि करें" कहने वाला मैसेज हमेशा नक़ली होता है। | "खाली तुमचा पासवर्ड टाकून खात्री करा" असे सांगणारा मेसेज नेहमीच बनावट असतो. |
| `l2_never_asks_password.takeaway` | Never send a password or OTP by message. | पासवर्ड या OTP कभी संदेश से न भेजें। | पासवर्ड किंवा OTP कधीही मेसेजने पाठवू नका. |
| `l2_report_and_delete.title` | Report & Delete | रिपोर्ट करें और मिटाएँ | तक्रार करा आणि हटवा |
| `l2_report_and_delete.explanation` | Reporting phishing helps others avoid it — and India's cybercrime helpline (1930) exists exactly for this. | फ़िशिंग की शिकायत करने से दूसरे बच जाते हैं — और भारत की साइबर अपराध हेल्पलाइन (1930) इसी के लिए है। | फिशिंगची तक्रार केल्याने इतरांचा बचाव होतो — आणि भारताची सायबर गुन्हे हेल्पलाइन (1930) याचसाठी आहे. |
| `l2_report_and_delete.example` | Most email apps have a one-tap "Report phishing" button. | ज़्यादातर ईमेल ऐप में एक ही टैप का "Report phishing" बटन होता है। | बहुतेक ईमेल ॲपमध्ये एका टॅपचे "Report phishing" बटण असते. |
| `l2_report_and_delete.takeaway` | Report suspicious messages, then delete them. | संदिग्ध संदेशों की शिकायत करें, फिर उन्हें मिटा दें। | संशयास्पद संदेशांची तक्रार करा, मग ते हटवा. |

## Cards — level3

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `l3_subsidy_kyc.title` | The eKYC Deadline Message | eKYC की समय-सीमा वाला संदेश | eKYC मुदतीचा संदेश |
| `l3_subsidy_kyc.explanation` | Messages warn that your LPG subsidy or connection stops today unless you finish eKYC through a link. Gas companies do require eKYC, and scammers hide behind that fact — but the real process happens at your distributor or in the official app, never through a link sent to you. | संदेश चेतावनी देते हैं कि लिंक से eKYC पूरी नहीं की तो आज ही आपकी सब्सिडी या कनेक्शन बंद हो जाएगा। गैस कंपनियाँ सचमुच eKYC माँगती हैं, और ठग इसी सच्चाई की आड़ लेते हैं — पर असली प्रक्रिया आपके वितरक के पास या आधिकारिक ऐप में होती है, आपको भेजे गए लिंक से कभी नहीं। | संदेश इशारा देतात की लिंकवरून eKYC पूर्ण केली नाही तर आजच तुमची सबसिडी किंवा जोडणी बंद होईल. गॅस कंपन्या खरोखर eKYC मागतात, आणि फसवणूक करणारे याच सत्याचा आडोसा घेतात — पण खरी प्रक्रिया तुमच्या वितरकाकडे किंवा अधिकृत ॲपमध्ये होते, तुम्हाला पाठवलेल्या लिंकवरून कधीही नाही. |
| `l3_subsidy_kyc.example` | "Your LPG connection will be deactivated tonight. Complete KYC: bit.ly/lpg-kyc" — the page then asks for your Aadhaar, bank account and an OTP. | "आपका LPG कनेक्शन आज रात बंद हो जाएगा। KYC पूरी करें: bit.ly/lpg-kyc" — फिर वह पेज आपका आधार, बैंक खाता और OTP माँगता है। | "तुमची LPG जोडणी आज रात्री बंद होईल. KYC पूर्ण करा: bit.ly/lpg-kyc" — मग ते पान तुमचा आधार, बँक खाते आणि OTP मागते. |
| `l3_subsidy_kyc.takeaway` | Real eKYC never arrives as a deadline link. Walk into your distributor or use the official app. | असली eKYC कभी समय-सीमा वाले लिंक से नहीं आती। वितरक के पास जाएँ या आधिकारिक ऐप इस्तेमाल करें। | खरी eKYC कधीही मुदतीच्या लिंकने येत नाही. वितरकाकडे जा किंवा अधिकृत ॲप वापरा. |
| `l3_fake_helpline.title` | The Number You Searched For | वह नंबर जो आपने ख़ुद खोजा | तुम्हीच शोधलेला नंबर |
| `l3_fake_helpline.explanation` | Scammers pay to place fake "gas agency customer care" numbers at the top of search results and listing sites. You call them, so you already trust them — then they ask you to install a screen-sharing app or pay a small "reconnection fee". | ठग पैसे देकर नक़ली "गैस एजेंसी कस्टमर केयर" नंबर खोज परिणामों और लिस्टिंग साइटों में सबसे ऊपर लगवा देते हैं। आप ख़ुद कॉल करते हैं, इसलिए भरोसा पहले से बन जाता है — फिर वे स्क्रीन-शेयर ऐप डलवाते हैं या छोटी सी "री-कनेक्शन फ़ीस" माँगते हैं। | फसवणूक करणारे पैसे देऊन बनावट "गॅस एजन्सी कस्टमर केअर" नंबर शोध निकालांत आणि लिस्टिंग साइटवर सर्वात वर लावतात. तुम्हीच फोन करता, त्यामुळे विश्वास आधीच तयार होतो — मग ते स्क्रीन-शेअर ॲप टाकायला लावतात किंवा छोटी "री-कनेक्शन फी" मागतात. |
| `l3_fake_helpline.example` | A search for your agency's helpline returns a number that answers politely, then asks you to install AnyDesk so they can "fix the booking". | एजेंसी की हेल्पलाइन खोजने पर मिला नंबर विनम्रता से बात करता है, फिर कहता है कि "बुकिंग ठीक करने" के लिए AnyDesk इंस्टॉल कीजिए। | एजन्सीची हेल्पलाइन शोधल्यावर मिळालेला नंबर सौजन्याने बोलतो, मग "बुकिंग दुरुस्त करण्यासाठी" AnyDesk इंस्टॉल करा असे सांगतो. |
| `l3_fake_helpline.takeaway` | Take helpline numbers from your gas bill, the cylinder, or the company's own website — not from search results. | हेल्पलाइन नंबर अपने गैस बिल, सिलेंडर या कंपनी की अपनी वेबसाइट से लें — खोज परिणामों से नहीं। | हेल्पलाइन नंबर तुमच्या गॅस बिलावरून, सिलिंडरवरून किंवा कंपनीच्या स्वतःच्या संकेतस्थळावरून घ्या — शोध निकालांतून नाही. |
| `l3_booking_otp.title` | The Refill "Reconfirmation" OTP | रीफ़िल "दोबारा पुष्टि" वाला OTP | रिफिल "पुन्हा खात्री" करणारा OTP |
| `l3_booking_otp.explanation` | A caller says your refill booking failed and reads back real details to sound genuine, then asks for the OTP to reconfirm it. Confirming a gas booking never needs an OTP from you — that code is authorising something else entirely. | कॉल करने वाला कहता है कि आपकी रीफ़िल बुकिंग विफल हो गई, और असली जानकारी दोहराकर भरोसा जमाता है, फिर दोबारा पुष्टि के लिए OTP माँगता है। गैस बुकिंग की पुष्टि के लिए आपसे कभी OTP नहीं चाहिए होता — वह कोड कुछ और ही मंज़ूर कर रहा होता है। | फोन करणारा सांगतो की तुमची रिफिल बुकिंग अयशस्वी झाली, आणि खरी माहिती सांगून विश्वास मिळवतो, मग पुन्हा खात्रीसाठी OTP मागतो. गॅस बुकिंगच्या खात्रीसाठी तुमच्याकडून कधीही OTP लागत नाही — तो कोड दुसरेच काहीतरी मंजूर करत असतो. |
| `l3_booking_otp.example` | "Your cylinder is stuck at the depot, sir. Just tell me the 6-digit code so I can release it today." | "साहब, आपका सिलेंडर डिपो में अटका है। बस 6 अंकों का कोड बता दीजिए, आज ही छुड़वा देता हूँ।" | "साहेब, तुमचा सिलिंडर डेपोत अडकला आहे. फक्त 6 अंकी कोड सांगा, आजच सोडवून देतो." |
| `l3_booking_otp.takeaway` | No delivery, refill, or refund is ever unblocked by giving someone an OTP. | किसी को OTP देकर कोई डिलीवरी, रीफ़िल या रिफ़ंड कभी नहीं छूटता। | कोणालाही OTP देऊन कोणतीही डिलिव्हरी, रिफिल किंवा परतावा कधीही सुटत नाही. |
| `l3_safety_inspection.title` | The Surprise Safety Check | अचानक आई "सुरक्षा जाँच" | अचानक आलेली "सुरक्षा तपासणी" |
| `l3_safety_inspection.explanation` | Someone arrives in a uniform claiming a mandatory safety inspection, declares your pipe or regulator unsafe, swaps it for an overpriced part and demands cash. Genuine inspections are arranged through your distributor and charged at fixed, receipted rates. | वर्दी पहने कोई व्यक्ति आकर अनिवार्य सुरक्षा जाँच का दावा करता है, आपकी पाइप या रेगुलेटर को असुरक्षित बताता है, महँगा हिस्सा बदलकर नक़द माँगता है। असली जाँच आपके वितरक के ज़रिए तय होती है और तय दर पर, रसीद के साथ ली जाती है। | गणवेश घातलेली व्यक्ती येऊन अनिवार्य सुरक्षा तपासणीचा दावा करते, तुमची नळी किंवा रेग्युलेटर असुरक्षित असल्याचे सांगते, महागडा भाग बदलून रोख मागते. खरी तपासणी तुमच्या वितरकामार्फत ठरते आणि ठरलेल्या दरात, पावतीसह घेतली जाते. |
| `l3_safety_inspection.example` | A "technician" replaces a working rubber tube and asks for ₹1,500 in cash, with no receipt and no agency record of the visit. | एक "टेक्नीशियन" चालू हालत की रबर ट्यूब बदल देता है और ₹1,500 नक़द माँगता है — न रसीद, न एजेंसी के रिकॉर्ड में उस दौरे का कोई ज़िक्र। | एक "टेक्निशियन" सुस्थितीतील रबरी नळी बदलतो आणि ₹1,500 रोख मागतो — पावती नाही, आणि एजन्सीच्या नोंदीत त्या भेटीचा उल्लेखही नाही. |
| `l3_safety_inspection.takeaway` | Call your distributor to verify any visit before letting anyone touch the cylinder — and never pay cash without a receipt. | किसी को सिलेंडर छूने देने से पहले वितरक को फ़ोन करके दौरे की पुष्टि करें — और बिना रसीद नक़द कभी न दें। | कोणालाही सिलिंडरला हात लावू देण्यापूर्वी वितरकाला फोन करून भेटीची खात्री करा — आणि पावतीशिवाय रोख कधीही देऊ नका. |
| `l3_dealership_deposit.title` | The Distributorship That Costs a Deposit | जमा राशि माँगने वाली डीलरशिप | अनामत मागणारी डीलरशिप |
| `l3_dealership_deposit.explanation` | Adverts and calls offer a gas agency dealership in your area for a registration fee or security deposit. Oil companies advertise distributorships only through their own official portals, and no stage of genuine selection asks you to transfer money to an individual. | विज्ञापन और कॉल आपके इलाक़े में गैस एजेंसी डीलरशिप देने की बात करते हैं, बदले में रजिस्ट्रेशन फ़ीस या सिक्योरिटी डिपॉज़िट माँगते हैं। तेल कंपनियाँ डीलरशिप के विज्ञापन सिर्फ़ अपने आधिकारिक पोर्टल पर देती हैं, और असली चयन के किसी भी चरण में किसी व्यक्ति के खाते में पैसे भेजने को नहीं कहा जाता। | जाहिराती आणि फोन तुमच्या भागात गॅस एजन्सी डीलरशिप देण्याचे सांगतात, त्याबदल्यात नोंदणी शुल्क किंवा अनामत रक्कम मागतात. तेल कंपन्या डीलरशिपच्या जाहिराती फक्त त्यांच्या अधिकृत पोर्टलवर देतात, आणि खऱ्या निवडीच्या कोणत्याही टप्प्यावर एखाद्या व्यक्तीच्या खात्यात पैसे पाठवायला सांगितले जात नाही. |
| `l3_dealership_deposit.example` | A polished website invites you to "book your LPG distributorship" for a ₹50,000 refundable deposit to a personal account. | एक चमकदार वेबसाइट किसी निजी खाते में ₹50,000 "वापसी योग्य" जमा भेजकर "अपनी LPG डीलरशिप बुक करने" का न्योता देती है। | एक झकपक संकेतस्थळ खासगी खात्यात ₹50,000 "परत मिळणारी" अनामत पाठवून "तुमची LPG डीलरशिप बुक करा" असे आमंत्रण देते. |
| `l3_dealership_deposit.takeaway` | A dealership that asks for money up front is a scam. Check the oil company's official portal instead. | पहले पैसे माँगने वाली डीलरशिप ठगी है। तेल कंपनी के आधिकारिक पोर्टल पर जाँचें। | आधी पैसे मागणारी डीलरशिप म्हणजे फसवणूक. तेल कंपनीच्या अधिकृत पोर्टलवर तपासा. |
| `l3_subsidy_refund_upi.title` | The Subsidy "Refund" Request | सब्सिडी "वापसी" की रिक्वेस्ट | सबसिडी "परताव्या"ची विनंती |
| `l3_subsidy_refund_upi.explanation` | You are told a pending gas subsidy is waiting and sent a UPI collect request or QR code to claim it. Approving a collect request or scanning a QR with your PIN sends money out of your account — it can never bring money in. | आपसे कहा जाता है कि गैस सब्सिडी बाक़ी है और उसे पाने के लिए UPI कलेक्ट रिक्वेस्ट या QR भेजा जाता है। कलेक्ट रिक्वेस्ट मंज़ूर करना या PIN डालकर QR स्कैन करना आपके खाते से पैसे भेजता है — इससे पैसे कभी आते नहीं। | तुम्हाला सांगितले जाते की गॅस सबसिडी बाकी आहे आणि ती मिळवण्यासाठी UPI कलेक्ट विनंती किंवा QR पाठवला जातो. कलेक्ट विनंती मंजूर करणे किंवा PIN टाकून QR स्कॅन करणे तुमच्या खात्यातून पैसे पाठवते — यातून पैसे कधीच येत नाहीत. |
| `l3_subsidy_refund_upi.example` | "Your ₹237 subsidy is pending. Approve this request with your UPI PIN to receive it." — approving it debits you instead. | "आपकी ₹237 सब्सिडी बाक़ी है। पाने के लिए इस रिक्वेस्ट को अपने UPI PIN से मंज़ूर करें।" — मंज़ूर करते ही पैसे कट जाते हैं। | "तुमची ₹237 सबसिडी बाकी आहे. मिळवण्यासाठी ही विनंती तुमच्या UPI PIN ने मंजूर करा." — मंजूर करताच पैसे कापले जातात. |
| `l3_subsidy_refund_upi.takeaway` | Receiving money never needs your UPI PIN. If it asks for the PIN, it is taking, not giving. | पैसे पाने के लिए UPI PIN कभी नहीं लगता। PIN माँगा जा रहा है, तो पैसे लिए जा रहे हैं, दिए नहीं। | पैसे मिळवण्यासाठी UPI PIN कधीही लागत नाही. PIN मागितला जात असेल, तर पैसे घेतले जात आहेत, दिले जात नाहीत. |

## Cards — test-room

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `key_1.title` | Check the Real Email Address |  |  |
| `key_1.explanation` | Scammers fake the display name. Always open and read the actual address behind it. |  |  |
| `key_1.example` | support@amaz0n-help.com looks official — the zero gives it away. |  |  |
| `key_1.takeaway` | Verify the address before you click. |  |  |
| `key_2.title` | Urgency Is a Red Flag |  |  |
| `key_2.explanation` | Scammers create fake deadlines so you act before you think it through. |  |  |
| `key_2.example` | "Your account will be locked in 10 minutes!" is designed to rush you. |  |  |
| `key_2.takeaway` | Slow down when a message pressures you to hurry. |  |  |
| `key_3.title` | Never Share Your OTP |  |  |
| `key_3.explanation` | A one-time password is proof it's really you — no bank or company ever needs to ask for it. |  |  |
| `key_3.example` | A caller claiming to be your bank asks you to "confirm" the OTP you just received. |  |  |
| `key_3.takeaway` | Never tell anyone your OTP, ever. |  |  |

## Cards — tutorial

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `tut_key_1.title` | Bots See in a Cone | बॉट शंकु में देखते हैं | बॉट शंकूमध्ये पाहतात |
| `tut_key_1.explanation` | Scam Bots only spot you inside their colored vision cone — everywhere else, you're invisible to them. | स्कैम बॉट आपको सिर्फ़ अपने रंगीन दृष्टि-शंकु के भीतर ही देख पाते हैं — बाक़ी हर जगह आप उनके लिए अदृश्य हैं। | स्कॅम बॉट तुम्हाला फक्त त्यांच्या रंगीत दृष्टी-शंकूतच पाहू शकतात — बाकी सर्वत्र तुम्ही त्यांना दिसत नाही. |
| `tut_key_1.example` | Time your movement to slip past while the cone points away from you. | जब शंकु दूसरी ओर हो, तभी निकलने के लिए अपनी चाल का समय चुनें। | शंकू दुसरीकडे वळलेला असतानाच पुढे सरकण्याची वेळ साधा. |
| `tut_key_1.takeaway` | Watch the cone, not just the bot. | सिर्फ़ बॉट नहीं, शंकु पर नज़र रखें। | फक्त बॉटकडे नाही, शंकूकडे लक्ष द्या. |
| `tut_key_2.title` | Traps Always Warn You First | जाल हमेशा पहले चेतावनी देते हैं | सापळे नेहमी आधी इशारा देतात |
| `tut_key_2.explanation` | Hazards blink or glow before they can hurt you — that warning is your cue to wait. | ख़तरे नुक़सान पहुँचाने से पहले चमकते या टिमटिमाते हैं — वही चेतावनी आपके रुकने का संकेत है। | धोके इजा करण्यापूर्वी चमकतात किंवा लुकलुकतात — तोच इशारा तुम्हाला थांबण्याची सूचना असतो. |
| `tut_key_2.example` | The firewall beam you just saw flashes before it becomes dangerous. | अभी आपने जो फ़ायरवॉल किरण देखी, वह ख़तरनाक होने से पहले चमकती है। | तुम्ही आत्ता पाहिलेला फायरवॉल किरण धोकादायक होण्यापूर्वी चमकतो. |
| `tut_key_2.takeaway` | Never walk into a hazard mid-warning. | चेतावनी चलते समय कभी ख़तरे में क़दम न रखें। | इशारा सुरू असताना कधीही धोक्यात पाऊल टाकू नका. |

## Questions — level1

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `q_l1_001.prompt` | Why do simple passwords like "123456" get cracked so fast? | "123456" जैसे आसान पासवर्ड इतनी जल्दी क्यों टूट जाते हैं? | "123456" सारखे सोपे पासवर्ड इतक्या लवकर का फुटतात? |
| `q_l1_001.option.a ✓` | Attackers try the most common passwords first | हमलावर सबसे आम पासवर्ड पहले आज़माते हैं | हल्लेखोर सर्वात सामान्य पासवर्ड आधी वापरून पाहतात |
| `q_l1_001.option.b` | They're too short to type | वे टाइप करने के लिए बहुत छोटे हैं | ते टाइप करण्यासाठी खूप छोटे आहेत |
| `q_l1_001.option.c` | They expire automatically | वे अपने आप समाप्त हो जाते हैं | ते आपोआप कालबाह्य होतात |
| `q_l1_001.option.d` | Websites block them on sight | वेबसाइटें उन्हें देखते ही रोक देती हैं | संकेतस्थळे ते दिसताच अडवतात |
| `q_l1_001.feedback.correct` | Right — common passwords are the first thing any attacker tries. | सही — आम पासवर्ड ही हर हमलावर की पहली कोशिश होते हैं। | बरोबर — सामान्य पासवर्ड हाच प्रत्येक हल्लेखोराचा पहिला प्रयत्न असतो. |
| `q_l1_001.feedback.wrong` | Attackers run lists of the most-used passwords first — simple ones fall in seconds. | हमलावर सबसे ज़्यादा इस्तेमाल होने वाले पासवर्डों की सूची पहले चलाते हैं — आसान पासवर्ड सेकंडों में गिर जाते हैं। | हल्लेखोर सर्वाधिक वापरल्या जाणाऱ्या पासवर्डच्या याद्या आधी चालवतात — सोपे पासवर्ड काही सेकंदांत पडतात. |
| `q_l1_002.prompt` | "password123" is safe because it mixes letters and numbers. | "password123" सुरक्षित है क्योंकि उसमें अक्षर और अंक दोनों हैं। | "password123" सुरक्षित आहे कारण त्यात अक्षरे आणि अंक दोन्ही आहेत. |
| `q_l1_002.option.true` | True | सही | बरोबर |
| `q_l1_002.option.false ✓` | False | ग़लत | चूक |
| `q_l1_002.feedback.correct` | Right — it's still one of the first guesses any attacker makes. | सही — यह अब भी हर हमलावर के पहले अनुमानों में से एक है। | बरोबर — तो अजूनही प्रत्येक हल्लेखोराच्या पहिल्या अंदाजांपैकी एक आहे. |
| `q_l1_002.feedback.wrong` | Mixing letters and numbers doesn't help if the whole password is still predictable. | अक्षर और अंक मिलाने से कोई फ़ायदा नहीं, अगर पूरा पासवर्ड फिर भी अनुमान लगाने लायक़ है। | अक्षरे आणि अंक मिसळून काही उपयोग नाही, जर संपूर्ण पासवर्ड तरीही ओळखण्याजोगा असेल. |
| `q_l1_003.prompt` | Which of these is the strongest password? | इनमें से सबसे मज़बूत पासवर्ड कौन सा है? | यांपैकी सर्वात मजबूत पासवर्ड कोणता? |
| `q_l1_003.option.a` | P@ssw0rd | P@ssw0rd | P@ssw0rd |
| `q_l1_003.option.b` | 123456 | 123456 | 123456 |
| `q_l1_003.option.c ✓` | Blue-Horse-Battery-42! | Blue-Horse-Battery-42! | Blue-Horse-Battery-42! |
| `q_l1_003.option.d` | qwerty12 | qwerty12 | qwerty12 |
| `q_l1_003.feedback.correct` | Right — length beats clever substitutions every time. | सही — लंबाई हर बार चालाक अक्षर-बदलावों से जीत जाती है। | बरोबर — लांबी प्रत्येक वेळी हुशार अक्षर-बदलांवर मात करते. |
| `q_l1_003.feedback.wrong` | A long string of unrelated words is far harder to crack than a short, clever-looking one. | असंबंधित शब्दों की लंबी शृंखला, छोटे और चालाक दिखने वाले पासवर्ड से कहीं कठिन होती है। | असंबंधित शब्दांची लांब मालिका, छोट्या आणि हुशार दिसणाऱ्या पासवर्डपेक्षा खूप कठीण असते. |
| `q_l1_004.prompt` | Spot the strongest of these three passwords. | इन तीनों में सबसे मज़बूत पासवर्ड पहचानें। | या तिघांपैकी सर्वात मजबूत पासवर्ड ओळखा. |
| `q_l1_004.option.a` | 123456 | 123456 | 123456 |
| `q_l1_004.option.b` | P@ssw0rd | P@ssw0rd | P@ssw0rd |
| `q_l1_004.option.c ✓` | Blue-Horse-Battery-42! | Blue-Horse-Battery-42! | Blue-Horse-Battery-42! |
| `q_l1_004.feedback.correct` | Right — length and unpredictability matter more than symbol tricks. | सही — लंबाई और अप्रत्याशितता, चिह्नों की चालाकी से ज़्यादा मायने रखती है। | बरोबर — लांबी आणि अनपेक्षितता, चिन्हांच्या चलाखीपेक्षा जास्त महत्त्वाची. |
| `q_l1_004.feedback.wrong` | The long passphrase is hardest to crack, even without obvious symbol substitutions. | लंबा पासफ़्रेज़ सबसे कठिन है, भले ही उसमें ज़ाहिर चिह्न-बदलाव न हों। | लांब पासफ्रेज सर्वात कठीण आहे, त्यात उघड चिन्ह-बदल नसले तरी. |
| `q_l1_005.prompt` | Your friend uses one password for email, banking, and shopping. What's the risk? | आपका दोस्त ईमेल, बैंकिंग और शॉपिंग के लिए एक ही पासवर्ड रखता है। ख़तरा क्या है? | तुमचा मित्र ईमेल, बँकिंग आणि शॉपिंगसाठी एकच पासवर्ड ठेवतो. धोका काय? |
| `q_l1_005.option.a ✓` | If one site leaks it, all their accounts are exposed | एक साइट से लीक हुआ तो उसके सारे खाते खुल जाएँगे | एका साइटवरून लीक झाल्यास त्याची सर्व खाती उघडतील |
| `q_l1_005.option.b` | Nothing — it's more convenient | कुछ नहीं — यह ज़्यादा सुविधाजनक है | काहीच नाही — हे अधिक सोयीचे आहे |
| `q_l1_005.option.c` | The password gets weaker over time | पासवर्ड समय के साथ कमज़ोर हो जाता है | पासवर्ड कालांतराने कमकुवत होतो |
| `q_l1_005.option.d` | Only the shopping site is at risk | सिर्फ़ शॉपिंग साइट ख़तरे में है | फक्त शॉपिंग साइट धोक्यात आहे |
| `q_l1_005.feedback.correct` | Right — one leak becomes access to everything. | सही — एक लीक सब कुछ तक पहुँच बन जाती है। | बरोबर — एक लीक म्हणजे सर्व काहीपर्यंत पोहोच. |
| `q_l1_005.feedback.wrong` | A leaked password from any one site gets tried on all your friend's other accounts. | किसी एक साइट से लीक हुआ पासवर्ड आपके दोस्त के बाक़ी सभी खातों पर आज़माया जाता है। | कोणत्याही एका साइटवरून लीक झालेला पासवर्ड तुमच्या मित्राच्या इतर सर्व खात्यांवर वापरून पाहिला जातो. |
| `q_l1_006.prompt` | Reusing the same password everywhere is fine as long as it's a strong password. | हर जगह एक ही पासवर्ड दोहराना ठीक है, बशर्ते वह मज़बूत हो। | सर्वत्र एकच पासवर्ड वापरणे ठीक आहे, तो मजबूत असेल तर. |
| `q_l1_006.option.true` | True | सही | बरोबर |
| `q_l1_006.option.false ✓` | False | ग़लत | चूक |
| `q_l1_006.feedback.correct` | Right — strength doesn't help once that one password leaks. | सही — एक बार वह पासवर्ड लीक हो जाए तो मज़बूती किसी काम की नहीं रहती। | बरोबर — तो पासवर्ड एकदा लीक झाला की मजबुती कामाची राहत नाही. |
| `q_l1_006.feedback.wrong` | Even a strong password becomes worthless everywhere once it leaks from one site. | एक साइट से लीक होते ही मज़बूत पासवर्ड भी हर जगह बेकार हो जाता है। | एका साइटवरून लीक होताच मजबूत पासवर्डही सर्वत्र निरुपयोगी होतो. |
| `q_l1_007.prompt` | What does 2FA add on top of your password? | 2FA आपके पासवर्ड के ऊपर क्या जोड़ता है? | 2FA तुमच्या पासवर्डवर काय जोडते? |
| `q_l1_007.option.a ✓` | A second proof, like a code sent to your phone | एक दूसरा प्रमाण, जैसे आपके फ़ोन पर भेजा गया कोड | दुसरा पुरावा, जसे तुमच्या फोनवर पाठवलेला कोड |
| `q_l1_007.option.b` | A shorter password requirement | छोटा पासवर्ड रखने की छूट | छोटा पासवर्ड ठेवण्याची मुभा |
| `q_l1_007.option.c` | Automatic password changes | अपने आप पासवर्ड बदलना | आपोआप पासवर्ड बदलणे |
| `q_l1_007.option.d` | A backup email address | एक बैकअप ईमेल पता | एक बॅकअप ईमेल पत्ता |
| `q_l1_007.feedback.correct` | Right — a stolen password alone isn't enough with 2FA on. | सही — 2FA चालू हो तो अकेला चोरी हुआ पासवर्ड काफ़ी नहीं। | बरोबर — 2FA सुरू असेल तर एकटा चोरलेला पासवर्ड पुरेसा नाही. |
| `q_l1_007.feedback.wrong` | 2FA requires a second proof of identity beyond just the password. | 2FA पासवर्ड के अलावा पहचान का एक दूसरा प्रमाण माँगता है। | 2FA पासवर्डशिवाय ओळखीचा दुसरा पुरावा मागते. |
| `q_l1_008.prompt` | With 2FA turned on, a stolen password alone is enough to log in. | 2FA चालू होने पर भी अकेला चोरी हुआ पासवर्ड लॉग-इन के लिए काफ़ी है। | 2FA सुरू असतानाही एकटा चोरलेला पासवर्ड लॉग-इनसाठी पुरेसा आहे. |
| `q_l1_008.option.true` | True | सही | बरोबर |
| `q_l1_008.option.false ✓` | False | ग़लत | चूक |
| `q_l1_008.feedback.correct` | Right — the attacker also needs your second factor. | सही — हमलावर को आपका दूसरा प्रमाण भी चाहिए होगा। | बरोबर — हल्लेखोराला तुमचा दुसरा पुरावाही लागेल. |
| `q_l1_008.feedback.wrong` | That's the whole point of 2FA — the password alone shouldn't be enough. | 2FA का पूरा मक़सद यही है — अकेला पासवर्ड काफ़ी नहीं होना चाहिए। | 2FA चा संपूर्ण हेतू हाच आहे — एकटा पासवर्ड पुरेसा असू नये. |
| `q_l1_009.prompt` | What's the main benefit of a password manager? | पासवर्ड मैनेजर का मुख्य फ़ायदा क्या है? | पासवर्ड मॅनेजरचा मुख्य फायदा काय? |
| `q_l1_009.option.a ✓` | A unique strong password per site, one master password to remember | हर साइट के लिए अलग मज़बूत पासवर्ड, याद रखने को सिर्फ़ एक मास्टर पासवर्ड | प्रत्येक साइटसाठी वेगळा मजबूत पासवर्ड, लक्षात ठेवायला फक्त एक मास्टर पासवर्ड |
| `q_l1_009.option.b` | It shares your passwords with friends | यह आपके पासवर्ड दोस्तों के साथ साझा करता है | तो तुमचे पासवर्ड मित्रांसोबत सामायिक करतो |
| `q_l1_009.option.c` | It removes the need for any password | यह पासवर्ड की ज़रूरत ही ख़त्म कर देता है | तो पासवर्डची गरजच संपवतो |
| `q_l1_009.option.d` | It only works on one device | यह सिर्फ़ एक ही डिवाइस पर चलता है | तो फक्त एकाच उपकरणावर चालतो |
| `q_l1_009.feedback.correct` | Right — unique passwords everywhere, without the memory burden. | सही — हर जगह अलग पासवर्ड, वह भी याद रखने के बोझ के बिना। | बरोबर — सर्वत्र वेगळा पासवर्ड, तेही लक्षात ठेवण्याच्या ओझ्याशिवाय. |
| `q_l1_009.feedback.wrong` | It generates and remembers a different strong password per site for you. | यह आपके लिए हर साइट का अलग मज़बूत पासवर्ड बनाता और याद रखता है। | तो तुमच्यासाठी प्रत्येक साइटचा वेगळा मजबूत पासवर्ड तयार करतो आणि लक्षात ठेवतो. |
| `q_l1_010.prompt` | It's fine to stay logged in on a shared computer if you trust the other users. | साझा कंप्यूटर पर लॉग-इन रहना ठीक है, अगर आप बाक़ी इस्तेमाल करने वालों पर भरोसा करते हों। | सामायिक संगणकावर लॉग-इन राहणे ठीक आहे, इतर वापरकर्त्यांवर विश्वास असेल तर. |
| `q_l1_010.option.true` | True | सही | बरोबर |
| `q_l1_010.option.false ✓` | False | ग़लत | चूक |
| `q_l1_010.feedback.correct` | Right — always log out fully on any device that isn't yours. | सही — जो डिवाइस आपका नहीं, उस पर हमेशा पूरी तरह लॉग-आउट करें। | बरोबर — जे उपकरण तुमचे नाही, त्यावर नेहमी पूर्णपणे लॉग-आउट करा. |
| `q_l1_010.feedback.wrong` | Trust isn't the issue — anyone who later uses that device can open your account. | बात भरोसे की नहीं है — बाद में उस डिवाइस का इस्तेमाल करने वाला कोई भी आपका खाता खोल सकता है। | मुद्दा विश्वासाचा नाही — नंतर ते उपकरण वापरणारा कोणीही तुमचे खाते उघडू शकतो. |
| `q_l1_011.prompt` | What should you do before leaving a shared or public computer? | साझा या सार्वजनिक कंप्यूटर छोड़ने से पहले क्या करना चाहिए? | सामायिक किंवा सार्वजनिक संगणक सोडण्यापूर्वी काय करावे? |
| `q_l1_011.option.a ✓` | Log out completely | पूरी तरह लॉग-आउट करें | पूर्णपणे लॉग-आउट करा |
| `q_l1_011.option.b` | Just close the browser tab | बस ब्राउज़र टैब बंद कर दें | फक्त ब्राउझर टॅब बंद करा |
| `q_l1_011.option.c` | Lower the screen brightness | स्क्रीन की चमक कम कर दें | स्क्रीनचा उजेड कमी करा |
| `q_l1_011.option.d` | Nothing — it resets itself | कुछ नहीं — यह अपने आप रीसेट हो जाता है | काहीच नाही — तो आपोआप रीसेट होतो |
| `q_l1_011.feedback.correct` | Right — closing a tab isn't the same as logging out. | सही — टैब बंद करना लॉग-आउट करने जैसा नहीं है। | बरोबर — टॅब बंद करणे म्हणजे लॉग-आउट करणे नव्हे. |
| `q_l1_011.feedback.wrong` | Closing the tab often leaves you signed in. Always log out fully. | टैब बंद करने पर अक्सर आप लॉग-इन ही रहते हैं। हमेशा पूरी तरह लॉग-आउट करें। | टॅब बंद केल्यावर अनेकदा तुम्ही लॉग-इनच राहता. नेहमी पूर्णपणे लॉग-आउट करा. |
| `q_l1_012.prompt` | Where do attackers get lists of common passwords to try? | हमलावरों को आज़माने के लिए आम पासवर्डों की सूचियाँ कहाँ से मिलती हैं? | हल्लेखोरांना वापरून पाहण्यासाठी सामान्य पासवर्डच्या याद्या कुठून मिळतात? |
| `q_l1_012.option.a ✓` | Leaked password databases from other breaches | पिछली सेंधों से लीक हुए पासवर्ड डेटाबेस से | आधीच्या घुसखोरींतून लीक झालेल्या पासवर्ड डेटाबेसमधून |
| `q_l1_012.option.b` | They guess randomly, one at a time | वे एक-एक करके अंदाज़ा लगाते हैं | ते एक-एक करून अंदाज लावतात |
| `q_l1_012.option.c` | Password managers publish them | पासवर्ड मैनेजर उन्हें प्रकाशित करते हैं | पासवर्ड मॅनेजर त्या प्रसिद्ध करतात |
| `q_l1_012.option.d` | Banks share them with each other | बैंक आपस में साझा करते हैं | बँका आपसात सामायिक करतात |
| `q_l1_012.feedback.correct` | Right — old breaches feed the lists attackers try first. | सही — पुरानी सेंधें ही वे सूचियाँ बनाती हैं जो हमलावर पहले आज़माते हैं। | बरोबर — जुन्या घुसखोऱ्याच त्या याद्या तयार करतात ज्या हल्लेखोर आधी वापरतात. |
| `q_l1_012.feedback.wrong` | Every major breach adds millions of real passwords to lists attackers reuse. | हर बड़ी सेंध हमलावरों की सूचियों में लाखों असली पासवर्ड और जोड़ देती है। | प्रत्येक मोठी घुसखोरी हल्लेखोरांच्या याद्यांत लाखो खरे पासवर्ड जोडते. |
| `q_l1_013.prompt` | You get a login code by SMS that you didn't request. What does this most likely mean? | आपने माँगा नहीं, फिर भी SMS पर लॉग-इन कोड आ गया। इसका सबसे संभावित मतलब क्या है? | तुम्ही मागितला नाही, तरीही SMS वर लॉग-इन कोड आला. याचा सर्वात संभाव्य अर्थ काय? |
| `q_l1_013.option.a ✓` | Someone has your password and is trying to log in | किसी के पास आपका पासवर्ड है और वह लॉग-इन करने की कोशिश कर रहा है | कोणाकडे तरी तुमचा पासवर्ड आहे आणि तो लॉग-इन करण्याचा प्रयत्न करत आहे |
| `q_l1_013.option.b` | Your phone has a software bug | आपके फ़ोन में कोई सॉफ़्टवेयर ख़राबी है | तुमच्या फोनमध्ये सॉफ्टवेअरची अडचण आहे |
| `q_l1_013.option.c` | It's a routine security check | यह एक सामान्य सुरक्षा जाँच है | ही नेहमीची सुरक्षा तपासणी आहे |
| `q_l1_013.option.d` | Nothing — codes arrive randomly sometimes | कुछ नहीं — कोड कभी-कभी अपने आप आ जाते हैं | काहीच नाही — कोड कधीकधी आपोआप येतात |
| `q_l1_013.feedback.correct` | Right — an unrequested code means someone else has your password. | सही — बिना माँगे आया कोड मतलब किसी और के पास आपका पासवर्ड है। | बरोबर — न मागता आलेला कोड म्हणजे दुसऱ्या कोणाकडे तरी तुमचा पासवर्ड आहे. |
| `q_l1_013.feedback.wrong` | An unexpected code is a strong sign someone has your password and is trying to get in. | अप्रत्याशित कोड इस बात का पक्का संकेत है कि किसी के पास आपका पासवर्ड है और वह अंदर घुसने की कोशिश कर रहा है। | अनपेक्षित कोड हा दुसऱ्या कोणाकडे तुमचा पासवर्ड असून तो आत शिरण्याचा प्रयत्न करत असल्याचा ठोस संकेत आहे. |

## Questions — level2

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `q_l2_001.prompt` | Which sender address is most likely genuine? | इनमें से कौन सा भेजने वाले का पता सबसे अधिक असली लगता है? | यांपैकी कोणता पाठवणाऱ्याचा पत्ता सर्वाधिक खरा वाटतो? |
| `q_l2_001.option.a` | support@amaz0n-help.com | support@amaz0n-help.com | support@amaz0n-help.com |
| `q_l2_001.option.b` | care@amazon-refunds.co | care@amazon-refunds.co | care@amazon-refunds.co |
| `q_l2_001.option.c ✓` | no-reply@amazon.in | no-reply@amazon.in | no-reply@amazon.in |
| `q_l2_001.option.d` | amazon@gift-winner.net | amazon@gift-winner.net | amazon@gift-winner.net |
| `q_l2_001.feedback.correct` | Right — official domain, nothing bolted on. | सही — आधिकारिक डोमेन, उसके साथ कुछ भी जोड़ा नहीं गया। | बरोबर — अधिकृत डोमेन, त्यासोबत काहीही जोडलेले नाही. |
| `q_l2_001.feedback.wrong` | Lookalike domains add words or swap letters. The official domain stands alone. | हूबहू दिखने वाले डोमेन शब्द जोड़ते या अक्षर बदलते हैं। आधिकारिक डोमेन अकेला ही खड़ा रहता है। | हुबेहूब दिसणारे डोमेन शब्द जोडतात किंवा अक्षरे बदलतात. अधिकृत डोमेन एकटेच उभे राहते. |
| `q_l2_002.prompt` | A display name that looks correct proves the email is genuine. | दिखने वाला नाम सही हो, तो इससे ईमेल असली साबित हो जाता है। | दिसणारे नाव बरोबर असेल, तर त्यावरून ईमेल खरा ठरतो. |
| `q_l2_002.option.true` | True | सही | बरोबर |
| `q_l2_002.option.false ✓` | False | ग़लत | चूक |
| `q_l2_002.feedback.correct` | Right — the display name is easy to fake. | सही — दिखने वाला नाम नक़ली बनाना बेहद आसान है। | बरोबर — दिसणारे नाव बनावट करणे अत्यंत सोपे आहे. |
| `q_l2_002.feedback.wrong` | Display names can say anything. Always check the actual address. | दिखने वाले नाम में कुछ भी लिखा जा सकता है। असली पता हमेशा जाँचें। | दिसणाऱ्या नावात काहीही लिहिता येते. खरा पत्ता नेहमी तपासा. |
| `q_l2_003.prompt` | How can you check a link's real destination before tapping it? | टैप करने से पहले किसी लिंक का असली ठिकाना कैसे जाँचें? | टॅप करण्यापूर्वी एखाद्या लिंकचे खरे ठिकाण कसे तपासाल? |
| `q_l2_003.option.a ✓` | Hover over it (or long-press on mobile) | उस पर कर्सर रखें (या मोबाइल पर देर तक दबाएँ) | त्यावर कर्सर ठेवा (किंवा मोबाइलवर दाबून धरा) |
| `q_l2_003.option.b` | Tap it and see what happens | टैप करके देखें कि क्या होता है | टॅप करून काय होते ते पहा |
| `q_l2_003.option.c` | Check the sender's profile picture | भेजने वाले की प्रोफ़ाइल तस्वीर देखें | पाठवणाऱ्याचे प्रोफाइल चित्र पहा |
| `q_l2_003.option.d` | Read the button color | बटन का रंग देखें | बटणाचा रंग पहा |
| `q_l2_003.feedback.correct` | Right — that preview shows the real address before you commit. | सही — वह झलक खोलने से पहले ही असली पता दिखा देती है। | बरोबर — ती झलक उघडण्यापूर्वीच खरा पत्ता दाखवते. |
| `q_l2_003.feedback.wrong` | Hovering or long-pressing reveals the actual URL without opening it. | कर्सर रखने या देर तक दबाने से लिंक खोले बिना असली URL दिख जाता है। | कर्सर ठेवल्याने किंवा दाबून धरल्याने लिंक न उघडता खरा URL दिसतो. |
| `q_l2_004.prompt` | A button labeled "Track Package" always links to what it says. | "Track Package" लिखा बटन हमेशा वहीं ले जाता है जो उस पर लिखा है। | "Track Package" लिहिलेले बटण नेहमी तिथेच नेते जे त्यावर लिहिले आहे. |
| `q_l2_004.option.true` | True | सही | बरोबर |
| `q_l2_004.option.false ✓` | False | ग़लत | चूक |
| `q_l2_004.feedback.correct` | Right — the label means nothing; the underlying link is what matters. | सही — लिखावट का कोई मतलब नहीं; असली बात पीछे छिपे लिंक की है। | बरोबर — मजकुराला काही अर्थ नाही; खरी गोष्ट मागे लपलेल्या लिंकची आहे. |
| `q_l2_004.feedback.wrong` | Link text can say anything. Preview the real destination first. | लिंक पर कुछ भी लिखा जा सकता है। पहले असली ठिकाना देख लें। | लिंकवर काहीही लिहिता येते. आधी खरे ठिकाण पाहून घ्या. |
| `q_l2_005.prompt` | A text says your account locks in 10 minutes unless you click a link now. What do you do? | एक मैसेज कहता है कि अभी लिंक नहीं दबाया तो 10 मिनट में आपका खाता बंद हो जाएगा। आप क्या करेंगे? | एक मेसेज सांगतो की आत्ता लिंक दाबली नाही तर 10 मिनिटांत तुमचे खाते बंद होईल. तुम्ही काय कराल? |
| `q_l2_005.option.a` | Click immediately to avoid losing access | पहुँच न खोने के लिए तुरंत दबा दें | प्रवेश गमावू नये म्हणून लगेच दाबा |
| `q_l2_005.option.b ✓` | Pause, and check the account directly through the official app or site | रुकें, और आधिकारिक ऐप या साइट से सीधे खाता जाँचें | थांबा, आणि अधिकृत ॲप किंवा साइटवरून थेट खाते तपासा |
| `q_l2_005.option.c` | Reply asking them to confirm it's real | जवाब देकर पूछें कि यह असली है या नहीं | उत्तर देऊन हे खरे आहे का विचारा |
| `q_l2_005.option.d` | Forward it to a friend for a second opinion | दूसरी राय के लिए किसी दोस्त को भेज दें | दुसऱ्या मताासाठी एखाद्या मित्राला पाठवा |
| `q_l2_005.feedback.correct` | Right — verifying independently defuses manufactured urgency. | सही — ख़ुद जाकर जाँचने से बनावटी जल्दबाज़ी बेअसर हो जाती है। | बरोबर — स्वतः जाऊन तपासल्याने बनावट घाई निष्प्रभ होते. |
| `q_l2_005.feedback.wrong` | Urgency wants you to skip verification. Go to the official app or site instead. | जल्दबाज़ी चाहती है कि आप जाँच छोड़ दें। इसके बजाय आधिकारिक ऐप या साइट पर जाएँ। | घाईला हवे असते की तुम्ही तपासणी सोडावी. त्याऐवजी अधिकृत ॲप किंवा साइटवर जा. |
| `q_l2_006.prompt` | Legitimate companies often threaten to lock your account within minutes. | असली कंपनियाँ अक्सर मिनटों में खाता बंद करने की धमकी देती हैं। | खऱ्या कंपन्या अनेकदा काही मिनिटांत खाते बंद करण्याची धमकी देतात. |
| `q_l2_006.option.true` | True | सही | बरोबर |
| `q_l2_006.option.false ✓` | False | ग़लत | चूक |
| `q_l2_006.feedback.correct` | Right — that pressure is a scam hallmark. | सही — यह दबाव ठगी की पहचान है। | बरोबर — हा दबाव फसवणुकीची ओळख आहे. |
| `q_l2_006.feedback.wrong` | Real companies rarely use minute-by-minute countdowns. | असली कंपनियाँ मिनट-दर-मिनट की उल्टी गिनती शायद ही कभी इस्तेमाल करती हैं। | खऱ्या कंपन्या मिनिटा-मिनिटाची उलटगणती क्वचितच वापरतात. |
| `q_l2_007.prompt` | Which of these domains is the fake lookalike? | इनमें से कौन सा डोमेन नक़ली हमशक्ल है? | यांपैकी कोणते डोमेन बनावट हुबेहूब आहे? |
| `q_l2_007.option.a` | amazon.in | amazon.in | amazon.in |
| `q_l2_007.option.b ✓` | amaz0n-support.co | amaz0n-support.co | amaz0n-support.co |
| `q_l2_007.option.c` | amazon.com | amazon.com | amazon.com |
| `q_l2_007.feedback.correct` | Right — the zero and the extra word both give it away. | सही — शून्य और जोड़ा गया अतिरिक्त शब्द, दोनों ही इसकी पोल खोल देते हैं। | बरोबर — शून्य आणि जोडलेला अतिरिक्त शब्द, दोन्हीही याचे बिंग फोडतात. |
| `q_l2_007.feedback.wrong` | Look for swapped letters (0 for o) and unnecessary extra words. | बदले हुए अक्षर (o की जगह 0) और बिना ज़रूरत जोड़े गए शब्द देखें। | बदललेली अक्षरे (o च्या जागी 0) आणि विनाकारण जोडलेले शब्द पहा. |
| `q_l2_008.prompt` | What's a common trick used in lookalike domains? | हमशक्ल डोमेन में आम तौर पर कौन सी चाल इस्तेमाल होती है? | हुबेहूब डोमेनमध्ये सर्वसाधारणपणे कोणती खेळी वापरली जाते? |
| `q_l2_008.option.a ✓` | Swapping a letter for a similar-looking number | किसी अक्षर की जगह उससे मिलता-जुलता अंक रख देना | एखाद्या अक्षराच्या जागी त्यासारखा दिसणारा अंक ठेवणे |
| `q_l2_008.option.b` | Using a shorter domain name | छोटा डोमेन नाम इस्तेमाल करना | छोटे डोमेन नाव वापरणे |
| `q_l2_008.option.c` | Registering the exact same domain twice | बिल्कुल वही डोमेन दो बार पंजीकृत करना | अगदी तेच डोमेन दोनदा नोंदवणे |
| `q_l2_008.option.d` | Using all capital letters | सारे अक्षर बड़े रखना | सर्व अक्षरे मोठी ठेवणे |
| `q_l2_008.feedback.correct` | Right — like a 0 for an o, or an extra hyphenated word. | सही — जैसे o की जगह 0, या हाइफ़न लगाकर जोड़ा गया अतिरिक्त शब्द। | बरोबर — जसे o च्या जागी 0, किंवा हायफनसह जोडलेला अतिरिक्त शब्द. |
| `q_l2_008.feedback.wrong` | Lookalikes swap similar characters or bolt on extra words to seem official. | हमशक्ल डोमेन मिलते-जुलते अक्षर बदलते हैं या आधिकारिक दिखने के लिए अतिरिक्त शब्द जोड़ते हैं। | हुबेहूब डोमेन सारखी दिसणारी अक्षरे बदलतात किंवा अधिकृत दिसण्यासाठी अतिरिक्त शब्द जोडतात. |
| `q_l2_009.prompt` | It's safe to open any attachment as long as the email looks professional. | ईमेल पेशेवर दिखे तो कोई भी अटैचमेंट खोलना सुरक्षित है। | ईमेल व्यावसायिक दिसत असेल तर कोणतेही जोडपत्र उघडणे सुरक्षित आहे. |
| `q_l2_009.option.true` | True | सही | बरोबर |
| `q_l2_009.option.false ✓` | False | ग़लत | चूक |
| `q_l2_009.feedback.correct` | Right — appearance says nothing about what's actually in the file. | सही — दिखावट से फ़ाइल के अंदर क्या है, इसका कोई पता नहीं चलता। | बरोबर — दिसण्यावरून फाइलमध्ये काय आहे हे कळत नाही. |
| `q_l2_009.feedback.wrong` | A polished-looking email can still carry a malicious attachment. | चमकदार दिखने वाला ईमेल भी नुक़सानदेह अटैचमेंट ला सकता है। | झकपक दिसणारा ईमेलही हानिकारक जोडपत्र आणू शकतो. |
| `q_l2_010.prompt` | You receive an unexpected "Invoice_2847.exe" from an unknown sender. What should you do? | किसी अनजान भेजने वाले से बिना उम्मीद के "Invoice_2847.exe" आ जाता है। आपको क्या करना चाहिए? | एखाद्या अनोळखी पाठवणाऱ्याकडून अनपेक्षितपणे "Invoice_2847.exe" येते. तुम्ही काय करावे? |
| `q_l2_010.option.a` | Open it to check what it's for | खोलकर देखें कि यह किस बारे में है | उघडून ते कशाबद्दल आहे ते पहा |
| `q_l2_010.option.b ✓` | Don't open it — delete or report it | न खोलें — मिटा दें या शिकायत करें | उघडू नका — हटवा किंवा तक्रार करा |
| `q_l2_010.option.c` | Forward it to see if others got it too | दूसरों को भेजकर देखें कि उन्हें भी मिला या नहीं | इतरांना पाठवून त्यांनाही मिळाले का ते पहा |
| `q_l2_010.option.d` | Rename the file first, then open it | पहले फ़ाइल का नाम बदलें, फिर खोलें | आधी फाइलचे नाव बदला, मग उघडा |
| `q_l2_010.feedback.correct` | Right — unexpected executable attachments are a classic malware delivery method. | सही — बिना उम्मीद आई चलने वाली फ़ाइल मैलवेयर पहुँचाने का जाना-पहचाना तरीक़ा है। | बरोबर — अनपेक्षितपणे आलेली चालणारी फाइल हा मालवेअर पोहोचवण्याचा ओळखीचा मार्ग आहे. |
| `q_l2_010.feedback.wrong` | An unexpected .exe "invoice" is never legitimate — don't open it. | बिना उम्मीद आई .exe "बिल" कभी असली नहीं होती — उसे न खोलें। | अनपेक्षितपणे आलेले .exe "बिल" कधीही खरे नसते — ते उघडू नका. |
| `q_l2_011.prompt` | Your bank sends a text asking you to "confirm your password below." What is this? | आपका बैंक मैसेज भेजकर कहता है कि "नीचे अपना पासवर्ड डालकर पुष्टि करें।" यह क्या है? | तुमची बँक मेसेज पाठवून सांगते की "खाली तुमचा पासवर्ड टाकून खात्री करा." हे काय आहे? |
| `q_l2_011.option.a` | A routine security check | एक सामान्य सुरक्षा जाँच | एक नेहमीची सुरक्षा तपासणी |
| `q_l2_011.option.b ✓` | Always a scam | हमेशा एक ठगी | नेहमीच एक फसवणूक |
| `q_l2_011.option.c` | Normal if the text looks official | अगर मैसेज आधिकारिक दिखे तो सामान्य है | मेसेज अधिकृत दिसत असेल तर नेहमीचे आहे |
| `q_l2_011.option.d` | Safe if you reply in the same thread | उसी बातचीत में जवाब दें तो सुरक्षित है | त्याच संभाषणात उत्तर दिल्यास सुरक्षित आहे |
| `q_l2_011.feedback.correct` | Right — no bank ever asks for your password by text. | सही — कोई भी बैंक मैसेज से आपका पासवर्ड कभी नहीं माँगता। | बरोबर — कोणतीही बँक मेसेजने तुमचा पासवर्ड कधीही मागत नाही. |
| `q_l2_011.feedback.wrong` | Legitimate banks never request your password or OTP through SMS or email. | असली बैंक SMS या ईमेल से आपका पासवर्ड या OTP कभी नहीं माँगते। | खऱ्या बँका SMS किंवा ईमेलने तुमचा पासवर्ड किंवा OTP कधीही मागत नाहीत. |
| `q_l2_012.prompt` | It's normal for a company to email you asking you to reply with your password. | किसी कंपनी का ईमेल भेजकर आपसे पासवर्ड लिखकर जवाब देने को कहना सामान्य बात है। | एखाद्या कंपनीने ईमेल पाठवून तुम्हाला पासवर्ड लिहून उत्तर द्यायला सांगणे ही नेहमीची गोष्ट आहे. |
| `q_l2_012.option.true` | True | सही | बरोबर |
| `q_l2_012.option.false ✓` | False | ग़लत | चूक |
| `q_l2_012.feedback.correct` | Right — that request itself is the red flag. | सही — वह माँग ही अपने आप में ख़तरे का संकेत है। | बरोबर — ती मागणीच स्वतःच धोक्याचा इशारा आहे. |
| `q_l2_012.feedback.wrong` | No legitimate company ever asks you to send your password by email. | कोई भी असली कंपनी आपसे ईमेल पर पासवर्ड भेजने को कभी नहीं कहती। | कोणतीही खरी कंपनी तुम्हाला ईमेलवर पासवर्ड पाठवायला कधीही सांगत नाही. |
| `q_l2_013.prompt` | What should you do after spotting a phishing message? | फ़िशिंग संदेश पहचानने के बाद आपको क्या करना चाहिए? | फिशिंग संदेश ओळखल्यानंतर तुम्ही काय करावे? |
| `q_l2_013.option.a ✓` | Report it, then delete it | शिकायत करें, फिर उसे मिटा दें | तक्रार करा, मग तो हटवा |
| `q_l2_013.option.b` | Ignore it and leave it in your inbox | अनदेखा कर इनबॉक्स में ही छोड़ दें | दुर्लक्ष करून इनबॉक्समध्येच ठेवा |
| `q_l2_013.option.c` | Reply telling them to stop | जवाब देकर उन्हें रुकने को कहें | उत्तर देऊन त्यांना थांबायला सांगा |
| `q_l2_013.option.d` | Forward it to friends as a joke | मज़ाक़ में दोस्तों को भेज दें | गंमत म्हणून मित्रांना पाठवा |
| `q_l2_013.feedback.correct` | Right — reporting helps flag it for others too. | सही — शिकायत करने से दूसरों के लिए भी वह चिह्नित हो जाता है। | बरोबर — तक्रार केल्याने तो इतरांसाठीही चिन्हांकित होतो. |
| `q_l2_013.feedback.wrong` | Most email apps have a one-tap report option — use it, then delete. | ज़्यादातर ईमेल ऐप में एक टैप का रिपोर्ट विकल्प होता है — उसे इस्तेमाल करें, फिर मिटा दें। | बहुतेक ईमेल ॲपमध्ये एका टॅपचा तक्रार पर्याय असतो — तो वापरा, मग हटवा. |
| `q_l2_014.prompt` | Which helpline number handles cybercrime reports in India? | भारत में साइबर अपराध की शिकायत कौन सा हेल्पलाइन नंबर देखता है? | भारतात सायबर गुन्ह्यांच्या तक्रारी कोणता हेल्पलाइन क्रमांक पाहतो? |
| `q_l2_014.option.a ✓` | 1930 | 1930 | 1930 |
| `q_l2_014.option.b` | 100 | 100 | 100 |
| `q_l2_014.option.c` | 1800 | 1800 | 1800 |
| `q_l2_014.option.d` | 112 only | सिर्फ़ 112 | फक्त 112 |
| `q_l2_014.feedback.correct` | Right — 1930 is India's national cybercrime helpline. | सही — 1930 भारत की राष्ट्रीय साइबर अपराध हेल्पलाइन है। | बरोबर — 1930 ही भारताची राष्ट्रीय सायबर गुन्हे हेल्पलाइन आहे. |
| `q_l2_014.feedback.wrong` | 1930 is the dedicated cybercrime helpline — worth saving in your contacts. | 1930 समर्पित साइबर अपराध हेल्पलाइन है — इसे अपने संपर्कों में सहेज लेना बेहतर है। | 1930 ही समर्पित सायबर गुन्हे हेल्पलाइन आहे — ती तुमच्या संपर्कांत जतन करणे उत्तम. |
| `q_l2_015.prompt` | An email from "Amazon Support" asks you to verify your account at amaz0n-verify.co. What's wrong here? | "Amazon Support" से आया ईमेल कहता है कि amaz0n-verify.co पर जाकर अपना खाता सत्यापित करें। यहाँ ग़लती क्या है? | "Amazon Support" कडून आलेला ईमेल सांगतो की amaz0n-verify.co वर जाऊन तुमचे खाते पडताळा. इथे चूक काय आहे? |
| `q_l2_015.option.a` | Nothing — the display name matches Amazon | कुछ नहीं — दिखने वाला नाम Amazon से मेल खाता है | काहीच नाही — दिसणारे नाव Amazon शी जुळते |
| `q_l2_015.option.b ✓` | The domain is a lookalike, not the real amazon.in/.com | डोमेन हमशक्ल है, असली amazon.in/.com नहीं | डोमेन हुबेहूब आहे, खरे amazon.in/.com नाही |
| `q_l2_015.option.c` | Amazon emails are always safe | Amazon के ईमेल हमेशा सुरक्षित होते हैं | Amazon चे ईमेल नेहमीच सुरक्षित असतात |
| `q_l2_015.option.d` | It's fine as long as it asks nicely | विनम्रता से माँगे तो ठीक है | नम्रपणे मागितले तर ठीक आहे |
| `q_l2_015.feedback.correct` | Right — a matching display name means nothing if the domain is fake. | सही — डोमेन नक़ली हो तो दिखने वाले नाम का मेल खाना बेमानी है। | बरोबर — डोमेन बनावट असेल तर दिसणारे नाव जुळण्याला काही अर्थ नाही. |
| `q_l2_015.feedback.wrong` | Combine both checks: the display name lied, and the domain is a lookalike. | दोनों जाँचें साथ लगाएँ: दिखने वाले नाम ने झूठ बोला, और डोमेन हमशक्ल है। | दोन्ही तपासण्या एकत्र लावा: दिसणाऱ्या नावाने खोटे सांगितले, आणि डोमेन हुबेहूब आहे. |

## Questions — level3

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `q_l3_001.prompt` | An SMS says your LPG connection will be deactivated tonight unless you complete KYC through a link. What should you do? | एक SMS कहता है कि लिंक से KYC पूरी नहीं की तो आज रात आपका LPG कनेक्शन बंद हो जाएगा। आपको क्या करना चाहिए? | एक SMS सांगतो की लिंकवरून KYC पूर्ण केली नाही तर आज रात्री तुमची LPG जोडणी बंद होईल. तुम्ही काय करावे? |
| `q_l3_001.option.a ✓` | Contact your distributor or use the official app instead | इसके बजाय अपने वितरक से संपर्क करें या आधिकारिक ऐप इस्तेमाल करें | त्याऐवजी तुमच्या वितरकाशी संपर्क साधा किंवा अधिकृत ॲप वापरा |
| `q_l3_001.option.b` | Open the link quickly before the deadline | समय-सीमा से पहले जल्दी से लिंक खोलें | मुदतीपूर्वी पटकन लिंक उघडा |
| `q_l3_001.option.c` | Reply to the SMS asking if it is genuine | SMS का जवाब देकर पूछें कि यह असली है या नहीं | SMS ला उत्तर देऊन तो खरा आहे का विचारा |
| `q_l3_001.option.d` | Forward it to family so they can complete theirs too | इसे परिवार को भेजें ताकि वे भी अपनी KYC पूरी कर लें | तो कुटुंबाला पाठवा जेणेकरून तेही त्यांची KYC पूर्ण करतील |
| `q_l3_001.feedback.correct` | Right — eKYC is real, but it happens at the distributor or in the official app, never through a link sent to you. | सही — eKYC असली है, पर वह वितरक के पास या आधिकारिक ऐप में होती है, आपको भेजे गए लिंक से कभी नहीं। | बरोबर — eKYC खरी आहे, पण ती वितरकाकडे किंवा अधिकृत ॲपमध्ये होते, तुम्हाला पाठवलेल्या लिंकवरून कधीही नाही. |
| `q_l3_001.feedback.wrong` | The deadline is the pressure. Real eKYC is done at your distributor or in the official app, not through a texted link. | समय-सीमा ही दबाव है। असली eKYC आपके वितरक के पास या आधिकारिक ऐप में होती है, भेजे गए लिंक से नहीं। | मुदत हाच दबाव आहे. खरी eKYC तुमच्या वितरकाकडे किंवा अधिकृत ॲपमध्ये होते, पाठवलेल्या लिंकवरून नाही. |
| `q_l3_002.prompt` | Because gas companies genuinely require eKYC, any message asking you to complete it must be genuine. | चूँकि गैस कंपनियाँ सचमुच eKYC माँगती हैं, इसलिए eKYC पूरी करने को कहने वाला हर संदेश असली ही होगा। | गॅस कंपन्या खरोखर eKYC मागतात, म्हणून eKYC पूर्ण करायला सांगणारा प्रत्येक संदेश खराच असणार. |
| `q_l3_002.option.true` | True | सही | बरोबर |
| `q_l3_002.option.false ✓` | False | ग़लत | चूक |
| `q_l3_002.feedback.correct` | Exactly — scammers hide behind the real requirement. The requirement being real says nothing about the message. | बिल्कुल — ठग असली नियम की ही आड़ लेते हैं। नियम का सच्चा होना संदेश के बारे में कुछ नहीं बताता। | अगदी बरोबर — फसवणूक करणारे खऱ्या नियमाचाच आडोसा घेतात. नियम खरा असणे संदेशाबद्दल काहीच सांगत नाही. |
| `q_l3_002.feedback.wrong` | A real rule is exactly what makes the fake message believable. Verify through the distributor, not the message. | असली नियम ही नक़ली संदेश को भरोसेमंद बनाता है। संदेश से नहीं, वितरक से पुष्टि करें। | खरा नियमच बनावट संदेशाला विश्वासार्ह बनवतो. संदेशावरून नाही, वितरकाकडून खात्री करा. |
| `q_l3_003.prompt` | A KYC page asks for your Aadhaar number, bank account and an OTP, all on one screen. What is the strongest warning sign? | एक KYC पेज एक ही स्क्रीन पर आपका आधार नंबर, बैंक खाता और OTP माँगता है। सबसे बड़ा ख़तरे का संकेत क्या है? | एक KYC पान एकाच स्क्रीनवर तुमचा आधार क्रमांक, बँक खाते आणि OTP मागते. सर्वात मोठा धोक्याचा इशारा कोणता? |
| `q_l3_003.option.a ✓` | A KYC form has no reason to need an OTP from your bank | KYC फ़ॉर्म को आपके बैंक के OTP की कोई ज़रूरत नहीं होती | KYC फॉर्मला तुमच्या बँकेच्या OTP ची काहीच गरज नसते |
| `q_l3_003.option.b` | The page loads slowly | पेज धीरे खुलता है | पान हळू उघडते |
| `q_l3_003.option.c` | It asks for your Aadhaar number | यह आपका आधार नंबर माँगता है | ते तुमचा आधार क्रमांक मागते |
| `q_l3_003.option.d` | It is written in English | यह अंग्रेज़ी में लिखा है | ते इंग्रजीत लिहिले आहे |
| `q_l3_003.feedback.correct` | Right — the OTP is the giveaway. Identity paperwork never needs a banking code. | सही — OTP ही असली सुराग़ है। पहचान के काग़ज़ात को कभी बैंक कोड नहीं चाहिए होता। | बरोबर — OTP हाच खरा सुगावा. ओळखीच्या कागदपत्रांना कधीही बँक कोड लागत नाही. |
| `q_l3_003.feedback.wrong` | The OTP is the tell. KYC paperwork has no reason to need a code from your bank. | OTP ही पहचान है। KYC काग़ज़ात को आपके बैंक से आए कोड की कोई ज़रूरत नहीं। | OTP हीच खूण आहे. KYC कागदपत्रांना तुमच्या बँकेकडून आलेल्या कोडची गरज नसते. |
| `q_l3_004.prompt` | Where is the safest place to find your gas agency's customer care number? | अपनी गैस एजेंसी का कस्टमर केयर नंबर पाने की सबसे सुरक्षित जगह कौन सी है? | तुमच्या गॅस एजन्सीचा कस्टमर केअर नंबर मिळवण्याची सर्वात सुरक्षित जागा कोणती? |
| `q_l3_004.option.a ✓` | On your gas bill, the cylinder, or the company's own website | आपके गैस बिल, सिलेंडर या कंपनी की अपनी वेबसाइट पर | तुमच्या गॅस बिलावर, सिलिंडरवर किंवा कंपनीच्या स्वतःच्या संकेतस्थळावर |
| `q_l3_004.option.b` | The first result in a web search | वेब खोज का पहला परिणाम | वेब शोधाचा पहिला निकाल |
| `q_l3_004.option.c` | A business listing with good reviews | अच्छी समीक्षाओं वाली कोई बिज़नेस लिस्टिंग | चांगली परीक्षणे असलेली एखादी बिझनेस लिस्टिंग |
| `q_l3_004.option.d` | A WhatsApp group for your neighbourhood | आपके मोहल्ले का कोई WhatsApp ग्रुप | तुमच्या भागातील एखादा WhatsApp गट |
| `q_l3_004.feedback.correct` | Right — printed and official sources can't be bought to the top of a results page. | सही — छपे हुए और आधिकारिक स्रोत पैसे देकर ऊपर नहीं लाए जा सकते। | बरोबर — छापील आणि अधिकृत स्रोत पैसे देऊन वर आणता येत नाहीत. |
| `q_l3_004.feedback.wrong` | Scammers pay to rank fake helplines highly. Use the number on your bill, the cylinder, or the official site. | ठग पैसे देकर नक़ली हेल्पलाइन ऊपर लगवाते हैं। बिल, सिलेंडर या आधिकारिक साइट का नंबर लें। | फसवणूक करणारे पैसे देऊन बनावट हेल्पलाइन वर लावतात. बिल, सिलिंडर किंवा अधिकृत साइटवरचा नंबर घ्या. |
| `q_l3_005.prompt` | You call a helpline you found online and the agent asks you to install a screen-sharing app so they can fix your booking. What is happening? | आपने ऑनलाइन मिली हेल्पलाइन पर कॉल किया और एजेंट कहता है कि बुकिंग ठीक करने के लिए स्क्रीन-शेयर ऐप इंस्टॉल कीजिए। क्या हो रहा है? | तुम्ही ऑनलाइन मिळालेल्या हेल्पलाइनवर फोन केला आणि एजंट सांगतो की बुकिंग दुरुस्त करण्यासाठी स्क्रीन-शेअर ॲप इंस्टॉल करा. काय चालले आहे? |
| `q_l3_005.option.a ✓` | They want to watch your screen and banking session — hang up | वे आपकी स्क्रीन और बैंकिंग सत्र देखना चाहते हैं — फ़ोन काट दें | त्यांना तुमची स्क्रीन आणि बँकिंग सत्र पहायचे आहे — फोन ठेवून द्या |
| `q_l3_005.option.b` | It is a normal support step; installing it is fine | यह सामान्य सपोर्ट प्रक्रिया है; इंस्टॉल करना ठीक है | ही नेहमीची सपोर्ट प्रक्रिया आहे; इंस्टॉल करणे ठीक आहे |
| `q_l3_005.option.c` | They are checking whether your phone is compatible | वे जाँच रहे हैं कि आपका फ़ोन अनुकूल है या नहीं | तुमचा फोन सुसंगत आहे का ते तपासत आहेत |
| `q_l3_005.option.d` | It is safe as long as you close the app afterwards | बाद में ऐप हटा दें तो सुरक्षित है | नंतर ॲप काढून टाकले तर सुरक्षित आहे |
| `q_l3_005.feedback.correct` | Right — screen sharing hands over your keystrokes and banking session. No gas agency needs it. | सही — स्क्रीन शेयर करने से आपकी टाइपिंग और बैंकिंग सत्र उनके हाथ चला जाता है। किसी गैस एजेंसी को इसकी ज़रूरत नहीं। | बरोबर — स्क्रीन शेअर केल्याने तुमचे टायपिंग आणि बँकिंग सत्र त्यांच्या हाती जाते. कोणत्याही गॅस एजन्सीला याची गरज नसते. |
| `q_l3_005.feedback.wrong` | Screen-sharing gives them your screen, your typing and your banking session. Genuine support never asks for it. | स्क्रीन-शेयर उन्हें आपकी स्क्रीन, टाइपिंग और बैंकिंग सत्र दे देता है। असली सपोर्ट कभी यह नहीं माँगता। | स्क्रीन-शेअर त्यांना तुमची स्क्रीन, टायपिंग आणि बँकिंग सत्र देते. खरा सपोर्ट कधीही हे मागत नाही. |
| `q_l3_006.prompt` | Because you dialled the number yourself, the person who answers must be genuine. | चूँकि नंबर आपने ख़ुद मिलाया है, इसलिए फ़ोन उठाने वाला असली ही होगा। | नंबर तुम्हीच फिरवला असल्याने, फोन उचलणारा खराच असणार. |
| `q_l3_006.option.true` | True | सही | बरोबर |
| `q_l3_006.option.false ✓` | False | ग़लत | चूक |
| `q_l3_006.feedback.correct` | Exactly — the trap is that the fake number was planted where you would look for it. | बिल्कुल — जाल यही है कि नक़ली नंबर वहीं लगाया गया जहाँ आप उसे खोजते। | अगदी बरोबर — सापळा हाच की बनावट नंबर तिथेच लावला जातो जिथे तुम्ही तो शोधाल. |
| `q_l3_006.feedback.wrong` | Calling out feels safer, which is the point. The number itself can be planted. | ख़ुद कॉल करना ज़्यादा सुरक्षित लगता है, और यही चाल है। नंबर ही लगाया हुआ हो सकता है। | स्वतः फोन करणे अधिक सुरक्षित वाटते, आणि हीच खेळी आहे. नंबरच लावलेला असू शकतो. |
| `q_l3_007.prompt` | A caller says your refill is stuck at the depot and needs the OTP on your phone to release it. What do you do? | कॉल करने वाला कहता है कि आपकी रीफ़िल डिपो में अटकी है और छुड़ाने के लिए आपके फ़ोन का OTP चाहिए। आप क्या करेंगे? | फोन करणारा सांगतो की तुमची रिफिल डेपोत अडकली आहे आणि सोडवण्यासाठी तुमच्या फोनवरचा OTP हवा. तुम्ही काय कराल? |
| `q_l3_007.option.a ✓` | Refuse — releasing a cylinder never needs an OTP | मना कर दें — सिलेंडर छुड़ाने के लिए कभी OTP नहीं चाहिए | नकार द्या — सिलिंडर सोडवण्यासाठी कधीही OTP लागत नाही |
| `q_l3_007.option.b` | Share it, since it only relates to the gas booking | बता दें, आख़िर यह गैस बुकिंग से ही जुड़ा है | सांगून टाका, शेवटी तो गॅस बुकिंगशीच संबंधित आहे |
| `q_l3_007.option.c` | Share only the first three digits | सिर्फ़ पहले तीन अंक बता दें | फक्त पहिले तीन अंक सांगा |
| `q_l3_007.option.d` | Share it if they already knew your address | अगर उन्हें आपका पता पहले से पता है तो बता दें | त्यांना तुमचा पत्ता आधीच माहीत असेल तर सांगा |
| `q_l3_007.feedback.correct` | Right — an OTP authorises a transaction, never a delivery. | सही — OTP लेन-देन मंज़ूर करता है, डिलीवरी नहीं। | बरोबर — OTP व्यवहार मंजूर करतो, डिलिव्हरी नाही. |
| `q_l3_007.feedback.wrong` | No delivery is ever unblocked by an OTP. That code is authorising something else. | कोई भी डिलीवरी OTP से नहीं छूटती। वह कोड कुछ और ही मंज़ूर कर रहा होता है। | कोणतीही डिलिव्हरी OTP ने सुटत नाही. तो कोड दुसरेच काहीतरी मंजूर करत असतो. |
| `q_l3_008.prompt` | The caller correctly reads out your name, address and last refill date before asking for the OTP. Does that make them genuine? | OTP माँगने से पहले कॉल करने वाला आपका नाम, पता और पिछली रीफ़िल की तारीख़ सही-सही बता देता है। क्या इससे वह असली साबित होता है? | OTP मागण्यापूर्वी फोन करणारा तुमचे नाव, पत्ता आणि मागील रिफिलची तारीख अचूक सांगतो. यावरून तो खरा ठरतो का? |
| `q_l3_008.option.a ✓` | No — leaked or bought data is exactly how they earn your trust | नहीं — लीक या ख़रीदा हुआ डेटा ही उनका भरोसा जीतने का तरीक़ा है | नाही — लीक झालेला किंवा विकत घेतलेला डेटा हाच त्यांचा विश्वास मिळवण्याचा मार्ग आहे |
| `q_l3_008.option.b` | Yes, only the agency could know the refill date | हाँ, रीफ़िल की तारीख़ सिर्फ़ एजेंसी को ही पता हो सकती है | होय, रिफिलची तारीख फक्त एजन्सीलाच माहीत असू शकते |
| `q_l3_008.option.c` | Yes, if they also know your distributor's name | हाँ, अगर उन्हें आपके वितरक का नाम भी पता हो | होय, त्यांना तुमच्या वितरकाचे नावही माहीत असेल तर |
| `q_l3_008.option.d` | No, but sharing the OTP is fine once they prove it | नहीं, पर साबित कर दें तो OTP बताना ठीक है | नाही, पण सिद्ध केल्यास OTP सांगणे ठीक आहे |
| `q_l3_008.feedback.correct` | Right — knowing your details proves they have data, not that they are your agency. | सही — आपकी जानकारी होना यह साबित करता है कि उनके पास डेटा है, यह नहीं कि वे आपकी एजेंसी हैं। | बरोबर — तुमची माहिती असणे हे त्यांच्याकडे डेटा असल्याचे सिद्ध करते, ते तुमची एजन्सी असल्याचे नाही. |
| `q_l3_008.feedback.wrong` | Customer data leaks and is resold. Accurate details prove nothing — and never justify sharing an OTP. | ग्राहकों का डेटा लीक होता और बिकता है। सही जानकारी कुछ साबित नहीं करती — और OTP बताने का कारण तो कभी नहीं बनती। | ग्राहकांचा डेटा लीक होतो आणि विकला जातो. अचूक माहिती काहीच सिद्ध करत नाही — आणि OTP सांगण्याचे कारण तर कधीच ठरत नाही. |
| `q_l3_009.prompt` | A man in uniform arrives unannounced for a "mandatory" gas safety inspection. What is the right first step? | वर्दी पहना एक व्यक्ति बिना बताए "अनिवार्य" गैस सुरक्षा जाँच के लिए आ जाता है। पहला सही क़दम क्या है? | गणवेश घातलेली एक व्यक्ती न सांगता "अनिवार्य" गॅस सुरक्षा तपासणीसाठी येते. पहिले योग्य पाऊल काय? |
| `q_l3_009.option.a ✓` | Call your distributor to confirm the visit before letting him start | काम शुरू करने देने से पहले वितरक को फ़ोन कर पुष्टि करें | काम सुरू करू देण्यापूर्वी वितरकाला फोन करून खात्री करा |
| `q_l3_009.option.b` | Let him work, since inspections are compulsory | काम करने दें, जाँच तो अनिवार्य है | काम करू द्या, तपासणी तर अनिवार्य आहे |
| `q_l3_009.option.c` | Ask to see his ID card and accept it as proof | उसका पहचान पत्र देखें और उसे ही प्रमाण मान लें | त्याचे ओळखपत्र पहा आणि तेच पुरावा माना |
| `q_l3_009.option.d` | Agree if he offers a discount for paying cash | नक़द देने पर छूट मिले तो मान जाएँ | रोख दिल्यास सूट मिळत असेल तर मान्य करा |
| `q_l3_009.feedback.correct` | Right — one call to the distributor settles it, and uniforms and ID cards are easily faked. | सही — वितरक को एक फ़ोन सब साफ़ कर देता है, और वर्दी या पहचान पत्र आसानी से नक़ली बनाए जा सकते हैं। | बरोबर — वितरकाला एक फोन सर्व स्पष्ट करतो, आणि गणवेश किंवा ओळखपत्र सहज बनावट करता येते. |
| `q_l3_009.feedback.wrong` | Uniforms and ID cards are easy to fake. Verify the visit with your distributor before anyone touches the cylinder. | वर्दी और पहचान पत्र नक़ली बनाना आसान है। किसी को सिलेंडर छूने देने से पहले वितरक से दौरे की पुष्टि करें। | गणवेश आणि ओळखपत्र बनावट करणे सोपे आहे. कोणालाही सिलिंडरला हात लावू देण्यापूर्वी वितरकाकडून भेटीची खात्री करा. |
| `q_l3_010.prompt` | Paying a visiting technician in cash without a receipt is fine if he replaced a part. | अगर तकनीशियन ने कोई हिस्सा बदला है, तो बिना रसीद नक़द देना ठीक है। | तंत्रज्ञाने एखादा भाग बदलला असेल, तर पावतीशिवाय रोख देणे ठीक आहे. |
| `q_l3_010.option.true` | True | सही | बरोबर |
| `q_l3_010.option.false ✓` | False | ग़लत | चूक |
| `q_l3_010.feedback.correct` | Exactly — genuine work is charged at fixed rates with a receipt you can check against the agency. | बिल्कुल — असली काम तय दर पर होता है और उसकी रसीद मिलती है, जिसे आप जाँच सकते हैं। | अगदी बरोबर — खरे काम ठरलेल्या दरात होते आणि त्याची पावती मिळते, जी तुम्ही तपासू शकता. |
| `q_l3_010.feedback.wrong` | No receipt means no record and no way to dispute it. Genuine agency work is receipted at fixed rates. | रसीद नहीं तो कोई रिकॉर्ड नहीं और शिकायत का कोई रास्ता नहीं। असली एजेंसी का काम तय दर पर, रसीद के साथ होता है। | पावती नाही म्हणजे नोंद नाही आणि तक्रारीचा मार्ग नाही. खऱ्या एजन्सीचे काम ठरलेल्या दरात, पावतीसह होते. |
| `q_l3_011.prompt` | An advert offers you an LPG distributorship if you pay a refundable security deposit. What does this tell you? | एक विज्ञापन वापसी योग्य सिक्योरिटी डिपॉज़िट देने पर LPG डीलरशिप देने की बात कहता है। इससे आप क्या समझते हैं? | एक जाहिरात परत मिळणारी अनामत दिल्यास LPG डीलरशिप देण्याचे सांगते. यावरून तुम्ही काय समजता? |
| `q_l3_011.option.a ✓` | It is a scam — genuine selection never asks for money up front | यह ठगी है — असली चयन में पहले कभी पैसे नहीं माँगे जाते | ही फसवणूक आहे — खऱ्या निवडीत आधी कधीही पैसे मागितले जात नाहीत |
| `q_l3_011.option.b` | It is genuine, since the deposit is refundable | यह असली है, क्योंकि जमा राशि वापस मिलने वाली है | ही खरी आहे, कारण अनामत परत मिळणार आहे |
| `q_l3_011.option.c` | It is genuine if the website looks professional | यह असली है अगर वेबसाइट पेशेवर दिखती हो | ही खरी आहे जर संकेतस्थळ व्यावसायिक दिसत असेल |
| `q_l3_011.option.d` | It is fine as long as you get a receipt | रसीद मिल जाए तो ठीक है | पावती मिळाली तर ठीक आहे |
| `q_l3_011.feedback.correct` | Right — oil companies advertise distributorships only on their official portals, and never collect deposits this way. | सही — तेल कंपनियाँ डीलरशिप के विज्ञापन सिर्फ़ अपने आधिकारिक पोर्टल पर देती हैं, और इस तरह जमा राशि कभी नहीं लेतीं। | बरोबर — तेल कंपन्या डीलरशिपच्या जाहिराती फक्त त्यांच्या अधिकृत पोर्टलवर देतात, आणि अशा प्रकारे अनामत कधीही घेत नाहीत. |
| `q_l3_011.feedback.wrong` | "Refundable" is the hook. Genuine distributorship selection never asks you to transfer money up front. | "वापसी योग्य" ही चारा है। असली डीलरशिप चयन में आपसे पहले पैसे भेजने को कभी नहीं कहा जाता। | "परत मिळणारी" हेच आमिष आहे. खऱ्या डीलरशिप निवडीत तुम्हाला आधी पैसे पाठवायला कधीही सांगितले जात नाही. |
| `q_l3_012.prompt` | Where should you check whether an LPG distributorship offer is real? | LPG डीलरशिप का प्रस्ताव असली है या नहीं, यह कहाँ जाँचना चाहिए? | LPG डीलरशिपचा प्रस्ताव खरा आहे की नाही, हे कुठे तपासावे? |
| `q_l3_012.option.a ✓` | On the oil company's own official portal | तेल कंपनी के अपने आधिकारिक पोर्टल पर | तेल कंपनीच्या स्वतःच्या अधिकृत पोर्टलवर |
| `q_l3_012.option.b` | By calling the number in the advert | विज्ञापन में दिए नंबर पर कॉल करके | जाहिरातीतील नंबरवर फोन करून |
| `q_l3_012.option.c` | By checking whether the website has a padlock icon | वेबसाइट पर ताले का चिह्न देखकर | संकेतस्थळावर कुलपाचे चिन्ह पाहून |
| `q_l3_012.option.d` | By asking whoever forwarded you the advert | जिसने विज्ञापन भेजा उसी से पूछकर | ज्याने जाहिरात पाठवली त्यालाच विचारून |
| `q_l3_012.feedback.correct` | Right — verify through the company's own channel, never through contact details the advert supplied. | सही — कंपनी के अपने माध्यम से जाँचें, विज्ञापन के दिए संपर्क से कभी नहीं। | बरोबर — कंपनीच्या स्वतःच्या माध्यमातून तपासा, जाहिरातीने दिलेल्या संपर्कातून कधीही नाही. |
| `q_l3_012.feedback.wrong` | Anything the advert gives you can be part of the scam. Check the oil company's official portal directly. | विज्ञापन जो कुछ भी देता है, वह ठगी का हिस्सा हो सकता है। सीधे तेल कंपनी के आधिकारिक पोर्टल पर जाँचें। | जाहिरात जे काही देते, ते फसवणुकीचा भाग असू शकते. थेट तेल कंपनीच्या अधिकृत पोर्टलवर तपासा. |
| `q_l3_013.prompt` | You are sent a UPI request to "receive" a pending gas subsidy. Approving it with your PIN will: | बाक़ी गैस सब्सिडी "पाने" के लिए आपको UPI रिक्वेस्ट भेजी जाती है। PIN डालकर मंज़ूर करने पर: | उरलेली गॅस सबसिडी "मिळवण्यासाठी" तुम्हाला UPI विनंती पाठवली जाते. PIN टाकून मंजूर केल्यास: |
| `q_l3_013.option.a ✓` | Take money out of your account | आपके खाते से पैसे निकल जाएँगे | तुमच्या खात्यातून पैसे जातील |
| `q_l3_013.option.b` | Credit the subsidy to your account | सब्सिडी आपके खाते में आ जाएगी | सबसिडी तुमच्या खात्यात जमा होईल |
| `q_l3_013.option.c` | Only verify your identity | सिर्फ़ आपकी पहचान की जाँच होगी | फक्त तुमच्या ओळखीची तपासणी होईल |
| `q_l3_013.option.d` | Register you for future subsidies | आप आगे की सब्सिडी के लिए पंजीकृत हो जाएँगे | तुम्ही पुढील सबसिडीसाठी नोंदणीकृत व्हाल |
| `q_l3_013.feedback.correct` | Right — a collect request debits you. Money coming in never needs your PIN. | सही — कलेक्ट रिक्वेस्ट पैसे काटती है। पैसे आने के लिए PIN कभी नहीं लगता। | बरोबर — कलेक्ट विनंती पैसे कापते. पैसे येण्यासाठी PIN कधीही लागत नाही. |
| `q_l3_013.feedback.wrong` | A collect request pulls money out. Receiving money never requires your UPI PIN. | कलेक्ट रिक्वेस्ट पैसे खींचती है। पैसे पाने के लिए आपका UPI PIN कभी नहीं चाहिए होता। | कलेक्ट विनंती पैसे ओढते. पैसे मिळवण्यासाठी तुमचा UPI PIN कधीही लागत नाही. |
| `q_l3_014.prompt` | You need to enter your UPI PIN to receive money into your account. | अपने खाते में पैसे पाने के लिए आपको UPI PIN डालना पड़ता है। | तुमच्या खात्यात पैसे मिळवण्यासाठी तुम्हाला UPI PIN टाकावा लागतो. |
| `q_l3_014.option.true` | True | सही | बरोबर |
| `q_l3_014.option.false ✓` | False | ग़लत | चूक |
| `q_l3_014.feedback.correct` | Exactly — the PIN authorises money leaving. Incoming payments need nothing from you. | बिल्कुल — PIN सिर्फ़ पैसे जाने की मंज़ूरी देता है। आने वाले पैसों के लिए आपसे कुछ नहीं चाहिए। | अगदी बरोबर — PIN फक्त पैसे जाण्याला मंजुरी देतो. येणाऱ्या पैशांसाठी तुमच्याकडून काहीही लागत नाही. |
| `q_l3_014.feedback.wrong` | The PIN only ever authorises money going out. If a "refund" asks for it, it is a withdrawal. | PIN हमेशा सिर्फ़ पैसे बाहर जाने की मंज़ूरी देता है। कोई "वापसी" इसे माँगे, तो वह निकासी है। | PIN नेहमी फक्त पैसे बाहेर जाण्याला मंजुरी देतो. एखादा "परतावा" तो मागत असेल, तर ती उचल आहे. |
| `q_l3_015.prompt` | After a "subsidy refund" debits your account, what is the most useful immediate step? | "सब्सिडी वापसी" के नाम पर आपके खाते से पैसे कट जाने के बाद सबसे उपयोगी तुरंत क़दम क्या है? | "सबसिडी परतावा" च्या नावाखाली तुमच्या खात्यातून पैसे गेल्यावर सर्वात उपयुक्त तात्काळ पाऊल कोणते? |
| `q_l3_015.option.a ✓` | Report it on the 1930 cybercrime helpline straight away | तुरंत 1930 साइबर अपराध हेल्पलाइन पर शिकायत करें | तात्काळ 1930 सायबर गुन्हे हेल्पलाइनवर तक्रार करा |
| `q_l3_015.option.b` | Call the number that sent the request and ask for a reversal | जिस नंबर से रिक्वेस्ट आई उसी पर कॉल कर पैसे वापस माँगें | ज्या नंबरवरून विनंती आली त्यालाच फोन करून पैसे परत मागा |
| `q_l3_015.option.c` | Wait a few days to see whether it comes back | कुछ दिन इंतज़ार करें कि शायद पैसे लौट आएँ | काही दिवस वाट पहा, कदाचित पैसे परत येतील |
| `q_l3_015.option.d` | Approve a second request to cancel the first | पहली रिक्वेस्ट रद्द करने के लिए दूसरी मंज़ूर करें | पहिली विनंती रद्द करण्यासाठी दुसरी मंजूर करा |
| `q_l3_015.feedback.correct` | Right — reporting fast on 1930 gives the best chance of freezing the money before it moves on. | सही — 1930 पर जल्दी शिकायत करने से पैसे आगे जाने से पहले रोके जाने की सबसे अच्छी संभावना बनती है। | बरोबर — 1930 वर लवकर तक्रार केल्याने पैसे पुढे जाण्यापूर्वी थांबवले जाण्याची सर्वोत्तम शक्यता राहते. |
| `q_l3_015.feedback.wrong` | Report on 1930 immediately. Speed decides whether the transfer can be frozen; the scammer's number will only mislead you. | तुरंत 1930 पर शिकायत करें। गति ही तय करती है कि रक़म रोकी जा सकेगी या नहीं; ठग का नंबर सिर्फ़ भटकाएगा। | तात्काळ 1930 वर तक्रार करा. वेगच ठरवतो की रक्कम थांबवता येईल की नाही; फसवणूक करणाऱ्याचा नंबर फक्त दिशाभूल करेल. |

## Questions — test-room

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `q_test_room_001.prompt` | Which sender address is most likely genuine? |  |  |
| `q_test_room_001.option.a` | support@amaz0n-help.com |  |  |
| `q_test_room_001.option.b` | care@amazon-refunds.co |  |  |
| `q_test_room_001.option.c ✓` | no-reply@amazon.in |  |  |
| `q_test_room_001.option.d` | amazon@gift-winner.net |  |  |
| `q_test_room_001.feedback.correct` | Right — official domain, nothing bolted on. |  |  |
| `q_test_room_001.feedback.wrong` | Lookalike domains add words or swap letters. The official domain stands alone. |  |  |
| `q_test_room_002.prompt` | A display name that looks correct proves the email is genuine. |  |  |
| `q_test_room_002.option.true` | True |  |  |
| `q_test_room_002.option.false ✓` | False |  |  |
| `q_test_room_002.feedback.correct` | Right — the display name is easy to fake; the address behind it is what matters. |  |  |
| `q_test_room_002.feedback.wrong` | Display names can say anything. Always check the actual address. |  |  |
| `q_test_room_003.prompt` | A text says your account locks in 10 minutes unless you click a link now. What do you do? |  |  |
| `q_test_room_003.option.a` | Click immediately to avoid losing access |  |  |
| `q_test_room_003.option.b ✓` | Pause, and check the account directly through the official app or site |  |  |
| `q_test_room_003.option.c` | Reply asking them to confirm it's real |  |  |
| `q_test_room_003.option.d` | Forward it to a friend for a second opinion |  |  |
| `q_test_room_003.feedback.correct` | Right — urgency is the pressure tactic; verifying independently defuses it. |  |  |
| `q_test_room_003.feedback.wrong` | Manufactured urgency wants you to skip verification. Go to the official app or site instead. |  |  |
| `q_test_room_004.prompt` | Legitimate companies often threaten to lock your account within minutes. |  |  |
| `q_test_room_004.option.true` | True |  |  |
| `q_test_room_004.option.false ✓` | False |  |  |
| `q_test_room_004.feedback.correct` | Right — that kind of pressure is a scam hallmark, not standard practice. |  |  |
| `q_test_room_004.feedback.wrong` | Real companies rarely use minute-by-minute countdowns. Treat that pressure as a warning sign. |  |  |
| `q_test_room_005.prompt` | Your bank calls and asks you to read out the OTP you just received. What should you do? |  |  |
| `q_test_room_005.option.a` | Read it out — it's the bank confirming your identity |  |  |
| `q_test_room_005.option.b ✓` | Refuse — banks never ask for your OTP |  |  |
| `q_test_room_005.option.c` | Text it instead of saying it out loud |  |  |
| `q_test_room_005.option.d` | Ask them to call back in 10 minutes |  |  |
| `q_test_room_005.feedback.correct` | Right — an OTP proves it's you to the real bank's system, never to a caller. |  |  |
| `q_test_room_005.feedback.wrong` | No bank or company ever needs your OTP over a call. Refuse and hang up. |  |  |

## Questions — tutorial

| Key | English | हिन्दी (hi) | मराठी (mr) |
| --- | --- | --- | --- |
| `q_tut_001.prompt` | What do Scam Bots use to see you? | स्कैम बॉट आपको देखने के लिए क्या इस्तेमाल करते हैं? | स्कॅम बॉट तुम्हाला पाहण्यासाठी काय वापरतात? |
| `q_tut_001.option.a ✓` | A vision cone | एक दृष्टि-शंकु | एक दृष्टी-शंकू |
| `q_tut_001.option.b` | A motion sensor | एक मोशन सेंसर | एक मोशन सेन्सर |
| `q_tut_001.option.c` | Sound alone | सिर्फ़ आवाज़ | फक्त आवाज |
| `q_tut_001.option.d` | Radar that sees through walls | दीवारों के आर-पार देखने वाला रडार | भिंतींपलीकडे पाहणारा रडार |
| `q_tut_001.feedback.correct` | Right — stay out of the cone and they can't spot you. | सही — शंकु से बाहर रहें और वे आपको देख नहीं पाएँगे। | बरोबर — शंकूबाहेर राहा आणि ते तुम्हाला पाहू शकणार नाहीत. |
| `q_tut_001.feedback.wrong` | Bots see through a cone in front of them — everywhere else, you're invisible. | बॉट अपने सामने बने शंकु से देखते हैं — बाक़ी हर जगह आप अदृश्य हैं। | बॉट त्यांच्यासमोरील शंकूतून पाहतात — बाकी सर्वत्र तुम्ही दिसत नाही. |
| `q_tut_002.prompt` | Hazards like the firewall beam are dangerous with no warning at all. | फ़ायरवॉल किरण जैसे ख़तरे बिना किसी चेतावनी के ख़तरनाक होते हैं। | फायरवॉल किरणासारखे धोके कोणत्याही इशाऱ्याशिवाय धोकादायक असतात. |
| `q_tut_002.option.true` | True | सही | बरोबर |
| `q_tut_002.option.false ✓` | False | ग़लत | चूक |
| `q_tut_002.feedback.correct` | Right — every hazard blinks or glows before it can actually hurt you. | सही — हर ख़तरा नुक़सान पहुँचाने से पहले चमकता या टिमटिमाता है। | बरोबर — प्रत्येक धोका इजा करण्यापूर्वी चमकतो किंवा लुकलुकतो. |
| `q_tut_002.feedback.wrong` | Hazards always telegraph danger first — watch for the warning phase. | ख़तरे हमेशा पहले संकेत देते हैं — चेतावनी वाले चरण पर नज़र रखें। | धोके नेहमी आधी सूचना देतात — इशाऱ्याच्या टप्प्यावर लक्ष ठेवा. |
| `q_tut_003.prompt` | Getting caught by a bot makes you lose the keys you've already collected. | बॉट के पकड़ने पर पहले इकट्ठी की गई चाबियाँ खो जाती हैं। | बॉटने पकडल्यावर आधी गोळा केलेल्या चाव्या हरवतात. |
| `q_tut_003.option.true` | True | सही | बरोबर |
| `q_tut_003.option.false ✓` | False | ग़लत | चूक |
| `q_tut_003.feedback.correct` | Right — you keep everything. Getting caught only costs you time and position. | सही — सब कुछ आपके पास रहता है। पकड़े जाने पर सिर्फ़ समय और जगह का नुक़सान होता है। | बरोबर — सर्व काही तुमच्याकडेच राहते. पकडले गेल्यास फक्त वेळ आणि जागेचे नुकसान होते. |
| `q_tut_003.feedback.wrong` | You never lose collected keys or cards, no matter how many times you're caught. | चाहे कितनी भी बार पकड़े जाएँ, इकट्ठी चाबियाँ या कार्ड कभी नहीं जाते। | कितीही वेळा पकडले गेलात तरी गोळा केलेल्या चाव्या किंवा कार्डे कधीही जात नाहीत. |
| `q_tut_003_explorer.prompt` | In Explorer mode, what happens to the keys you've collected when a bot catches you? | खोजी मोड में, जब कोई बॉट आपको पकड़ लेता है तो आपकी इकट्ठी की गई चाबियों का क्या होता है? | शोधक मोडमध्ये, बॉटने पकडल्यावर तुम्ही गोळा केलेल्या चाव्यांचे काय होते? |
| `q_tut_003_explorer.option.a ✓` | You drop them and must collect them again | वे गिर जाती हैं और आपको उन्हें दोबारा इकट्ठा करना पड़ता है | त्या पडतात आणि तुम्हाला त्या पुन्हा गोळा कराव्या लागतात |
| `q_tut_003_explorer.option.b` | You keep all of them | सभी आपके पास ही रहती हैं | सर्व तुमच्याकडेच राहतात |
| `q_tut_003_explorer.option.c` | You lose only the last one | सिर्फ़ आख़िरी चाबी जाती है | फक्त शेवटची चावी जाते |
| `q_tut_003_explorer.option.d` | The level ends immediately | स्तर तुरंत ख़त्म हो जाता है | स्तर लगेच संपतो |
| `q_tut_003_explorer.feedback.correct` | Right — Explorer drops this run’s keys. Cards you have already read stay in your Library forever. | सही — खोजी मोड में इस दौर की चाबियाँ गिर जाती हैं। जो कार्ड आप पढ़ चुके हैं, वे हमेशा आपके पुस्तकालय में रहते हैं। | बरोबर — शोधक मोडमध्ये या फेरीतील चाव्या पडतात. तुम्ही वाचलेली कार्डे मात्र कायम तुमच्या ग्रंथालयात राहतात. |
| `q_tut_003_explorer.feedback.wrong` | In Explorer a catch costs this run’s keys — but never a card you have already read. | खोजी मोड में पकड़े जाने पर इस दौर की चाबियाँ चली जाती हैं — पर पढ़ा हुआ कार्ड कभी नहीं। | शोधक मोडमध्ये पकडले गेल्यास या फेरीतील चाव्या जातात — पण वाचलेले कार्ड कधीही नाही. |
| `q_tut_004.prompt` | Where do you respawn after getting caught? | पकड़े जाने के बाद आप कहाँ दोबारा शुरू करते हैं? | पकडले गेल्यावर तुम्ही कुठे पुन्हा सुरू करता? |
| `q_tut_004.option.a` | At the very start of the level | स्तर की बिल्कुल शुरुआत में | स्तराच्या अगदी सुरुवातीला |
| `q_tut_004.option.b ✓` | At your last checkpoint | अपने आख़िरी चेकपॉइंट पर | तुमच्या शेवटच्या चेकपॉइंटवर |
| `q_tut_004.option.c` | Nowhere — the level ends | कहीं नहीं — स्तर ख़त्म हो जाता है | कुठेही नाही — स्तर संपतो |
| `q_tut_004.option.d` | Wherever you were caught | जहाँ पकड़े गए वहीं | जिथे पकडले गेलात तिथेच |
| `q_tut_004.feedback.correct` | Right — checkpoints are your safety net. | सही — चेकपॉइंट ही आपका सुरक्षा जाल हैं। | बरोबर — चेकपॉइंट हेच तुमचे सुरक्षा जाळे आहे. |
| `q_tut_004.feedback.wrong` | Getting caught sends you back to the last glowing checkpoint pad you touched. | पकड़े जाने पर आप आख़िरी चमकते चेकपॉइंट पैड पर लौट आते हैं। | पकडले गेल्यावर तुम्ही शेवटच्या चमकणाऱ्या चेकपॉइंट पॅडवर परत जाता. |
| `q_tut_004_explorer.prompt` | Explorer mode has no checkpoints. Where do you restart after getting caught? | खोजी मोड में कोई चेकपॉइंट नहीं होते। पकड़े जाने के बाद आप कहाँ से दोबारा शुरू करते हैं? | शोधक मोडमध्ये चेकपॉइंट नसतात. पकडले गेल्यावर तुम्ही कुठून पुन्हा सुरू करता? |
| `q_tut_004_explorer.option.a ✓` | At the level entrance | स्तर के प्रवेश-द्वार पर | स्तराच्या प्रवेशद्वारावर |
| `q_tut_004_explorer.option.b` | At your last checkpoint | अपने आख़िरी चेकपॉइंट पर | तुमच्या शेवटच्या चेकपॉइंटवर |
| `q_tut_004_explorer.option.c` | Nowhere — the level ends | कहीं नहीं — स्तर ख़त्म हो जाता है | कुठेही नाही — स्तर संपतो |
| `q_tut_004_explorer.option.d` | Wherever you were caught | जहाँ पकड़े गए वहीं | जिथे पकडले गेलात तिथेच |
| `q_tut_004_explorer.feedback.correct` | Right — that long walk back is exactly what makes Explorer tense. | सही — वही लंबा रास्ता वापस चलना खोजी मोड को तनावपूर्ण बनाता है। | बरोबर — तोच लांब परतीचा प्रवास शोधक मोड तणावपूर्ण बनवतो. |
| `q_tut_004_explorer.feedback.wrong` | Explorer has no checkpoint pads at all, so a catch sends you back to where the level began. | खोजी मोड में चेकपॉइंट पैड होते ही नहीं, इसलिए पकड़े जाने पर आप वहीं लौटते हैं जहाँ से स्तर शुरू हुआ था। | शोधक मोडमध्ये चेकपॉइंट पॅड नसतातच, त्यामुळे पकडले गेल्यावर तुम्ही स्तर जिथे सुरू झाला तिथे परत जाता. |
| `q_tut_005.prompt` | How do you interact with a lever, key, or door? | लीवर, चाबी या दरवाज़े से कैसे संपर्क करते हैं? | लीव्हर, चावी किंवा दरवाजाशी कसा संपर्क करता? |
| `q_tut_005.option.a` | Walk into it repeatedly | बार-बार उससे टकराकर | वारंवार त्यावर आदळून |
| `q_tut_005.option.b ✓` | Stand close and press E / tap Interact | पास खड़े होकर E दबाएँ / Interact टैप करें | जवळ उभे राहून E दाबा / Interact टॅप करा |
| `q_tut_005.option.c` | Wait for it to activate itself | उसके ख़ुद चालू होने का इंतज़ार करें | तो स्वतः सुरू होण्याची वाट पहा |
| `q_tut_005.option.d` | Double-tap the joystick | जॉयस्टिक पर दो बार टैप करें | जॉयस्टिकवर दोनदा टॅप करा |
| `q_tut_005.feedback.correct` | Right — get close, then Interact. | सही — पास जाएँ, फिर Interact करें। | बरोबर — जवळ जा, मग Interact करा. |
| `q_tut_005.feedback.wrong` | Stand near it until it glows, then press E or tap the Interact button. | उसके चमकने तक पास खड़े रहें, फिर E दबाएँ या Interact बटन टैप करें। | तो चमकेपर्यंत जवळ उभे राहा, मग E दाबा किंवा Interact बटण टॅप करा. |
