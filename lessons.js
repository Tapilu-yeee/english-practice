/* GIÁO ÁN THEO BUỔI, soạn từ Google Doc của lớp.
   Khối nội dung: {h,t} tiêu đề, {p} đoạn, {ul:[]} danh sách, {table:{head,rows,say}} bảng (say = cột có loa),
   {read,title} bài đọc (‿ = nối âm, ↗ ↘ = ngữ điệu, *từ* = nhấn), {tip} mẹo, {fix} chỗ chỉnh so với Doc,
   {ipa:[[âm, "từ ví dụ"]]}, {steps:[[tên, mô tả]]}, {link:[url, chữ]}. */
const DOC_ID="";
const DOC_MAIN="https://docs.google.com/document/d/"+DOC_ID+"/edit?tab=t.7tqw3u40itmz";
const DOC_HW="https://docs.google.com/document/d/"+DOC_ID+"/edit?tab=t.y6wix3a0n0z8";
const DRIVE_HW="";
const SYNCED="28/12/2026";

const BEGIN_CUE="Have you ever wanted to do something *new* ↗, / but kept telling yourself that you weren’t ready? ↘ // I think most of us have been there ↘. // We wait for the perfect moment ↗, / the perfect opportunity ↗, / or simply a little more confidence ↘.\nBut here’s the thing ↗: / the perfect moment may never come ↘. // Sometimes, / you just have to take the first step ↘. / It doesn’t have to be a big one ↗. / It could be learning a new skill ↗, / meeting new people ↗, / or trying something you’ve always been curious about ↘.\nOf course, / it won’t always be easy. // You might make mistakes, / feel uncomfortable, / or even wonder / if you’ve made the right decision.\nBut that’s part of the process. / Growth doesn’t happen when everything feels comfortable. // It happens when you challenge yourself, / learn from your mistakes, / and keep moving forward.\nSo, / don’t wait until you’re *completely ready*. // Start where you are, / use what you have, / and take that first step.";
const BEGIN="Have you ever *wanted* to do something *new*, but *kept telling* yourself that you *weren’t ready*? I think *most of us* have been there. We wait for the *perfect moment*, the *perfect opportunity*, or simply a *little more confidence*.\nBut here’s the thing: the perfect moment may never come. Sometimes, you just have to take the first step. It doesn’t have to be a big one. It could be learning a new skill, meeting new people, or trying something you’ve always been curious about.\nOf course, it won’t always be easy. You might make mistakes, feel uncomfortable, or even wonder if you’ve made the right decision.\nBut that’s part of the process. Growth doesn’t happen when everything feels comfortable. It happens when you challenge yourself, learn from your mistakes, and keep moving forward.\nSo, don’t wait until you’re completely ready. Start where you are, use what you have, and take that first step.";
const LINK_TRAVEL="Last‿year, I went‿on‿a trip to a beautiful city with‿a close friend. When we arrived‿at‿our hotel, we checked‿in and went‿out to explore the local area. We walked‿along‿a busy street and stopped‿at‿an outdoor market. I wanted to experience the local culture, so we tried‿a traditional dish and talked to a friendly shop owner. In the afternoon, we took‿a bus to an‿old town and looked‿around‿at the historic buildings. It was‿an unforgettable experience. Before going back to our hotel, we picked‿up‿a few souvenirs and took‿a lot‿of photos. I hope to explore‿other countries in the future.";
const LINK_LIFE="I used to stay up late and wake‿up‿at the last minute every morning. As‿a result, I often felt tired and found‿it difficult to concentrate at work. Recently, I have tried to adopt‿a healthier lifestyle. I get‿up early, drink‿a glass‿of water, and go out for‿a short walk. I also try to eat‿a balanced breakfast instead‿of skipping meals. After work, I spend‿an hour exercising or meeting‿up with friends. In the evening, I put‿away my phone and read‿a book before going to bed. These small changes have helped me improve my energy levels and feel more positive throughout the day.";
const LINK_SHOP="I enjoy shopping, but I always try to think carefully before making a purchase. When I go out to buy clothes, I usually look‿at different stores and compare prices. If‿I find‿an item I like, I check‿it‿out carefully and make sure it fits well. I also look‿at the material and read‿online reviews before deciding whether to buy it. Sometimes, online shopping is more convenient because I can compare products from‿a range‿of brands without leaving home. However, I try not to spend‿all‿of my money on things I do not really need. For me, smart shopping means finding good quality at‿a reasonable price and knowing when to walk‿away from‿a tempting offer.";

const CLARIFY={head:["Đồng nghiệp nói","Bạn hỏi lại"],say:[0,1],rows:[
 ["*Hey, this plan is kind of risky.*\nNày, kế hoạch này hơi rủi ro đấy.","*What do you mean by that?*\nÝ bạn là gì vậy?"],
 ["*Hey, we might need more time for this project.*\nCó lẽ chúng ta cần thêm thời gian cho dự án này.","*So, are you saying that we can’t finish on schedule?*\nVậy ý bạn là chúng ta không thể hoàn thành đúng tiến độ à?"],
 ["*Well, I don’t think this design works.*\nTôi không nghĩ thiết kế này hiệu quả.","*Could you explain what you mean by that?*\nBạn có thể giải thích rõ hơn ý của bạn không?"],
 ["*We’ll meet next Friday.*\nChúng ta sẽ gặp nhau vào thứ Sáu tuần tới.","*Just to be clear, you mean the 25th, right?*\nĐể chắc chắn nhé, ý bạn là ngày 25 đúng không?"],
 ["*Hey, we should move this meeting up.*\nChúng ta nên dời cuộc họp này lên sớm hơn.","*Do you mean earlier, like 9:00 am?*\nÝ bạn là sớm hơn, ví dụ như 9 giờ sáng à?"],
 ["*This option is too ambitious.*\nPhương án này quá tham vọng.","*I’m not sure I get what you’re saying. Can you give me an example?*\nTôi chưa hiểu rõ ý bạn. Bạn có thể cho tôi một ví dụ được không?"]]};

const LESSONS=[
{n:1,date:"14/10",topic:"Kiểm tra phát âm và giới thiệu công việc",goals:["Biết các lỗi phát âm cần sửa của mình","Đọc đúng specialist, operation, resource","Giới thiệu tên, chức danh và phạm vi công việc"],blocks:[
 {h:"Bài đọc kiểm tra"},
 {read:"Every morning, I check my emails and review my sche*d*ule before starting work. I usually have a short meeting with my team to discu*ss* our plan*s* and share important update*s*. Sometime*s*, I need to explain a problem or sugge*st* a better solution to a clien*t*.\nAlthough my job can be stressful, I try to stay calm, speak clearly, and manage my time effectively. At the end of the day, I make a to-do *list* for the ne*xt* morning."},
 {h:"Lỗi cần sửa và cách luyện"},
 {table:{head:["Lỗi","Cách luyện"],rows:[["Lẫn âm s và sh","Đọc câu líu lưỡi để tạo phản xạ"],["Bỏ cụm âm cuối, ví dụ “st”","Luyện độ nhạy của lưỡi, đọc chậm từng âm"],["Thêm âm “r” cuốn lưỡi vào từ không có r","Tập với lưỡi, răng, môi; không để lưỡi gần vòm họng khi không phát âm r"]]}},
 {tip:"Điểm mạnh: khi nói rõ và chậm từng từ, bạn phát âm đúng. Hãy ưu tiên rõ trước, nhanh sau."},
 {h:"Giới thiệu công việc"},
 {read:"Hi, my name’s Giang, you can call me Jasmine.\nI have 5 years of experience in *Human Resources*.\nI’m currently working as a *Senior Total Rewards Specialist*.\nMy *scope of work* includes budget controlling, annual operation planning, headcount controlling, salary reviewing and KPI scheme building."},
 {table:{head:["Từ","Phiên âm"],say:[0],rows:[["specialist","/ˈspeʃ.əl.ɪst/"],["operation","/ˌɑː.pəˈreɪ.ʃən/"],["resource","/ˈriː.sɔːrs/ hoặc /ˈriː.zɔːrs/"],["reward","/rɪˈwɔːrd/"]]}},
 {fix:"Doc ghi “Human Resource”; tên ngành đúng là *Human Resources* (có s)."}]},
{n:2,date:"19/10",topic:"Giới thiệu bản thân chuyên nghiệp",goals:["Trả lời được: bạn là ai, có giá trị gì, vì sao họ nên quan tâm","Dùng công thức Present, Past, Strength, Future","Nói trọn bài trong 30 giây"],blocks:[
 {h:"Công thức 4 bước"},
 {steps:[["Present","Bạn là ai: chức danh, chuyên môn"],["Past","Kinh nghiệm liên quan"],["Strength","Điểm mạnh hoặc thành tích, có số liệu"],["Future","Mục tiêu, hoặc lý do bạn ở đây"]]},
 {table:{head:["Phần","Mẫu câu"],rows:[
  ["Present","My name is … *I am* a Senior Total Rewards Specialist *with 5 years of experience* in Human Resources, specifically …"],
  ["Past","Over the past five years, I have collaborated with external consultants on *job evaluation, job grading and job title standardization* to establish a *job architecture* for [Company], while managing *annual workforce costs*, including compensation, bonuses and headcount, to *ensure alignment with* business objectives and financial targets."],
  ["Strength","*One of my strengths is that I am rational.* In my previous role, [minh chứng bằng số liệu]."],
  ["Future","*I am now looking for an opportunity* where I can contribute to [mục tiêu của công ty] while continuing to develop [mảng bạn đang làm tốt]."]]}},
 {h:"Ví dụ 30 giây"},
 {read:"Hi, I’m Anna Nguyen. I am a digital marketing specialist with three years of experience in content marketing and social media management.\nOver the past few years, I have worked with various brands to plan and execute digital campaigns that improve engagement and visibility.\nOne of my strengths is turning data insights into effective strategies. In my last role, I increased customer engagement by 30% in six months.\nI’m excited about this opportunity because it allows me to contribute my skills to bigger projects and continue growing in a dynamic team."},
 {table:{head:["Nên có","Nên tránh"],rows:[["Tên, chức danh, số năm kinh nghiệm","Quá nhiều thông tin cá nhân"],["Một điểm mạnh chính","Kể hết mọi thứ trong CV"],["Thành tích có con số","Thành tích không liên quan"],["Mục tiêu gắn với vị trí","Mục tiêu mơ hồ: “I want to learn and grow.”"]]}},
 {tip:"Độ dài lý tưởng: 20–30 giây. Rõ, gọn, và chỉnh theo người nghe."}]},
{n:3,date:"26/10",topic:"IPA, âm cuối và nối âm",goals:["Nhận ra các âm trong bảng IPA","Đọc đúng âm cuối s, z, -ed","Nối âm khi đọc đoạn văn","Tránh 20 từ bẫy chính tả"],blocks:[
 {h:"Khởi động: câu líu lưỡi"},
 {read:"*Sh*e sells sea*sh*ells by the sea*sh*ore.\nSally wa*sh*es six *sh*iny *sh*irts, while Sarah wa*sh*es six silk socks.\n*Sh*aron’s sister sells su*sh*i, while Susan sells sweet sausages."},
 {h:"Nguyên âm đơn",t:"Chạm vào ô để nghe từ ví dụ"},
 {ipa:[["iː","see, sheep, green, team, piece"],["ɪ","ship, sit, milk, big, river"],["ʊ","good, book, foot, cook, push"],["uː","shoe, food, room, blue, true"],["e","bed, pen, ten, left, send"],["ə","about, banana, sofa, support, problem"],["ɜː","bird, word, nurse, learn, turn"],["ɔː","door, more, short, talk, law"],["æ","cat, bad, map, glass, family"],["ʌ","up, cup, luck, sun, money"],["ɑː","far, car, arm, start, calm"],["ɒ","on, hot, dog, stop, clock"]]},
 {h:"Nguyên âm đôi"},
 {ipa:[["ɪə","here, near, fear, idea, ear"],["eɪ","wait, day, name, face, rain"],["ʊə","tourist, pure, cure, during, secure"],["ɔɪ","boy, toy, coin, choice, enjoy"],["əʊ","show, go, home, phone, open"],["eə","hair, care, pair, bear, share"],["aɪ","my, time, price, right, like"],["aʊ","cow, now, house, out, town"]]},
 {h:"Phụ âm"},
 {ipa:[["p","pen, pea, map, open, happy"],["b","boat, big, job, rub, baby"],["t","tea, time, later, water, city"],["d","dog, day, made, ride, ladder"],["tʃ","cheese, chair, watch, teacher, chip"],["dʒ","June, job, jump, jacket, page"],["k","car, cat, back, school, key"],["g","go, game, bag, tiger, again"],["f","fly, fine, coffee, leaf, laugh"],["v","video, very, over, move, seven"],["θ","think, thin, bath, three, tooth"],["ð","this, that, mother, brother, they"],["s","see, sun, rice, city, lesson"],["z","zoo, zero, nose, music, easy"],["ʃ","shall, she, ship, washing, nation"],["ʒ","television, vision, measure, usual, pleasure"],["m","man, mother, time, room, summer"],["n","now, night, ten, funny, dinner"],["ŋ","sing, long, wrong, finger, thinking"],["h","hat, home, behind, perhaps, help"],["l","love, lake, feel, yellow, little"],["r","red, right, around, carry, correct"],["w","wet, we, window, away, quick"],["j","yes, yellow, year, young, use"]]},
 {h:"Âm cuối"},
 {table:{head:["Đuôi","Đọc là","Khi nào"],rows:[["-s, -es","/s/","Sau âm vô thanh p, t, k, f, θ: tasks, mats"],["-s, -es","/z/","Sau nguyên âm và âm hữu thanh: reviews, emails"],["-s, -es","/ɪz/","Sau s, z, ʃ, tʃ, dʒ: offices, manages"],["-ed","/t/","Sau âm vô thanh (trừ t): checked, accomplished"],["-ed","/d/","Sau nguyên âm và âm hữu thanh (trừ d): played, planned"],["-ed","/ɪd/","Sau t và d: wanted, needed"]]}},
 {h:"Ba quy tắc nối và biến âm"},
 {table:{head:["Quy tắc","Cách làm","Ví dụ"],rows:[["Nối âm","Phụ âm cuối nối với nguyên âm đầu của từ sau","most‿of, find‿it, get‿enough"],["Biến âm (giọng Mỹ)","/t/ giữa hai nguyên âm đọc gần như /d/","city, water"],["Tiêu âm","/t/ gần như biến mất","mountain"],["“to” đọc nhẹ","“to” rút thành /tə/","have to, difficult to"]]}},
 {h:"Bẫy chính tả",t:"Ôn thêm bằng bộ thẻ “Từ bẫy phát âm” trong mục Thẻ từ"},
 {table:{head:["Từ","Phiên âm","Quy tắc"],say:[0],rows:DECKS[3].cards.map(c=>[c[0],c[1],c[2]])}},
 {h:"Luyện đọc: Work and life balance",t:"Phần tô nền là chỗ nối âm"},
 {read:"These days, many people spend most‿of their time at work, and this can‿affect their health and lifestyle. Some‿office workers have to deal with tight deadlines, attend long meetings, and finish tasks under pressure. As‿a result, they often feel stressed and find‿it difficult to get‿enough rest.\nIn my opinion, maintaining a healthy work-life balance is essential. People should set clear goals, manage their time wisely, and take short breaks during the day. For‿example, going for‿a walk‿after work or having dinner with friends can help them relax. It‿is also important to get‿enough sleep, eat healthy food, and stay active.\nAlthough working hard can help us achieve our goals, we should not forget to look after ourselves. A successful career is important, but having good health and spending quality time with family and friends are equally valuable."},
 {link:["https://youglish.com/pronounce/purpose/english","YouGlish: nghe người bản xứ phát âm một từ trong video thật"]}]},
{n:4,date:"02/11",topic:"10 cấu trúc B1–B2 cho giao tiếp",goals:["Nhớ công thức và khi nào dùng 10 cấu trúc","Đặt được câu cho cả công việc và đời sống","Dịch 20 câu ví dụ của lớp"],blocks:[
 {h:"10 cấu trúc"},
 {table:{head:["Cấu trúc","Công thức","Dùng để","Corporate","Lifestyle"],say:[3,4],rows:[
  ["1. Present Perfect","S + have/has + V3","Báo cáo tiến độ, chia sẻ trải nghiệm","I’ve finished the report, but I haven’t sent it to the client yet.","I’ve recently started going to the gym."],
  ["2. Present Perfect Continuous","S + have/has been + V-ing","Hoạt động kéo dài đến hiện tại","We’ve been working on this project for two weeks.","I’ve been trying to get more sleep lately."],
  ["3. Past Simple + Past Continuous","was/were + V-ing, when + V2","Kể lại sự việc, giải thích vấn đề","I was presenting the proposal when the screen suddenly stopped working.","I was heading home when I ran into an old friend."],
  ["4. Future plans","be going to, plan to + V; be thinking of + V-ing","Kế hoạch, dự định","We’re planning to launch the new campaign next month.","I’m thinking of taking a short trip this weekend."],
  ["5. Modals","should, could, have to, need to + V","Lời khuyên, yêu cầu, trách nhiệm","We need to review the budget before making a decision.","You should take a break if you’re feeling exhausted."],
  ["6. First conditional","If + S + V hiện tại, S + will/can + V","Đề xuất, dự đoán hệ quả","If we finish the first phase today, we can start testing tomorrow.","If I have some free time this weekend, I’ll visit my parents."],
  ["7. Comparisons","more … than; compared with …","So sánh lựa chọn","Compared with the previous version, this design is much more user-friendly.","Working out in the morning helps me feel more energetic than exercising late at night."],
  ["8. Giving opinions","I think…, From my perspective…, The main reason is that…","Nêu quan điểm và lý do","From my perspective, we should focus on customer retention rather than acquiring new customers.","I think living alone is worth it because it gives me more independence."],
  ["9. Suggestions","We could…, Why don’t we…?, Have you considered + V-ing?","Brainstorm, giải quyết vấn đề","Have you considered automating some of these tasks?","Why don’t we try that new restaurant this weekend?"],
  ["10. Polite requests","Could you please + V? Would you mind + V-ing? What do you mean by…?","Nhờ hỗ trợ, xác nhận thông tin","Could you clarify what you mean by the revised deadline?","Would you mind taking a photo of us?"]]}},
 {h:"The more…, the more… (càng… càng…)"},
 {read:"The more you argue, the more nonsense you sound.\nThe higher the pay rise is, the more delighted the employees are."},
 {h:"Ba loại câu điều kiện"},
 {table:{head:["Loại","Ý nghĩa","Trong bài này"],rows:[["If 1","Có thể xảy ra","Cần dùng thành thạo"],["If 2","Khó xảy ra hoặc trái với hiện tại","Nhận biết"],["If 3","Trái với quá khứ","Nhận biết"]]}},
 {fix:"Trong bảng của Doc có “In my perspective”; cách nói tự nhiên là *From my perspective* hoặc *In my opinion*. Câu “the more he pays the rise” được viết lại thành “the higher the pay rise is”. “The more nonsense you sound” tự nhiên hơn khi nói *the less sense you make*."}]},
{n:5,date:"09/11",topic:"Ngữ điệu: 4 mẫu giọng",goals:["Phân biệt 4 mẫu ngữ điệu","Đọc đúng mũi tên lên và xuống giọng","Áp dụng vào câu nói về công việc"],blocks:[
 {h:"Quy ước ký hiệu"},
 {ul:["*↗ Lên giọng* ở cuối cụm: thân thiện, chưa hết ý, hoặc đang hỏi.","*↘ Xuống giọng* ở cuối câu: chắc chắn, hết ý, khẳng định.","*In đậm*: từ mang trọng âm chính của câu."]},
 {h:"4 mẫu ngữ điệu"},
 {table:{head:["Mẫu","Khi nào","Ví dụ"],say:[2],rows:[
  ["1. Friendly Up","Câu hỏi yes/no và câu cảm thán: niềm nở, muốn lắng nghe","Oh, *really* ↗?\nThat’s *great* ↗!\nWould you like some *coffee* ↗?"],
  ["2. Confident Down","Thông tin, sự thật, lời khẳng định","We made 20,000 dollars this *year* ↘.\nI have 5 years of *experience* ↘."],
  ["3. Contrast Bell","Lên ở từ khóa đối lập giữa câu, xuống ở từ khóa cuối","It’s not *hard* ↗, but it takes *time* ↘.\nI like *tea* ↗, not *coffee* ↘.\nI wanted to go to *Paris* ↗, not *London* ↘.\nShe didn’t *quit* ↗, she changed her *career* ↘."],
  ["4. List Rollercoaster","Liệt kê: lên, lên, rồi xuống ở mục cuối","I bought *apples* ↗, *bananas* ↗, and *oranges* ↘.\nWe need to improve our *communication* ↗, *teamwork* ↗, and *time management* ↘."]]}},
 {link:["https://www.youtube.com/watch?v=8aomq8d4MSk","Video: Why Your English Sounds Flat, Fix Your Intonation in 10 Minutes"]}]},
{n:6,date:"18/11",topic:"Nhấn nhá, “A New Beginning” và từ vựng",goals:["Điều chỉnh tiết tấu: dừng ở đâu, lướt ở đâu","Đổi nghĩa câu bằng cách đổi từ nhấn","Đọc “A New Beginning” có cảm xúc","Dùng được 8 cụm từ mới"],blocks:[
 {h:"A New Beginning, bản có ký hiệu",t:"/ là ngắt ngắn, // là ngắt dài. Cảm xúc từng đoạn: trầm lắng, hào hứng, ngập ngừng, rồi tự tin"},
 {read:BEGIN_CUE},
 {h:"Bản không ký hiệu",t:"Từ in đậm là gợi ý nhấn"},
 {read:BEGIN},
 {h:"Nhấn nhá là điều chỉnh tiết tấu"},
 {ul:["Nhấn đúng trọng âm của từ.","Nhấn từ quan trọng trong câu, kết hợp tiết tấu.","Biết dừng trước từ nào, và lướt thông tin nào.","Có độ trễ ngắn sau từ được nhấn."]},
 {tip:"Từ được nhấn không nhất thiết phải to hơn. Nếu tăng âm lượng thì chỉ khoảng 20%; phần còn lại nhờ ngắt nghỉ và cao độ."},
 {h:"Một câu, bảy ý nghĩa"},
 {table:{head:["Từ được nhấn","Hàm ý"],rows:[["*I* didn’t say she stole the money.","Không phải tôi nói. Có thể người khác nói."],["I *didn’t* say she stole the money.","Tôi hoàn toàn không nói điều đó."],["I didn’t *say* she stole the money.","Tôi không nói ra, nhưng có thể tôi ám chỉ."],["I didn’t say *she* stole the money.","Tôi nói về người khác, không phải cô ấy."],["I didn’t say she *stole* the money.","Có thể cô ấy mượn."],["I didn’t say she stole *the* money.","Không phải số tiền cụ thể đó."],["I didn’t say she stole the *money*.","Có thể là một thứ khác."]]}},
 {h:"Từ vựng"},
 {table:{head:["Cụm từ","Nghĩa","Ví dụ"],say:[0,2],rows:DECKS[0].cards.map(c=>[c[0],c[1],c[2]])}},
 {tip:"Dùng *apply to* a university, *apply for* a job hoặc a course; không dùng “apply into”. *Look through* là xem qua, *look for* là tìm kiếm. *Professionally* là trạng từ, tính từ là *professional*."}]},
{n:7,date:"25/11",topic:"Luyện 10 cấu trúc: work và daily",goals:["Dùng 10 cấu trúc khi nói về công việc và đời sống","Phát triển câu trả lời dài hơn 30 từ"],blocks:[
 {p:"Buổi luyện tập, không có lý thuyết mới. Xem lại bảng 10 cấu trúc ở Buổi 4, rồi làm các bài bên dưới."},
 {h:"Cách kéo dài câu trả lời"},
 {steps:[["Trả lời thẳng","Một câu, dùng cấu trúc mục tiêu"],["Lý do","The main reason is that…"],["Ví dụ","For example, last month…"],["Chốt lại","So from my perspective…"]]},
 {tip:"Khung 4 bước này là phần bổ sung để bạn tự luyện, không có trong Doc."}]},
{n:8,date:"30/11",topic:"Clarification: hỏi lại cho rõ",goals:["Đọc năm câu kiểm tra /s/, /ʃ/, /p/","Hỏi lại lịch sự khi chưa hiểu ý","Xác nhận ngày giờ, số liệu, yêu cầu"],blocks:[
 {h:"Kiểm tra phát âm"},
 {table:{head:["Trọng tâm","Câu"],say:[1],rows:[["/s/ và /ʃ/","Six swans swim silently while shiny shells shimmer in the sunlight."],["/s/ và /ʃ/","Sharon wishes to see seven seashells beside the seaside shop."],["/s/ và /ʃ/","Fresh fish swim swiftly as small sharks search for shelter."],["/s/, /ʃ/, /p/","She pick*ed* six purple peaches and plac*ed* them beside the silver vase."],["/s/, /ʃ/, /p/","Spencer speaks Spanish while Sophie shops for special silk scarves."]]}},
 {h:"Các câu hỏi làm rõ ý người khác"},
 {table:CLARIFY},
 {h:"Mẹo ghi nhớ"},
 {table:{head:["Mẫu câu","Khi nào dùng"],say:[0],rows:[["What do you mean by that?","Ý người nói còn quá chung chung"],["Could you explain what you mean by that?","Lịch sự hơn, môi trường chuyên nghiệp"],["So, are you saying that…?","Kiểm tra mình hiểu đúng kết luận chưa"],["Just to be clear, you mean…?","Xác nhận thông tin cụ thể"],["Do you mean…?","Đưa ra một giả định để xác nhận"],["Can you give me an example?","Ý tưởng còn trừu tượng"]]}},
 {h:"Hội thoại mẫu của lớp"},
 {read:"*A:* I think we need to take a different approach to this project.\n*B:* Could you explain what you mean by that?\n*A:* I don’t think the current platform that you proposed is appropriate.\n*B:* I get what you’re saying. Do you suggest any platforms?"},
 {tip:"*Be on the same page* là hiểu và thống nhất với nhau, không thêm “standing”: The two teams are *not on the same page*. *Move a meeting up* là dời sớm hơn, ngược với *push back*."}]},
{n:9,date:"28/12",topic:"Updates: cập nhật tiến độ",goals:["Dùng 8 mẫu câu cập nhật tiến độ","Đổi sang bản trang trọng khi viết email","Hoàn thành role-play Sarah và Anna"],blocks:[
 {h:"8 mẫu câu, từ cơ bản đến nâng cao"},
 {table:{head:["Tiếng Việt","Cơ bản","Nâng cao"],say:[1,2],rows:[
  ["*Theo như mình biết* thì cuộc họp vẫn diễn ra vào thứ 6","*As far as I know*, the meeting is still on Friday.","*To the best of my knowledge*, the meeting is still scheduled for Friday."],
  ["*Như đã trao đổi*, tôi đã đính kèm báo cáo được cập nhật","*As we discussed*, I’ve attached the updated report.","*As per our discussion*, I’ve attached the updated report."],
  ["*Hãy cập nhật thêm cho mình* về thay đổi của dự án","*Please keep me updated* about any project changes.","*Please keep me in the loop* regarding any project changes."],
  ["Tôi đang kiểm tra, *tôi sẽ phản hồi sớm*","I’m checking the details now. *I’ll reply to you soon.*","I’m checking the details now. *I’ll get back to you shortly.*"],
  ["*Mai mình trao đổi nhanh* rồi xem lại tiến độ","*Let’s talk tomorrow* and review the progress.","*Let’s touch base tomorrow* and review the progress."],
  ["*Mình muốn trao đổi thêm* về đề xuất đã gửi tuần trước","*I’d like to get more details about* the proposal I sent last week.","*I’d like to follow up on* the proposal I sent last week."],
  ["Hãy xem lại tài liệu *sớm nhất có thể*","Please review the document *as soon as possible*.","Please review the document *at your earliest convenience*."],
  ["*Từ giờ trở đi*, chúng ta sẽ họp hàng tuần","*From now on*, we’ll have weekly meetings.","*Moving forward*, we’ll have weekly meetings."]]}},
 {h:"As far as I know và As far as I’m concerned",t:"Theo giải thích của cô"},
 {table:{head:["Cụm từ","Dùng khi","Ví dụ"],say:[0,2],rows:[["As far as I know","Nói về facts, theo những gì mình biết (có thể chưa biết hết)","As far as I know, the meeting is still on Friday."],["As far as I’m concerned","Thường để đưa ra quan điểm về một chủ đề","As far as I’m concerned, the new bonus scheme is fairer."]]}},
 {tip:"Trong giao tiếp thường ngày, bạn có thể gặp hai cụm này dùng thay nhau khi nói về thông tin mình biết lúc đó. Để chắc chắn, dùng *as far as I know* cho thông tin và *as far as I’m concerned* cho quan điểm."},
 {h:"Ôn lại Clarification"},
 {table:CLARIFY},
 {h:"Exit ticket: Stories to tell after work",t:"Quay vòng chọn một chủ đề và kể một câu chuyện ngắn"},
 {link:["https://wheelofnames.com/xbs-qgs","Mở vòng quay của lớp"]}]}
];

/* BÀI TẬP VỀ NHÀ: rec = số bản ghi âm cần nộp, ex = id bài trong ngân hàng */
const HOMEWORK=[
{id:"h1410",date:"14/10/26",lesson:1,title:"Ba từ khóa và sáu câu hỏi",tasks:[
 {id:"a",t:"Quay clip đọc 3 từ, mỗi từ 10 lần, không vấp và tròn âm",reps:[["specialist","/ˈspeʃ.əl.ɪst/"],["operation","/ˌɑː.pəˈreɪ.ʃən/"],["resource","/ˈriː.sɔːrs/"]]},
 {id:"b",t:"Ghi âm trả lời 6 câu hỏi. Có thể viết nháp ở đây trước.",ex:"F3"}]},
{id:"h2610",date:"26/10/26",lesson:3,title:"Ba đoạn văn nối âm",tasks:[
 {id:"a",t:"Travel: Exploring a new city",read:LINK_TRAVEL},{id:"b",t:"Lifestyle: A healthy daily routine",read:LINK_LIFE},{id:"c",t:"Shopping: Making smart choices",read:LINK_SHOP}]},
{id:"h0911",date:"09/11/26",lesson:5,title:"Đọc “A New Beginning” với ngữ điệu",tasks:[
 {id:"a",t:"Ghi âm bài đọc, dùng các mẫu ngữ điệu và nhấn nhá đã học",read:BEGIN_CUE},{id:"b",t:"Nghe lại và tự chấm",ex:"F2"}]},
{id:"h1811",date:"18/11/26",lesson:6,title:"Bốn thẻ nói",tasks:[
 {id:"a",t:"Trả lời câu hỏi trong 4 thẻ, mỗi câu ít nhất 2 câu",ex:"F4"}]}
];
const PHASES=[["Phase 1",1,8,"Rebuild B1→B2"],["Phase 2",9,18,"Corporate English"],["Phase 3",19,28,"Total Rewards English"],["Phase 4",29,36,"Executive Communication"]];
