export const MUSCLES={chest:["Chest","صدر"],back:["Back","ظهر"],shoulders:["Shoulders","كتف"],biceps:["Biceps","باي"],triceps:["Triceps","تراي"],quads:["Quads","رجل أمامي"],hams:["Hamstrings","رجل خلفي"],glutes:["Glutes","مؤخرة"],calves:["Calves","سمانة"],core:["Core","بطن"]},EQUIPMENT={db:["Dumbbells","دمبلز"],band:["Resistance bands","أستك مقاومة"],bar:["Pull-up bar","عقلة"],bench:["Bench","بنش"],kb:["Kettlebell","كيتل بيل"]};const f=`
bench|Barbell bench press|بنش برس بار|chest|triceps,shoulders|hpush|g||6-10|r|2.5|Shoulder blades back and down, bar to mid chest, feet planted.|لوح الكتف لورا وتحت، البار لنص الصدر، ورجلك ثابتة في الأرض.
dbbench|Dumbbell bench press|بنش دمبلز|chest|triceps,shoulders|hpush|b|db,bench|8-12|r|2|Lower to chest level, elbows about 45° from your sides.|انزل لمستوى الصدر، والكوع زاوية ٤٥ من جنبك.
chestpress|Machine chest press|جهاز ضغط صدر|chest|triceps,shoulders|hpush|g||8-12|r|5|Handles at mid-chest height, push without locking hard.|المقبض قصاد نص الصدر، وزق من غير ما تقفل الكوع بعنف.
incdb|Incline dumbbell press|بنش عالي دمبلز|chest|shoulders,triceps|incpush|b|db,bench|8-12|r|2|Bench at 30°, press up and slightly in.|البنش على ٣٠ درجة، وادفع لفوق ولجوه شوية.
incbar|Incline barbell press|بنش عالي بار|chest|shoulders,triceps|incpush|g||6-10|r|2.5|Bench at 30°, bar to the upper chest.|البنش على ٣٠ درجة، والبار لأعلى الصدر.
incmach|Incline machine press|جهاز صدر عالي|chest|shoulders,triceps|incpush|g||8-12|r|5|Chest up, slow on the way down.|الصدر مرفوع، وانزل ببطء.
fly|Cable fly|تفتيح كابل|chest||fly|g||10-15|r|2.5|Soft elbows, hug a big tree, squeeze one second.|الكوع مرن، كأنك بتحضن شجرة، واعصر ثانية.
pecdeck|Pec deck fly|جهاز فراشة|chest||fly|g||10-15|r|5|Open until you feel a stretch, no bounce.|افتح لحد ما تحس بشد، من غير خبط.
dbfly|Dumbbell fly|تفتيح دمبلز|chest||fly|b|db,bench|10-15|r|1|Light weight, wide arc, soft elbows.|وزن خفيف، قوس واسع، والكوع مرن.
pushup|Push-up|ضغط|chest|triceps,shoulders,core|hpush|b||8-20|b|0|Body in one line, chest almost to the floor.|الجسم خط واحد، والصدر قرب الأرض.
kneepush|Knee push-up|ضغط على الركبة|chest|triceps,shoulders|hpush|h||8-15|b|0|Same line from knees to head. Move to full push-ups at 15.|خط واحد من الركبة للراس. لما توصل ١٥ انقل للضغط الكامل.
declpush|Feet-up push-up|ضغط والرجل مرفوعة|chest|shoulders,triceps|incpush|h||6-15|b|0|Feet on a sofa or chair, body tight.|الرجل على كنبة أو كرسي، والجسم مشدود.
bandpress|Band chest press|ضغط صدر بالأستك|chest|triceps|hpush|h|band|12-20|r|0|Band behind your back, press forward slowly.|الأستك ورا ضهرك، وادفع لقدام ببطء.
squeeze|Floor squeeze press|ضغط دمبلز على الأرض|chest|triceps|fly|h|db|10-15|r|1|Lie down, press the dumbbells together the whole time.|نام على الأرض واضغط الدمبلز على بعض طول العدّة.
ohp|Barbell overhead press|كتف بار واقف|shoulders|triceps,core|vpush|g||6-10|r|2.5|Squeeze glutes, bar close to your face.|اقفش المؤخرة، والبار قريب من وشك.
dbohp|Dumbbell shoulder press|كتف دمبلز|shoulders|triceps|vpush|b|db|8-12|r|2|Press up without arching your lower back.|ادفع لفوق من غير ما تقوّس ضهرك.
shpress|Machine shoulder press|جهاز كتف|shoulders|triceps|vpush|g||8-12|r|5|Seat so handles start at ear height.|ظبط الكرسي والمقبض عند الودن.
pike|Pike push-up|ضغط هرمي للكتف|shoulders|triceps|vpush|h||6-15|b|0|Hips high, head goes forward and down.|المقعدة لفوق، والراس لقدام وتحت.
lateral|Dumbbell lateral raise|رفرفة جانبي|shoulders||lateral|b|db|12-20|r|1|Lead with the elbows, stop at shoulder height.|ارفع بالكوع، واقف عند مستوى الكتف.
cablelat|Cable lateral raise|رفرفة جانبي كابل|shoulders||lateral|g||12-20|r|1.25|Cable behind you, slow down.|الكابل وراك، وانزل ببطء.
bandlat|Band lateral raise|رفرفة جانبي بالأستك|shoulders||lateral|h|band|12-20|r|0|Stand on the band, thumbs slightly down.|اقف على الأستك، وارفع لمستوى الكتف.
wallslide|Wall slide|زحلقة على الحيطة|shoulders|back|lateral|h||12-15|b|0|Forearms on the wall, slide up without shrugging.|الساعد على الحيطة، واطلع من غير ما ترفع كتفك.
facepull|Face pull|فيس بول|shoulders|back|rear|g||12-20|r|2.5|Rope to your forehead, elbows high.|الحبل لجبهتك، والكوع عالي.
reardelt|Rear delt fly|كتف خلفي دمبلز|shoulders|back|rear|b|db|12-20|r|1|Bend over, open the arms like wings.|ميّل لقدام، وافتح دراعك زي الجناح.
bandapart|Band pull-apart|فتح الأستك|shoulders|back|rear|h|band|15-25|r|0|Arms straight, pull the band to your chest.|الدراع مفرود، وشد الأستك لصدرك.
ytw|Prone Y-T-W raise|رفع Y-T-W على الأرض|shoulders|back|rear|h||8-12|b|0|Face down, thumbs up, small slow lifts.|على بطنك، الإبهام لفوق، ورفعات صغيرة بطيئة.
pulldown|Lat pulldown|سحب عالي|back|biceps|vpull|g||8-12|r|5|Chest up, pull elbows to your ribs.|الصدر لفوق، وشد الكوع ناحية ضلوعك.
pullup|Pull-up|عقلة|back|biceps,core|vpull|b|bar|4-12|b|0|Start from a full hang. Use a band if you need help.|ابدأ وإنت متعلق كامل، واستعمل أستك لو محتاج مساعدة.
closepull|Close-grip pulldown|سحب ضيق|back|biceps|vpull|g||8-12|r|5|Pull to the upper chest, no swinging.|شد لأعلى الصدر من غير مرجحة.
bandpull|Band pulldown|سحب عالي بالأستك|back|biceps|vpull|h|band|12-20|r|0|Band over a door, pull elbows down.|الأستك فوق الباب، وشد الكوع لتحت.
row|Barbell row|سحب بار بالميل|back|biceps,hams|hpull|g||6-10|r|2.5|Hinge to 45°, bar to your belly button.|ميّل ٤٥ درجة، والبار للسرة.
cablerow|Seated cable row|سحب أرضي كابل|back|biceps|hpull|g||8-12|r|5|Sit tall, squeeze shoulder blades.|اقعد مفرود، واعصر لوح الكتف.
machrow|Chest-supported row|جهاز سحب بسند صدر|back|biceps|hpull|g||8-12|r|5|Chest on the pad, pull with the elbows.|الصدر على السنادة، وشد بالكوع.
dbrow|One-arm dumbbell row|منشار دمبل|back|biceps|hpull|b|db|8-12|r|2|One hand on a bench or chair, elbow to hip.|إيد على بنش أو كرسي، والكوع ناحية الحوض.
bandrow|Band row|سحب بالأستك|back|biceps|hpull|h|band|12-20|r|0|Band around your feet, sit tall, pull to the belly.|الأستك حوالين رجلك، اقعد مفرود وشد لبطنك.
bagrow|Backpack row|سحب بشنطة ضهر|back|biceps|hpull|h||10-20|b|0|Fill a backpack with books or water bottles.|املا شنطة كتب أو إزايز مية.
superman|Superman hold|سوبرمان|back|glutes|vpull|h||20-40|s|0|Face down, lift chest and legs, breathe.|على بطنك، ارفع صدرك ورجلك واتنفس.
curl|Barbell curl|باي بار|biceps||curl|g||8-12|r|2.5|Elbows by your sides, no swinging.|الكوع جنبك، من غير مرجحة.
dbcurl|Dumbbell curl|باي دمبلز|biceps||curl|b|db|8-12|r|1|Turn the palm up as you lift.|لف كفك لفوق وإنت طالع.
hammer|Hammer curl|هامر|biceps||curl|b|db|10-15|r|1|Palms face each other the whole way.|الكفين قصاد بعض طول الحركة.
preacher|Preacher curl machine|جهاز باي|biceps||curl|g||10-15|r|2.5|Full stretch at the bottom, slow.|افرد كامل تحت، وببطء.
bandcurl|Band curl|باي بالأستك|biceps||curl|h|band|12-20|r|0|Stand on the band, squeeze at the top.|اقف على الأستك، واعصر فوق.
towelcurl|Backpack curl|باي بشنطة|biceps||curl|h||10-20|b|0|Hold a loaded backpack with both hands.|امسك شنطة مليانة بالإيدين.
pushdown|Cable pushdown|تراي كابل|triceps||tri|g||10-15|r|2.5|Elbows locked at your sides, full lockout.|الكوع ثابت جنبك، وافرد للآخر.
ohext|Overhead triceps extension|تراي فوق الراس|triceps||tri|b|db|10-15|r|1|Elbows point up, long stretch behind the head.|الكوع لفوق، وشد كامل ورا الراس.
skull|Skull crusher|تراي بار نايم|triceps||tri|g||8-12|r|2.5|Lower to your forehead, elbows still.|انزل لجبهتك، والكوع ثابت.
closepush|Close push-up|ضغط ضيق|triceps|chest|tri|h||6-15|b|0|Hands under the chest, elbows brush your ribs.|الإيد تحت الصدر، والكوع لازق في ضلوعك.
chairdip|Chair dip|تراي على كرسي|triceps|chest|tri|h||8-15|b|0|Hips close to the chair, stop at 90°.|المقعدة قريبة من الكرسي، واقف عند ٩٠ درجة.
bandtri|Band triceps extension|تراي بالأستك|triceps||tri|h|band|12-20|r|0|Band behind you, extend overhead.|الأستك وراك، وافرد فوق الراس.
squat|Barbell squat|سكوات بار|quads|glutes,core|squat|g||5-8|r|5|Brace, sit between your hips, knees follow the toes.|شد بطنك، وانزل بين وراكك، والركبة في اتجاه الصوابع.
hack|Hack squat|هاك سكوات|quads|glutes|squat|g||8-12|r|5|Back flat on the pad, go as deep as you control.|ضهرك لازق في السنادة، وانزل على قد ما تتحكم.
legpress|Leg press|جهاز دفع رجل|quads|glutes|squat|g||10-15|r|10|Keep your lower back on the pad.|أسفل ضهرك يفضل لازق في السنادة.
goblet|Goblet squat|سكوات جوبلت|quads|glutes,core|squat|b|db|10-15|r|2|Hold the dumbbell at your chest, elbows inside knees.|الدمبل عند صدرك، والكوع جوه الركبة.
bwsquat|Slow bodyweight squat|سكوات ببطء|quads|glutes|squat|h||15-25|b|0|3 seconds down, 1 second hold.|٣ ثواني نزول، وثانية ثبات.
lunge|Walking lunge|لانجز|quads|glutes,hams|lunge|b|db|10-12|r|2|Per leg. Long step, front heel down.|لكل رجل. خطوة طويلة، والكعب الأمامي ثابت.
bulgarian|Bulgarian split squat|بلغاري|quads|glutes|lunge|b|db|8-12|r|2|Per leg. Back foot on a bench or sofa.|لكل رجل. الرجل اللي ورا على بنش أو كنبة.
revlunge|Reverse lunge|لانج لورا|quads|glutes,hams|lunge|h||10-15|b|0|Per leg. Step back softly.|لكل رجل. ارجع لورا بهدوء.
legext|Leg extension|رفرفة أمامي|quads||quadext|g||10-15|r|5|Hold one second at the top.|اثبت ثانية فوق.
wallsit|Wall sit|كرسي على الحيطة|quads|glutes|quadext|h||30-60|s|0|Thighs level with the floor, back on the wall.|الفخد موازي للأرض، والضهر على الحيطة.
rdl|Romanian deadlift|رومانيان ديدليفت|hams|glutes,back|hinge|g||6-10|r|5|Push hips back, bar slides down the thighs.|رجّع المقعدة لورا، والبار ملامس الفخد.
dbrdl|Dumbbell Romanian deadlift|رومانيان دمبلز|hams|glutes,back|hinge|b|db|8-12|r|2|Flat back, stop when hamstrings stretch.|الضهر مفرود، واقف لما تحس بشد خلفي.
deadlift|Deadlift|ديدليفت|back|hams,glutes,core|hinge|g||4-6|r|5|Bar over mid-foot, push the floor away.|البار فوق نص القدم، وزق الأرض.
kbswing|Kettlebell swing|سوينج كيتل بيل|glutes|hams,core|hinge|b|kb|12-20|r|4|Snap the hips, arms are just ropes.|القوة من الحوض، والدراع زي الحبل.
sldl|Single-leg deadlift|ديدليفت رجل واحدة|hams|glutes,core|hinge|h||8-12|b|0|Per leg. Reach forward, back leg up.|لكل رجل. ميّل لقدام والرجل ورا تطلع.
legcurl|Leg curl|رفرفة خلفي|hams||hamcurl|g||10-15|r|5|Hips down, curl all the way.|الحوض ثابت، واتني للآخر.
slidecurl|Towel leg curl|خلفي بفوطة|hams|glutes|hamcurl|h||6-12|b|0|Heels on a towel on a smooth floor, hips up.|الكعب على فوطة على أرض ناعمة، والحوض مرفوع.
hipthrust|Hip thrust|هيب ثرست|glutes|hams|glute|g||8-12|r|5|Chin down, squeeze hard at the top.|الدقن لتحت، واعصر جامد فوق.
bridge|Glute bridge|كوبري|glutes|hams|glute|h||15-25|b|0|One leg at a time when it gets easy.|رجل واحدة لما يبقى سهل.
calf|Standing calf raise|سمانة واقف|calves||calf|b||10-20|r|5|Full stretch, one second at the top.|شد كامل تحت، وثانية فوق.
seatcalf|Seated calf raise|سمانة قاعد|calves||calf|g||12-20|r|5|Slow, no bouncing.|ببطء، من غير تنطيط.
plank|Plank|بلانك|core|shoulders|core|b||30-60|s|0|Squeeze glutes, ribs down.|اقفش المؤخرة، ونزّل الضلوع.
sideplank|Side plank|بلانك جانبي|core||core|b||20-45|s|0|Per side. Hips high.|لكل جنب. الحوض مرفوع.
cablecrunch|Cable crunch|بطن كابل|core||core|g||10-15|r|2.5|Curl the ribs to the hips.|قرّب الضلوع من الحوض.
hangraise|Hanging knee raise|رفع ركبة على العقلة|core||core|b|bar|8-15|b|0|No swing, lift the hips too.|من غير مرجحة، وارفع الحوض كمان.
deadbug|Dead bug|ديد باج|core||core|b||8-12|b|0|Per side. Lower back stays on the floor.|لكل جنب. أسفل الضهر لازق في الأرض.
birddog|Bird dog|بيرد دوج|core|glutes,back|core|h||8-12|b|0|Per side. Opposite arm and leg, slow.|لكل جنب. دراع ورجل عكس بعض ببطء.
climber|Mountain climber|ماونتن كلايمر|core|shoulders|cardio|b||20-40|s|0|Hands under shoulders, quick knees.|الإيد تحت الكتف، والركبة بسرعة.
jacks|Jumping jacks|جامبنج جاكس|calves|shoulders|cardio|h||30-45|s|0|Soft landing. Step instead of jumping if you like.|انزل بخفة. ممكن خطوة بدل النط.
highknees|High knees|رفع ركبة في المكان|quads|core|cardio|h||20-40|s|0|Tall chest, quick feet.|الصدر مفرود، والرجل سريعة.
burpee|Burpee|بيربي|chest|quads,core|cardio|h||6-12|b|0|Step back instead of jumping for an easier one.|خطوة لورا بدل النط لو عايز أسهل.
inclinewalk|Incline walk|مشي بميل على السير|glutes|calves|steady|g||15-30|m|0|Incline 8 to 12%, you can still talk.|ميل ٨ لـ ١٢٪، وتقدر تتكلم.
bike|Stationary bike|عجلة|quads|calves|steady|g||15-30|m|0|Steady pace, breathing a bit harder.|سرعة ثابتة، ونَفَس أعلى شوية.
rower|Rowing machine|جهاز تجديف|back|quads,core|steady|g||8-15|m|0|Legs first, then back, then arms.|الرجل الأول، وبعدها الضهر، وبعدها الدراع.
walk|Brisk walk|مشي سريع|calves|glutes|steady|b||20-45|m|0|Outside or in a mall, arms moving.|برّه أو في مول، ودراعك بيتحرك.`;export const EXERCISES=Object.fromEntries(f.trim().split(`
`).map(c=>{const[s,i,r,l,t,o,n,h,u,d,p,b,g]=c.split("|"),[m,k]=u.split("-").map(Number);return[s,{id:s,name:[i,r],muscle:l,also:t?t.split(","):[],move:o,where:n,needs:h?h.split(","):[],lo:m,hi:k,unit:d,step:+p,how:[b,g]}]})),NEAR={hpush:["incpush"],incpush:["hpush","vpush"],vpush:["incpush","lateral"],fly:["hpush","incpush"],lateral:["vpush","rear"],rear:["hpull"],vpull:["hpull"],hpull:["vpull","rear"],curl:["hpull"],tri:["hpush"],squat:["lunge"],lunge:["squat"],quadext:["lunge","squat"],hinge:["glute","hamcurl"],hamcurl:["hinge","glute"],glute:["hinge"],calf:[],core:[],cardio:["steady"],steady:["cardio"]},BIG=["hpush","incpush","vpush","vpull","hpull","squat","hinge","lunge"];const e=(c,s,i,r={})=>({name:c,focus:s,place:r.place||"gym",ex:i.split(" ").map(l=>{const[t,o]=l.split("*");return{id:t,sets:+o}}),...r});export const WORKOUTS={full_a:e(["Full body A","فول بودي A"],["chest","back","quads"],"squat*3 bench*3 cablerow*3 legcurl*2 lateral*2 calf*2 plank*2"),full_b:e(["Full body B","فول بودي B"],["back","hams","shoulders"],"rdl*3 pulldown*3 dbohp*3 legpress*3 dbcurl*2 pushdown*2 calf*2"),full_c:e(["Full body C","فول بودي C"],["quads","chest","back"],"hack*3 incdb*3 machrow*3 hipthrust*3 facepull*2 deadbug*2"),easy_a:e(["Machines A","أجهزة A"],["quads","chest","back"],"legpress*3 chestpress*3 cablerow*3 legcurl*2 pushdown*2 plank*2"),easy_b:e(["Machines B","أجهزة B"],["hams","back","shoulders"],"dbrdl*3 pulldown*3 shpress*3 legext*2 preacher*2 deadbug*2"),push:e(["Push","بوش (صدر وكتف وتراي)"],["chest","shoulders","triceps"],"bench*4 incdb*3 dbohp*3 lateral*3 fly*2 pushdown*3"),pull:e(["Pull","بول (ظهر وباي)"],["back","biceps"],"pulldown*4 cablerow*4 dbrow*3 facepull*3 curl*3 hammer*2"),legs:e(["Legs","ليج (رجل)"],["quads","hams","glutes"],"squat*4 rdl*3 legpress*3 legcurl*3 calf*4 plank*2"),push_b:e(["Push B","بوش B"],["shoulders","chest","triceps"],"ohp*3 incbar*3 pecdeck*3 cablelat*4 ohext*3"),pull_b:e(["Pull B","بول B"],["back","biceps"],"pullup*3 row*3 closepull*3 reardelt*3 dbcurl*3"),legs_b:e(["Legs B","ليج B"],["hams","glutes","quads"],"hack*3 hipthrust*3 bulgarian*2 legcurl*3 seatcalf*4 cablecrunch*3"),upper_a:e(["Upper body A","علوي A"],["chest","back","shoulders"],"bench*3 cablerow*3 dbohp*3 pulldown*3 curl*2 pushdown*2"),lower_a:e(["Lower body A","سفلي A"],["quads","hams"],"squat*4 rdl*3 legpress*3 legcurl*3 calf*3 plank*2"),upper_b:e(["Upper body B","علوي B"],["back","chest","shoulders"],"incdb*3 machrow*3 closepull*3 lateral*3 hammer*2 ohext*2"),lower_b:e(["Lower body B","سفلي B"],["glutes","quads"],"hipthrust*3 hack*3 lunge*2 legcurl*3 seatcalf*3 cablecrunch*3"),chest:e(["Chest","صدر"],["chest"],"bench*4 incdb*4 chestpress*3 fly*3 pushup*2"),back:e(["Back","ظهر"],["back"],"pulldown*4 row*4 cablerow*3 dbrow*3 facepull*3"),shoulders:e(["Shoulders","كتف"],["shoulders"],"dbohp*4 shpress*3 lateral*4 reardelt*4 plank*3"),arms:e(["Arms","باي وتراي"],["biceps","triceps"],"curl*4 skull*4 hammer*3 pushdown*3 preacher*2 ohext*2"),chest_tri:e(["Chest & triceps","صدر وتراي"],["chest","triceps"],"bench*4 incdb*3 pecdeck*3 skull*3 pushdown*3"),back_bi:e(["Back & biceps","ظهر وباي"],["back","biceps"],"pulldown*4 row*3 cablerow*3 curl*3 hammer*3"),shoulders_core:e(["Shoulders & core","كتف وبطن"],["shoulders","core"],"dbohp*4 lateral*4 reardelt*3 cablecrunch*3 hangraise*3"),hiit:e(["20-minute burn","حرق ٢٠ دقيقة"],["core","quads"],"jacks*3 bwsquat*3 climber*3 pushup*3 highknees*3",{place:"home",circuit:!0}),core:e(["Core & back care","بطن وصحة الضهر"],["core"],"deadbug*3 sideplank*3 birddog*3 plank*3",{place:"home",circuit:!0}),cardio:e(["Easy cardio","كارديو هادي"],["quads","calves"],"inclinewalk*1 bike*1",{place:"gym",easy:!0})};const a=(c,s,i,r,l,t,o,n={})=>({id:c,name:s,days:i,week:[...r].map(h=>({g:"gym",h:"home",r:"rest"})[h]),workouts:l,level:t,why:o,...n});export const PLANS=[a("start2",["Back to the gym","رجوع للجيم"],2,"grrgrrr",["easy_a","easy_b"],1,["Machines only, easy to learn. The best first month after a break.","أجهزة بس وسهلة. أحسن أول شهر بعد انقطاع."],{kind:"full"}),a("full2",["Full body, 2 days","فول بودي يومين"],2,"grrgrrr",["full_a","full_b"],1,["Two visits hit every muscle twice. The most you can get from two days.","مرتين في الأسبوع وكل عضلة بتشتغل مرتين. أحسن استغلال ليومين."],{kind:"full"}),a("ul2",["Upper / Lower, 2 days","علوي وسفلي يومين"],2,"grrgrrr",["upper_a","lower_a"],1,["One upper day, one lower day. Simple, but each muscle works once.","يوم علوي ويوم سفلي. بسيط، بس كل عضلة مرة واحدة."],{kind:"ul"}),a("full3",["Full body, 3 days","فول بودي ٣ أيام"],3,"grgrgrr",["full_a","full_b","full_c"],1,["Best return for 3 days, and missing a day costs little.","أعلى فايدة لـ٣ أيام، ولو فاتك يوم مش مشكلة كبيرة."],{kind:"full"}),a("ppl3",["Push / Pull / Legs, 3 days","بوش بول ليج ٣ أيام"],3,"grgrgrr",["push","pull","legs"],2,["Focused days: chest, back, legs. Each muscle gets one big day.","كل يوم له تركيز: صدر، ظهر، رجل."],{kind:"ppl"}),a("ul4",["Upper / Lower, 4 days","علوي وسفلي ٤ أيام"],4,"ggrggrr",["upper_a","lower_a","upper_b","lower_b"],2,["Every muscle twice a week with time to recover. Great for losing fat and keeping muscle.","كل عضلة مرتين في الأسبوع مع وقت راحة. ممتاز لنزول الدهون مع الحفاظ على العضل."],{kind:"ul"}),a("split4",["Muscle groups, 4 days","مجموعات عضلية ٤ أيام"],4,"ggrggrr",["chest_tri","back_bi","legs","shoulders_core"],2,["Chest + triceps, back + biceps, legs, shoulders + core.","صدر وتراي، ظهر وباي، رجل، كتف وبطن."],{kind:"split"}),a("ppl5",["Push / Pull / Legs + Upper / Lower, 5 days","بوش بول ليج + علوي سفلي ٥ أيام"],5,"gggrggr",["push","pull","legs","upper_b","lower_b"],3,["Five days and still every muscle twice a week.","٥ أيام وكل عضلة برضه مرتين."],{kind:"ppl"}),a("split5",["One muscle a day, 5 days","كل يوم عضلة ٥ أيام"],5,"gggrggr",["chest","back","legs","shoulders","arms"],3,["The classic: chest, back, legs, shoulders, arms.","الكلاسيك: صدر، ظهر، رجل، كتف، باي وتراي."],{kind:"split"}),a("ppl6",["Push / Pull / Legs twice, 6 days","بوش بول ليج مرتين ٦ أيام"],6,"gggggrg",["push","pull","legs","push_b","pull_b","legs_b"],3,["High volume. Needs good sleep and enough food, so not with a fast cut.","حجم تمرين عالي. محتاج نوم وأكل كويس، فمش مع النزول السريع."],{kind:"ppl"}),a("home3",["Home full body, 3 days","البيت فول بودي ٣ أيام"],3,"hrhrhrr",["full_a","full_b","full_c"],1,["No gym. Exercises fit the equipment you ticked in Settings.","من غير جيم. التمارين على قد الأدوات اللي عندك في الإعدادات."],{kind:"home"}),a("home4",["Home strength + burn, 4 days","البيت قوة وحرق ٤ أيام"],4,"hhrhhrr",["upper_a","hiit","lower_a","core"],2,["Two strength days, one 20-minute burn, one core day.","يومين قوة، ويوم حرق ٢٠ دقيقة، ويوم بطن."],{kind:"home"}),a("mix4",["2 gym + 2 home","يومين جيم + يومين بيت"],4,"ghrghrr",["upper_a","lower_a","hiit","core"],1,["For busy weeks: heavy work at the gym, short sessions at home.","للأسابيع الزحمة: التقيل في الجيم، والقصير في البيت."],{kind:"mix"})],GOALS={fast:{icon:"⚡",name:["Fast fat loss","نزول سريع"],cut:.27,restCut:.32,protein:2.4,fat:.6,aim:[.7,1],weeks:8,say:["A big deficit with high protein for 6 to 8 weeks, then a week or two at maintenance.","عجز كبير مع بروتين عالي لمدة ٦ لـ٨ أسابيع، وبعدها أسبوع أو اتنين على سعرات الثبات."],watch:["Hunger and weaker lifts are normal. If strength drops two weeks in a row, move to a calmer goal.","الجوع وضعف الأوزان طبيعي. لو القوة نزلت أسبوعين ورا بعض، انقل لهدف أهدى."]},cut:{icon:"🎯",name:["Fat loss, keep muscle","نزول دهون بتركيز"],cut:.18,restCut:.26,protein:2.4,fat:.7,aim:[.5,.8],say:["The scale moves steadily and what you lose is mostly fat. More food on training days, less on rest days.","الميزان بينزل بثبات ومعظم اللي بينزل دهون. أكل أكتر أيام التمرين وأقل أيام الراحة."],watch:["Lift heavy: keep the weights on the bar the same while your body gets lighter.","حافظ على أوزانك في التمرين زي ما هي وجسمك بيخف."]},calm:{icon:"🌿",name:["Calm fat loss","نزول هادي"],cut:.13,restCut:.16,protein:2,fat:.8,aim:[.25,.5],say:["A small deficit you hardly feel. Slow, easy to keep for months.","عجز بسيط مش هتحس بيه. بطيء وسهل تكمل عليه شهور."],watch:["Water hides small changes. Judge by the weekly average, not one day.","المية بتخبي التغيير الصغير. احكم بمتوسط الأسبوع مش بيوم واحد."]},recomp:{icon:"🔁",name:["Lose fat, build muscle","نزول دهون مع زيادة عضل"],cut:.03,restCut:.18,protein:2.2,fat:.8,aim:[0,.3],say:["Full food on training days, less on rest days. The scale moves little; the mirror and the waist change.","أكل كامل أيام التمرين وأقل أيام الراحة. الميزان بيتحرك قليل، والوسط والمراية بيتغيروا."],watch:["Works best if you are new, coming back, or carry extra fat. Measure your waist every two weeks.","أحسن نتيجة للمبتدئ أو اللي راجع أو عنده دهون زيادة. قيس وسطك كل أسبوعين."]},maintain:{icon:"⚖️",name:["Stay as I am","ثبات الوزن"],cut:0,restCut:0,protein:1.8,fat:.9,aim:[0,0],say:["Eat what you burn. Good as a break between two fat-loss phases.","تاكل على قد اللي بتحرقه. كويس كاستراحة بين مرحلتين نزول."],watch:["The scale may jump 1 to 2 kg in the first days: that is water, not fat.","الميزان ممكن يزيد ١ لـ٢ كيلو في أول أيام: ده مية مش دهون."]},bulk:{icon:"💪",name:["Build muscle","زيادة عضل"],cut:-.1,restCut:-.05,protein:1.8,fat:.9,aim:[-.4,-.15],say:["A small surplus so most of the gain is muscle.","زيادة بسيطة في الأكل علشان معظم الزيادة تبقى عضل."],watch:["If you gain faster than the aim, trim the calories a little.","لو بتزيد أسرع من الهدف، قلل السعرات شوية."]}};const w=`
egg|Eggs|بيض|12.6|0.7|9.5|protein|50
eggwhite|Egg whites|بياض بيض|10.9|0.7|0.2|protein|33
chicken|Chicken breast, cooked|صدور فراخ مستوية|31|0|3.6|protein|
thigh|Chicken thigh, cooked|وراك فراخ من غير جلد|25|0|9|protein|
beef|Lean beef, cooked|لحمة حمرا قليلة الدهن|27|0|9|protein|
mince|Lean minced beef, cooked|لحمة مفرومة قليلة الدهن|25|0|12|protein|
liver|Beef liver, cooked|كبدة|28|5|5|protein|
tuna|Tuna in water, drained|تونة في مية|25|0|1|protein|
salmon|Salmon, cooked|سلمون|24|0|13|protein|
whitefish|White fish, grilled|سمك أبيض مشوي|24|0|2.5|protein|
shrimp|Shrimp, cooked|جمبري|23|0.5|1|protein|
turkey|Turkey slices|شرايح ديك رومي|18|3|2|protein|
whey|Whey protein|واي بروتين|78|8|6|protein|
greek|Greek yogurt, low fat|زبادي يوناني قليل الدسم|10|4|2|dairy|
yogurt|Yogurt|زبادي|4|5|3.3|dairy|
milk|Milk, low fat|لبن قليل الدسم|3.4|5|1.5|dairy|
cottage|Cottage / Areesh cheese|جبنة قريش|12|3.5|3|dairy|
feta|White cheese|جبنة بيضا|14|4|18|dairy|
halloumi|Halloumi, light|حلومي لايت|24|2|16|dairy|
rice|Rice, cooked|رز مطبوخ|2.7|28|0.3|carbs|
basmati|Kabsa rice, cooked|رز كبسة|3|27|3|carbs|
pasta|Pasta, cooked|مكرونة مسلوقة|5.5|30|1|carbs|
potato|Potato, baked or boiled|بطاطس مسلوقة أو فرن|2|20|0.1|carbs|
sweetpot|Sweet potato|بطاطا|2|20|0.1|carbs|
oats|Oats, dry|شوفان|13|60|7|carbs|
baladi|Baladi bread|عيش بلدي|9|50|1.5|carbs|
toast|Whole-wheat toast|توست أسمر|12|43|3.5|carbs|
foul|Foul medames|فول مدمس|7|16|1|carbs|
lentil|Lentils, cooked|عدس مطبوخ|9|20|0.4|carbs|
chickpea|Chickpeas, cooked|حمص|8.5|24|2.6|carbs|
koshari|Koshari|كشري|5.5|29|3|carbs|
freekeh|Freekeh, cooked|فريك مطبوخ|5|25|1|carbs|
banana|Banana|موز|1.1|22|0.3|fruit|
apple|Apple|تفاح|0.3|13|0.2|fruit|
dates|Dates|تمر|2|73|0.3|fruit|8
berries|Berries|توت وفراولة|0.8|9|0.3|fruit|
orange|Orange|برتقال|0.9|10|0.1|fruit|
honey|Honey|عسل|0.3|82|0|fruit|
salad|Green salad|سلطة خضرا|1.2|4|0.2|veg|
cucumber|Cucumber & tomato|خيار وطماطم|0.8|3|0.2|veg|
broccoli|Broccoli|بروكلي|2.8|6|0.4|veg|
zucchini|Courgette|كوسة|1.2|3|0.3|veg|
spinach|Spinach|سبانخ|2.9|3|0.4|veg|
molokhia|Molokhia|ملوخية|4|5|1.5|veg|
okra|Okra in tomato|بامية بالصلصة|1.8|7|1|veg|
peppers|Peppers & onions|فلفل وبصل|1|7|0.3|veg|
soup|Vegetable soup|شوربة خضار|1.2|6|0.8|veg|
oil|Olive oil|زيت زيتون|0|0|100|fat|
avocado|Avocado|أفوكادو|2|3|15|fat|
nuts|Almonds or mixed nuts|لوز أو مكسرات|20|12|52|fat|
peanut|Peanut butter|زبدة فول سوداني|24|16|50|fat|
tahini|Tahini|طحينة|18|14|55|fat|
butter|Butter or ghee|زبدة أو سمنة|0.5|0|82|fat|
olives|Olives|زيتون|1|3|15|fat|
darkchoc|Dark chocolate 80%|شوكولاتة غامقة|8|30|46|fat|`;export const FOODS=Object.fromEntries(w.trim().split(`
`).map(c=>{const[s,i,r,l,t,o,n,h]=c.split("|");return[s,{id:s,name:[i,r],p:+l,c:+t,f:+o,kcal:Math.round(+l*4+ +t*4+ +o*9),group:n,piece:+h||0}]})),FOOD_GROUPS={protein:["Protein","بروتين"],dairy:["Dairy","ألبان"],carbs:["Carbs","نشويات"],fruit:["Fruit & sweet","فاكهة وحلو"],veg:["Vegetables","خضار"],fat:["Fats","دهون"]};const y=`
eggs_toast|Eggs, toast and cucumber|بيض وتوست وخيار|b|egg 150 p, toast 60 c, cucumber 150 x, oil 5 f
foul_eggs|Foul with eggs|فول وبيض|b|foul 200 c, egg 100 p, baladi 45 c, tahini 10 f, cucumber 150 x
oats_whey|Protein oats with banana|شوفان بالبروتين والموز|bq|oats 50 c, whey 30 p, milk 200 x, banana 80 c, peanut 10 f
greek_bowl|Greek yogurt, oats and berries|زبادي يوناني وشوفان وتوت|bq|greek 250 p, oats 35 c, berries 100 x, nuts 15 f, honey 8 c
areesh|Areesh cheese, bread and olive oil|جبنة قريش وعيش وزيت زيتون|bq|cottage 200 p, baladi 70 c, cucumber 200 x, oil 7 f
turkey_sand|Turkey and cheese sandwich|ساندوتش ديك رومي وجبنة|bq|turkey 120 p, toast 90 c, feta 25 f, cucumber 100 x
omelette|Omelette with vegetables|أومليت بالخضار|bl|egg 150 p, eggwhite 100 p, spinach 80 x, peppers 60 x, feta 25 f
halloumi_eggs|Eggs with halloumi and avocado|بيض وحلومي وأفوكادو|bl|egg 150 p, halloumi 50 p, avocado 70 f, cucumber 150 x
chicken_rice|Grilled chicken and rice|فراخ مشوية ورز|m|chicken 160 p, rice 180 c, salad 200 x, oil 8 f
kabsa|Lighter chicken kabsa|كبسة فراخ خفيفة|m|thigh 170 p, basmati 180 c, salad 200 x, yogurt 80 x
molokhia_ch|Molokhia, chicken and rice|ملوخية وفراخ ورز|m|chicken 160 p, molokhia 200 x, rice 160 c, butter 5 f
okra_beef|Okra with beef and rice|بامية باللحمة والرز|m|beef 140 p, okra 250 x, rice 150 c, oil 4 f
kofta|Kofta, bread, tahini and salad|كفتة وعيش وطحينة وسلطة|m|mince 150 p, baladi 80 c, tahini 10 f, salad 200 x
fish_rice|Grilled fish, rice and tahini|سمك مشوي ورز وطحينة|m|whitefish 200 p, rice 170 c, tahini 15 f, salad 200 x
salmon_pot|Salmon and potatoes|سلمون وبطاطس|m|salmon 150 p, potato 230 c, broccoli 200 x
pasta_mince|Pasta with minced beef|مكرونة باللحمة المفرومة|m|mince 130 p, pasta 180 c, peppers 100 x, salad 150 x
tuna_pasta|Tuna pasta salad|سلطة مكرونة بالتونة|mq|tuna 140 p, pasta 170 c, cucumber 150 x, oil 12 f
shawarma|Home shawarma bowl|شاورما بيتي في طبق|m|thigh 170 p, baladi 65 c, tahini 10 f, salad 200 x, peppers 80 x
koshari_ch|Small koshari with chicken|كشري صغير وفراخ|m|chicken 140 p, koshari 220 c, salad 200 x, oil 5 f
lentil_ch|Lentil soup, chicken and bread|شوربة عدس وفراخ وعيش|m|chicken 130 p, lentil 220 c, baladi 35 c, oil 8 f, salad 150 x
liver_al|Alexandrian liver and bread|كبدة إسكندراني وعيش|m|liver 160 p, peppers 120 x, baladi 85 c, oil 10 f, salad 100 x
shrimp_freek|Shrimp with freekeh|جمبري بالفريك|m|shrimp 180 p, freekeh 190 c, broccoli 150 x, oil 12 f
steak_pot|Beef steak and baked potato|ستيك وبطاطس فرن|m|beef 170 p, potato 230 c, salad 200 x, oil 5 f
chicken_sweet|Chicken, sweet potato and broccoli|فراخ وبطاطا وبروكلي|m|chicken 160 p, sweetpot 230 c, broccoli 200 x, oil 10 f
steak_salad|Steak salad with avocado|سلطة ستيك وأفوكادو|ml|beef 180 p, salad 250 x, avocado 80 f, oil 10 f
chicken_alfredo|Chicken with courgette and cheese|فراخ بالكوسة والجبنة|ml|thigh 180 p, zucchini 250 x, feta 40 f, oil 10 f
salmon_greens|Salmon with buttered greens|سلمون وخضار بالزبدة|ml|salmon 180 p, spinach 200 x, butter 10 f, broccoli 100 x
kofta_low|Kofta, tahini and salad, no bread|كفتة وطحينة وسلطة من غير عيش|ml|mince 180 p, tahini 20 f, salad 250 x, olives 30 f
tuna_avo|Tuna and avocado salad|سلطة تونة وأفوكادو|mlq|tuna 170 p, avocado 90 f, cucumber 200 x, oil 12 f
grill_mix|Mixed grill and salad|مشويات وسلطة|ml|chicken 110 p, beef 90 p, salad 250 x, tahini 20 f, oil 8 f
shake|Protein shake and banana|بروتين شيك وموزة|sq|whey 30 p, milk 200 x, banana 100 c
yog_fruit|Greek yogurt and fruit|زبادي يوناني وفاكهة|sq|greek 200 p, apple 120 c, nuts 8 f
dates_nuts|Dates, nuts and whey|تمر ومكسرات وواي|sq|dates 24 c, nuts 12 f, whey 20 p
areesh_snack|Areesh cheese and cucumber|جبنة قريش وخيار|slq|cottage 180 p, cucumber 150 x, oil 4 f
tuna_toast|Tuna on toast|تونة على توست|sq|tuna 90 p, toast 45 c, cucumber 80 x, oil 3 f
eggs_snack|Boiled eggs and olives|بيض مسلوق وزيتون|slq|egg 100 p, olives 30 f, cucumber 100 x
whey_nuts|Whey and almonds|واي ولوز|slq|whey 30 p, nuts 20 f
greek_choc|Greek yogurt and dark chocolate|زبادي يوناني وشوكولاتة غامقة|slq|greek 200 p, darkchoc 10 f
hummus_ck|Chickpeas and yogurt|حمص وزبادي|sq|chickpea 90 c, greek 130 p, oil 4 f
soup_eggs|Vegetable soup and eggs|شوربة خضار وبيض|r|soup 300 x, egg 100 p, potato 100 c
yog_banana|Yogurt and banana|زبادي وموزة|r|greek 170 p, banana 80 c, honey 5 c
fish_zucc|White fish, courgette and a little rice|سمك أبيض وكوسة ورز بسيط|r|whitefish 140 p, zucchini 200 x, rice 80 c, oil 6 f
soup_ch|Chicken and vegetable soup|شوربة فراخ وخضار|r|chicken 110 p, soup 350 x, rice 60 c, oil 4 f`;export const MEALS=Object.fromEntries(y.trim().split(`
`).map(c=>{const[s,i,r,l,t]=c.split("|");return[s,{id:s,name:[i,r],tags:l,items:t.split(", ").map(o=>{const[n,h,u]=o.split(" ");return{food:n,g:+h,role:u}})}]})),STYLES={three:{icon:"🍽️",name:["3 meals and a snack","٣ وجبات وسناك"],say:["The easy one: breakfast, lunch, dinner.","الأسهل: فطار وغدا وعشا."],slots:[["breakfast","b","08:00"],["lunch","m","14:00"],["snack","s","17:30"],["dinner","m","20:30"]]},two:{icon:"⏳",name:["16:8, two meals","١٦:٨ وجبتين"],say:["Eat between 1 pm and 9 pm. Coffee, tea and water before that.","أكلك من ١ الضهر لـ٩ بالليل. قبل كده مية وقهوة وشاي بس."],slots:[["first","m","13:00"],["snack","s","17:00"],["last","m","20:30"]]},omad:{icon:"1️⃣",name:["One meal a day","وجبة واحدة في اليوم"],say:["One big meal and something after it. Hard to reach the protein, so the shake matters.","وجبة كبيرة وحاجة بعدها. البروتين صعب يكمل، فالشيك مهم."],slots:[["main","m","18:00"],["side","m","18:15"],["after","s","19:30"]]},low:{icon:"🥑",name:["Low carb / keto","لو كارب / كيتو"],low:!0,say:["About 50 g of carbs or less a day. Heavy lifting can feel harder in the first weeks.","حوالي ٥٠ جم نشويات أو أقل في اليوم. التمرين التقيل ممكن يبقى أصعب في أول أسابيع."],slots:[["breakfast","bl","10:00"],["lunch","ml","15:00"],["snack","sl","18:00"],["dinner","ml","20:30"]]},low1:{icon:"🥩",name:["Keto, one meal","كيتو وجبة واحدة"],low:!0,say:["One low-carb meal and a small one after it.","وجبة واحدة لو كارب وحاجة صغيرة بعدها."],slots:[["main","ml","18:00"],["side","ml","18:15"],["after","sl","19:30"]]},five:{icon:"🏋️",name:["5 small meals","٥ وجبات صغيرة"],say:["Protein spread over the day. Good for building muscle.","البروتين متوزع على اليوم. كويس لزيادة العضل."],slots:[["breakfast","b","08:00"],["snack","s","11:00"],["lunch","m","14:00"],["snack2","s","17:30"],["dinner","m","20:30"]]},ramadan:{icon:"🌙",name:["Ramadan","رمضان"],say:["Iftar, a snack after taraweeh, suhoor. Lift 1 to 2 hours after iftar.","فطار، وسناك بعد التراويح، وسحور. التمرين بعد الفطار بساعة أو ساعتين."],slots:[["iftar","m","18:15"],["taraweeh","s","21:30"],["suhoor","b","04:00"]]},refeed:{icon:"🍲",name:["Easy food after a fast","أكل خفيف بعد الصيام"],hidden:!0,say:["",""],slots:[["first","r","13:00"],["snack","r","17:00"],["last","r","20:30"]]}},SLOTS={breakfast:["Breakfast","فطار"],lunch:["Lunch","غدا"],dinner:["Dinner","عشا"],snack:["Snack","سناك"],snack2:["Second snack","سناك تاني"],first:["First meal","أول وجبة"],last:["Last meal","آخر وجبة"],main:["The meal","الوجبة"],side:["Second plate","الطبق التاني"],after:["After it","بعدها"],iftar:["Iftar","الفطار"],taraweeh:["After taraweeh","بعد التراويح"],suhoor:["Suhoor","السحور"]},STRETCHES=[["catcow",["Cat-cow","القطة والبقرة"],["10 slow breaths","١٠ أنفاس ببطء"]],["hipflexor",["Hip flexor stretch","شد مقدمة الحوض"],["45 seconds each side","٤٥ ثانية لكل جنب"]],["hamstring",["Hamstring stretch","شد خلفي الرجل"],["45 seconds each leg","٤٥ ثانية لكل رجل"]],["pigeon",["Figure-4 glute stretch","شد المؤخرة شكل ٤"],["45 seconds each side","٤٥ ثانية لكل جنب"]],["doorway",["Doorway chest stretch","شد الصدر على الباب"],["45 seconds","٤٥ ثانية"]],["thoracic",["Open book rotation","لف الضهر على الجنب"],["8 each side","٨ لكل جنب"]]];
