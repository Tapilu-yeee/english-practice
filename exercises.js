/* NGÂN HÀNG BÀI TẬP.
   Thêm bài: thêm một object vào PARTS[..].ex với id mới và lessons:[số buổi].
   Đừng đổi id cũ: điểm đã lưu trên trình duyệt gắn theo id.
   Ký hiệu: ___ = chỗ trống, *từ* = in đậm, a|b = nhiều đáp án đều đúng. */
const PARTS=[
{id:"A",name:"Phát âm",desc:"Âm cuối, s/sh, từ “bẫy chính tả”, nối âm và đọc to có chấm điểm.",ex:[
 {id:"A1",lessons:[3],type:"select",say:true,title:"Final -s / -es",instr:"Chọn cách đọc âm cuối của mỗi từ. Bấm loa để nghe.",
  options:["/s/","/z/","/ɪz/"],items:[["checks","/s/"],["reviews","/z/"],["emails","/z/"],["budgets","/s/"],["salaries","/z/"],["resources","/ɪz/"],["schedules","/z/"],["tasks","/s/"],["results","/s/"],["offices","/ɪz/"],["approves","/z/"],["manages","/ɪz/"]]},
 {id:"A2",lessons:[3],type:"select",say:true,title:"Final -ed",instr:"Chọn cách đọc đuôi -ed.",
  options:["/t/","/d/","/ɪd/"],items:[["worked","/t/"],["reviewed","/d/"],["adjusted","/ɪd/"],["finished","/t/"],["planned","/d/"],["reduced","/t/"],["decided","/ɪd/"],["approved","/d/"],["checked","/t/"],["needed","/ɪd/"],["increased","/t/"],["completed","/ɪd/"]]},
 {id:"A3",lessons:[1,3],type:"listen",title:"Nghe và chọn: s hay sh?",instr:"Bấm Nghe, rồi chọn từ bạn nghe được.",
  items:[["see","she"],["sell","shell"],["sip","ship"],["seat","sheet"],["save","shave"],["so","show"],["sort","short"],["mass","mash"]]},
 {id:"A4",lessons:[3],type:"select",say:true,title:"Spelling traps",instr:"Chọn phiên âm đúng cho mỗi từ.",
  options:["/ˈkeɪɒs/","/ˈkwaɪə/","/kjuː/","/ˈwɪmɪn/","/ˈbɪzi/","/məˈʃiːn/","/ˈʒɒnrə/","/ˈkɜːnl/"],
  items:[["chaos","/ˈkeɪɒs/"],["choir","/ˈkwaɪə/"],["queue","/kjuː/"],["women","/ˈwɪmɪn/"],["busy","/ˈbɪzi/"],["machine","/məˈʃiːn/"],["genre","/ˈʒɒnrə/"],["colonel","/ˈkɜːnl/"]]},
 {id:"A5",lessons:[3],type:"gap",say:true,title:"Silent letters",instr:"Gõ chữ cái KHÔNG được đọc trong mỗi từ.",
  items:[["debt ___","b"],["doubt ___","b"],["receipt ___","p"],["island ___","s"],["subtle ___","b"],["Wednesday ___","d"],["psychology ___","p"]],
  note:"Wednesday đọc là /ˈwenzdeɪ/, chữ d đầu tiên bị câm."},
 {id:"A6",lessons:[3],type:"select",say:true,title:"Four ways to say “ough”",instr:"Chọn âm của phần “ough”.",
  options:["/ʌf/","/əʊ/","/uː/","/ɒf/"],items:[["enough","/ʌf/"],["though","/əʊ/"],["through","/uː/"],["cough","/ɒf/"]]},
 {id:"A7",lessons:[3],type:"tap",multi:true,title:"Chạm vào chỗ nối âm",instr:"Chạm vào những từ được nối âm với từ đứng ngay sau nó.",
  items:[{w:"I check my emails and review my schedule.",a:[3]},{w:"Most of us have to work at least eight hours a day.",a:[0,1,6,8,9]},{w:"I need it in an hour.",a:[1,2,3,4]},{w:"Work and life balance is important.",a:[0,3,4]}]},
 {id:"A8",lessons:[1,3],type:"speak",title:"Đọc to và chấm điểm",instr:"Bấm micro rồi đọc to câu, máy chấm độ chính xác. Không dùng được micro thì tự chấm.",
  items:[{t:"She sells seashells by the seashore."},{t:"Sally washes six shirts."},{t:"Sharon’s sister sells sushi."},{t:"I check my emails and review my schedule before starting work."}]},
 {id:"A9",lessons:[3],type:"select",title:"Nhìn IPA đoán từ",instr:"Đọc phiên âm và chọn từ tương ứng.",
  items:[["/ʃiːp/",["ship","sheep"],"sheep"],["/fʊt/",["food","foot"],"foot"],["/θɪn/",["thin","tin"],"thin"],["/wɜːd/",["word","ward"],"word"],["/wɔːk/",["work","walk"],"walk"],["/ʃeə/",["share","chair"],"share"],["/ˈmeʒə/",["measure","major"],"measure"],["/jɪə/",["year","ear"],"year"],["/sʌn/",["son / sun","soon"],"son / sun"],["/raɪs/",["rice","rise"],"rice"]]},
 {id:"A10",lessons:[8],type:"speak",title:"Kiểm tra phát âm: /s/, /ʃ/, /p/",instr:"Năm câu líu lưỡi của Buổi 8. Đọc chậm cho tròn âm trước, rồi mới tăng tốc.",
  items:[{t:"Six swans swim silently while shiny shells shimmer in the sunlight."},{t:"Sharon wishes to see seven seashells beside the seaside shop."},{t:"Fresh fish swim swiftly as small sharks search for shelter."},{t:"She picked six purple peaches and placed them beside the silver vase."},{t:"Spencer speaks Spanish while Sophie shops for special silk scarves."}]}
]},
{id:"B",name:"Giới thiệu bản thân",desc:"Công thức 4 bước Present, Past, Strength, Future.",ex:[
 {id:"B1",lessons:[2],type:"select",say:true,title:"Which part?",instr:"Chọn phần tương ứng cho mỗi câu.",
  options:["Present","Past","Strength","Future"],items:[
  ["I’m good at turning complex pay data into clear recommendations for managers.","Strength"],
  ["Currently, I’m a Senior Total Rewards Specialist at ABC Express.","Present"],
  ["In the future, I’d like to lead a total rewards team and design pay strategies for a larger organization.","Future"],
  ["Before that, I worked as an HR Development Consultant at XYZ Consulting.","Past"],
  ["I’m in charge of budget control, headcount control and salary reviews.","Present"],
  ["I have about five years of experience in HR.","Past"]]},
 {id:"B2",lessons:[1,2],type:"gap",say:true,title:"Fill in the gaps",instr:"Điền từ thích hợp.",bank:["specialist","operation","resources","headcount","scheme","review"],items:[
  ["I’m a total rewards ___ with five years of experience in human ___.",["specialist","resources"]],
  ["I help prepare the annual ___ plan and control the budget.","operation|operating"],
  ["I monitor ___ so that each department stays within its plan.","headcount"],
  ["I run the salary ___ twice a year.","review"],
  ["I also build KPI bonus ___s for different teams.","scheme"]]},
 {id:"B3",lessons:[2],type:"build",title:"Xếp câu giới thiệu",instr:"Chạm vào các thẻ từ theo đúng thứ tự. Chạm vào từ đã xếp để bỏ ra.",
  items:[{t:"Currently, I’m a Senior Total Rewards Specialist at ABC Express."},{t:"I have about five years of experience in HR."},{t:"Before that, I worked as an HR Development Consultant."},{t:"I’m good at turning pay data into clear recommendations."},{t:"In the future, I’d like to lead a total rewards team."}]},
 {id:"B4",lessons:[1,2],type:"free",title:"Bài nói 30–45 giây",instr:"Nói hoặc gõ bài giới thiệu. Điểm tính theo độ dài và việc có đủ 4 phần.",
  items:[{t:"Introduce yourself: Present, Past, Strength, Future.",min:60,kw:["currently|i'm a|i am a|i work|now i","before that|previously|i worked|experience|i have worked|over the past","good at|strength|strengths|skilled|i can","future|would like|i'd like|plan to|hope to|want to|looking for"]}]}
]},
{id:"C",name:"10 cấu trúc B1–B2",desc:"Chia động từ, chọn câu đúng, xếp câu, dịch và nghe chép.",ex:[
 {id:"C1",lessons:[4,7],type:"gap",say:true,title:"Complete the sentences",instr:"Chia động từ hoặc điền từ còn thiếu.",items:[
  ["I ___ (work) at ABC Express since 2022.","have worked|'ve worked|have been working|'ve been working"],
  ["I ___ (prepare) the AOP budget all week, so I’m exhausted.","have been preparing|'ve been preparing"],
  ["I ___ (check) the payroll file when my manager called me.","was checking"],
  ["We ___ (review) salaries again next April. It’s already planned.","are going to review|'re going to review|are planning to review|'re planning to review|are reviewing|'re reviewing"],
  ["You ___ submit the KPI report by Friday. It’s a company rule.","have to|must|need to"],
  ["If we ___ (approve) the budget today, we ___ (announce) the bonus next week.",["approve","will announce|'ll announce|can announce"]],
  ["The more data we have, the ___ (accurate) our salary benchmark is.","more accurate"],
  ["___ my opinion, we should simplify the bonus scheme.","in"],
  ["___ don’t we schedule a meeting with the finance team?","why"],
  ["___ you send me the headcount report by 3 p.m.?","could|can|would|will"]]},
 {id:"C2",lessons:[4,7],type:"select",title:"Find the correct sentence",instr:"Chọn câu đúng.",items:[
  ["Since / in 2022",["I joined ABC Express in 2022.","I have joined ABC Express in 2022."],"I joined ABC Express in 2022."],
  ["First conditional",["If the budget will be approved, we will start the review.","If the budget is approved, we will start the review."],"If the budget is approved, we will start the review."],
  ["Modals",["You should check the data again.","You should to check the data again."],"You should check the data again."],
  ["Duration",["I am working here for three years.","I have been working here for three years."],"I have been working here for three years."],
  ["Polite request",["Could you explain me the new policy?","Could you explain the new policy to me?"],"Could you explain the new policy to me?"],
  ["Comparison",["This scheme is simpler than the old one.","This scheme is more simple than the old one."],"This scheme is simpler than the old one."]]},
 {id:"C3",lessons:[4,7],type:"build",title:"Sentence scramble",instr:"Xếp các thẻ từ thành câu đúng.",
  items:[{t:"I have been preparing the budget all week."},{t:"I was checking the payroll when my manager called."},{t:"We are going to review salaries next April."},{t:"If we approve the budget, we will announce the bonus."},{t:"The more data we have, the more accurate our benchmark is."},{t:"Could you send me the headcount report by Friday?"}]},
 {id:"C4",lessons:[7],type:"translate",title:"Dịch: tình huống HR",instr:"Dịch sang tiếng Anh. Máy chấm theo các ý chính, nên câu của bạn có thể khác đáp án mẫu mà vẫn đúng.",items:[
  {t:"Tôi đã làm ở mảng Total Rewards được gần 5 năm.",s:"I have worked in Total Rewards for almost five years.",k:["have worked|'ve worked|have been working|'ve been working","total rewards","five years|5 years"]},
  {t:"Cả tuần nay tôi đang rà soát quy chế thưởng KPI.",s:"I’ve been reviewing the KPI bonus policy all week.",k:["have been reviewing|'ve been reviewing|have been checking|'ve been checking","kpi","all week|whole week"]},
  {t:"Khi sếp gọi, tôi đang họp với phòng Tài chính.",s:"I was meeting with the Finance team when my manager called.",k:["was meeting|was in a meeting|was having a meeting|was attending","finance","called"]},
  {t:"Quý sau chúng tôi dự định triển khai đợt điều chỉnh lương mới.",s:"We’re planning to roll out a new salary adjustment next quarter.",k:["planning to|going to|plan to|intend to","salary","next quarter"]},
  {t:"Bạn nên kiểm tra lại số liệu trước khi gửi cho sếp.",s:"You should double-check the numbers before you send them to the manager.",k:["should","check|double-check","before"]},
  {t:"Nếu phòng ban vượt định biên, chúng tôi sẽ phải báo cáo Ban Giám đốc.",s:"If a department goes over its headcount plan, we will have to report it to the Board of Directors.",k:["if","headcount","will have to|'ll have to|will need to|must|will report"]},
  {t:"Phương án A rẻ hơn, nhưng phương án B công bằng hơn với nhân viên.",s:"Option A is cheaper, but option B is fairer to employees.",k:["cheaper","fairer|more fair","but"]},
  {t:"Theo tôi, chúng ta nên đơn giản hóa cơ cấu thưởng.",s:"In my opinion, we should simplify the bonus structure.",k:["in my opinion|i think|i believe|from my point of view|in my view|from my perspective","should","simplify"]},
  {t:"Hay là chiều nay mình họp nhanh 15 phút nhé?",s:"Why don’t we have a quick 15-minute meeting this afternoon?",k:["why don't we|how about|let's|shall we|what about","meeting|meet","15|fifteen|15-minute"]},
  {t:"Anh có thể nói lại phần cuối được không? Tôi chưa nghe rõ.",s:"Could you say the last part again, please? I didn’t quite catch it.",k:["could you|can you|would you","again|repeat","catch|hear"]}]},
 {id:"C5",lessons:[4,7],type:"dictation",title:"Nghe và chép",instr:"Bấm Nghe (bao nhiêu lần cũng được), rồi gõ lại chính xác.",
  items:[{t:"I’ve been working on the bonus scheme all week."},{t:"If the budget is approved, we will start next month."},{t:"Could you send me the report by Friday?"},{t:"In my opinion, we should reduce the workload."}]},
 {id:"C6",lessons:[4],type:"translate",title:"Đặt ví dụ: Corporate",instr:"Mười câu công sở trong bảng “Đặt ví dụ” của Buổi 4, mỗi câu dùng một cấu trúc theo thứ tự 1–10.",items:[
  {t:"Tôi đã hoàn thành báo cáo nhưng vẫn chưa gửi cho quản lý.",s:"I’ve finished the report, but I haven’t sent it to my manager yet.",k:["have finished|'ve finished|have completed|'ve completed","haven't sent|have not sent","manager"]},
  {t:"Tôi đã làm việc với nhóm kỹ thuật trong dự án này được hai tuần.",s:"I’ve been working with the technical team on this project for two weeks.",k:["have been working|'ve been working","technical|engineering|tech","for two weeks|for 2 weeks"]},
  {t:"Tôi đang kiểm tra thiết bị thì máy đột nhiên ngừng hoạt động.",s:"I was checking the equipment when the machine suddenly stopped working.",k:["was checking|was inspecting|was testing","when","stopped"]},
  {t:"Chúng tôi dự định bắt đầu dự án mới vào tháng tới.",s:"We’re planning to start the new project next month.",k:["planning to|plan to|going to","start|begin|launch","next month"]},
  {t:"Chúng ta cần kiểm tra lại dữ liệu trước khi gửi báo cáo.",s:"We need to double-check the data before sending the report.",k:["need to|have to|must|should","check|double-check|review","before"]},
  {t:"Nếu chúng ta hoàn thành công việc hôm nay, chúng ta có thể bắt đầu nhiệm vụ tiếp theo vào ngày mai.",s:"If we finish today’s work, we can move on to the next task tomorrow.",k:["if we finish|if we complete","can|will","tomorrow"]},
  {t:"Phương pháp mới nhanh hơn và dễ thực hiện hơn phương pháp cũ.",s:"The new method is faster and easier to implement than the old one.",k:["faster|quicker","easier","than"]},
  {t:"Theo quan điểm của tôi, giao tiếp tốt giúp công việc nhóm hiệu quả hơn.",s:"From my perspective, good communication makes teamwork more effective.",k:["from my perspective|in my opinion|from my point of view|i think|in my view","communication","more effective|more efficient|better"]},
  {t:"Chúng ta có thể tổ chức một buổi họp ngắn để thảo luận về vấn đề này.",s:"We could have a short meeting to discuss this issue.",k:["could|can","short meeting|quick meeting|brief meeting","discuss|talk about"]},
  {t:"Bạn có thể giải thích rõ hơn về nhiệm vụ này được không?",s:"Could you please explain this task more clearly?",k:["could you|can you|would you mind","explain|explaining|clarify|clarifying","task"]}]},
 {id:"C7",lessons:[4],type:"translate",title:"Đặt ví dụ: Lifestyle",instr:"Mười câu đời sống, cùng thứ tự cấu trúc 1–10.",items:[
  {t:"Gần đây, tôi đã bắt đầu tập thể dục thường xuyên hơn.",s:"I’ve recently started exercising more regularly.",k:["have recently started|'ve recently started|have started|'ve started","exercising|exercise|working out|work out","more regularly|more often|more frequently"]},
  {t:"Tôi đã cố gắng ngủ sớm hơn trong thời gian gần đây.",s:"I’ve been trying to go to bed earlier lately.",k:["have been trying|'ve been trying","earlier","lately|recently"]},
  {t:"Tôi đang trên đường về nhà thì trời bắt đầu mưa.",s:"I was on my way home when it started to rain.",k:["was on my way|was heading|was going|was driving|was walking","when","started|began"]},
  {t:"Tôi đang nghĩ đến việc đi du lịch vào cuối tuần này.",s:"I’m thinking of going on a trip this weekend.",k:["thinking of|thinking about","going|taking|travelling|traveling","this weekend"]},
  {t:"Bạn nên nghỉ ngơi nếu cảm thấy quá mệt.",s:"You should take a break if you feel too tired.",k:["should","rest|break","if you"]},
  {t:"Nếu có thời gian cuối tuần này, tôi sẽ đi bơi.",s:"If I have time this weekend, I’ll go swimming.",k:["if i have","will|i'll","swimming|swim"]},
  {t:"Tập thể dục vào buổi sáng giúp tôi tỉnh táo hơn tập vào buổi tối.",s:"Exercising in the morning makes me feel more alert than exercising in the evening.",k:["morning","more alert|more awake|more energetic","than"]},
  {t:"Tôi nghĩ rằng sống tự lập giúp chúng ta trưởng thành hơn.",s:"I think living independently helps us become more mature.",k:["i think|in my opinion|i believe","living","more mature|grow up|mature"]},
  {t:"Tại sao chúng ta không thử một nhà hàng mới vào cuối tuần?",s:"Why don’t we try a new restaurant this weekend?",k:["why don't we","try","restaurant"]},
  {t:"Bạn có phiền chụp giúp tôi một bức ảnh không?",s:"Would you mind taking a photo of me?",k:["would you mind","taking","photo|picture"]}]}
]},
{id:"D",name:"Ngữ điệu và trọng âm",desc:"4 mẫu ngữ điệu và cách nhấn từ để đổi nghĩa câu.",ex:[
 {id:"D1",lessons:[5],type:"select",say:true,title:"Which intonation pattern?",instr:"Chọn mẫu ngữ điệu, rồi đọc to cả 8 câu.",
  options:["Friendly Up ↗","Confident Down ↘","Contrast Bell","List Rollercoaster"],items:[
  ["Have you finished the salary file?","Friendly Up ↗"],["The budget was approved yesterday.","Confident Down ↘"],["I didn’t say the bonus. I said the salary.","Contrast Bell"],
  ["We need the payroll, the headcount report and the AOP file.","List Rollercoaster"],["That’s great news!","Friendly Up ↗"],["Our team handles budgets, headcount and salary reviews.","List Rollercoaster"],
  ["It’s not expensive. It’s fair.","Contrast Bell"],["The meeting starts at nine.","Confident Down ↘"]]},
 {id:"D2",lessons:[5,6],type:"select",title:"One sentence, many meanings",instr:"Từ in đậm là từ được nhấn. Chọn nghĩa của câu.",
  options:["Someone else said it, not me.","I deny it. I never said that.","I only hinted it. I didn’t say it.","Someone else stole it.","Maybe she borrowed it.","She stole something else."],items:[
  ["*I* didn’t say she stole the money.","Someone else said it, not me."],["I *didn’t* say she stole the money.","I deny it. I never said that."],["I didn’t *say* she stole the money.","I only hinted it. I didn’t say it."],
  ["I didn’t say *she* stole the money.","Someone else stole it."],["I didn’t say she *stole* the money.","Maybe she borrowed it."],["I didn’t say she stole the *money*.","She stole something else."]]},
 {id:"D3",lessons:[5,6],type:"tap",title:"Nhấn vào đâu?",instr:"Đọc ý nghĩa trong ngoặc, rồi chạm vào từ cần nhấn để nói đúng ý đó.",
  items:[{w:"I sent the report to HR.",a:[0],h:"Chính tôi gửi, không phải ai khác."},{w:"I sent the report to HR.",a:[5],h:"Gửi cho HR, không phải phòng khác."},{w:"I sent the report to HR.",a:[3],h:"Gửi báo cáo, không phải file khác."},
   {w:"We increased the budget this year.",a:[1],h:"Tăng, chứ không phải giảm."},{w:"We increased the budget this year.",a:[4],h:"Năm nay mới tăng, năm trước thì không."},{w:"She didn’t approve the bonus.",a:[0],h:"Cô ấy không duyệt, nhưng người khác đã duyệt."}]},
 {id:"D4",lessons:[5,6],type:"speak",title:"Đọc to với ngữ điệu",instr:"Máy chấm độ chính xác của từ; ngữ điệu thì bạn tự nghe lại.",
  items:[{t:"Have you finished the salary file?"},{t:"The budget was approved yesterday."},{t:"We need the payroll, the headcount report and the AOP file."},{t:"I didn’t say the bonus. I said the salary."}]},
 {id:"D5",lessons:[5],type:"speak",title:"Mini speaking drill",instr:"Bốn câu trong tài liệu, mỗi câu một mẫu. Mũi tên chỉ hướng giọng, từ in đậm là từ nhấn.",
  items:[{t:"Is this report *ready* ↗?"},{t:"I have completed the annual operation *plan* ↘."},{t:"We focused on budget *controlling* ↗, not headcount *reduction* ↘."},{t:"My scope includes hiring *talents* ↗, reviewing *salaries* ↗, and managing *KPIs* ↘."}]},
 {id:"D6",lessons:[6,8],type:"select",say:true,title:"Lên giọng hay xuống giọng?",instr:"Các cụm trích từ “A New Beginning”. Chọn hướng giọng ở cuối cụm.",
  options:["↗ Lên","↘ Xuống"],items:[["Have you ever wanted to do something *new*, …","↗ Lên"],["I think most of us have been *there*.","↘ Xuống"],["We wait for the perfect *moment*, …","↗ Lên"],["… or simply a little more *confidence*.","↘ Xuống"],["But here’s the *thing*: …","↗ Lên"],["… the perfect moment may never *come*.","↘ Xuống"],["It could be learning a new *skill*, …","↗ Lên"],["… or trying something you’ve always been *curious* about.","↘ Xuống"]]}
]},
{id:"E",name:"Từ vựng",desc:"8 cụm từ của Buổi 6: điền, chọn, đua giờ và tự đặt câu.",ex:[
 {id:"E1",lessons:[6],type:"speed",title:"Đua giờ 60 giây",instr:"Chọn cụm tiếng Anh đúng với nghĩa tiếng Việt, càng nhanh càng tốt.",
  items:[["thành thật mà nói","to be honest"],["xem qua, đọc lướt","look through"],["đưa ra quyết định","make a decision"],["nộp đơn vào (trường, tổ chức)","apply to"],["một cách chuyên nghiệp","professionally"],["giảm khối lượng công việc","reduce the workload"],["chế độ ăn uống cân bằng","balanced diet"],["khóa học trực tuyến","e-learning courses"]]},
 {id:"E2",lessons:[6],type:"gap",say:true,title:"Fill in the gaps",instr:"Điền cụm từ thích hợp.",bank:["to be honest","look through","make a decision","apply to","professionally","reduce the workload","balanced diet","e-learning courses"],items:[
  ["Could you ___ this proposal before the meeting?","look through"],["___, I think the new bonus scheme is too complicated.","to be honest"],["We need to ___ about the salary budget by Friday.","make a decision"],
  ["Hiring two more staff will ___ for the payroll team.","reduce the workload"],["I’m planning to ___ a university abroad.","apply to"],["She always handles difficult questions very ___.","professionally"],
  ["Our company offers free ___ on Excel and data analysis.","e-learning courses|elearning courses"],["Long hours are easier when you have a ___ and enough sleep.","balanced diet"]]},
 {id:"E3",lessons:[6],type:"select",say:true,title:"Choose the correct option",instr:"Chọn từ đúng.",items:[
  ["I want to apply ___ a bigger company.",["to","into"],"to"],["I’m ___ a new job.",["looking for","looking through"],"looking for"],["Let me ___ your CV first.",["look for","look through"],"look through"],
  ["She spoke very ___ in the interview.",["professional","professionally"],"professionally"],["He is a very ___ manager.",["professional","professionally"],"professional"]]},
 {id:"E4",lessons:[6],type:"free",title:"Viết về bạn",instr:"Viết hoặc nói một câu về công việc của bạn có dùng cụm từ cho sẵn, ít nhất 8 từ.",
  items:[{t:"to be honest",min:8,kw:["to be honest"]},{t:"make a decision",min:8,kw:["make a decision|made a decision|making a decision"]},{t:"reduce the workload",min:8,kw:["reduce the workload|reduced the workload|reducing the workload"]},{t:"e-learning courses",min:8,kw:["e-learning|elearning"]}]}
]},
{id:"F",name:"Luyện nói",desc:"Trả lời 30–60 giây. Điểm tính theo độ dài và việc dùng đúng cấu trúc gợi ý.",ex:[
 {id:"F1",lessons:[4,7],type:"free",title:"Daily work questions",instr:"Nói hoặc gõ khoảng 30 từ và dùng cấu trúc trong ngoặc.",items:[
  {t:"What do you usually do in the first hour of your workday? (Present Simple)",min:30,kw:["usually|always|often|every|first"]},
  {t:"What have you been working on this month? (Present Perfect Continuous)",min:30,kw:["have been \\w+ing|'ve been \\w+ing"]},
  {t:"Tell me about a busy day last week. What were you doing when something urgent came up? (Past Simple + Past Continuous)",min:30,kw:["was \\w+ing|were \\w+ing"]},
  {t:"What are you planning to do in the next salary review? (be going to / plan to)",min:30,kw:["going to|plan to|planning to|thinking of"]},
  {t:"What advice would you give a new HR executive? (should / have to / need to)",min:30,kw:["should|have to|need to|must"]},
  {t:"What will happen if a department goes over its headcount plan? (First conditional)",min:30,kw:["if .* will|if .*'ll"]},
  {t:"Is it better to work in a big company or a small one? (Comparisons)",min:30,kw:["\\w+er than|more \\w+ than|the more|less \\w+ than"]},
  {t:"What do you think about working from home? (Giving opinions)",min:30,kw:["in my opinion|i think|i believe|personally|in my view|from my perspective"]},
  {t:"Your team is overloaded. Suggest two solutions to your manager. (Suggestions)",min:30,kw:["why don't we|how about|let's|we could|what about|have you considered"]},
  {t:"You didn’t catch a number in a meeting. What do you say? (Polite requests)",min:15,kw:["could you|would you|sorry|repeat|say that again|can you"]}]},
 {id:"F2",lessons:[6,7,8],type:"checklist",title:"Exit ticket: A New Beginning",instr:"Đọc và ghi âm bài “A New Beginning” (có trong Buổi 6), rồi tự chấm từng tiêu chí.",
  items:["Âm cuối s, t, d, -ed rõ ràng","Nối âm tự nhiên, không đọc từng từ một","Câu kể xuống giọng, câu hỏi yes/no lên giọng","Liệt kê: lên, lên, rồi xuống ở ý cuối","Từ khóa được nhấn và có khoảng ngắt ngắn sau đó"]},
 {id:"F3",lessons:[1],type:"free",title:"Six questions about you",instr:"Bài tập về nhà ngày 14/10. Trả lời mỗi câu ít nhất 20 từ.",items:[
  {t:"Introduce yourself.",min:20},{t:"What do you do in your free time?",min:20},{t:"What do you like most and least about your job?",min:20},{t:"How do you usually deal with stress at work?",min:20},{t:"Do you prefer working alone or in a team? Why?",min:20,kw:["because|since|as|so"]},{t:"Do you think you have a healthy lifestyle? Why or why not?",min:20,kw:["because|since|as|so"]}]},
 {id:"F4",lessons:[6],type:"free",title:"Speaking cards",instr:"Bốn thẻ bài tập ngày 18/11. Mỗi câu hỏi trả lời ít nhất 2 câu và dùng cấu trúc của thẻ.",items:[
  {t:"*A busy working day* (Present Perfect)\nWhat tasks have you completed this week? Is there anything you haven’t finished yet? What has been your biggest challenge?\nFollow-up: How do you usually manage a heavy workload?",min:50,kw:["have \\w+|'ve \\w+|has \\w+","haven't|have not|yet"]},
  {t:"*Your daily routine* (Present Perfect)\nHave you changed any habits recently? Have you started doing anything new? Is there anything you haven’t changed but would like to?\nFollow-up: What would your ideal daily routine look like?",min:50,kw:["have \\w+|'ve \\w+","would|i'd"]},
  {t:"*A new colleague* (should / could / have to / need to)\nA new colleague is finding it difficult to adapt to the workplace. What advice would you give them? How could they communicate better with other team members?\nFollow-up: What makes someone a good colleague?",min:50,kw:["should|have to|need to","could|can"]},
  {t:"*Your next holiday* (Future plans)\nImagine you have a few days off next month. Where are you going to go? Who are you planning to travel with, and what are you going to do?\nFollow-up: Do you prefer travelling alone or with other people?",min:50,kw:["going to|planning to|plan to|thinking of","prefer"]}]}
]},
{id:"G",name:"Giao tiếp văn phòng",desc:"Hỏi lại cho rõ và cập nhật tiến độ: nội dung của Buổi 8 và Buổi 9.",ex:[
 {id:"G1",lessons:[8,9],type:"select",say:true,title:"Đồng nghiệp nói, bạn hỏi lại",instr:"Chọn câu hỏi làm rõ phù hợp nhất với từng câu nói.",
  items:[
  ["Hey, we might need more time for this project.",["So, are you saying that we can’t finish on schedule?","Just to be clear, you mean the 25th, right?"],"So, are you saying that we can’t finish on schedule?"],
  ["We’ll meet next Friday.",["Can you give me an example?","Just to be clear, you mean the 25th, right?"],"Just to be clear, you mean the 25th, right?"],
  ["Hey, we should move this meeting up.",["Do you mean later, like next week?","Do you mean earlier, like 9:00 am?"],"Do you mean earlier, like 9:00 am?"],
  ["Well, I don’t think this design works.",["Could you explain what you mean by that?","Do you mean earlier, like 9:00 am?"],"Could you explain what you mean by that?"],
  ["This option is too ambitious.",["Just to be clear, you mean the 25th, right?","I’m not sure I get what you’re saying. Can you give me an example?"],"I’m not sure I get what you’re saying. Can you give me an example?"],
  ["Hey, this plan is kind of risky.",["What do you mean by that?","So, are you saying that the meeting is on Friday?"],"What do you mean by that?"]]},
 {id:"G2",lessons:[8,9],type:"select",title:"Mẫu câu nào, dùng khi nào?",instr:"Ghép mục đích với mẫu câu.",
  options:["What do you mean by that?","Could you explain what you mean by that?","So, are you saying that…?","Just to be clear, you mean…?","Do you mean…?","Can you give me an example?"],
  items:[["Ý người nói quá chung chung, hỏi lại nhanh","What do you mean by that?"],["Hỏi lại lịch sự, trong môi trường chuyên nghiệp","Could you explain what you mean by that?"],["Kiểm tra mình hiểu đúng kết luận của họ chưa","So, are you saying that…?"],["Xác nhận thông tin cụ thể: ngày giờ, số liệu, yêu cầu","Just to be clear, you mean…?"],["Đưa ra một giả định để xác nhận","Do you mean…?"],["Ý tưởng còn trừu tượng, cần minh họa","Can you give me an example?"]]},
 {id:"G3",lessons:[8],type:"free",title:"10 tình huống: You say…",instr:"Mỗi câu là lời đồng nghiệp. Trả lời bằng một câu làm rõ. “Xem đáp án” hiện câu mẫu.",items:[
  ["I think we need to take a different approach to this project.","So, are you saying that we should change to another platform?"],
  ["The client wasn’t very happy with the presentation.","Could you explain why they weren’t pleased?"],
  ["The design team still needs at least another week to complete the revisions.","Just to be clear, you mean we can’t complete the revisions on schedule, right?"],
  ["Several key materials haven’t arrived yet.","Do you mean we can’t have the products on schedule?"],
  ["We need a more customer-focused strategy.","Just to be clear, you mean we should change the target audience for the whole plan, right?"],
  ["The report needs a stronger narrative.","So, are you saying that I need to add more data and a more convincing story?"],
  ["Please submit the final version by next Friday.","Just to be clear, you mean the 4th of December, right?"],
  ["Can we move the meeting to an earlier time?","Do you mean earlier, like around 8 o’clock?"],
  ["We should make the presentation more engaging.","So, are you saying that I should add more interactive activities, like minigames?"],
  ["We need to improve communication between departments.","Could you explain what you mean by that?"]
  ].map(([t,s])=>({t,s,min:6,kw:["what do you mean|what you mean|are you saying|just to be clear|do you mean|you mean|give me an example|could you explain|can you explain|could you clarify"]}))},
 {id:"G4",lessons:[9],type:"gap",say:true,title:"Cập nhật tiến độ",instr:"Điền cụm từ theo gợi ý tiếng Việt.",
  bank:["As far as I know","As we discussed","keep me updated","I’ll reply to you soon","Let’s talk tomorrow","follow up on","as soon as possible","From now on"],items:[
  ["___, the meeting is still on Friday. (theo như mình biết)","as far as i know"],["___, I’ve attached the updated report. (như đã trao đổi)","as we discussed"],
  ["Please ___ about any project changes. (cập nhật cho mình)","keep me updated"],["I’m checking the details now. ___. (mình sẽ phản hồi sớm)","i'll reply to you soon|i'll reply to you shortly|i'll reply soon|i'll reply shortly|i'll get back to you shortly|i will reply to you soon"],
  ["___ and review the progress. (mai mình trao đổi nhé)","let's talk tomorrow"],["I’d like to ___ the proposal I sent last week. (trao đổi thêm về)","follow up on"],
  ["Please review the document ___. (sớm nhất có thể)","as soon as possible"],["___, we’ll have weekly meetings. (từ giờ trở đi)","from now on"]]},
 {id:"G5",lessons:[9],type:"select",title:"Nâng cấp lên bản trang trọng",instr:"Chọn cách nói nâng cao tương đương.",
  options:["To the best of my knowledge","As per our discussion","Please keep me in the loop","I’ll get back to you shortly","Let’s touch base tomorrow","at your earliest convenience","Moving forward"],
  items:[["As far as I know","To the best of my knowledge"],["As we discussed","As per our discussion"],["Please keep me updated","Please keep me in the loop"],["I’ll reply to you soon","I’ll get back to you shortly"],["Let’s talk tomorrow","Let’s touch base tomorrow"],["as soon as possible","at your earliest convenience"],["From now on","Moving forward"]]},
 {id:"G6",lessons:[9],type:"gap",title:"6 ngữ cảnh công sở",instr:"Hoàn thành lời của B bằng một mẫu câu trong bài, bản cơ bản hay nâng cao đều được.",items:[
  ["_Đồng nghiệp hỏi cuộc họp có dời sang thứ Năm không. Bạn chưa nhận thông tin mới._\n*A:* Has the meeting been moved to Thursday?\n*B:* ___, the meeting is still scheduled for Friday.","as far as i know|to the best of my knowledge"],
  ["_Khách hỏi ngày giao hàng, bạn cần kiểm tra với kho trước._\n*A:* Could you confirm the delivery date?\n*B:* I’m checking the details now. ___.","i'll get back to you shortly|i'll get back to you soon|i'll reply to you soon|i'll reply to you shortly|i'll reply soon|i'll reply shortly|i will get back to you shortly|i will reply to you soon"],
  ["_Nhóm sắp ra mắt sản phẩm. Bạn muốn đồng nghiệp báo mọi thay đổi._\n*A:* Is there any update on the product launch?\n*B:* Not yet. ___ about any project changes.","please keep me updated|keep me updated|please keep me in the loop|keep me in the loop|please keep me posted"],
  ["_Bạn gửi email cho sếp sau cuộc họp, đính kèm báo cáo như đã thống nhất._\n*A:* Have you sent the updated sales report?\n*B:* ___, I’ve attached the updated report.","as we discussed|as per our discussion|as discussed"],
  ["_Bạn đã làm xong tài liệu và cần sếp xem trước khi gửi khách._\n*A:* Could you take a look at the document?\n*B:* Sure. I’ll review it ___.","as soon as possible|asap"],
  ["_Bạn gửi đề xuất tuần trước nhưng chưa có phản hồi._\n*A:* Have you heard back from our client about the proposal?\n*B:* Not yet. ___ the proposal I sent last week.","i'd like to follow up on|i would like to follow up on|i'd like to get more details about|i want to follow up on"]]},
 {id:"G7",lessons:[9],type:"gap",say:true,title:"Role-play: Sarah và Anna",instr:"Điền các cụm trong Word bank vào hội thoại, rồi luyện đọc cả hai vai.",
  bank:["As far as I know","As we discussed","Please keep me updated","I’ll get back to you shortly","Let’s talk tomorrow","as soon as possible","From now on"],items:[
  ["*Sarah:* Hi Anna, do you know if our benefits review meeting is still happening this Friday?\n*Anna:* Yes, ___, the meeting is still scheduled for Friday. I haven’t received any changes.","as far as i know"],
  ["*Sarah:* Great. Have you finished updating the employee benefits report?\n*Anna:* Yes. ___, I’ve attached the updated report, including the healthcare and insurance costs for next year.","as we discussed"],
  ["*Sarah:* Could you contact the insurance provider and ask for an update?\n*Anna:* Sure. I’ll also ask them to clarify the additional costs.\n*Sarah:* Perfect. ___ about any changes, especially if they affect our budget.","please keep me updated"],
  ["*Anna:* Of course. I’m also checking the latest employee data with the HR team. ___ once I have all the details.","i'll get back to you shortly"],
  ["*Sarah:* By the way, could you review the updated benefits document before Friday?\n*Anna:* Sure. I’ll send it to you today. Could you review it ___?","as soon as possible"],
  ["*Sarah:* No problem. I can check it tomorrow morning.\n*Anna:* Great! ___ and review the project progress.","let's talk tomorrow"],
  ["*Sarah:* Sounds good. ___, I think we should have weekly meetings to keep track of the project.\n*Anna:* Agreed. That will help us stay on schedule.","from now on"]]},
 {id:"G8",lessons:[9],type:"speak",title:"Đóng vai Anna",instr:"Nghe Sarah nói, rồi đọc to câu trả lời của Anna.",items:[
  {cue:"Do you know if our benefits review meeting is still happening this Friday?",t:"Yes, as far as I know, the meeting is still scheduled for Friday."},
  {cue:"Have you finished updating the employee benefits report?",t:"Yes. As we discussed, I’ve attached the updated report."},
  {cue:"Have you heard anything new about the insurance provider’s proposal?",t:"Not yet. I’m actually reviewing the proposal they sent us last week."},
  {cue:"Please keep me updated about any changes.",t:"Of course. I’ll get back to you shortly once I have all the details."},
  {cue:"No problem. I can check it tomorrow morning.",t:"Great! Let’s talk tomorrow and review the project progress."}]},
 {id:"G9",lessons:[9],type:"translate",title:"Dịch câu cập nhật",instr:"Dịch sang tiếng Anh, dùng mẫu câu vừa học.",items:[
  {t:"Theo như mình biết thì cuộc họp vẫn diễn ra vào thứ Sáu.",s:"As far as I know, the meeting is still on Friday.",k:["as far as i know|to the best of my knowledge","still","friday"]},
  {t:"Như đã trao đổi, tôi đã đính kèm bản báo cáo được cập nhật.",s:"As we discussed, I’ve attached the updated report.",k:["as we discussed|as per our discussion|as discussed","attached","updated report"]},
  {t:"Hãy cập nhật thêm cho mình về những thay đổi của dự án nhé.",s:"Please keep me updated about any project changes.",k:["keep me updated|keep me in the loop|keep me posted","changes"]},
  {t:"Tôi đang kiểm tra thông tin, tôi sẽ phản hồi cho bạn sớm thôi.",s:"I’m checking the details now. I’ll get back to you shortly.",k:["checking","get back to you|reply","shortly|soon"]},
  {t:"Mình muốn trao đổi thêm về bản đề xuất đã gửi tuần trước.",s:"I’d like to follow up on the proposal I sent last week.",k:["follow up on|get more details about|discuss","proposal","last week"]},
  {t:"Từ giờ trở đi, chúng ta sẽ có các cuộc họp hàng tuần.",s:"From now on, we’ll have weekly meetings.",k:["from now on|moving forward|going forward","weekly meetings|weekly meeting|meetings every week"]}]},
 {id:"G10",lessons:[8,9],type:"build",title:"Xếp câu công sở",instr:"Xếp các thẻ từ thành câu đúng.",items:[
  {t:"So, are you saying that we can’t finish on schedule?"},{t:"Could you explain what you mean by that?"},{t:"To the best of my knowledge, the meeting is still scheduled for Friday."},{t:"Please keep me in the loop regarding any project changes."},{t:"Please review the document at your earliest convenience."}]},
 {id:"G11",lessons:[9],type:"dictation",title:"Nghe và chép: updates",instr:"Bấm Nghe, rồi gõ lại chính xác.",items:[
  {t:"I’m checking the details now. I’ll get back to you shortly."},{t:"As per our discussion, I’ve attached the updated report."},{t:"Let’s touch base tomorrow and review the progress."},{t:"Just to be clear, you mean the twenty-fifth, right?"}]}
]}
];

/* THẺ TỪ: [mặt trước, mặt sau, ví dụ] */
const DECKS=[
{id:"vocab",name:"Từ vựng Buổi 6",lesson:6,cards:[
 ["to be honest","thành thật mà nói","To be honest, I find my current workload quite stressful."],
 ["look through","xem qua, đọc lướt, kiểm tra","I usually look through my emails before starting work."],
 ["make a decision","đưa ra quyết định","It took me a few days to make a decision about my career."],
 ["apply to","nộp đơn vào (trường học, tổ chức)","I’m planning to apply to a university abroad."],
 ["professionally","một cách chuyên nghiệp","I always try to communicate professionally with my colleagues."],
 ["reduce the workload","giảm khối lượng công việc","Using digital tools can help reduce the workload."],
 ["balanced diet","chế độ ăn uống cân bằng","Maintaining a balanced diet helps me stay healthy and energetic."],
 ["e-learning courses","các khóa học trực tuyến","I often take e-learning courses to improve my professional skills."]]},
{id:"updates",name:"Cập nhật tiến độ",lesson:9,cards:[
 ["As far as I know","theo như mình biết","As far as I know, the meeting is still on Friday."],
 ["To the best of my knowledge","theo như tôi được biết (trang trọng)","To the best of my knowledge, the meeting is still scheduled for Friday."],
 ["As we discussed","như đã trao đổi","As we discussed, I’ve attached the updated report."],
 ["As per our discussion","theo như đã trao đổi (trang trọng)","As per our discussion, I’ve attached the updated report."],
 ["Please keep me updated","hãy cập nhật thêm cho mình","Please keep me updated about any project changes."],
 ["Please keep me in the loop","hãy cho mình nắm thông tin cùng","Please keep me in the loop regarding any project changes."],
 ["I’ll get back to you shortly","tôi sẽ sớm phản hồi cho bạn","I’m checking the details now. I’ll get back to you shortly."],
 ["Let’s touch base","mình trao đổi nhanh nhé","Let’s touch base tomorrow and review the progress."],
 ["follow up on","trao đổi, hỏi thêm về việc trước đó","I’d like to follow up on the proposal I sent last week."],
 ["at your earliest convenience","sớm nhất khi bạn thu xếp được","Please review the document at your earliest convenience."],
 ["From now on","từ giờ trở đi","From now on, we’ll have weekly meetings."],
 ["Moving forward","từ nay về sau (trang trọng)","Moving forward, we’ll have weekly meetings."]]},
{id:"clarify",name:"Hỏi lại cho rõ",lesson:8,cards:[
 ["What do you mean by that?","Ý bạn là gì vậy?","Dùng khi ý người nói còn quá chung chung."],
 ["Could you explain what you mean by that?","Bạn có thể giải thích rõ hơn không?","Lịch sự hơn, hợp với môi trường chuyên nghiệp."],
 ["So, are you saying that…?","Vậy ý bạn là … à?","So, are you saying that we can’t finish on schedule?"],
 ["Just to be clear, you mean…, right?","Để chắc chắn nhé, ý bạn là … đúng không?","Just to be clear, you mean the 25th, right?"],
 ["Do you mean…?","Ý bạn là … à?","Do you mean earlier, like 9:00 am?"],
 ["I’m not sure I get what you’re saying.","Tôi chưa hiểu rõ ý bạn.","I’m not sure I get what you’re saying. Can you give me an example?"],
 ["move a meeting up","dời cuộc họp lên sớm hơn","We should move this meeting up."],
 ["be pleased with","hài lòng với","The client wasn’t pleased with the presentation."],
 ["be on the same page","hiểu và thống nhất với nhau","The Reward team and the Finance team are not on the same page."],
 ["have nothing to do with","không liên quan gì đến","The other members have nothing to do with this issue."]]},
{id:"traps",name:"Từ bẫy phát âm",lesson:3,cards:[
 ["chaos","/ˈkeɪ.ɒs/ · sự hỗn loạn","ch đọc là /k/"],["choir","/ˈkwaɪə(r)/ · dàn hợp xướng","ch đọc là /k/, oi đọc là /aɪ/"],["debt","/det/ · khoản nợ","b câm"],["doubt","/daʊt/ · nghi ngờ","b câm"],["receipt","/rɪˈsiːt/ · biên lai, hóa đơn","p câm"],["island","/ˈaɪ.lənd/ · hòn đảo","s câm"],["subtle","/ˈsʌt.əl/ · tinh tế, khó nhận thấy","b câm"],["Wednesday","/ˈwenz.deɪ/ · thứ Tư","d đầu tiên câm"],["enough","/ɪˈnʌf/ · đủ","ough đọc là /ʌf/"],["though","/ðəʊ/ · mặc dù","ough đọc là /əʊ/"],["through","/θruː/ · xuyên qua, thông qua","ough đọc là /uː/"],["cough","/kɒf/ · ho","gh đọc là /f/"],["women","/ˈwɪmɪn/ · phụ nữ (số nhiều)","o đọc là /ɪ/"],["said","/sed/ · đã nói","ai đọc là /e/"],["busy","/ˈbɪzi/ · bận rộn","u đọc là /ɪ/"],["machine","/məˈʃiːn/ · máy móc","ch đọc là /ʃ/"],["genre","/ˈʒɒnrə/ · thể loại","g đọc là /ʒ/"],["colonel","/ˈkɜː.nəl/ · đại tá","col đọc là /kɜː/"],["queue","/kjuː/ · hàng đợi","chỉ có một âm tiết"],["psychology","/saɪˈkɒl.ə.dʒi/ · tâm lý học","p câm"]]}
];

/* Câu trả lời của học viên ở dạng đọc được (dùng cho trang của cô và phần nhận xét) */
function answerText(ex,i,v){const it=ex.items[i];if(!v||!it)return"";
  if(ex.type==="gap")return [].concat(it[1]).map((_,k)=>v[i+"_"+k]||"").filter(Boolean).join(" · ");
  if(ex.type==="build")return (v[i]||[]).map(j=>it.t.split(" ")[j]).join(" ");
  if(ex.type==="tap")return (v[i]||[]).slice().sort((a,b)=>a-b).map(j=>it.w.split(" ")[j]).join(" · ");
  if(ex.type==="speak")return [v["s"+i]!=null?"Máy nghe được: "+v["s"+i]:"",v["r"+i]!=null?"Tự chấm: "+(v["r"+i]===1?"Tốt":v["r"+i]?"Tạm":"Chưa ổn"):""].filter(Boolean).join(". ");
  if(ex.type==="checklist")return v[i]?"Đã đạt":"";
  if(ex.type==="speed")return"";
  return v[i]==null?"":String(v[i])}

/* Bản thu: id = <bài>-<câu>, bài tập về nhà là H<ddmmyy>-<phần> */
const API_URL="https://script.google.com/macros/s/AKfycbxj7G8Y5iFJZtl1tgGYir2b0f_fbaYojxU3wuVYnG632MPheKeb_hnEfi6uYbpMLmen/exec";
const hwRid=(date,i)=>"H"+date.replace(/\D/g,"")+"-"+(i+1);
const recText=at=>"[Bản thu lúc "+new Date(at).toLocaleString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",hour:"2-digit",minute:"2-digit",second:"2-digit",day:"2-digit",month:"2-digit"})+"]";
const workText=(ex,i,v,rec)=>rec?[ex.type==="speak"?"":answerText(ex,i,v),recText(rec.at)].filter(Boolean).join("\n"):answerText(ex,i,v);
async function apiCall(key,f,a){const r=await fetch(API_URL,{method:"POST",credentials:"omit",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({k:key,f,a})}),j=await r.json();if(!j.ok)throw Error(j.e);return j.r}
const recBlob=o=>{const s=atob(o.b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:o.mime})};
