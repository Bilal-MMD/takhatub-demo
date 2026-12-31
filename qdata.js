// ===== محتوى بنك الأسئلة: كل النصوص هنا، والمحرك في bank.js =====
// النص بالمصري. الليبي بيتحول من جدول الكلمات في bank.js، ومسودة لحد ما يراجعها حد من ليبيا.
window.QD={
// بنعمل بيها إيه: [الحاجة، الفعل]
use:`sciss نقص الورق|knife نقطع الخضار|spoon نشرب الشوربة|fork ناكل المكرونة|plate نغرف الأكل|cup نشرب الشاي|pot نطبخ الأكل|fridge نبرّد الأكل|tv نتفرج على الكرتون|phone نكلم تيتة|table ناكل كلنا حواليها|washer نغسل الهدوم|stove نسخن الأكل|broom نكنس الأرض|bucket نشيل المية|iron نكوي القميص|fan نهوّي في الحر|mirror نشوف شكلنا|sofa نستقبل الضيوف|ward نعلّق الهدوم|tissue نمسح مناخيرنا|clock نعرف الساعة كام|kettle نغلي المية|towel ننشف جسمنا|comb نسرّح شعرنا|tbrush نغسل سناننا|soap نغسل إيدينا|key نفتح الباب|pillow نريّح راسنا|bed ننام|lamp ننوّر الأوضة|umbr نحتمي من المطر|lock نقفل الباب|ladder نطلع لفوق
bag نشيل الكتب|pencil نكتب|book نعمل الواجب|eraser نمسح الغلط|sharp نبري القلم|ruler نرسم خط مستقيم|crayon نلوّن الرسمة|story نقرا حكاية|glue نلزق الورق|ball نلعب ماتش|blocks نبني برج|kite نطيّر حاجة في الهوا|puzzle نركّب صورة|drum نعمل مزيكا|swing نتمرجح|slide نتزحلق|rope ننط الحبل|whistle نصفّر|teddy نحضن حاجة طرية
jacket ندفي جسمنا|gloves ندفي إيدينا|scarf ندفي رقبتنا|boots نمشي في المطر|slipper نمشي في البيت|cap نحمي راسنا من الشمس|belt نمسك البنطلون|pajama نجهز للنوم|what ندفي راسنا|purse نشيل الفلوس|socks ندفي رجلينا
bus نروح الرحلة كلنا|plane نسافر فوق السحاب|boat نمشي على وش المية|train نسافر على القضبان|bike نحرك البدال برجلينا|ambul نودي العيان المستشفى|firet نطفي الحريق|garbage نشيل الزبالة|tractor نحرت الأرض|truck ننقل العفش|crane نرفع الحاجات التقيلة|excav نحفر الأرض
eye نشوف الألوان|ear نسمع الأصوات|nose نشم الورد|mouth نتكلم|teeth نمضغ الأكل|hand نمسك القلم|foot نشوط الكورة|finger نشاور|p_tongue ندوق الأكل|bottle نشرب لما نعطش|honey نحلّي اللبن`,
// حاجات وظيفتها قريبة: ماتظهرش سوا
usex:`jacket gloves scarf boots slipper what socks pajama cap|sofa bed pillow table|pot stove kettle fridge|spoon fork knife plate cup bottle table honey pot|pencil crayon book ruler puzzle story eraser glue|bus train boat bike plane tractor ambul truck foot slipper boots garbage crane excav|eye mirror tv story|towel tissue soap washer|key lock|ear drum whistle|mouth teeth p_tongue phone spoon fork|hand finger spoon fork pencil key|ball foot bike rope swing|ladder crane|fan fridge umbr cap|bag purse ward truck hand bucket garbage|sciss knife|blocks puzzle glue|teddy pillow bed pajama|lamp stove|clock phone|plane kite|soap tbrush towel|broom garbage bucket`,
jobt:'sciss j_barber|pot j_chef|tractor j_farmer|bus j_driver|plane j_pilot|firet fire|police j_police|broom j_clean|story teacher|boat j_fisher|pita baker|ambul j_nurse|ladder j_paint|knife j_butch|tbrush j_dent|car j_mech|apple j_green|dress j_tailor|chair j_carp|rabbit j_vet',
pair:`tbrush tpaste|lock key|spoon soup|pencil book|shoes socks|bed pillow|cup tea|fork knife|broom bucket|iron cshirt|comb hair|soap hand|umbr boots|sharp pencil|bag story|bee honey|cow milk|hen egg|sheep sweater|monkey banana|rabbit carrot|mouse cheese|cat fish|goat lett|carriage horse|plane j_pilot|bus j_driver|firet fire|police j_police|ambul doctor|tractor j_farmer|pita baker|sciss j_barber|pot j_chef|shrimp j_fisher|knife j_butch|chair j_carp|dress j_tailor|dog j_vet|teeth j_dent|orange j_green|story teacher|car j_mech|ladder j_paint|garbage j_clean|glasses eye|gloves finger|scarf p_neck|foot shoes|orange juice|tomato pasta|cheese pizza|pita foul|rice chick|choco cake|icecr sun|cap sun|kettle tea|stove pot|washer socks|ward coat|sofa tv|fridge bottle|table plate|lamp room|tissue nose|belt pants|tie cshirt|pajama bed|slipper bath|butter rose|kite balloon|crane truck|dates camel|ship whale|swing slide|wolf sheep|croc hippo|doll teddy|lemon tea|garlic onion|towel bath|drum ear|whistle mouth|puzzle hand|eraser pencil|school bag|gazel lion|clock j_driver|j_eng crane|j_nurse bed|snake egg|potato fork`,
// بنلاقيها فين: مكان: [الاسم، الليبي، أماكن ماتنفعش جنبه، الحاجات]
place:{
kitchen:['في المطبخ','في المطبخ','room bath','fridge stove pot kettle fork knife spoon plate cup onion rice'],
bath:['في الحمام','في الحمام','kitchen room','soap tbrush tpaste towel'],
room:['في أوضة النوم','في غرفة النوم','bath kitchen school','bed pillow ward pajama'],
school:['في المدرسة','في المدرسة','room','teacher bag ruler sharp eraser'],
garden:['في الجنينة','في الجنينة','farm forest sky street','swing slide seesaw butter rose'],
sea:['في البحر','في البحر','street','fish dolphin whale octo crab shrimp ship'],
sky:['في السما','في السماء','garden sea street','plane heli balloon kite sun'],
farm:['في المزرعة','في المزرعة','garden forest street','cow sheep goat hen rooster tractor j_farmer'],
forest:['في الغابة','في الغابة','garden farm','lion tiger eleph monkey zebra rhino wolf bear giraf'],
street:['في الشارع','في الشارع','sky garden farm sea','car bus taxi tuktuk police tram garbage minib moto'],
hosp:['في المستشفى','في المستشفى','school street','doctor j_nurse ambul'],
bakery:['في الفرن','في المخبز','kitchen street','baker pita'],
desert:['في الصحرا','في الصحراء','farm forest garden','camel']},
job:{doctor:'بيكشف على العيان',teacher:'بتعلمنا القراية',baker:'بيخبز العيش',fire:'بيطفي الحريق',j_eng:'بيبني العمارات',j_nurse:'بتساعد الدكتور في المستشفى',j_police:'بيمسك الحرامي',j_farmer:'بيزرع الأرض',j_carp:'بيعمل الكراسي من الخشب',j_plumb:'بيصلح الحنفية',j_paint:'بيدهن الحيطان',j_barber:'بيقص الشعر',j_tailor:'بتخيط الهدوم',j_butch:'بيبيع اللحمة',j_fisher:'بيصطاد السمك',j_pilot:'بيسوق الطيارة',j_chef:'بيطبخ في المطعم',j_driver:'بيسوق الأوتوبيس',j_mech:'بيصلح العربية',j_clean:'بينضف الشارع',j_dent:'بتعالج السنان',j_vet:'بيعالج الحيوانات',j_green:'بيبيع الفاكهة',j_photo:'بتصوّر الناس'},
// ليه: صورة أو -، السؤال، الصح، غلط، غلط
why:`g_rain ليه البنت ماسكة شمسية؟/عشان الدنيا بتمطر/عشان جعانة/عشان نعسانة
b_wash ليه الولد بيغسل إيده؟/عشان إيده وسخة/عشان بردان/عشان عطشان
b_brush ليه بنغسل سناننا؟/عشان ماتسوّسش/عشان ننام أسرع/عشان نجري
b_drink ليه الولد بيشرب؟/عشان عطشان/عشان زعلان/عشان بردان
b_eat ليه الولد بياكل؟/عشان جعان/عشان نعسان/عشان مستعجل
b_sleep ليه الولد نايم؟/عشان تعبان/عشان جعان/عشان بيلعب
v_cry ليه الولد بيعيط؟/عشان لعبته ضاعت/عشان فرحان/عشان شبعان
v_laugh ليه الولد بيضحك؟/عشان سمع نكتة/عشان وقع/عشان تعبان
jacket ليه بنلبس الجاكيت؟/عشان الجو برد/عشان الجو حر/عشان ننام
fan ليه بنشغّل المروحة؟/عشان الجو حر/عشان الجو برد/عشان ننوّر الأوضة
umbr ليه بنشيل الشمسية؟/عشان مانتبلّش/عشان نجري أسرع/عشان ناكل
v_water ليه الولد بيسقي الزرع؟/عشان الزرع يكبر/عشان الزرع ينام/عشان ينضف إيده
pl_dry ليه الزرعة دبلت؟/عشان محدش سقاها/عشان كبيرة/عشان نايمة
v_sweep ليه الولد بيكنس؟/عشان الأرض وسخة/عشان الأرض بردانة/عشان جعان
i_ice ليه الآيس كريم بيسيح؟/عشان الجو حر/عشان طعمه حلو/عشان لونه أبيض
o_ball ليه البالونة فرقعت؟/عشان الشوك خرمها/عشان لونها أحمر/عشان خفيفة
o_glass ليه الكوباية اتكسرت؟/عشان وقعت على الأرض/عشان فيها مية/عشان نضيفة
doctor ليه بنروح للدكتور؟/عشان عيانين/عشان نشتري لعب/عشان نلعب كورة
j_dent ليه بنروح لدكتورة السنان؟/عشان سناننا بتوجعنا/عشان شعرنا طويل/عشان جعانين
j_barber ليه بنروح للحلاق؟/عشان شعرنا طويل/عشان سناننا بتوجعنا/عشان عطشانين
fridge ليه بنحط اللبن في الثلاجة؟/عشان مايفسدش/عشان يسخن/عشان يلعب
stove ليه مانلمسش البوتاجاز؟/عشان بيحرق/عشان بارد/عشان صغير
knife ليه مانلعبش بالسكينة؟/عشان بتعوّر/عشان طرية/عشان بتغني
glasses ليه بنلبس النظارة؟/عشان نشوف كويس/عشان نسمع كويس/عشان ندفى
boots ليه بنلبس البوت؟/عشان رجلينا ماتتبلّش/عشان ننام/عشان إيدينا تدفى
soap ليه بنستعمل الصابون؟/عشان الميكروب يروح/عشان ناكله/عشان نلعب
comb ليه بنسرّح شعرنا؟/عشان يبقى مترتب/عشان يبقى أكل/عشان نسمع
key ليه بنشيل المفتاح؟/عشان نفتح الباب/عشان نكتب/عشان نشرب
cap ليه بنلبس الكاب؟/عشان الشمس قوية/عشان الدنيا ليل/عشان جعانين
v_shoe ليه الولد بيلبس الجزمة؟/عشان خارج/عشان هينام/عشان بيستحمى
b_read ليه الولد بيقرا؟/عشان يتعلم/عشان يعطش/عشان يتبل
lamp ليه بنولّع النور؟/عشان الدنيا ضلمة/عشان الدنيا حر/عشان عطشانين
tissue ليه بنستعمل المناديل؟/عشان عندنا برد/عشان عندنا امتحان/عشان شبعنا
v_hug ليه الولد بيحضن الدبدوب؟/عشان بيحبه/عشان زعلان منه/عشان بياكله
ambul ليه عربية الإسعاف بتجري؟/عشان معاها عيان/عشان بتلعب/عشان فاضية
police ليه بنقف في الإشارة الحمرا؟/عشان نعدي بأمان/عشان ننام/عشان نجري
iron ليه بنكوي القميص؟/عشان يتفرد/عشان يتبل/عشان يصغر
washer ليه بنغسل الهدوم؟/عشان وسخة/عشان جديدة/عشان صغيرة
pencil ليه بنبري القلم؟/عشان سنّه خلص/عشان لونه أصفر/عشان نضيف
bag ليه بناخد شنطة المدرسة؟/عشان نشيل الكتب/عشان ننام فيها/عشان نطير
bee ليه مانمسكش النحلة؟/عشان بتلسع/عشان بتغني/عشان بتنام
juice ليه بنشرب العصير؟/عشان مفيد وطعمه حلو/عشان بينضف الأرض/عشان بيقص الورق
v_open ليه الولد بيفتح الباب؟/عشان حد بيخبط/عشان الباب جعان/عشان بيرسم
p_empty ليه الطبق بقى فاضي؟/عشان الأكل اتاكل/عشان الطبق كبير/عشان الطبق أبيض
crane ليه بنستعمل الونش؟/عشان الحاجة تقيلة/عشان الحاجة خفيفة/عشان نعطش`,
how:`v_climb إزاي نوصل للدور اللي فوق؟/بالسلم/بالمعلقة/بالمشط
plane إزاي نسافر بلد بعيدة؟/بالطيارة/بالمرجيحة/بالكرسي
key إزاي نفتح القفل؟/بالمفتاح/بالمعلقة/بالقلم
v_phone إزاي نكلم تيتة وهي بعيدة؟/بالتليفون/بالكوباية/بالشراب
sharp إزاي نبري القلم؟/بالبراية/بالصابونة/بالفوطة
eraser إزاي نمسح الغلط؟/بالأستيكة/بالشوكة/بالجزمة
towel إزاي ننشف إيدينا؟/بالفوطة/بالمية/بالقلم
soap إزاي ننضف إيدينا؟/بالمية والصابون/بالورق والقلم/بالتراب
cake إزاي نعمل كيكة؟/بالدقيق والبيض والسكر/بالرمل والمية/بالورق والصمغ
q_or2 إزاي نعمل عصير برتقال؟/نعصر البرتقال/نكوي البرتقال/نكنس البرتقال
v_water إزاي الزرعة تكبر؟/نسقيها كل يوم/نحطها في الثلاجة/نقفل عليها الدولاب
v_sweep إزاي ننضف الأرض؟/بالمقشة/بالمشط/بالشوكة
b_brush إزاي نغسل سناننا؟/بالفرشة والمعجون/بالمقص والورق/بالمعلقة
jacket إزاي ندفى في البرد؟/نلبس جاكيت/نلبس شورت/نفتح الشباك
fan إزاي نهوّي في الحر؟/نشغّل المروحة/نلبس بالطو/نولّع البوتاجاز
police إزاي نعدي الشارع؟/نمسك إيد ماما/نجري لوحدنا/نغمض عينينا
bus إزاي نروح المدرسة؟/بالأوتوبيس/بالمرجيحة/بالبالونة
boat إزاي نمشي على وش البحر؟/بالمركب/بالعجلة/بالقطر
fork إزاي ناكل المكرونة؟/بالشوكة/بالمشط/بالمفتاح
sciss إزاي نقص الورق؟/بالمقص/بالمعلقة/بالكورة
glue إزاي نلزق الصورة؟/بالصمغ/بالمية/بالملح
bed إزاي نستعد للنوم؟/نلبس البيجامة/نلبس الجزمة/نشيل الشنطة
story إزاي نعرف الحكاية؟/نقرا القصة/ناكل القصة/نغسل القصة
v_draw إزاي نلوّن الرسمة؟/بالألوان/بالصابون/بالمفتاح
washer إزاي ننضف الهدوم؟/في الغسالة/في الثلاجة/في التليفزيون`,
when:`b_sleep بننام إمتى؟/بالليل/وإحنا بنجري/وإحنا بناكل
sun الشمس بتطلع إمتى؟/الصبح/نص الليل/بعد العشا
umbr بنفتح الشمسية إمتى؟/لما الدنيا تمطر/لما ننام/لما ناكل
b_brush بنغسل سناننا إمتى؟/بعد الأكل/وإحنا نايمين/وإحنا في الشارع
b_wash بنغسل إيدينا إمتى؟/قبل الأكل/وإحنا نايمين/وإحنا بنجري
jacket بنلبس الجاكيت إمتى؟/في الشتا/في الصيف/في البحر
sandal بنلبس الصندل إمتى؟/في الصيف/في المطر/في التلج
b_drink بنشرب مية إمتى؟/لما نعطش/لما نبرد/لما نزعل
b_eat بنفطر إمتى؟/الصبح/نص الليل/قبل ما نصحى
doctor بنروح للدكتور إمتى؟/لما نتعب/لما نلعب/لما نفرح
lamp بننوّر النور إمتى؟/لما الدنيا تضلم/لما الشمس تطلع/لما نخرج
bag بناخد شنطة المدرسة إمتى؟/وإحنا رايحين المدرسة/وإحنا رايحين ننام/وإحنا في الحمام
melon بناكل البطيخ إمتى؟/في الصيف/وإحنا نايمين/قبل ما نصحى
towel بنستعمل الفوطة إمتى؟/بعد ما نستحمى/قبل ما نستحمى/وإحنا بناكل
tissue بنمسك منديل إمتى؟/لما نعطس/لما نجري/لما نكتب
v_wave بنقول باي باي إمتى؟/وإحنا ماشيين/وإحنا نايمين/وإحنا بناكل
gift بنجيب هدية إمتى؟/في عيد الميلاد/لما نتخانق/لما ننام
v_clap بنسقف إمتى؟/لما حد ينجح/لما حد يعيط/لما حد ينام`,
// الماضي: عمل إيه
past:`b_eat أكل موزة|أكل موزة;b_drink شرب لبن|شرب حليب;b_sleep نام|رقد;b_run جري في الجنينة|جرى في الجنينة;b_read قرا كتاب|قرا كتاب;b_write كتب الواجب|كتب الواجب;b_wash غسل إيده|غسل يديه;b_brush غسل سنانه|غسل سنانه;b_play لعب كورة|لعب كورة;v_sit قعد على الكرسي|قعد على الكرسي;v_jump نط|نقز;v_cry عيط|بكى;v_laugh ضحك|ضحك;v_draw رسم|رسم;v_comb سرّح شعره|مشط شعره;v_open فتح الباب|فتح الباب;v_climb طلع السلم|طلع في الدروج;v_bike ركب العجلة|ركب الدراجة;v_water سقى الزرع|سقى الزرع;v_build بنى برج|بنى برج;v_sweep كنس الأرض|كنس الأرض;v_throw رمى الكورة|رمى الكورة;v_hug حضن الدبدوب|حضن الدبدوب;v_phone اتكلم في التليفون|تكلم في التلفون;v_music سمع مزيكا|سمع موسيقى;v_clap سقّف|صفق;v_wave قال باي باي|قال باي باي;v_shoe لبس جزمته|لبس كندرته;g_eat أكلت تفاحة|كلت تفاحة;g_drink شربت مية|شربت ماء;g_sleep نامت|رقدت;g_run جريت في الجنينة|جرت في الجنينة;g_read قرت كتاب|قرت كتاب;g_write كتبت الواجب|كتبت الواجب;g_rain مشيت بالشمسية|مشت بالمظلة;g_sit قعدت على الكرسي|قعدت على الكرسي;g_cat حضنت القطة|حضنت القطوسة`,
// تسلسل منطقي: الصور بالترتيب، والجملة اللي تتقال في الآخر
chain:`q_egg1 q_egg2 q_egg3 البيضة فقست وطلع منها كتكوت
h_dirty b_wash h_clean إيده كانت وسخة، غسلها، بقت نضيفة
q_pl1 q_pl2 q_pl3 البذرة كبرت وبقت وردة
q_or1 q_or2 q_or3 البرتقال اتعصر وبقى عصير
i_glass o_glass v_sweep الكوباية وقعت واتكسرت، وبعدين كنسنا الإزاز
pl_dry v_water pl_ok الزرعة كانت دبلانة، سقاها، وكبرت
v_shoe v_open v_bike لبس جزمته، فتح الباب، وركب العجلة
p_full b_eat p_empty الطبق كان مليان، كلنا، وبقى فاضي
s1a s1b s1c s1d حكاية الكورة
s2a s2b s2c s2d حكاية القطة`,
// جمل طويلة على صور موجودة
long:`b_play الولد بيلعب كورة في الجنينة
b_brush الولد بيغسل سنانه في الحمام
b_sleep الولد نايم في السرير
b_drink الولد بيشرب لبن في المطبخ
b_eat الولد بياكل موزة صفرا
b_read الولد بيقرا كتاب كبير
b_write الولد بيكتب بالقلم الأصفر
b_run الولد بيجري في الجنينة
b_wash الولد بيغسل إيده بالصابونة
v_sit الولد قاعد على الكرسي
v_draw الولد بيرسم بالألوان
v_open الولد بيفتح الباب الخشب
v_climb الولد طالع على السلم
v_bike الولد راكب عجلة خضرا
v_water الولد بيسقي الزرع بالمية
v_build الولد بيبني برج عالي
v_sweep الولد بيكنس أرض المطبخ
v_throw الولد بيرمي الكورة الحمرا
v_hug الولد بيحضن الدبدوب البني
v_phone الولد بيتكلم في التليفون
g_eat البنت بتاكل تفاحة حمرا
g_drink البنت بتشرب مية في المطبخ
g_sleep البنت نايمة في السرير
g_run البنت بتجري في الجنينة
g_read البنت بتقرا كتاب على السجادة
g_write البنت بتكتب في الكراسة
g_rain البنت واقفة تحت الشمسية
g_sit البنت قاعدة على الكرسي
g_cat البنت بتحضن القطة الصغيرة
j_farmer الفلاح شايل سبت الخضار
j_barber الحلاق ماسك المقص
j_chef الطباخ بيطبخ في المطبخ
j_vet الدكتور ماسك القطة
j_driver السواق بيسوق الأوتوبيس الكبير
j_fisher الصياد واقف جنب البحر
j_clean العامل بيكنس الشارع`,
color:`red أحمر حمرا apple straw tomato chili firet cherry scarf boots0 bucket drum car k0 heli tram seesaw pomeg|yellow أصفر صفرا banana lemon boots taxi pencil slide sun excav what|blue أزرق زرقا bag shirt gloves slipper toycar umbr truck train whale towel|green أخضر خضرا cucum okra zucch pepper parrot frog tractor sweater cap croc cabbage bike lett|orange برتقالي برتقالية orange carrot jacket octo garbage|purple بنفسجي بنفسجية eggpl hijab|brown بني بنية bear belt sandal table teddy camel potato chair sofa0 purse|black أسود سودا crow ant tv0 moto phone0|white أبيض بيضا goose rabbit fridge washer egg|pink بمبي بمبي skirt|grey رمادي رمادية eleph donkey coat sofa pigeon mouse dolphin rhino`,
// ألغاز: الحاجة، والوصف
rid:`bee بتطير وبتعمل عسل|cow بتدينا لبن وبتقول مووو|cat بتقول مياو وبتحب السمك|dog بيقول هَو هَو وبيحرس البيت|lion ملك الغابة وصوته عالي|eleph كبير جدًا وعنده زلومة طويلة|monkey بيحب الموز وبينط على الشجر|camel بيعيش في الصحرا وعنده سنام|sheep بناخد منه الصوف|rabbit ودانه طويلة وبيحب الجزر|rooster بيصحينا الصبح وبيقول كوكو|hen بتبيض بيض|croc سنانه كتير وبيعيش في النهر|turtle ماشية بالراحة وبيتها على ضهرها|snake طويل ومالوش رجلين|mouse صغير وبيحب الجبنة|zebra مخطط أبيض وأسود|kang بينط وبيشيل ابنه في جيبه|giraf رقبتها أطول رقبة|frog خضرا وبتنط وبتقول قرقر|donkey بيشيل الحاجات وودانه كبيرة وبيقول ههأ|horse بيجري بسرعة وبنركبه|goat عندها قرون وبتقول ماء|wolf شبه الكلب وبيعيش في الغابة|parrot طائر ملوّن وبيقلد الكلام|penguin بيعيش في التلج ومابيطيرش|peacock ديله كبير وملوّن|owl بتصحى بالليل وعينيها كبيرة|ostrich أكبر طائر وبتجري بسرعة|pigeon طائر رمادي بيرجع لبيته|duck بتعوم وبتقول كواك|butter جناحاتها ملوّنة وبتقف على الورد|ant صغيرة جدًا وبتشيل الأكل|spider عنده 8 رجلين وبيعمل شبكة|lady حمرا ومنقطة بأسود|fish بتعوم وبتتنفس في المية|octo بيعيش في البحر وعنده 8 دراعات|whale أكبر حيوان في البحر|crab ماشي بالجنب وعنده كماشة|dolphin بينط من المية وبيحب الناس
banana صفرا وطويلة وبنقشرها|apple حمرا ومدوّرة وبتقرمش|orange مدوّرة وبنعصرها|melon كبير وأخضر من بره وأحمر من جوه|grape حبات صغيرة في عنقود|lemon صفرا وطعمها حامض|straw حمرا وصغيرة وعليها بذور|pine على راسه ورق شبه التاج|coco ناشفة من بره وبيضا من جوه|dates بيطلع على النخلة|mango أصفر وحلو وعنده بذرة كبيرة|prickly عليه شوك من بره وحلو من جوه|pomeg جواها حبات حمرا كتير
carrot برتقالية وبتطلع من تحت الأرض|onion بتخلينا نعيط وإحنا بنقطعها|cucum خضرا وطويلة وبتتاكل في السلطة|corn حبّه أصفر وبنشويه|potato بنعمل منها شيبسي|garlic أبيض وفصوص وريحته قوية|okra خضرا وصغيرة وبتتطبخ|chili حامية وبتلسع اللسان|peas حبات خضرا جوه قرن
egg بتطلع من الفرخة وبنقليها|cheese بتتعمل من اللبن وبنحطها في الساندوتش|pita مدوّر وبناكل بيه الفول|icecr بارد وحلو وبيسيح|honey بيعمله النحل|choco بني وحلو وبيسيح في الإيد|pizza مدوّرة وعليها جبنة وصلصة|rice حبات بيضا صغيرة بنطبخها|tea سخن وبنحط فيه نعناع|cake بناكلها في عيد الميلاد|foul بنفطر بيه بالعيش|soup سخنة وبنشربها بالمعلقة
umbr بنفتحها لما تمطر|key صغير وبيفتح الباب|clock على الحيطة وبتعرفنا الوقت|fridge بتحافظ على الأكل بارد|tv بنتفرج عليه|phone بيرن وبنتكلم فيه|fan بتلف وبتهوّي علينا|mirror لما أبص فيها أشوف نفسي|broom بنكنس بيها الأرض|iron سخنة وبتفرد الهدوم|sciss بيقص الورق وعنده إيدين|bed بننام عليه بالليل|ladder بنطلع عليه درجة درجة|soap بتعمل رغوة وبتنضف|tbrush بندخلها البق وبتنضف السنان|towel بتنشف المية|pillow طرية وبنحط راسنا عليها|ward كبير وبنعلق فيه الهدوم|kettle بتصفّر لما المية تغلي
pencil بنكتب بيه وعنده سن|eraser بتمسح الغلط|bag بنشيلها على ضهرنا للمدرسة|book ورقها فاضي وبنكتب فيها الواجب|ruler بنقيس بيها الطول|ball مدوّرة وبنشوطها|kite من ورق وبتطير بخيط|drum بنخبط عليها وتعمل صوت|teddy طري وبنحضنه وإحنا نايمين|slide بنطلعها ونتزحلق منها|swing بنقعد عليها ورايحة جاية|whistle بننفخ فيها وتصفّر|puzzle قطع بنركبها في بعض|rope بنمسكه وننط عليه
bus كبير وبيشيل ناس كتير|train طويل وماشي على قضبان|plane بتطير وعندها جناحين|ambul بتنقل العيان وبتقول وي وو|firet حمرا وبتطفي النار|bike عندها عجلتين وبدّال|heli بيطير وفوقه مروحة كبيرة|boat ماشي على المية بالشراع|tractor بيشتغل في الأرض مع الفلاح|garbage بتلم الزبالة|balloon بيطير وتحته سبت|crane بيرفع الحاجات التقيلة|tuktuk صغير وعنده 3 عجلات
shoes بنلبسها في رجلينا وإحنا خارجين|socks بنلبسه تحت الجزمة|gloves بنلبسه في إيدينا في البرد|scarf بنلفها حوالين رقبتنا|glasses بنلبسها على عينينا|cap بنلبسه على راسنا في الشمس|belt بنلفه حوالين وسطنا|pajama بنلبسها وإحنا نايمين|boots بنلبسه والدنيا بتمطر|jacket بنلبسه في الشتا وبيدفي
eye بنشوف بيها|ear بنسمع بيها|nose في وسط الوش وبنشم بيها|mouth بناكل وبنتكلم بيه|teeth بيضا وبنمضغ بيها|hair على الراس وبنسرّحه|hand فيها 5 صوابع|foot بنمشي عليها|p_tongue جوه البق وبندوق بيه|sun بتنوّر الدنيا بالنهار`,
// مواقف: الموقف، الصورة الصح، غلط، غلط، والصورة اللي فوق (أو -)
sit:`عمر جعان. هيعمل إيه؟ b_eat b_run v_draw|عمر عطشان. هيعمل إيه؟ b_drink v_climb v_comb|عمر تعبان وعايز يرتاح. هيعمل إيه؟ b_sleep v_jump v_bike|إيد عمر عليها طين. هيعمل إيه؟ b_wash b_read v_music|الزرع نشف. عمر هيعمل إيه؟ v_water v_phone b_eat|الأرض وسخة. عمر هيعمل إيه؟ v_sweep b_drink v_wave|حد بيخبط على الباب. عمر هيعمل إيه؟ v_open b_sleep v_draw|التليفون بيرن. عمر هيعمل إيه؟ v_phone v_shoe v_build|عمر خلص أكل وهينام. هيعمل إيه الأول؟ b_brush v_bike b_play|شعر عمر منكوش. هيعمل إيه؟ v_comb v_water b_eat|عمر عنده واجب. هيعمل إيه؟ b_write b_play v_hug|عمر خارج الشارع. هيلبس إيه؟ v_shoe b_sleep b_brush|لعبة عمر اتكسرت. هيحصل إيه؟ v_cry v_laugh b_eat|بابا قال نكتة. عمر هيعمل إيه؟ v_laugh v_cry v_sweep|صاحب عمر ماشي. عمر هيعمل إيه؟ v_wave b_drink v_climb|أخته نجحت. عمر هيعمل إيه؟ v_clap v_cry b_wash|الدنيا بتمطر. البنت هتعمل إيه؟ g_rain g_eat g_read|البنت نعسانة. هتعمل إيه؟ g_sleep g_run g_write|البنت لقت قطة صغيرة. هتعمل إيه؟ g_cat g_drink g_write
الدنيا بتمطر وإحنا خارجين. ناخد إيه؟ umbr fan melon|الجو برد جدًا. نلبس إيه؟ jacket shorts sandal|الجو حر جدًا. نشغّل إيه؟ fan stove iron|الباب مقفول. محتاجين إيه؟ key spoon comb|القميص مكرمش. محتاجين إيه؟ iron broom fork|سن القلم اتكسر. محتاجين إيه؟ sharp towel cup|كتبنا حاجة غلط. محتاجين إيه؟ eraser soap key|إيدينا اتبلّت. محتاجين إيه؟ towel pencil ball|الهدوم وسخة. نحطها فين؟ washer fridge tv|اللبن هيفسد. نحطه فين؟ fridge ward bag|عايزين نغلي المية. نستخدم إيه؟ kettle bag shoes|عايزين نجيب حاجة من فوق. محتاجين إيه؟ ladder spoon drum|حريقة في الشارع. مين هييجي؟ firet taxi garbage|واحد عيان جدًا. مين هييجي بسرعة؟ ambul tractor tram|العربية عطلت. نروح لمين؟ j_mech j_chef teacher|السن بيوجعنا. نروح لمين؟ j_dent j_driver j_carp|الحنفية بتنقّط. نكلم مين؟ j_plumb j_barber j_pilot|الأرنب عيان. نروح لمين؟ j_vet j_butch j_mech|شعرنا طويل. نروح لمين؟ j_barber baker j_fisher|عايزين عيش سخن. نروح لمين؟ baker j_tailor fire|تهنا في الشارع. نسأل مين؟ j_police j_fisher j_paint|الفستان اتقطع. نروح لمين؟ j_tailor j_farmer j_dent|عايزين نشتري تفاح. نروح لمين؟ j_green j_barber j_pilot|الحيطة عايزة لون جديد. نكلم مين؟ j_paint j_vet j_driver
البالونة قربت من الشوك. إيه اللي هيحصل؟ o_ball o_ice p_empty i_ball|الآيس كريم في الشمس. إيه اللي هيحصل؟ o_ice o_glass pl_ok i_ice|الكوباية على طرف الترابيزة. إيه اللي هيحصل؟ o_glass o_ball q_egg3 i_glass|سقينا الزرعة كل يوم. إيه اللي هيحصل؟ pl_ok pl_dry o_ice water|البيضة بتتشقق. مين هيطلع؟ q_egg3 frog cat q_egg2|زرعنا بذرة. هتبقى إيه؟ q_pl3 cake ball q_pl1|عصرنا البرتقال. هيبقى إيه؟ q_or3 milk tea q_or2|أكلنا كل الأكل. الطبق هيبقى إزاي؟ p_empty p_full o_glass p_full|غسلنا الإيدين الوسخة. هتبقى إزاي؟ h_clean h_dirty o_ice h_dirty|النهاردة عيد ميلاد. هناكل إيه؟ cake garlic onion|القطة جعانة. نديها إيه؟ fish pencil bag|الأرنب جعان. نديله إيه؟ carrot shoes book|القرد جعان. نديله إيه؟ banana key soap|الكلب عايز يلعب. نرميله إيه؟ ball iron knife|رايحين البحر. نلبس إيه؟ sandal coat gloves|رايحين المدرسة. ناخد إيه؟ bag pillow pot|هننام دلوقتي. نلبس إيه؟ pajama shoes tie|الشمس قوية على راسنا. نلبس إيه؟ cap socks belt|رجلينا بردانة. نلبس إيه؟ socks glasses tie|رقبتنا بردانة. نلبس إيه؟ scarf shorts sandal`,
// كلمات مقسومة مقاطع
syl:`باب 1|بيت 1|فيل 1|ديك 1|كلب 1|دب 1|سمك 2|جمل 2|ولد 2|قلم 2|أسد 2|قمر 2|شمس 1|قرد 1|موزة 2|بطة 2|قطة 2|وردة 2|كورة 2|بقرة 3|سمكة 3|شجرة 3|تفاحة 3|زرافة 3|غزالة 3|حمامة 3|فراشة 3|نظارة 3|غسالة 3|مدرسة 3|مكنسة 3|فستان 2|حصان 2|خروف 2|أرنب 2|صابون 2|كرسي 2|مفتاح 2|تمساح 2|عصفور 2|شباك 2|بنطلون 3|تليفون 3|برتقال 3`
}
