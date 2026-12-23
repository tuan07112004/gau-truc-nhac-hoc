// Châm ngôn tiếng Trung, mỗi ngày một câu (trang chủ và lịch nhắc học). chữ|pinyin|nghĩa|ghi chú (người nói, nếu chắc chắn)
// Câu của ngày d (số ngày từ 1970-01-01 theo giờ máy) là CHAM_NGON[d % số câu]; nguon/lich-nhac.py dùng đúng cách chọn này.
const CHAM_NGON = `
千里之行，始于足下。|Qiān lǐ zhī xíng, shǐ yú zú xià.|Đi nghìn dặm cũng bắt đầu từ một bước chân.|Lão Tử
只要功夫深，铁杵磨成针。|Zhǐyào gōngfu shēn, tiěchǔ mó chéng zhēn.|Có công mài sắt, có ngày nên kim.|
有志者，事竟成。|Yǒu zhì zhě, shì jìng chéng.|Có chí thì nên.|
不怕慢，就怕停。|Bú pà màn, jiù pà tíng.|Không sợ chậm, chỉ sợ dừng lại.|
读万卷书，行万里路。|Dú wàn juàn shū, xíng wàn lǐ lù.|Đọc vạn quyển sách, đi vạn dặm đường.|
活到老，学到老。|Huó dào lǎo, xué dào lǎo.|Sống đến già, học đến già.|
熟能生巧。|Shú néng shēng qiǎo.|Quen tay hay việc: luyện nhiều thì sẽ giỏi.|
万事开头难。|Wàn shì kāitóu nán.|Vạn sự khởi đầu nan: bước đầu khó nhất, qua rồi sẽ dễ.|
和气生财。|Héqì shēng cái.|Hòa khí sinh tài: vui vẻ, hòa nhã thì làm ăn phát đạt.|
诚信为本。|Chéngxìn wéi běn.|Lấy chữ tín làm gốc: buôn bán giữ chữ tín thì đi được xa.|
一寸光阴一寸金。|Yí cùn guāngyīn yí cùn jīn.|Một tấc thời gian là một tấc vàng.|
失败是成功之母。|Shībài shì chénggōng zhī mǔ.|Thất bại là mẹ thành công.|
好好学习，天天向上。|Hǎohǎo xuéxí, tiāntiān xiàngshàng.|Chăm chỉ học tập, mỗi ngày tiến bộ.|
学无止境。|Xué wú zhǐ jìng.|Việc học không có điểm dừng.|
三人行，必有我师。|Sān rén xíng, bì yǒu wǒ shī.|Ba người cùng đi, ắt có người là thầy ta.|Khổng Tử
机不可失，时不再来。|Jī bù kě shī, shí bú zài lái.|Cơ hội không thể bỏ lỡ, thời cơ không quay lại.|
世上无难事，只怕有心人。|Shì shàng wú nán shì, zhǐ pà yǒuxīn rén.|Trên đời không có việc gì khó, chỉ sợ lòng không bền.|
笨鸟先飞。|Bèn niǎo xiān fēi.|Chim chậm thì bay trước: biết mình chậm thì bắt đầu sớm.|
学而时习之，不亦说乎？|Xué ér shí xí zhī, bú yì yuè hū?|Học rồi thường xuyên ôn luyện, chẳng phải vui sao?|Khổng Tử
在家靠父母，出门靠朋友。|Zài jiā kào fùmǔ, chū mén kào péngyou.|Ở nhà nhờ cha mẹ, ra ngoài nhờ bạn bè.|
生意兴隆通四海，财源茂盛达三江。|Shēngyi xīnglóng tōng sì hǎi, cáiyuán màoshèng dá sān jiāng.|Làm ăn thịnh vượng khắp bốn biển, tiền tài dồi dào như sông chảy.|
温故而知新。|Wēn gù ér zhī xīn.|Ôn cái cũ mà biết thêm cái mới.|Khổng Tử
欲穷千里目，更上一层楼。|Yù qióng qiān lǐ mù, gèng shàng yì céng lóu.|Muốn nhìn xa nghìn dặm, hãy lên thêm một tầng lầu.|Vương Chi Hoán
一分钱一分货。|Yì fēn qián yì fēn huò.|Tiền nào của nấy.|
不积跬步，无以至千里。|Bù jī kuǐ bù, wú yǐ zhì qiān lǐ.|Không góp từng bước nhỏ thì không thể đi nghìn dặm.|Tuân Tử
入乡随俗。|Rù xiāng suí sú.|Nhập gia tùy tục: đến nơi nào thì theo phong tục nơi đó.|
言必信，行必果。|Yán bì xìn, xíng bì guǒ.|Nói phải giữ lời, làm phải đến nơi đến chốn.|Khổng Tử
学而不思则罔，思而不学则殆。|Xué ér bù sī zé wǎng, sī ér bù xué zé dài.|Học mà không suy nghĩ thì mờ mịt, nghĩ mà không học thì nguy.|Khổng Tử
海内存知己，天涯若比邻。|Hǎi nèi cún zhījǐ, tiānyá ruò bǐlín.|Trong bốn biển còn bạn tri kỷ, chân trời xa cũng như hàng xóm.|Vương Bột
薄利多销。|Bó lì duō xiāo.|Lãi mỏng bán nhiều.|
书山有路勤为径，学海无涯苦作舟。|Shū shān yǒu lù qín wéi jìng, xué hǎi wú yá kǔ zuò zhōu.|Núi sách có đường, chăm chỉ là lối đi; biển học vô bờ, chịu khó làm thuyền.|
会当凌绝顶，一览众山小。|Huì dāng líng jué dǐng, yì lǎn zhòng shān xiǎo.|Có ngày lên tới đỉnh cao nhất, nhìn xuống thấy mọi ngọn núi đều nhỏ.|Đỗ Phủ
一诺千金。|Yí nuò qiān jīn.|Một lời hứa đáng nghìn vàng.|
少壮不努力，老大徒伤悲。|Shàozhuàng bù nǔlì, lǎodà tú shāngbēi.|Lúc trẻ không cố gắng, về già chỉ còn buồn tiếc.|
上有天堂，下有苏杭。|Shàng yǒu tiāntáng, xià yǒu Sū Háng.|Trên có thiên đường, dưới có Tô Châu và Hàng Châu.|
人无信不立。|Rén wú xìn bú lì.|Người không giữ chữ tín thì không đứng vững được.|
业精于勤，荒于嬉。|Yè jīng yú qín, huāng yú xī.|Nghề tinh nhờ chăm chỉ, hỏng vì ham chơi.|Hàn Dũ
长风破浪会有时，直挂云帆济沧海。|Cháng fēng pò làng huì yǒu shí, zhí guà yún fān jì cāng hǎi.|Sẽ có ngày cưỡi gió rẽ sóng, giương buồm vượt biển lớn.|Lý Bạch
货比三家。|Huò bǐ sān jiā.|Mua hàng thì so giá ba nhà.|
敏而好学，不耻下问。|Mǐn ér hào xué, bù chǐ xià wèn.|Sáng dạ mà ham học, không ngại hỏi người kém mình.|Khổng Tử
桂林山水甲天下。|Guìlín shānshuǐ jiǎ tiānxià.|Non nước Quế Lâm đẹp nhất thiên hạ.|
知己知彼，百战不殆。|Zhī jǐ zhī bǐ, bǎi zhàn bú dài.|Biết người biết ta, trăm trận không nguy.|Tôn Tử
一日之计在于晨。|Yí rì zhī jì zàiyú chén.|Việc cả ngày nên tính từ buổi sáng.|
有朋自远方来，不亦乐乎？|Yǒu péng zì yuǎnfāng lái, bú yì lè hū?|Có bạn từ phương xa đến, chẳng vui lắm sao?|Khổng Tử
买卖不成仁义在。|Mǎimai bù chéng rényì zài.|Mua bán không thành thì tình nghĩa vẫn còn.|
冰冻三尺，非一日之寒。|Bīng dòng sān chǐ, fēi yí rì zhī hán.|Băng dày ba thước không phải do lạnh một ngày.|
天生我材必有用。|Tiān shēng wǒ cái bì yǒu yòng.|Trời sinh ta có tài, ắt sẽ có chỗ dùng.|Lý Bạch
众人拾柴火焰高。|Zhòng rén shí chái huǒyàn gāo.|Nhiều người góp củi thì lửa cháy cao.|
读书破万卷，下笔如有神。|Dú shū pò wàn juàn, xià bǐ rú yǒu shén.|Đọc thông vạn quyển sách, đặt bút viết như có thần.|Đỗ Phủ
行万里路，胜读万卷书。|Xíng wàn lǐ lù, shèng dú wàn juàn shū.|Đi vạn dặm đường hơn đọc vạn quyển sách.|
吃一堑，长一智。|Chī yí qiàn, zhǎng yí zhì.|Vấp một lần, khôn thêm một chút.|
滴水穿石。|Dī shuǐ chuān shí.|Nước chảy đá mòn: kiên trì từng chút sẽ làm được việc lớn.|
山重水复疑无路，柳暗花明又一村。|Shān chóng shuǐ fù yí wú lù, liǔ àn huā míng yòu yì cūn.|Núi non trùng điệp ngỡ hết đường, qua hàng liễu rợp lại thấy một làng: tưởng bế tắc vẫn có lối ra.|Lục Du
一个篱笆三个桩，一个好汉三个帮。|Yí ge líba sān ge zhuāng, yí ge hǎohàn sān ge bāng.|Một hàng rào cần ba cọc, một người giỏi cần ba người giúp.|
好记性不如烂笔头。|Hǎo jìxìng bùrú làn bǐtóu.|Trí nhớ tốt không bằng chịu khó ghi chép.|
不到长城非好汉。|Bú dào Chángchéng fēi hǎohàn.|Chưa đến Vạn Lý Trường Thành thì chưa phải hảo hán.|
欲速则不达。|Yù sù zé bù dá.|Muốn nhanh thì lại không tới được.|Khổng Tử
锲而不舍，金石可镂。|Qiè ér bù shě, jīn shí kě lòu.|Khắc mãi không thôi thì vàng đá cũng chạm được.|Tuân Tử
人心齐，泰山移。|Rén xīn qí, Tài Shān yí.|Mọi người đồng lòng thì dời được cả núi Thái Sơn.|
三天打鱼，两天晒网。|Sān tiān dǎ yú, liǎng tiān shài wǎng.|Ba ngày đánh cá, hai ngày phơi lưới: học hôm có hôm không thì không thành.|
塞翁失马，焉知非福。|Sài wēng shī mǎ, yān zhī fēi fú.|Tái ông mất ngựa, biết đâu lại là phúc.|
青出于蓝而胜于蓝。|Qīng chū yú lán ér shèng yú lán.|Màu xanh lấy từ cây chàm mà đẹp hơn chàm: trò giỏi hơn thầy.|Tuân Tử
不入虎穴，焉得虎子。|Bú rù hǔ xué, yān dé hǔ zǐ.|Không vào hang cọp sao bắt được cọp con.|
五岳归来不看山，黄山归来不看岳。|Wǔ Yuè guīlái bú kàn shān, Huáng Shān guīlái bú kàn yuè.|Đi Ngũ Nhạc về chẳng muốn ngắm núi nào, đi Hoàng Sơn về chẳng muốn ngắm Ngũ Nhạc.|
勤能补拙。|Qín néng bǔ zhuō.|Chăm chỉ bù được vụng về.|
团结就是力量。|Tuánjié jiù shì lìliàng.|Đoàn kết là sức mạnh.|
知之为知之，不知为不知，是知也。|Zhī zhī wéi zhī zhī, bù zhī wéi bù zhī, shì zhì yě.|Biết thì nói là biết, không biết thì nói là không biết, thế mới thật là biết.|Khổng Tử
路遥知马力，日久见人心。|Lù yáo zhī mǎ lì, rì jiǔ jiàn rén xīn.|Đường xa mới biết sức ngựa, ngày dài mới thấy lòng người.|
一分耕耘，一分收获。|Yì fēn gēngyún, yì fēn shōuhuò.|Một phần cày cấy, một phần thu hoạch.|
学如逆水行舟，不进则退。|Xué rú nì shuǐ xíng zhōu, bú jìn zé tuì.|Học như chèo thuyền ngược nước, không tiến ắt lùi.|
有缘千里来相会。|Yǒu yuán qiān lǐ lái xiāng huì.|Có duyên thì nghìn dặm cũng gặp nhau.|
细水长流。|Xì shuǐ cháng liú.|Nước nhỏ chảy dài: làm đều đặn từng chút thì bền lâu.|
宝剑锋从磨砺出，梅花香自苦寒来。|Bǎojiàn fēng cóng mólì chū, méihuā xiāng zì kǔ hán lái.|Kiếm báu sắc nhờ mài giũa, hoa mai thơm nhờ qua giá rét.|
时间就是金钱。|Shíjiān jiù shì jīnqián.|Thời gian là tiền bạc.|
拳不离手，曲不离口。|Quán bù lí shǒu, qǔ bù lí kǒu.|Võ không rời tay, hát không rời miệng: muốn giỏi phải luyện mỗi ngày.|
百闻不如一见。|Bǎi wén bùrú yí jiàn.|Trăm nghe không bằng một thấy.|
和为贵。|Hé wéi guì.|Hòa thuận là quý.|
不积小流，无以成江海。|Bù jī xiǎo liú, wú yǐ chéng jiāng hǎi.|Không góp những dòng nhỏ thì không thành sông biển.|Tuân Tử
人往高处走，水往低处流。|Rén wǎng gāo chù zǒu, shuǐ wǎng dī chù liú.|Người hướng lên cao mà đi, nước chảy về chỗ thấp.|
今日事，今日毕。|Jīnrì shì, jīnrì bì.|Việc hôm nay làm xong trong hôm nay.|
先做人，后做事。|Xiān zuò rén, hòu zuò shì.|Trước học làm người, sau mới làm việc.|
一年之计在于春。|Yì nián zhī jì zàiyú chūn.|Việc cả năm nên tính từ mùa xuân.|
千里送鹅毛，礼轻情意重。|Qiān lǐ sòng é máo, lǐ qīng qíngyì zhòng.|Nghìn dặm gửi lông ngỗng: quà nhẹ mà tình nặng.|
有志不在年高。|Yǒu zhì bú zài nián gāo.|Có chí thì không cần tuổi cao.|
己所不欲，勿施于人。|Jǐ suǒ bú yù, wù shī yú rén.|Điều mình không muốn thì đừng làm cho người khác.|Khổng Tử
授人以鱼，不如授人以渔。|Shòu rén yǐ yú, bùrú shòu rén yǐ yú.|Cho người con cá không bằng dạy người cách câu cá.|
明日复明日，明日何其多。|Míngrì fù míngrì, míngrì hé qí duō.|Ngày mai rồi lại ngày mai, ngày mai sao mà nhiều thế: việc gì cũng đừng để mai.|
近朱者赤，近墨者黑。|Jìn zhū zhě chì, jìn mò zhě hēi.|Gần mực thì đen, gần đèn thì sáng.|
船到桥头自然直。|Chuán dào qiáotóu zìrán zhí.|Thuyền đến đầu cầu tự nhiên thẳng: đừng lo trước quá.|
吃得苦中苦，方为人上人。|Chī de kǔ zhōng kǔ, fāng wéi rén shàng rén.|Chịu được cái khổ nhất thì mới thành người giỏi hơn người.|
一回生，二回熟。|Yì huí shēng, èr huí shú.|Lần đầu còn lạ, lần sau đã quen.|
良药苦口利于病，忠言逆耳利于行。|Liáng yào kǔ kǒu lì yú bìng, zhōng yán nì ěr lì yú xíng.|Thuốc đắng dã tật, sự thật mất lòng.|
精诚所至，金石为开。|Jīng chéng suǒ zhì, jīn shí wéi kāi.|Lòng thành đến nơi thì vàng đá cũng phải mở.|
车到山前必有路。|Chē dào shān qián bì yǒu lù.|Xe đến chân núi ắt có đường.|
绳锯木断，水滴石穿。|Shéng jù mù duàn, shuǐ dī shí chuān.|Dây cưa mãi gỗ cũng đứt, nước nhỏ mãi đá cũng mòn.|
九层之台，起于累土。|Jiǔ céng zhī tái, qǐ yú lěi tǔ.|Đài cao chín tầng cũng bắt đầu từ từng nắm đất.|Lão Tử
千里之堤，溃于蚁穴。|Qiān lǐ zhī dī, kuì yú yǐ xué.|Đê dài nghìn dặm vỡ vì tổ kiến: việc nhỏ không cẩn thận sẽ hỏng việc lớn.|
岁月不待人。|Suìyuè bú dài rén.|Thời gian không chờ đợi ai.|
星星之火，可以燎原。|Xīngxīng zhī huǒ, kěyǐ liáo yuán.|Đốm lửa nhỏ có thể cháy lan cả cánh đồng.|
一口吃不成胖子。|Yì kǒu chī bù chéng pàngzi.|Ăn một miếng không thể thành béo: học phải từ từ.|
坚持就是胜利。|Jiānchí jiù shì shènglì.|Kiên trì chính là chiến thắng.|
知足常乐。|Zhīzú cháng lè.|Biết đủ thì luôn vui.|
`.trim().split('\n').map(l => { const [h, p, v, ai] = l.split('|'); return { h, p, v, ai }; });
const chamNgon = (d = dayNo()) => CHAM_NGON[((d % CHAM_NGON.length) + CHAM_NGON.length) % CHAM_NGON.length];
