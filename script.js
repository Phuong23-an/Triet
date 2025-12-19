// Danh sách câu hỏi trung bình (100 câu đầu)
const easyQuestions = [
    // Câu 1-100
    {
    question: "Tìm đáp án thiếu nội dung nhất về vai trò của thực tiễn đối với nhận thức trong các đáp án dưới đây:",
    answers: [
        { text: "Là cơ sở, mục đích, động lực chủ yếu và trực tiếp của nhận thức và là tiêu chuẩn của chân lý.", correct: false },
        { text: "Là nguồn gốc, cơ sở, mục đích của nhận thức.", correct: false },
        { text: "Là mục đích, cơ sở, động lực của nhận thức và làm tiêu chuẩn cho kinh nghiệm.", correct: false },
        { text: "Thước đo để phát hiện sự đúng sai của cảm giác, của kinh nghiệm và của lý luận.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm trong các luận điểm dưới đây:",
    answers: [
        { text: "Chân lý là tri thức phản ánh đúng hiện thực khách quan và đã được thực tiễn kiểm nghiệm, vì vậy, có thể áp dụng chân lý đó vào mọi nơi, mọi lúc, mọi việc đều đúng.", correct: false },
        { text: "Giới động vật và thực vật hoàn toàn tách rời nhau, không có nguồn gốc chung.", correct: false },
        { text: "Sự phát huy tính năng động chủ quan của con người muốn có hiệu quả bao giờ cũng phải dựa vào cơ sở vật chất.", correct: false },
        { text: "Chân lý chỉ tồn tại trong nhận thức con người. Vì vậy nội dung của chân lý là do chủ quan của con người tạo ra.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm trong các luận điểm dưới đây:",
    answers: [
        { text: "Không có lý luận thì hoạt động thực tiễn của con người mò mẫm, mất phương hướng. Do đó lý luận phải có trước và không phụ thuộc vào thực tiễn.", correct: true },
        { text: "Sự phát huy tính năng động chủ quan của con người muốn có hiệu quả bao giờ cũng phải dựa vào cơ sở vật chất.", correct: false },
        { text: "Mọi tri thức dù trực tiếp hay gián tiếp, dù trình độ cao hay thấp, xét đến cùng đều bắt nguồn từ thực tiễn.", correct: false },
        { text: "Động vật và thực vật hoàn toàn khác nhau, không có nguồn gốc chung.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật biện chứng trong các luận điểm dưới đây:",
    answers: [
        { text: "Thế giới tồn tại khách quan, còn quy luật vận động và phát triển của thế giới do ý thức con người tạo ra.", correct: false },
        { text: "Phát triển là quá trình tiến bộ, theo đường thẳng.", correct: false },
        { text: "Mỗi chân lý khoa học dù có tính tương đối vẫn chứa đựng yếu tố của chân lý tuyệt đối.", correct: true },
        { text: "Vật chất là thực tại, tồn tại phụ thuộc vào cảm giác của con người.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật siêu hình trong các luận điểm dưới đây:",
    answers: [
        { text: "Mâu thuẫn là nguồn gốc, động lực của mọi sự vận động và phát triển.", correct: false },
        { text: "Phủ định của phủ định là sự loại bỏ hoàn toàn sự vật cũ.", correct: true },
        { text: "Nhân quả là mối liên hệ có tính chủ quan, do con người xác lập.", correct: false },
        { text: "Nhận thức chẳng qua chỉ là phức hợp các cảm giác của con người.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật siêu hình trong các luận điểm dưới đây:",
    answers: [
        { text: "Nhận thức của con người là một quá trình biện chứng.", correct: false },
        { text: "Cái tất nhiên và ngẫu nhiên không có quan hệ với nhau vì cái tất nhiên sâu sắc, bên trong, ổn định còn cái ngẫu nhiên phong phú, bên ngoài, biến đổi.", correct: true },
        { text: "Nội dung chân lý có tính khách quan còn hình thức chân lý có tính chủ quan.", correct: false },
        { text: "Phủ định của phủ định là quy luật phổ biến trong tự nhiên, trong xã hội và tư duy.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy vật siêu hình về lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Quan hệ sản xuất có tính vật chất, quyết định mọi quan hệ xã hội khác.", correct: false },
        { text: "Nguyên nhân của mọi biến đổi trong lịch sử, xét đến cùng là do tư tưởng của con người đang luôn luôn thay đổi.", correct: false },
        { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử.", correct: true },
        { text: "Cơ sở hạ tầng quyết định kiến trúc thượng tầng, đồng thời kiến trúc thượng tầng tác động ngược trở lại đối với cơ sở hạ tầng.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Sự thịnh suy của mỗi dân tộc là do ý chí của người đứng đầu quốc gia quyết định.", correct: true },
        { text: "Quan hệ sản xuất là những quan hệ xã hội có tính vật chất được hình thành không tuỳ thuộc ý muốn của những người sản xuất.", correct: false },
        { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử.", correct: false },
        { text: "Trong một cung điện, người ta suy nghĩ khác trong một túp lều tranh.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy vật siêu hình về lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Phương thức sản xuất là cách thức con người tiến hành quá trình sản xuất vật chất ở những giai đoạn lịch sử nhất định của xã hội loài người.", correct: false },
        { text: "Xã hội là một tổng số các bộ phận được cấu thành và biến đổi tuỳ ý muốn con người.", correct: false },
        { text: "Xã hội là một tổ hợp các bộ phận được cấu thành và biến đổi một cách ngẫu nhiên.", correct: true },
        { text: "Tất cả cái gì thúc đẩy con người hành động đều phải thông qua đầu óc của họ. Vì vậy phải tìm động lực sâu xa của lịch sử ở trong tư tưởng và ý chí của con người.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Dân dĩ thực vi thiên.", correct: false },
        { text: "Do có được những Lực lượng sản xuất mới, loài người thay đổi Phương thức sản xuất của mình, đồng thời thay đổi tất cả những quan hệ xã hội của mình.", correct: false },
        { text: "Trong tất cả những chuyển biến lịch sử thì chuyển biến về kinh tế là chuyển biến quan trọng nhất, quyết định sự phát triển của lịch sử.", correct: false },
        { text: "Xã hội vận động theo những quy luật phụ thuộc vào ý thức con người.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Về mặt khách quan, nhà nước xuất hiện là do mâu thuẫn giai cấp không thể điều hoà được.", correct: false },
        { text: "Cơ sở trực tiếp hình thành các giai cấp là lòng tham của con người.", correct: true },
        { text: "Giai cấp nào chi phối những tư liệu sản xuất vật chất thì cũng chi phối luôn cả những tư liệu và điều kiện sản xuất tinh thần.", correct: false },
        { text: "Đạo đức và nghệ thuật là các yếu tố phản ánh và phụ thuộc vào các hoạt động kinh tế.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm trong các luận điểm dưới đây:",
    answers: [
        { text: "Chỉ dựa vào các quan hệ kinh tế hiện có cũng có thể giải thích đầy đủ bất kỳ học thuyết chính trị nào.", correct: false },
        { text: "Chỉ dựa vào các quan hệ kinh tế hiện có cũng có thể giải thích đúng bất kỳ tư tưởng pháp quyền nào.", correct: false },
        { text: "Mọi thuyết đạo đức có từ trước đến nay, xét đến cùng, đều là sản phẩm của tình hình kinh tế lúc bấy giờ.", correct: false },
        { text: "Hoạt động của con người khác với động vật là có ý thức, vì thế ý thức của con người quyết định sự tồn tại của họ.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy vật lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Quan hệ sản xuất là những quan hệ xã hội có tính vật chất quyết định mọi quan hệ xã hội khác.", correct: true },
        { text: "Nguyên nhân của mọi biến đổi trong lịch sử, xét đến cùng là do tư tưởng của con người đang luôn luôn thay đổi.", correct: false },
        { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử.", correct: false },
        { text: "Sự thịnh suy của mỗi dân tộc là do ý chí của người đứng đầu quốc gia quyết định.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Những quy luật kinh tế có vai trò quyết định sự vận động, phát triển của xã hội, nhưng chính sách kinh tế có thể kìm hãm hoặc thúc đẩy tác động của những quy luật kinh tế đó", correct: false },
        { text: "Xã hội là một tổng số các bộ phận được cấu thành và biến đổi tuỳ theo hoàn cảnh địa lý.", correct: false },
        { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử.", correct: false },
        { text: "Sự thịnh suy của mỗi dân tộc là do ý chí của người đứng đầu quốc gia quyết định.", correct: true }
    ]
},
{
    question: "Tìm luận điểm tóm tắt sai về khái niệm Tồn tại xã hội trong các luận điểm dưới đây:",
    answers: [
        { text: "Đó là một khái niệm cơ bản của chủ nghĩa duy vật lịch sử.", correct: false },
        { text: "Chỉ toàn bộ các yếu tố vật chất bảo đảm cho sự tồn tại và phát triển của xã hội loài người. Bao gồm hoàn cảnh địa lý tự nhiên, dân cư và phương thức sản xuất.", correct: false },
        { text: "Trong ba yếu tố của Tồn tại xã hội thì hoàn cảnh địa lý tự nhiên là yếu tố quan trọng nhất, quyết định sự biến đổi, phát triển của xã hội.", correct: true },
        { text: "Trong ba yếu tố của Tồn tại xã hội thì phương thức sản xuất là yếu tố quan trọng nhất, quyết định sự biến đổi, phát triển của xã hội.", correct: false }
    ]
},
{
    question: "Tìm đáp án tóm tắt sai về khái niệm Quan hệ sản xuất trong các đáp án dưới đây:",
    answers: [
        { text: "Mối quan hệ giữa người và người trong quá trình sản xuất của cải vật chất được gọi là Quan hệ sản xuất.", correct: false },
        { text: "Cũng như Lực lượng sản xuất, Quan hệ sản xuất thuộc lĩnh vực đời sống vật chất xã hội.", correct: false },
        { text: "Tính vật chất của Quan hệ sản xuất được biểu hiện ở chỗ chúng tồn tại khách quan, phụ thuộc vào ý thức con người.", correct: true },
        { text: "Quan hệ sản xuất là quan hệ kinh tế cơ bản của một hình thái kinh tế-xã hội.", correct: false }
    ]
},
{
    question: "Tìm đáp án tóm tắt sai về mối quan hệ biện chứng giữa Lực lượng sản xuất và Quan hệ sản xuất trong các đáp án dưới đây:",
    answers: [
        { text: "Lực lượng sản xuất và Quan hệ sản xuất là hai mặt của Phương thức sản xuất, tồn tại không tách rời nhau.", correct: false },
        { text: "Mối quan hệ biện chứng giữa Lực lượng sản xuất và Quan hệ sản xuất là nội dung quy luật về sự phù hợp của Quan hệ sản xuất với trình độ và tính chất của Lực lượng sản xuất.", correct: false },
        { text: "Quy luật về sự phù hợp của Quan hệ sản xuất với trình độ và tính chất của Lực lượng sản xuất là quy luật xã hội phổ biến trong tất cả các xã hội có đối kháng giai cấp.", correct: true },
        { text: "Quy luật về sự phù hợp của Quan hệ sản xuất với trình độ và tính chất của Lực lượng sản xuất vạch rõ sự phụ thuộc khách quan của Quan hệ sản xuất vào sự phát triển của Lực lượng sản xuất, đồng thời Quan hệ sản xuất cũng tác động trở lại Lực lượng sản xuất.", correct: false }
    ]
},
{
    question: "Phát hiện luận điểm sai về Lực lượng sản xuất trong các luận điểm sau đây:",
    answers: [
        { text: "Đối tượng lao động là yếu tố động nhất và cách mạng nhất trong Lực lượng sản xuất.", correct: true },
        { text: "Tư liệu lao động là cơ sở của sự kế tục lịch sử xã hội.", correct: false },
        { text: "Cái cối xay quay bằng tay đưa lại xã hội có lãnh chúa phong kiến.", correct: false },
        { text: "Năng suất lao động xã hội là thước đo trình độ phát triển của Lực lượng sản xuất.", correct: false }
    ]
},
{
    question: "Phát hiện luận điểm sai về Lực lượng sản xuất trong các luận điểm sau đây:",
    answers: [
        { text: "Cái cối xay chạy bằng hơi nước đưa lại xã hội có nhà tư bản công nghiệp.", correct: false },
        { text: "Tư liệu lao động là cơ sở của sự kế tục lịch sử xã hội.", correct: false },
        { text: "Các quan hệ xã hội tồn tại độc lập với Lực lượng sản xuất của xã hội.", correct: true },
        { text: "Trình độ phát triển của Tư liệu lao động là thước đo trình độ chinh phục tự nhiên của loài người.", correct: false }
    ]
},
{
    question: "Luận điểm: 'Từ sự phân công xã hội lớn đầu tiên, đã nảy sinh sự phân chia lớn đầu tiên trong xã hội thành hai giai cấp: chủ nô và nô lệ, kẻ bóc lột và người bị bóc lột' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy vật lịch sử.", correct: true },
        { text: "Chủ nghĩa duy tâm lịch sử.", correct: false },
        { text: "Chủ nghĩa duy vật tầm thường.", correct: false },
        { text: "Chủ nghĩa duy tâm chủ quan.", correct: false }
    ]
},
{
    question: "Tìm luận điểm trả lời đúng nhất về Phủ định biện chứng trong các luận điểm dưới đây:",
    answers: [
        { text: "Là sự phủ định có tính khách quan, tự thân, có tính kế thừa và có thêm yếu tố mới.", correct: true },
        { text: "Là sự phủ định có sự can thiệp của con người, có tính kế thừa và làm chấm dứt quá trình phát triển.", correct: false },
        { text: "Là tự thân phủ định làm cho cái cũ hoàn toàn mất đi và làm cho cái mới khác nhau về chất với cái cũ.", correct: false },
        { text: "Là sự phủ nhận hoàn toàn cái cũ, xác lập cái mới khác cái cũ do có sự can thiệp của con người.", correct: false }
    ]
},
{
    question: "Tìm luận điểm trả lời đúng nhất về phạm trù Cái chung trong các luận điểm dưới đây:",
    answers: [
        { text: "Là cái được tập hợp từ tất cả Cái riêng lại, mang tính khách quan, phổ biến trong tự nhiên, xã hội, tư duy", correct: false },
        { text: "Là phạm trù triết học dùng để chỉ những thuộc tính chung lặp lại trong nhiều sự vật, hiện tượng hay quá trình riêng lẻ khác", correct: true },
        { text: "Là cái toàn thể được tập hợp lại từ nhiều bộ phận hợp thành mang tính khách quan, phổ biến.", correct: false },
        { text: "Là những mặt, thuộc tính, quá trình có trong nhiều Cái riêng được con người tạo ra rất phổ biến.", correct: false }
    ]
},
{
    question: "Tìm luận điểm trả lời đúng nhất về phạm trù Cái riêng trong các luận điểm dưới đây:",
    answers: [
        { text: "Cái riêng là phạm trù triết học dùng để chỉ một sự vật, một hiện tượng, một quá trình riêng lẻ nhất định.", correct: true },
        { text: "Chỉ một sự vật, hiện tượng, quá trình tồn tại ngẫu nhiên, không lặp lại với Cái riêng khác.", correct: false },
        { text: "Chỉ một cái khác với Cái chung, là cái bộ phận của Cái chung.", correct: false },
        { text: "Chỉ một sự vật, hiện tượng có tính quy định không chỉnh thể, phụ thuộc vào Cái riêng khác.", correct: false }
    ]
},
{
    question: "Tìm luận điểm trả lời đúng về phạm trù Hiện tượng trong các luận điểm dưới đây:",
    answers: [
        { text: "Là những mặt, mối liên hệ, yếu tố bên ngoài có tính chủ quan, là hình thức của Bản chất.", correct: false },
        { text: "Hiện tượng là phạm trù triết học phản ánh tất cả mọi biểu hiện ra bên ngoài của bản chất", correct: true },
        { text: "Chỉ phương thức tồn tại, tổ chức kết cấu của Nội dung.", correct: false },
        { text: "Là những mặt, mối liên hệ, yếu tố biểu hiện bên trong của Bản chất.", correct: false }
    ]
},
{
    question: "Tìm luận điểm trả lời đúng nhất về phạm trù Nội dung trong các luận điểm dưới đây:",
    answers: [
        { text: "Nội dung là phạm trù triết học phản ánh tổng hợp tất cả những mặt, những yếu tố, những quá trình tạo nên sự vật.", correct: true },
        { text: "Là tổng hợp các mặt, yếu tố, quan hệ, do con người tạo nên sự vật, hiện tượng nào đó.", correct: false },
        { text: "Là tổng số các mặt, yếu tố, quan hệ được sắp xếp tùy ý để tạo nên sự vật, hiện tượng nào đó.", correct: false },
        { text: "Là tổng hợp các mặt có tính quy định tạo nên sự vật.", correct: false }
    ]
},
{
    question: "Tìm luận điểm trả lời đúng nhất về phạm trù Hình thức trong các luận điểm dưới đây:",
    answers: [
        { text: "Hình thức là phạm trù triết học dùng để chỉ phương thức tồn tại và phát triển của sự vật, phản ánh kết cấu, hệ thống các mối liên hệ tương đối bền vững giữa các yếu tố của sự vật đó.", correct: true },
        { text: "Là tổng số các mặt biểu hiện bên ngoài của nội dung.", correct: false },
        { text: "Là vẻ bề ngoài của nội dung.", correct: false },
        { text: "Là phương thức kết cấu của nội dung, có tính chủ quan do con người tạo ra cho phù hợp với nội dung.", correct: false }
    ]
},
{
    question: "Tìm quan niệm sai về Thực tiễn trong các quan niệm dưới đây:",
    answers: [
        { text: "Thực tiễn là nguồn gốc của nhận thức vì qua thực tiễn bộc lộ các thuộc tính, mối liên hệ bản chất của đối tượng.", correct: false },
        { text: "Thực tiễn là hoạt động sản xuất của con người do đó thực tiễn không cần gắn với lý luận.", correct: true },
        { text: "Thực tiễn là cơ sở, động lực của nhận thức.", correct: false },
        { text: "Thực tiễn là tiêu chuẩn để kiểm tra tính đúng đắn của chân lý.", correct: false }
    ]
},
{
    question: "Tìm luận điểm thể hiện lập trường Duy vật về lịch sử trong các luận điểm dưới đây:",
    answers: [
        { text: "Quan hệ sản xuất là những quan hệ xã hội có tính pháp lý, quyết định mọi quan hệ xã hội khác.", correct: false },
        { text: "Trong sự sản xuất ra đời sống của mình, con người có những quan hệ nhất định, tất yếu, không tuỳ thuộc vào ý muốn của họ.", correct: true },
        { text: "Xã hội là một tổ hợp các bộ phận được cấu thành và biến đổi một cách ngẫu nhiên.", correct: false },
        { text: "Sự thịnh suy của mỗi dân tộc là do định mệnh chi phối.", correct: false }
    ]
},
{
    question: "Tìm đáp án thể hiện lập trường Duy tâm về lịch sử trong các đáp án dưới đây:",
    answers: [
        { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử.", correct: false },
        { text: "Vì cơ sở hạ tầng quyết định kiến trúc thượng tầng nên kiến trúc thượng tầng chỉ đóng vai trò thụ động trong sự phát triển lịch sử.", correct: false },
        { text: "Quan hệ sản xuất là những quan hệ xã hội có tính vật chất quyết định mọi quan hệ xã hội khác.", correct: false },
        { text: "Xã hội là một tổ hợp các bộ phận được cấu thành và biến đổi tuỳ theo ý muốn của người đứng đầu.", correct: true }
    ]
},
{
    question: "Tìm đáp án thể hiện lập trường Duy vật tầm thường trong các đáp án dưới đây:",
    answers: [
        { text: "Dân dĩ thực vi thiên.", correct: false },
        { text: "Do có được những lực lượng sản xuất mới, loài người thay đổi phương thức sản xuất của mình, đồng thời thay đổi tất cả những quan hệ xã hội của mình.", correct: false },
        { text: "Trong tất cả những chuyển biến lịch sử thì chuyển biến về chính trị là chuyển biến quan trọng nhất, quyết định sự phát triển của lịch sử.", correct: false },
        { text: "Duy chỉ có kinh tế là nhân tố quyết định trong lịch sử.", correct: true }
    ]
},
{
    question: "Tìm đáp án sai về các yếu tố cấu thành Quan hệ sản xuất trong các đáp án dưới đây:",
    answers: [
        { text: "Quan hệ thuê mướn người lao động.", correct: true },
        { text: "Quan hệ về sở hữu tư liệu sản xuất.", correct: false },
        { text: "Quan hệ về tổ chức quản lý.", correct: false },
        { text: "Quan hệ phân phối sản phốt lao động.", correct: false }
    ]
},
{
    question: "Tìm yếu tố viết sai về các bộ phận cấu thành Hình thái Kinh tế - xã hội trong các yếu tố dưới đây:",
    answers: [
        { text: "Lực lượng sản xuất", correct: false },
        { text: "Cơ sở hạ tầng", correct: false },
        { text: "Điều kiện địa lý – tự nhiên", correct: true },
        { text: "Kiến trúc thượng tầng", correct: false }
    ]
},
{
    question: "Tìm đáp án viết sai về tính độc lập tương đối của Ý thức xã hội trong các đáp án dưới đây:",
    answers: [
        { text: "Ý thức xã hội thường lạc hậu hơn so với Tồn tại xã hội.", correct: false },
        { text: "Ý thức xã hội quyết định Tồn tại xã hội.", correct: true },
        { text: "Ý thức xã hội có tính kế thừa trong sự phát triển.", correct: false },
        { text: "Ý thức xã hội tác động trở lại Tồn tại xã hội.", correct: false }
    ]
},
{
    question: "Tìm đáp án viết sai về vai trò Lực lượng sản xuất trong một Hình thái kinh tế - xã hội trong các đáp án dưới đây:",
    answers: [
        { text: "Lực lượng sản xuất là nền tảng vật chất- kỹ thuật của xã hội.", correct: false },
        { text: "Lực lượng sản xuất là nhân tố, xét đến cùng, quyết định sự hình thành và phát triển của mọi xã hội.", correct: false },
        { text: "Lực lượng sản xuất thể hiện tính liên tục trong sự phát triển của xã hội loài người.", correct: false },
        { text: "Lực lượng sản xuất đại diện cho bộ mặt của xã hội ở mỗi giai đoạn phát triển.", correct: true }
    ]
},
{
    question: "Tìm đáp án bị viết sai về vai trò Quan hệ sản xuất trong một Hình thái kinh tế - xã hội trong các đáp án dưới đây:",
    answers: [
        { text: "Quan hệ sản xuất là quan hệ cơ bản, quyết định tất cả các quan hệ xã hội khác.", correct: false },
        { text: "Quan hệ sản xuất là cơ sở kinh tế của các hiện tượng xã hội.", correct: false },
        { text: "Quan hệ sản xuất thể hiện tính năng động trong sự phát triển của xã hội loài người.", correct: true },
        { text: "Quan hệ sản xuất tiêu biểu cho bộ mặt của xã hội ở mỗi giai đoạn phát triển nhất định.", correct: false }
    ]
},
{
    question: "Xác định quan niệm đúng nhất về xã hội trong các quan niệm dưới đây:",
    answers: [
        { text: "Xã hội là một tổng số những bộ phận rời rạc.", correct: false },
        { text: "Xã hội là một tổng hợp có tính máy móc, ngẫu nhiên các yếu tố.", correct: false },
        { text: "Xã hội là một chỉnh thể phức tạp, vận động và phát triển theo các quy luật khách quan.", correct: true },
        { text: "Xã hội là một tổng thể được cấu thành chỉ bởi những con người sinh vật.", correct: false }
    ]
},
{
    question: "Luận điểm 'Những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì mà là ở chỗ chúng sản xuất bằng cách nào, với những tư liệu lao động nào' nhấn mạnh yếu tố nào trong các đáp án dưới đây:",
    answers: [
        { text: "Công cụ lao động.", correct: true },
        { text: "Người lao động.", correct: false },
        { text: "Đối tượng lao động.", correct: false },
        { text: "Công cụ phụ trợ.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra nguyên nhân đúng và cơ bản nhất dẫn tới sự phân chia xã hội thành giai cấp trong các nguyên nhân dưới đây:",
    answers: [
        { text: "Nguyên nhân kinh tế.", correct: true },
        { text: "Nguyên nhân chính trị.", correct: false },
        { text: "Nguyên nhân năng lực bẩm sinh ở từng nhóm người.", correct: false },
        { text: "Nguyên nhân nghề nghiệp khác nhau.", correct: false }
    ]
},
{
    question: "Chọn đáp án đúng nhất về cơ sở triết học của bệnh chủ quan duy ý chí trong các đáp án dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy vật tầm thường.", correct: false },
        { text: "Chủ nghĩa duy vật biện chứng.", correct: false },
        { text: "Chủ nghĩa duy tâm chủ quan.", correct: true },
        { text: "Chủ nghĩa duy tâm khách quan.", correct: false }
    ]
},
{
    question: "Hãy chọn đáp án đúng nhất về chân lý trong các đáp án dưới đây:",
    answers: [
        { text: "Chân lý là quan điểm được đa số ủng hộ.", correct: false },
        { text: "Chân lý là quan điểm được mọi người trong cuộc họp bỏ phiếu tán thành.", correct: false },
        { text: "Chân lý là một quan điểm được nhiều nhà khoa học thừa nhận.", correct: false },
        { text: "Chân lý là một quan điểm được chứng minh trong thực tiễn là đúng.", correct: true }
    ]
},
{
    question: "Chọn đáp án viết sai về biểu hiện của bệnh chủ quan duy ý chí trong các đáp án dưới đây:",
    answers: [
        { text: "Suy nghĩ và hành động nóng vội.", correct: false },
        { text: "Chạy theo nguyện vọng chủ quan.", correct: false },
        { text: "Không tính tới điều kiện và khả năng thực tế.", correct: false },
        { text: "Luôn luôn tôn trọng quy luật khách quan.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra một nguyên tắc sai trong việc phòng ngừa và khắc phục bệnh chủ quan duy ý chí trong các nguyên tắc dưới đây:",
    answers: [
        { text: "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật.", correct: false },
        { text: "Tôn trọng và hành động theo quy luật khách quan.", correct: false },
        { text: "Lấy dân làm gốc, lắng nghe nguyện vọng chính đáng của dân.", correct: false },
        { text: "Lấy ý chí và nguyện vọng làm điểm khởi đầu cho mọi chủ trương, kế hoạch công tác.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra một đáp án thể hiện nhận thức sai về hoàn cảnh địa lý trong các đáp án dưới đây:",
    answers: [
        { text: "Hoàn cảnh địa lý là một trong ba yếu tố cấu thành tồn tại xã hội.", correct: false },
        { text: "Hoàn cảnh địa lý giữ vai trò quan trọng trong sự phát triển xã hội.", correct: false },
        { text: "Hoàn cảnh địa lý là yếu tố thường xuyên, tất yếu của sự tồn tại và phát triển của xã hội.", correct: false },
        { text: "Hoàn cảnh địa lý là nhân tố quyết định sự tồn vong và phát triển của xã hội loài người.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra một đáp án thể hiện nhận thức sai về vấn đề môi trường trong các đáp án dưới đây:",
    answers: [
        { text: "Vấn đề môi trường phụ thuộc vào trình độ nhận thức của con người.", correct: false },
        { text: "Vấn đề môi trường phụ thuộc vào năng lực vận dụng các quy luật tự nhiên.", correct: false },
        { text: "Vấn đề môi trường phụ thuộc vào mật độ dân số.", correct: false },
        { text: "Vấn đề môi trường không lệ thuộc vào trình độ sản xuất vật chất.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra một đáp án thể hiện nhận thức sai về vấn đề dân cư trong các đáp án dưới đây:",
    answers: [
        { text: "Dân cư là điều kiện tất yếu, thường xuyên của sự phát triển xã hội.", correct: false },
        { text: "Vấn đề dân cư diễn ra theo quy luật tự nhiên, nhưng bị điều chỉnh bởi quy luật xã hội.", correct: false },
        { text: "Dân cư không giữ vai trò quyết định sự phát triển xã hội.", correct: false },
        { text: "Vấn đề dân cư giữ vai trò quyết định sự phát triển của xã hội", correct: true }
    ]
},
{
    question: "Tìm nhận định sai về giai đoạn nhận thức trực quan sinh động trong các nhận định dưới đây:",
    answers: [
        { text: "Giai đoạn nhận thức trực quan sinh động là giai đoạn đầu tiên của quá trình nhận thức.", correct: false },
        { text: "Giai đoạn nhận thức trực quan sinh động là giai đoạn phản ánh trực tiếp khách thể bằng các phán đoán.", correct: true },
        { text: "Giai đoạn nhận thức trực quan sinh động là giai đoạn nhận thức đối tượng bằng các hình thức: cảm giác, tri giác, biểu tượng.", correct: false },
        { text: "Giai đoạn nhận thức trực quan sinh động là giai đoạn chưa nhận thức được bản chất, quy luật của sự vật.", correct: false }
    ]
},
{
    question: "Tìm định nghĩa sai về giai đoạn tư duy trừu tượng (nhận thức lý tính) trong các định nghĩa dưới đây:",
    answers: [
        { text: "Là giai đoạn nhận thức tiếp theo giai đoạn trực quan sinh động.", correct: false },
        { text: "Là giai đoạn nhận thức cao hơn dựa trên cơ sở những tài liệu do trực quan sinh động đem lại.", correct: false },
        { text: "Là giai đoạn phản ánh gián tiếp hiện thực nên có nguy cơ phản ánh sai lệch hiện thực.", correct: false },
        { text: "Là giai đoạn nhận thức bằng cảm giác, tri giác và biểu tượng", correct: true }
    ]
},
{
    question: "Tìm đáp án giải thích chưa đúng về Nguyên tắc Toàn diện trong các đáp án dưới đây:",
    answers: [
        { text: "Cơ sở lý luận của nguyên tắc này là Nguyên lý về mối liên hệ phổ biến.", correct: false },
        { text: "Nguyên tắc này đòi hỏi khi nhận thức sự vật phải xem xét tất cả các mặt, các mối liên hệ của nó.", correct: false },
        { text: "Phải xem xét sự vật trong tính toàn vẹn và phức tạp của nó.", correct: false },
        { text: "Căn cứ của nguyên tắc này là tư duy của con người ở mỗi thời điểm đều có thể bao quát được hết mọi mặt phong phú của sự vật.", correct: true }
    ]
},
{
    question: "Tìm đáp án giải thích sai về Nguyên tắc Phát triển trong các đáp án dưới đây:",
    answers: [
        { text: "Cơ sở lý luận của nguyên tắc này là nguyên lý về sự phát triển.", correct: false },
        { text: "Theo nguyên tắc này, cần vận dụng quy luật Lượng-chất để hiểu được cách thức phát triển của sự vật.", correct: false },
        { text: "Theo nguyên tắc này cần phân đôi cái thống nhất và nhận thức các bộ phận đối lập của nó để hiểu được nguồn gốc và động lực phát triển của sự vật.", correct: false },
        { text: "Theo nguyên tắc này ta chỉ cần thống kê các giai đoạn vận động lịch sử mà sự vật đã trải qua là hiểu được thực chất sự phát triển của sự vật.", correct: true }
    ]
},
{
    question: "Tìm đáp án trả lời sai về phạm trù Kiến trúc thượng tầng trong các đáp án dưới đây:",
    answers: [
        { text: "Sự hình thành và phát triển của Kiến trúc thượng tầng là do cơ sở hạ tầng quyết định.", correct: false },
        { text: "Đồng thời Kiến trúc thượng tầng còn có quan hệ kế thừa đối với một số yếu tố của kiến trúc thượng tầng của xã hội cũ.", correct: false },
        { text: "Bất cứ sự biến đổi nào trong Kiến trúc thượng tầng cũng chỉ do nguyên nhân kinh tế.", correct: true },
        { text: "Bản thân những yếu tố trong Kiến trúc thượng tầng cũng tác động lẫn nhau, gây ra những biến đổi nhất định của những yếu tố đó.", correct: false }
    ]
},
{
    question: "Tìm đáp án trả lời sai về phạm trù Kiến trúc thượng tầng trong các đáp án dưới đây:",
    answers: [
        { text: "Các yếu tố của Kiến trúc thượng tầng không tồn tại tách rời nhau, mà tác động qua lại lẫn nhau.", correct: false },
        { text: "Những tác động qua lại trong nội bộ Kiến trúc thượng tầng dẫn tới những kết quả nhiều khi không thể giải thích được chỉ bằng những nguyên nhân kinh tế.", correct: false },
        { text: "Các yếu tố của Kiến trúc thượng tầng đều nảy sinh trên Cơ sở hạ tầng, phản ánh Cơ sở hạ tầng.", correct: false },
        { text: "Các yếu tố thuộc Kiến trúc thượng tầng đều có mối quan hệ như nhau đối với Cơ sở hạ tầng.", correct: true }
    ]
},
{
    question: "Tìm đáp án trả lời sai về vai trò của Cơ sở hạ tầng đối với Kiến trúc thượng tầng trong các đáp án dưới đây:",
    answers: [
        { text: "Cơ sở hạ tầng nào thì sinh ra Kiến trúc thượng tầng ấy.", correct: false },
        { text: "Những biến đổi căn bản trong Cơ sở hạ tầng sớm hay muộn cũng sẽ dẫn tới sự biến đổi căn bản trong Kiến trúc thượng tầng.", correct: false },
        { text: "Cơ sở hạ tầng cũ mất đi thì Kiến trúc thượng tầng tương ứng với nó sẽ mất theo ngay tức khắc.", correct: true },
        { text: "Cũng có những yếu tố thuộc Kiến trúc thượng tầng cũ tồn tại dai dẳng sau khi Cơ sở kinh tế sinh ra nó không tồn tại.", correct: false }
    ]
},
{
    question: "Xác định quan niệm sai về Phủ định biện chứng trong các quan niệm dưới đây:",
    answers: [
        { text: "Là phủ định có tính kế thừa.", correct: false },
        { text: "Là phủ định đồng thời cũng là sự khẳng định.", correct: false },
        { text: "Là phủ định chấm dứt quá trình phát triển.", correct: true },
        { text: "Là phủ định có tính khách quan, phổ biến", correct: false }
    ]
},
{
    question: "Xác định quan niệm sai về mối quan hệ giữa Cái Chung với Cái Riêng trong các quan niệm dưới đây:",
    answers: [
        { text: "Cái Chung chỉ tồn tại trong Cái Riêng, thông qua Cái Riêng mà biểu hiện sự tồn tại của mình.", correct: false },
        { text: "Quan hệ giữa Cái Chung và Cái Riêng là quan hệ có tính chủ quan.", correct: true },
        { text: "Quan hệ giữa Cái Chung và Cái Riêng là có tính phổ biến.", correct: false },
        { text: "Cái Riêng là cái toàn bộ, phong phú hơn Cái chung, Cái chung là cái bộ phận, nhưng sâu sắc hơn Cái riêng.", correct: false }
    ]
},
{
    question: "Chọn đáp án trả lời đúng trong các đáp án dưới đây:",
    answers: [
        { text: "Triết học Mác là triết học tách rời giữa lý luận và thực tiễn.", correct: false },
        { text: "Triết học Mác là triết học thống nhất giữa lý luận và thực tiễn.", correct: true },
        { text: "Triết học Mác là triết học chỉ coi trọng thực tiễn.", correct: false },
        { text: "Triết học Mác là triết học chỉ coi trọng lý luận.", correct: false }
    ]
},
{
    question: "Quan điểm: 'Ý thức thật sự chỉ có tác dụng khi nó thông qua hoạt động thực tiễn của con người' thuộc về lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật biện chứng.", correct: true },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: false },
        { text: "Nhị nguyên luận.", correct: false },
        { text: "Chủ nghĩa Duy tâm chủ quan.", correct: false }
    ]
},
{
    question: "Quan điểm: 'Nội dung của chân lý lệ thuộc vào chủ quan của con người' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật biện chứng.", correct: false },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: false },
        { text: "Chủ nghĩa Duy tâm chủ quan.", correct: true },
        { text: "Chủ nghĩa Duy tâm khách quan.", correct: false }
    ]
},
{
    question: "Quan điểm: 'Không có lý luận thì hoạt động thực tiễn của con người mò mẫm mất phương hướng. Lý luận không phục vụ cho thực tiễn, trở thành lý luận suông, giáo điều' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật biện chứng.", correct: true },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: false },
        { text: "Nhị nguyên luận.", correct: false },
        { text: "Chủ nghĩa Duy tâm khách quan.", correct: false }
    ]
},
{
    question: "Quan điểm 'Tính năng động chủ quan của ý thức con người muốn phát huy có hiệu quả bao giờ cũng phải dựa trên cơ sở vật chất' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật biện chứng.", correct: true },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: false },
        { text: "Nhị nguyên luận.", correct: false },
        { text: "Chủ nghĩa Duy tâm chủ quan.", correct: false }
    ]
},
{
    question: "Quan điểm 'Mọi tri thức, dù trực tiếp hay gián tiếp, dù ở trình độ cao hay thấp, xét đến cùng đều dựa trên cơ sở thực tiễn' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật biện chứng.", correct: true },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: false },
        { text: "Nhị nguyên luận.", correct: false },
        { text: "Chủ nghĩa Duy tâm chủ quan.", correct: false }
    ]
},
{
    question: "Quan điểm 'Thực tiễn là tiêu chuẩn của chân lý' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật biện chứng.", correct: true },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: false },
        { text: "Chủ nghĩa Duy vật tầm thường.", correct: false },
        { text: "Chủ nghĩa Duy tâm chủ quan.", correct: false }
    ]
},
{
    question: "Luận điểm 'Những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì, mà là ở chỗ chúng sản xuất bằng cách nào, với những tư liệu lao động nào' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật lịch sử.", correct: true },
        { text: "Chủ nghĩa Duy vật tầm thường.", correct: false },
        { text: "Thuyết không thể biết.", correct: false },
        { text: "Chủ nghĩa Duy tâm lịch sử.", correct: false }
    ]
},
{
    question: "Điền đáp án đúng vào chỗ trống trong luận điểm sau: 'Phương thức sản xuất đời sống vật chất ............ toàn bộ quá trình đời sống xã hội, đời sống chính trị và đời sống tinh thần của xã hội':",
    answers: [
        { text: "thúc đẩy.", correct: false },
        { text: "chi phối.", correct: true },
        { text: "phụ thuộc.", correct: false },
        { text: "liên quan.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra một đáp án sai về yếu tố cấu thành Tồn tại xã hội trong các đáp án dưới đây:",
    answers: [
        { text: "Hoàn cảnh tự nhiên.", correct: false },
        { text: "Văn hoá phi vật thể", correct: true },
        { text: "Dân cư.", correct: false },
        { text: "Phương thức sản xuất.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra một đáp án sai về kết cấu vật chất của Lực lượng sản xuất trong các đáp án dưới đây:",
    answers: [
        { text: "Đối tượng lao động.", correct: false },
        { text: "Công cụ lao động.", correct: true },
        { text: "Người lao động.", correct: false },
        { text: "Tư liệu lao động.", correct: false }
    ]
},
{
    question: "Điền đáp án đúng vào chỗ trống trong luận điểm sau: 'Theo quan điểm duy vật lịch sử, nhân tố ................ trong lịch sử, xét đến cùng là sự sản xuất và tái sản xuất ra đời sống hiện thực':",
    answers: [
        { text: "thứ yếu.", correct: false },
        { text: "chủ yếu.", correct: false },
        { text: "quan trọng.", correct: false },
        { text: "quyết định.", correct: true }
    ]
},
{
    question: "Điền đáp án đúng vào chỗ trống trong luận điểm sau: 'Quy luật về sự phù hợp của quan hệ sản xuất với trình độ và tính chất của lực lượng sản xuất là quy luật......... của sự phát triển xã hội':",
    answers: [
        { text: "đặc thù.", correct: false },
        { text: "tạm thời.", correct: false },
        { text: "riêng biệt.", correct: false },
        { text: "chung nhất.", correct: true }
    ]
},
{
    question: "Quan niệm 'Sự thay thế phương thức sản xuất đã lỗi thời bằng phương thức sản xuất tiến bộ hơn, đó là cách mạng xã hội' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật lịch sử.", correct: true },
        { text: "Chủ nghĩa Duy tâm lịch sử.", correct: false },
        { text: "Chủ nghĩa Duy vật tầm thường.", correct: false },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: false }
    ]
},
{
    question: "Luận điểm 'Ý thức xã hội là sự phản ánh tích cực, năng động, sáng tạo tồn tại xã hội' thể hiện lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa Duy vật lịch sử.", correct: true },
        { text: "Chủ nghĩa Duy vật tầm thường.", correct: false },
        { text: "Chủ nghĩa Duy tâm chủ quan.", correct: false },
        { text: "Chủ nghĩa Duy tâm khách quan.", correct: false }
    ]
},
{
    question: "Quan điểm 'Ý thức xã hội là cái phản ánh tồn tại xã hội, vì vậy nó không có vai trò gì đối với tồn tại xã hội' biểu hiện lập trường triết học nào dưới đây:",
    answers: [
        { text: "Nhị nguyên luận.", correct: false },
        { text: "Chủ nghĩa Duy vật lịch sử.", correct: false },
        { text: "Chủ nghĩa Duy vật siêu hình.", correct: true },
        { text: "Chủ nghĩa Duy tâm lịch sử.", correct: false }
    ]
},
{
    question: "Hãy chọn đáp án đúng về mặt thứ nhất trong vấn đề cơ bản của triết học trong các đáp án dưới đây:",
    answers: [
        { text: "Giữa vật chất và ý thức cái nào có trước, cái nào có sau, cái nào quyết định cái nào.", correct: true },
        { text: "Con người có khả năng nhận thức được thế giới hay không.", correct: false },
        { text: "Vấn đề mối quan hệ giữa vật chất và ý thức.", correct: false },
        { text: "Vấn đề mối quan hệ giữa tư duy và tồn tại.", correct: false }
    ]
},
{
    question: "Hãy chọn đáp án đúng trong quan điểm về vật chất của các nhà triết học duy vật thời kỳ cổ đại trong các đáp án dưới đây:",
    answers: [
        { text: "Xuất phát từ thế giới vật chất để đưa ra quan niệm về vật chất.", correct: true },
        { text: "Xuất phát từ Chúa trời để giải thích về vật chất.", correct: false },
        { text: "Xuất phát từ kinh nghiệm để giải thích về vật chất.", correct: false },
        { text: "Xuất phát từ trí tưởng tượng để giải thích về vật chất.", correct: false }
    ]
},
{
    question: "Quan niệm coi vận động của vật chất chỉ là biểu hiện của vận động cơ học, là quan niệm của trường phái triết học nào trong các trường phái dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy vật ngây thơ chất phác thời cổ đại.", correct: false },
        { text: "Chủ nghĩa duy vật siêu hình thế kỷ 17-18.", correct: true },
        { text: "Chủ nghĩa duy vật biện chứng.", correct: false },
        { text: "Chủ nghĩa duy tâm thế kỷ 17-18.", correct: false }
    ]
},
{
    question: "Quan điểm: 'Vận động của tự nhiên và lịch sử là sự tha hóa từ sự vận động của ý niệm tuyệt đối' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy vật biện chứng.", correct: false },
        { text: "Chủ nghĩa duy tâm chủ quan.", correct: false },
        { text: "Chủ nghĩa duy tâm khách quan.", correct: true },
        { text: "Chủ nghĩa duy vật siêu hình.", correct: false }
    ]
},
{
    question: "Thế giới quan khoa học dựa trên lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy tâm chủ quan.", correct: false },
        { text: "Chủ nghĩa duy vật biện chứng.", correct: true },
        { text: "Chủ nghĩa duy tâm khách quan.", correct: false },
        { text: "Nhị nguyên luận.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật siêu hình trong các luận điểm dưới đây:",
    answers: [
        { text: "Vật chất và ý thức là hai nguồn gốc riêng biệt hình thành nên thế giới.", correct: false },
        { text: "Vận động là thuộc tính cố hữu của vật chất, gắn liền với vật chất.", correct: false },
        { text: "Vật chất và ý thức đều cùng tồn tại nên không có cái nào có trước và quyết định cái nào cả.", correct: false },
        { text: "Vật chất là cái có trước, ý thức là cái có sau; vật chất quyết định ý thức.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật biện chứng trong những luận điểm dưới đây:",
    answers: [
        { text: "Việc phát huy tính năng động chủ quan phụ thuộc vào tính sáng tạo chủ quan của con người, không phụ thuộc vào hiện thực khách quan.", correct: false },
        { text: "Phát huy tính sáng tạo của con người bao giờ cũng dựa vào tiền đề vật chất.", correct: true },
        { text: "Ý thức do vật chất sinh ra và quyết định nên nó không có vai trò gì đối với hoạt động thực tiễn của con người.", correct: false },
        { text: "Ý thức của con người chẳng qua là bắt chước hiện thực khách quan và làm đúng như nó nên con người không có gì là sáng tạo cả.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy tâm khách quan trong những luận điểm dưới đây:",
    answers: [
        { text: "Vận động của tự nhiên và lịch sử là sự tha hóa từ sự vận động của ý niệm tuyệt đối.", correct: true },
        { text: "Vận động là thuộc tính cố hữu của vật chất, là phương thức tồn tại của vật chất.", correct: false },
        { text: "Đứng im là một trường hợp đặc biệt của vận động.", correct: false },
        { text: "Vận động của vật chất mang tính khách quan còn vận động của tinh thần mang tính chủ quan.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật siêu hình trong những luận điểm dưới đây:",
    answers: [
        { text: "Ý thức do vật chất sinh ra và quyết định nhưng nó có tác động ngược trở lại với hoạt động thực tiễn của con người.", correct: false },
        { text: "Sự tác động của ý thức đối với vật chất phải thông qua hoạt động thực tiễn của con người.", correct: false },
        { text: "Ý thức giúp con người có tri thức về các sự vật, hiện tượng trong thế giới khách quan và các quy luật của sự vận động.", correct: false },
        { text: "Ý thức là sự phản ánh hiện thực khách quan một cách thụ động giống chiếc gương soi.", correct: true }
    ]
},
{
    question: "Hãy chọn ra quan điểm đúng nhất về triết học Mác trong các quan điểm dưới đây:",
    answers: [
        { text: "Triết học Mác được xem là khoa học của các khoa học.", correct: false },
        { text: "Triết học Mác nghiên cứu những quy luật chung nhất của tự nhiên, xã hội và tư duy trên lập trường duy vật triệt để.", correct: true },
        { text: "Triết học Mác xem xét thế giới như một bức tranh do các yếu tố rời rạc cấu thành.", correct: false },
        { text: "Triết học Mác xem xét giới tự nhiên và con người như những hệ thống máy móc phức tạp, không liên quan gì đến nhau.", correct: false }
    ]
},
{
    question: "Nhận định: 'Nhân tố kinh tế là nhân tố duy nhất quyết định sự phát triển của xã hội' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy vật biện chứng.", correct: false },
        { text: "Chủ nghĩa duy tâm.", correct: false },
        { text: "Nhị nguyên luận.", correct: false },
        { text: "Chủ nghĩa duy kinh tế.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật biện chứng trong các luận điểm dưới đây:",
    answers: [
        { text: "Vật chất là cái có trước, ý thức là cái có sau và phụ thuộc hoàn toàn vào vật chất.", correct: false },
        { text: "Vật chất là cái sinh ra ý thức, ý thức do vật chất quyết định nhưng sau khi ra đời nó tác động trở lại vật chất thông qua hoạt động thực tiễn của con người.", correct: true },
        { text: "Ý thức do vật chất sinh ra và tác động trở lại vật chất nên chúng có vai trò như nhau trong hoạt động thực tiễn của con người.", correct: false },
        { text: "Ý thức là cái có trước và quyết định vật chất. Vật chất là cái có sau, phụ thuộc vào ý thức.", correct: false }
    ]
},
{
    question: "Hãy chỉ ra luận điểm thuộc lập trường Duy tâm chủ quan trong các luận điểm dưới đây:",
    answers: [
        { text: "Cảm giác, ý thức là cái có trước và tồn tại sẵn trong con người, các sự vật bên ngoài chỉ là phức hợp của các cảm giác ấy mà thôi.", correct: true },
        { text: "Vận động của tự nhiên và lịch sử là sự tha hóa từ sự vận động của ý niệm tuyệt đối.", correct: false },
        { text: "Ý thức do vật chất sinh ra và quyết định, vì vậy nó không có vai trò gì đối với hoạt động thực tiễn của con người.", correct: false },
        { text: "Vật chất là cái có trước và quyết định ý thức, nhưng sau khi ra đời ý thức tác động trở lại vật chất thông qua hoạt động thực tiễn của con người.", correct: false }
    ]
},
{
    question: "Xác định đáp án đúng nhất về nguyên tắc được rút ra từ nguyên lý về mối quan hệ biện chứng giữa vật chất và ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Nguyên tắc toàn diện.", correct: false },
        { text: "Nguyên tắc lịch sử - cụ thể.", correct: false },
        { text: "Nguyên tắc khách quan.", correct: true },
        { text: "Nguyên tắc phát triển.", correct: false }
    ]
},
{
    question: "Xác định đáp án sai về kết cấu của ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Theo chiều sâu của ý thức bao gồm các yếu tố: tự ý thức, tiềm thức, vô thức.", correct: false },
        { text: "Theo chiều ngang của ý thức bao gồm các yếu tố: tri thức, tình cảm, niềm tin, ý chí… trong đó tri thức là yếu tố cơ bản, cốt lõi nhất.", correct: false },
        { text: "Theo chiều ngang của ý thức bao gồm các yếu tố: tự ý thức, tiềm thức, vô thức.", correct: true },
        { text: "Tự ý thức là ý thức hướng về nhận thức bản thân mình trong mối quan hệ với ý thức về thế giới bên ngoài.", correct: false }
    ]
},
{
    question: "Xác định đáp án sai về tiềm thức trong các đáp án dưới đây:",
    answers: [
        { text: "Tiềm thức là những hoạt động tâm lý diễn ra bên ngoài sự kiểm soát của ý thức.", correct: false },
        { text: "Tiềm thức là những tri thức mà chủ thể đã có từ trước nhưng đã hình thành bản năng, thành kỹ năng trong tầng sâu ý thức của chủ thể, là ý thức ở dạng tiềm tàng.", correct: false },
        { text: "Tiềm thức có thể tự động gây ra các hoạt động tâm lý và nhận thức mà chủ thể không cần kiểm soát chúng một cách trực tiếp.", correct: false },
        { text: "Tiềm thức không thể tự động gây ra các hoạt động tâm lý và nhận thức mà chủ thể không cần kiểm soát chúng một cách trực tiếp.", correct: true }
    ]
},
{
    question: "Xác định đáp án sai về bản chất của ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Ý thức là hình ảnh chủ quan của thế giới khách quan.", correct: false },
        { text: "Ý thức có tính tích cực, sáng tạo gắn bó chặt chẽ với thực tiễn xã hội.", correct: true },
        { text: "Ý thức là hình thức phản ánh cao nhất riêng có của óc người về hiện thực khách quan trên cơ sở thực tiễn – xã hội.", correct: false },
        { text: "Ý thức là hình ảnh khách quan về thế giới chủ quan.", correct: false }
    ]
},
{
    question: "Xác định đáp án đúng nhất về nguyên tắc được rút ra từ nguyên lý về mối liên hệ phổ biến trong các đáp án dưới đây:",
    answers: [
        { text: "Nguyên tắc khách quan.", correct: false },
        { text: "Nguyên tắc phát triển.", correct: false },
        { text: "Nguyên tắc toàn diện.", correct: true },
        { text: "Nguyên tắc khách quan và nguyên tắc phát triển.", correct: false }
    ]
},
{
    question: "Xác định đáp án đúng về vị trí, vai trò của quy luật mâu thuẫn trong các đáp án dưới đây:",
    answers: [
        { text: "Là khuynh hướng của sự vận động, phát triển của sự vật hiện tượng.", correct: false },
        { text: "Là nguồn gốc, động lực của sự vận động, phát triển của sự vật hiện tượng.", correct: true },
        { text: "Là cách thức diễn ra sự vận động phát triển của sự vật hiện tượng.", correct: false },
        { text: "Là cơ sở của sự vận động, phát triển của sự vật hiện tượng.", correct: false }
    ]
},
{
    question: "Xác định đáp án sai về sự đấu tranh của các mặt đối lập trong các đáp án dưới đây:",
    answers: [
        { text: "Sự đấu tranh của các mặt đối lập là tuyệt đối, là thường xuyên, gắn liền với tính tuyệt đối của sự vận động của sự vật nói riêng, của thế giới hiện thực nói chung.", correct: false },
        { text: "Sự đấu tranh của các mặt đối lập là một quá trình phức tạp, chia thành nhiều giai đoạn, mỗi giai đoạn có những đặc điểm riêng.", correct: false },
        { text: "Nhờ có sự đấu tranh của các mặt đối lập mà sự vật mới xuất hiện thay thế sự vật cũ, thế giới luôn luôn vận động, phát triển.", correct: false },
        { text: "Sự đấu tranh của các mặt đối lập là tương đối, gắn liền với tính tương đối của sự vận động của sự vật nói riêng, của thế giới hiện thực nói chung.", correct: true }
    ]
},
{
    question: "Điền từ vào chỗ trống để hoàn thiện luận điểm sau: '… hình thành một cách khách quan, là quan hệ đầu tiên, cơ bản chủ yếu, quyết định mọi quan hệ xã hội'.",
    answers: [
        { text: "Quan hệ giai cấp.", correct: false },
        { text: "Quan hệ dân tộc.", correct: false },
        { text: "Quan hệ gia đình.", correct: false },
        { text: "Quan hệ sản xuất.", correct: true }
    ]
},
{
    question: "Tìm đáp án đúng nhất bàn về vai trò của Biểu tượng trong các đáp án dưới đây:",
    answers: [
        { text: "Là hình ảnh chủ quan của thế giới khách quan.", correct: false },
        { text: "Phản ánh khách thể một cách gián tiếp.", correct: false },
        { text: "Là sản phẩm của những tri giác cảm tính trước đó", correct: false },
        { text: "Là khâu trung gian giữa trực quan sinh động và tư duy trừu tượng.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra một luận điểm viết sai về Tri giác trong các luận điểm dưới đây:",
    answers: [
        { text: "Là hình thức cơ bản của nhận thức cảm tính.", correct: false },
        { text: "Là hình thức liên hệ giữa các khái niệm.", correct: true },
        { text: "Phản ánh đối tượng có tính toàn vẹn trực tiếp nhờ sự tổng hợp nhiều thuộc tính khác nhau của sự vật do nhiều cảm giác đem lại.", correct: false },
        { text: "Từ tri giác nhận thức cảm tính chuyển sang hình thức cao hơn đó là biểu tượng.", correct: false }
    ]
},
{
    question: "Tìm đáp án sai về Khái niệm trong các đáp án dưới đây:",
    answers: [
        { text: "Là hình thức cơ bản của tư duy trừu tượng.", correct: false },
        { text: "Là kết quả của sự tổng hợp, khái quát những tài liệu do nhận thức cảm tính đem lại.", correct: false },
        { text: "Bao quát những thuộc tính cơ bản có tính bản chất của cả một lớp sự vật.", correct: false },
        { text: "Là giai đoạn đầu tiên, đơn giản nhất của nhận thức cảm tính.", correct: true }
    ]
},
{
    question: "Hãy phát hiện một quan điểm sai về nguyên tắc thống nhất giữa lý luận và thực tiễn trong các đáp án dưới đây:",
    answers: [
        { text: "Lý luận đóng vai trò quyết định đối với thực tiễn.", correct: true },
        { text: "Thực tiễn là hoạt động vật chất còn lý luận là hoạt động tinh thần.", correct: false },
        { text: "Thực tiễn mà không có lý luận hướng dẫn thì thành thực tiễn mù quáng.", correct: false },
        { text: "Lý luận không liên hệ với thực tiễn là lý luận suông.", correct: false }
    ]
},
{
    question: "Xác định đáp án đúng nhất về cơ sở lý luận của nguyên tắc lịch sử - cụ thể trong các đáp án dưới đây:",
    answers: [
        { text: "Dựa trên nguyên lý về mối liên hệ phổ biến và nguyên lý về sự phát triển.", correct: true },
        { text: "Dựa trên mối quan hệ biện chứng giữa tồn tại xã hội và ý thức xã hội.", correct: false },
        { text: "Dựa trên mối quan hệ biện chứng giữa lực lượng sản xuất và quan hệ sản xuất.", correct: false },
        { text: "Dựa trên mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng.", correct: false }
    ]
},
{
    question: "Xác định đáp án sai về khái niệm Phát triển trong các đáp án dưới đây:",
    answers: [
        { text: "Khái niệm phát triển không đồng nhất với khái niệm vận động nói chung.", correct: false },
        { text: "Khái niệm phát triển đồng nhất với khái luật vận động nói chung.", correct: true },
        { text: "Sự phát triển là quá trình vận động tiến lên từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn của một sự vật.", correct: false },
        { text: "Sự phát triển là kết quả thay đổi của quá trình thay đổi dần về lượng dẫn đến sự thay đổi về chất, quá trình diễn ra theo đường xoắn ốc và hết mỗi chu kỳ sự vật lặp lại dường như sự vật ban đầu nhưng ở mức độ cao hơn.", correct: false }
    ]
},
{
    question: "Xác định đáp án thể hiện lập trường siêu hình về Sự phát triển trong các đáp án dưới đây:",
    answers: [
        { text: "Sự phát triển chỉ là sự tăng, giảm thuần tuý về lượng, không có sự thay đổi về chất của sự vật, hiện tượng.", correct: true },
        { text: "Sự phát triển dùng để chỉ quá trình vận động của sự vật, hiện tượng theo khuynh hướng đi lên: từ trình độ thấp đến trình độ cao, từ kém hoàn thiện đến hoàn thiện hơn.", correct: false },
        { text: "Sự phát triển không phải là sự biến đổi tăng lên hay giảm đi đơn thuần về lượng hay sự biến đổi tuần hoàn lặp đi lặp lại ở chất cũ mà là sự biến đổi về chất theo hướng càng ngày càng hoàn thiện của sự vật ở những trình độ ngày càng cao hơn.", correct: false },
        { text: "Sự phát triển cũng là quá trình phát sinh và giải quyết mâu thuẫn khách quan vốn có của sự vật hiện tượng, là quá trình thống nhất giữa phủ định các nhân tố tiêu cực và kế thừa, nâng cao nhân tố tích cực từ sự vật, hiện tượng cũ trong hình thái của sự vật, hiện tượng mới.", correct: false }
    ]
},
{
    question: "Xác định đáp án đúng nhất về nguyên tắc Phát triển trong các đáp án dưới đây:",
    answers: [
        { text: "Nguyên tắc phát triển đối lập với quan điểm chủ quan duy ý chí.", correct: false },
        { text: "Nguyên tắc phát triển đối lập với quan điểm bảo thủ, trì trệ, định kiến.", correct: true },
        { text: "Nguyên tắc phát triển đối lập với quan điểm lịch sử - cụ thể.", correct: false },
        { text: "Nguyên tắc phát triển đối lập với quan điểm phiến diện, một chiều.", correct: false }
    ]
},
{
    question: "Xác định đáp án sai về mối quan hệ giữa cái Riêng, cái Chung và cái Đơn nhất trong các đáp án dưới đây:",
    answers: [
        { text: "Cái Chung chỉ tồn tại trong cái Riêng, thông qua cái Riêng mà biểu hiện sự tồn tại của mình.", correct: false },
        { text: "Cái Riêng chỉ tồn tại trong mối liên hệ với cái Chung.", correct: false },
        { text: "Cái Riêng là cái toàn bộ, phong phú hơn cái Chung, cái Chung là cái bộ phận, nhưng sâu sắc hơn cái Riêng.", correct: false },
        { text: "Cái Riêng là cái bộ phận, sâu sắc hơn cái Chung, cái Chung là cái toàn thể, phong phú hơn cái Riêng.", correct: true }
    ]
}
];
// Danh sách câu hỏi khó (50 câu cuối)
const hardQuestions = [
    // Câu 1-50 (tổng câu 101-150)
  {
    question: "Hãy xác định đáp án đúng theo quan điểm Chủ nghĩa duy vật biện chứng về vai trò của Ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Ý thức tự nó chỉ làm thay đổi tư tưởng. Như vậy ý thức hoàn toàn không có tác dụng gì đối với thực tiễn.", correct: false },
        { text: "Ý thức là phản ánh năng động, sáng tạo thực tại khách quan và đồng thời có tác động trở lại mạnh mẽ thực tại đó thông qua hoạt động thực tiễn của con người.", correct: true },
        { text: "Ý thức là cái phụ thuộc vào nguồn gốc sinh ra nó. Vì thế chỉ có vật chất mới là cái năng động, tích cực.", correct: false },
        { text: "Ý thức là cái quyết định vật chất. Vật chất chỉ là cái thụ động.", correct: false }
    ]
},
{
    question: "Hãy xác định câu trả lời theo quan điểm siêu hình về Mối liên hệ giữa các sự vật, hiện tượng trong thế giới hiện thực khách quan trong các câu trả lời dưới đây:",
    answers: [
        { text: "Là sự tác động lẫn nhau, chi phối chuyển hoá lẫn nhau một cách khách quan, phổ biến, nhiều vẻ giữa các mặt, quá trình của sự vật, hiện tượng, hoặc giữa các sự vật, hiện tượng.", correct: false },
        { text: "Là sự thừa nhận rằng giữa các mặt của sự vật, hiện tượng và giữa các sự vật với nhau trong thực tế khách quan không có mối liên hệ nào cả.", correct: true },
        { text: "Quan điểm cho rằng ngoài tính khách quan, tính phổ biến của mối liên hệ còn có quan điểm về tính phong phú của mối liên hệ.", correct: false },
        { text: "Là sự tác động lẫn nhau, có tính khách quan, phổ biến, nhiều vẻ, có thể chuyển hoá cho nhau.", correct: false }
    ]
},
{
    question: "Hãy xác định luận điểm thể hiện quan điểm siêu hình về Sự phát triển trong các luận điểm dưới đây:",
    answers: [
        { text: "Sự phát triển là xu hướng vận động làm nảy sinh cái mới", correct: false },
        { text: "Sự phát triển là xu hướng thống trị của thế giới, tiến lên từ đơn giản đến phức tạp, từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn theo những quy luật nhất định.", correct: false },
        { text: "Sự phát triển là xu hướng vận động tiến lên từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn của các sự vật hiện tượng.", correct: false },
        { text: "Sự phát triển là xu hướng vận động làm cho sự vật, hiện tượng tăng lên chỉ về khối lượng, thể tích, quy mô, trọng lượng, kích thước.", correct: true }
    ]
},
{
    question: "Hãy xác định luận điểm thể hiện quan điểm siêu hình về ý nghĩa phương pháp luận của Mối quan hệ biện chứng giữa Bản chất và Hiện tượng trong các luận điểm dưới đây:",
    answers: [
        { text: "Hiện tượng thường làm sai lệch bản chất nên cần thận trọng trong nghiên cứu những biểu hiện bên ngoài của sự vật.", correct: false },
        { text: "Phương pháp nhận thức đúng là đi từ hiện tượng đến bản chất, đi từ bản chất ít sâu sắc đến bản chất sâu sắc hơn, không nhầm lẫn hiện tượng với bản chất.", correct: false },
        { text: "Để nghiên cứu bản chất của sự vật cần nghiên cứu toàn diện các hiện tượng của nó.", correct: false },
        { text: "Muốn nhận thức đúng bản chất, con người đi thẳng vào tìm hiểu và nắm lấy bản chất sẽ tránh được sai lầm.", correct: true }
    ]
},
{
    question: "Hãy chỉ ra luận điểm sai về ý nghĩa phương pháp luận của mối quan hệ giữa Nội dung và Hình thức trong các luận điểm dưới đây:",
    answers: [
        { text: "Trong nhận thức và hành động không được tách rời hoặc tuyệt đối hoá một mặt nội dung hay hình thức.", correct: false },
        { text: "Trong nhận thức và hành động không được tách rời, tuyệt đối hoá một mặt nội dung hay hình thức. Trước hết phải chú trọng vai trò quyết định của hình thức đồng thời coi trọng nội dung.", correct: true },
        { text: "Trong nhận thức và hành động không được tách rời, tuyệt đối hoá một mặt nội dung hay hình thức. Trước hết phải chú trọng vai trò quyết định của nội dung, nhưng phải chú trọng tới hình thức.", correct: false },
        { text: "Trong nhận thức và hành động không được tuyệt đối hoá một mặt nội dung hay hình thức.", correct: false }
    ]
},
{
    question: "Tìm luận điểm Siêu hình về quan hệ giữa Nguyên nhân và Kết quả trong các luận điểm dưới đây:",
    answers: [
        { text: "Trong những điều kiện xác định, nguyên nhân có trước kết quả, một nguyên nhân sinh ra nhiều kết quả và ngược lại, nguyên nhân và kết quả có thể chuyển hoá cho nhau.", correct: false },
        { text: "Trong điều kiện xác định, nguyên nhân có trước kết quả, một nguyên nhân chỉ sinh ra một kết quả và ngược lại, nguyên nhân và kết quả không thể chuyển hoá cho nhau.", correct: true },
        { text: "Trong điều kiện xác định, nguyên nhân có sau kết quả. Một nguyên nhân có thể sinh ra nhiều kết quả và ngược lại. Nguyên nhân và kết quả có thể chuyển hoá cho nhau.", correct: false },
        { text: "Trong điều kiện xác định, nguyên nhân có trước kết quả, một nguyên nhân sinh ra nhiều kết quả và ngược lại. Nguyên nhân và kết quả có thể chuyển hoá cho nhau trong quá trình vận động.", correct: false }
    ]
},
{
    question: "Tìm luận điểm Duy tâm về quan hệ Nguyên nhân – Kết quả trong các luận điểm dưới đây:",
    answers: [
        { text: "Để có kết quả theo mong muốn phải biết phát hiện và điều khiển các nguyên nhân, khắc phục những nguyên nhân ngược chiều, tạo điều kiện cho nguyên nhân cùng chiều hướng tới kết quả.", correct: false },
        { text: "Trong quá trình vận động, phát triển, nguyên nhân và kết quả có thể đổi chỗ, chuyển hóa cho nhau.", correct: false },
        { text: "Quan hệ nhân quả là quan hệ do chủ quan của con người tạo ra cho nên trong nhận thức và hành động con người chắc chắn nhận được kết quả do mình tạo ra.", correct: true },
        { text: "Nguyên nhân có trước kết quả vì thế cứ chờ đợi thì sớm hay muộn kết quả sẽ tới.", correct: false }
    ]
},
{
    question: "Tìm luận điểm Bất khả tri về mối quan hệ giữa cái Tất nhiên và Ngẫu nhiên trong các luận điểm dưới đây:",
    answers: [
        { text: "Thông qua nghiên cứu nhiều cái ngẫu nhiên để phát hiện cái tất nhiên. Nắm lấy cái tất nhiên để hành động đồng thời dự phòng xử lý kịp thời với cái ngẫu nhiên.", correct: false },
        { text: "Mục đích của nhận thức và hành động là đạt tới cái tất nhiên để có tự do. Nhưng cái tất nhiên tồn tại như vật tự nó nên con người chỉ có thể nắm được cái ngẫu nhiên", correct: true },
        { text: "Nắm lấy cái tất nhiên, chi phối, điều khiển, phòng ngừa cái ngẫu nhiên. Đó là mục đích của nhận thức và hành động của con người trong khi giải quyết mối quan hệ giữa tất nhiên và ngẫu nhiên.", correct: false },
        { text: "Nắm lấy cái tất nhiên để chi phối, điều khiển, phòng ngừa mặt tác hại của ngẫu nhiên. Đó là mục đích của nhận thức và hành động không phải bằng cách đi từ phân tích ngẫu nhiên mà đi thẳng vào cái tất nhiên.", correct: false }
    ]
},
{
    question: "Tìm đáp án thể hiện quan điểm Duy tâm về Thực tiễn trong các đáp án dưới đây:",
    answers: [
        { text: "Là toàn bộ những hoạt động có tính vật chất, tính mục đích, tính xã hội - lịch sử của con người làm biến đổi tự nhiên, xã hội theo hướng tích cực, tiến bộ, trong đó sản xuất vật chất là thực tiễn cơ bản nhất.", correct: false },
        { text: "Là toàn bộ những hoạt động của con người có tính mục đích, tính xã hội- lịch sử làm biến đổi tự nhiên, xã hội theo hướng tích cực, tiến bộ, trong đó sản xuất vật chất là thực tiễn cơ bản nhất.", correct: false },
        { text: "Là toàn bộ những hoạt động của con người có tính mục đích, tính vật chất, làm biến đổi tự nhiên, xã hội theo hướng tích cực, trong đó sản xuất vật chất là thực tiễn cơ bản nhất.", correct: false },
        { text: "Là toàn bộ những hoạt động của con người có tính mục đích, tính vật chất, tính lịch sử - xã hội, trong đó sản xuất tinh thần là thực tiễn cơ bản nhất.", correct: true }
    ]
},
{
    question: "Vận dụng quan điểm Duy vật biện chứng để tìm đáp án đúng nhất trong các đáp án dưới đây:",
    answers: [
        { text: "Do vật chất quyết định ý thức nên chỉ cần tăng lương cho người lao động là họ sẽ hăng hái sản xuất ra nhiều sản phẩm tốt.", correct: false },
        { text: "Do vai trò tác động tích cực của ý thức nên chỉ cần thường xuyên giáo dục ý thức, tư tưởng cho người lao động là họ sẽ tự giác hăng hái sản xuất ra nhiều sản phẩm tốt.", correct: false },
        { text: "Vì vật chất và ý thức có quan hệ biện chứng nên đối với người lao động phải vừa khuyến khích vật chất vừa giáo dục chính trị tư tưởng.", correct: false },
        { text: "Vì chân lý là cụ thể nên phải tuỳ hoàn cảnh, tuỳ đối tượng cụ thể mà tăng thêm khuyến khích vật chất hoặc tăng cường giáo dục chính trị tư tưởng.", correct: true }
    ]
},
{
    question: "Chọn luận điểm đúng nhất về quy luật Phủ định của phủ định trong các luận điểm dưới đây:",
    answers: [
        { text: "Đặc điểm quan trọng nhất của quy luật phủ định của phủ định là phủ định hai lần", correct: false },
        { text: "Đặc điểm quan trọng nhất của quy luật phủ định của phủ định là sự phát triển do mâu thuẫn bên trong.", correct: false },
        { text: "Đặc điểm quan trọng nhất của quy luật phủ định của phủ định là phát triển theo chu kỳ.", correct: false },
        { text: "Đặc điểm quan trọng nhất của quy luật phủ định của phủ định là tính kế thừa, tính lặp lại và tính chất tiến lên của sự phát triển.", correct: true }
    ]
},
{
    question: "Tìm đáp án đúng và đầy đủ nhất về nội dung quy luật Phủ định của phủ định trong các đáp án dưới đây:",
    answers: [
        { text: "Phủ định của phủ định là sự lặp lại hoàn toàn cái ban đầu.", correct: false },
        { text: "Phủ định của phủ định là sự tổng hợp biện chứng của cái khẳng định ban đầu và cái phủ định lần thứ nhất.", correct: false },
        { text: "Phủ định của phủ định là sự phủ định trong đó sự xuất hiện cái mới như là kết quả tổng hợp của những yếu tố tích cực trong cái khẳng định ban đầu và trong cái phủ định lần thứ nhất.", correct: false },
        { text: "Phủ định của phủ định là sự phủ định trong đó sự xuất hiện cái mới có nội dung toàn diện, phong phú và cao hơn cái khẳng định ban đầu và cái phủ định lần thứ nhất.", correct: true }
    ]
},
{
    question: "Tìm đáp án đúng và đầy đủ nhất về Vận động trong các đáp án dưới đây:",
    answers: [
        { text: "Là phương thức tồn tại, thuộc tính cố hữu của vật chất, bao gồm tất cả mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ, kể từ sự thay đổi vị trí đơn giản cho đến tư duy.", correct: true },
        { text: "Là phương thức tồn tại của vật chất, bao gồm tất cả mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ, kể từ sự thay đổi vị trí đơn giản đến vận động tư duy.", correct: false },
        { text: "Là phương thức tồn tại, thuộc tính cố hữu của vật chất bao gồm mọi sự thay đổi và mọi quá trình diễn ra trong hành tinh của chúng ta kể từ sự thay đổi vị trí giản đơn đến tư duy.", correct: false },
        { text: "Là phương thức tồn tại, thuộc tính cố hữu của vật chất bao gồm mọi sự thay đổi và mọi quá trình diễn ra trong trái đất của chúng ta, kể từ sự thay đổi vị trí giản đơn đến tư duy.", correct: false }
    ]
},
{
    question: "Tìm luận điểm đúng nhất về mối quan hệ biện chứng giữa Đứng im và Vận động của vật chất trong các luận điểm dưới đây:",
    answers: [
        { text: "Vận động của vật chất là tuyệt đối, còn sự đứng im là tương đối nhằm bảo đảm các dạng cụ thể của vật chất phân hoá trong tồn tại. Đứng im và vận động là một mâu thuẫn biện chứng.", correct: true },
        { text: "Từng hình thức vận động của vật chất chỉ tồn tại tương đối với đặc trưng của những dạng vật chất cụ thể, còn sự vận động của vật chất là tuyệt đối nói chung, nó chỉ khác nhau mà không có mâu thuẫn.", correct: false },
        { text: "Các hình thức vận động chuyển hoá cho nhau từ thấp đến cao và ngược lại gây ra sự đứng im là tương đối, sự vận động là một mâu thuẫn biện chứng.", correct: false },
        { text: "Sự đứng im tương đối và sự vận động là tuyệt đối của vật chất thể hiện sự phân hoá của vật chất về lượng mà không thay đổi về chất.", correct: false }
    ]
},
{
    question: "Tìm đáp án đúng nhất về nguồn gốc tự nhiên của Ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Bộ óc người cùng với thế giới bên ngoài tác động lên bộ óc- đó là nguồn gốc tự nhiên của ý thức.", correct: true },
        { text: "Ý thức có nguồn gốc siêu nhiên, đó là sản phẩm tinh thần đặc biệt được tạo hoá kết tinh lại gọi là tinh thần thế giới tha hoá vào con người.", correct: false },
        { text: "Ý thức có nguồn gốc tự nhiên, ở mọi dạng vật chất đều có vì thế con người có ý thức cũng giống như gan tiết ra mật, cây sinh ra quả vậy.", correct: false },
        { text: "Đi tìm nguồn gốc của sự hình thành ý thức không phải tìm ở thế giới bên ngoài con người, mà tìm thấy từ bên trong con người. Đó là tổng hợp các cảm giác của con người. Điều đó khẳng định không có cảm giác thì không có ý thức.", correct: false }
    ]
},
{
    question: "Tìm đáp án đúng nhất về nguồn gốc xã hội của Ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Ý thức con người trực tiếp được hình thành từ quá trình lao động và ngôn ngữ.", correct: true },
        { text: "Sự hình thành ý thức con người có 2 nguồn gốc tự nhiên và xã hội, trong đó nguồn gốc xã hội là gián tiếp còn nguồn gốc tự nhiên là trực tiếp hình thành.", correct: false },
        { text: "Ý thức có hai nguồn gốc: tự nhiên và xã hội. Nguồn gốc xã hội chứng tỏ ý thức con người giống động vật cũng có hệ thần kinh trung ương - não người.", correct: false },
        { text: "Triết học duy tâm chủ quan cho ý thức con người là tổng hợp của các cảm giác.", correct: false }
    ]
},
{
    question: "Xác định đáp án đúng nhất về bản chất của Ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Là sản phẩm của một dạng vật chất - đó là não người. Não người sinh ra ý thức cũng như mọi sản phẩm vật chất khác do con người tạo ra.", correct: false },
        { text: "Là hình ảnh khách quan của thế giới chủ quan.", correct: false },
        { text: "Triết học duy vật siêu hình giải thích bản chất ý thức là sự phản ánh hiện thực khách quan một cách thụ động hoàn toàn giống cái gương soi.", correct: false },
        { text: "Là sự phản ánh tích cực, năng động, sáng tạo thế giới khách quan bằng não người.", correct: true }
    ]
},
{
    question: "Tìm đáp án đúng nhất về mối quan hệ giữa Vật chất và Ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Giới tự nhiên, xã hội có trước và sinh ra ý thức, còn ý thức có sau và phụ thuộc hoàn toàn vào vật chất.", correct: false },
        { text: "Ý thức được vật chất sinh ra và quyết định, nhưng sau khi ra đời nó tác động tích cực trở lại vật chất thông qua nhận thức và hoạt động thực tiễn.", correct: true },
        { text: "Không có con người, không có cảm giác của con người thì mọi cái tồn tại ngoài con người đều trở thành không xác định. Vì thế sự tồn tại con người có trước tất cả và quyết định tất cả.", correct: false },
        { text: "Thế giới trước hết có cái tinh thần. Nó được triển khai do quá trình phát triển theo các quy luật biện chứng thành thế giới vật chất và con người. Con người trở lại tự nhận thức mình cũng là cái tinh thần có đầu tiên trở lại tự nhận thức mình.", correct: false }
    ]
},
{
    question: "Tìm câu trả lời đúng nhất về những điều kiện đảm bảo cho Ý thức có tính năng động, sáng tạo trong những câu dưới đây:",
    answers: [
        { text: "Ý thức chỉ phụ thuộc vật chất khi nó sinh ra (nguồn gốc). Còn khi đã hình thành thì nó không còn phụ thuộc vào vật chất nữa, nó có đời sống riêng. Chỉ khi đó ý thức mới phát huy được tính năng động, sáng tạo.", correct: false },
        { text: "Sự năng động, sáng tạo của ý thức luôn luôn dựa trên những tiền đề vật chất và hoạt động thực tiễn của con người.", correct: true },
        { text: "Sáng tạo của ý thức không phụ thuộc vào điều kiện vật chất. Nó hoạt động độc lập, năng động, chủ quan.", correct: false },
        { text: "Ý thức và vật chất có vai trò ngang nhau, chúng tự thân vận động theo quy luật riêng của chúng.", correct: false }
    ]
},
{
    question: "Tìm câu trả lời đúng nhất về mối quan hệ biện chứng giữa Lượng và Chất của sự vật trong các câu dưới đây:",
    answers: [
        { text: "Sự vật nào cũng có sự thống nhất giữa Lượng và Chất. Chất và Lượng có mâu thuẫn với nhau. Sự biến đổi về Lượng tích luỹ lại dẫn đến sự biến đổi về Chất. Sự biến đổi căn bản về Chất tạo ra bước nhảy và chuyển sự vật cũ sang sự vật mới.", correct: true },
        { text: "Sự biến đổi về Chất và Lượng không phải mâu thuẫn. Chỉ có sự khác nhau là Lượng biến đổi nhanh hơn Chất. Bước nhảy chỉ xảy ra khi chất biến đổi căn bản.", correct: false },
        { text: "Sự biến đổi về Chất nhanh hơn biến đổi về Lượng mới tạo ra bước thay đổi căn bản về Chất. Chất cũ mất đi, sự vật cũ bị phá vỡ, sự vật mới sinh ra.", correct: false },
        { text: "Chỉ có sự thay đổi từ Lượng đến Chất là theo xu hướng tiến lên. Còn sự thay đổi từ Chất đến Lượng là không thể diễn ra.", correct: false }
    ]
},
{
    question: "Tìm câu trả lời đúng nhất về nội dung quy luật Phủ định của phủ định trong các câu dưới đây:",
    answers: [
        { text: "Là phủ định lần thứ hai, vừa phủ định lại vừa khẳng định lần phủ định thứ nhất, làm cho sự vận động diễn ra theo đường xoáy ốc, sự vật hình như lặp lại cái cũ nhưng trên cơ sở cao hơn.", correct: true },
        { text: "Là sự phát triển cao hơn, có hình thức đa dạng, phong phú theo đường thẳng, đường xoáy ốc hay đường sin.", correct: false },
        { text: "Là vừa phủ định và phủ nhận mang nhiều hình thức phong phú, nhiều vẻ như đường tròn, đường xoáy ốc hoặc đường thẳng theo xu hướng tiến lên đến vô cùng.", correct: false },
        { text: "Là sự khẳng định có tính kế thừa làm cho hình thức phủ định qua nhiều giai đoạn phong phú và được lặp lại theo đường tròn khép kín, đường dích dắc, đường xoáy ốc.", correct: false }
    ]
},
{
    question: "Tìm câu trả lời đúng nhất theo quan điểm Mác-xít về những nguyên tắc cơ bản của Lý luận nhận thức trong các câu dưới đây:",
    answers: [
        { text: "Là sự thừa nhận thế giới khách quan tồn tại độc lập với ý thức, thừa nhận ý thức có khả năng phản ánh đúng thế giới khách quan, nhận thức là một quá trình biện chứng, cơ sở chủ yếu, trực tiếp nhất của nhận thức là thực tiễn.", correct: true },
        { text: "Là sự thừa nhận thế giới khách quan tồn tại độc lập với ý thức, thừa nhận khả năng nhận thức của con người, thừa nhận con người có nhiều điều không thể biết.", correct: false },
        { text: "Sự thừa nhận nhận thức là một quá trình biện chứng, thừa nhận đối tượng nhận thức là khách quan; khả năng nhận thức của con người là có hạn.", correct: false },
        { text: "Là sự thừa nhận đối tượng nhận thức tồn tại khách quan; chủ thể nhận thức là con người, có thể nhận thức đúng, quá trình nhận thức diễn ra trực tiếp một lần là hoàn thiện.", correct: false }
    ]
},
{
    question: "Tìm câu trả lời đúng nhất về khả năng nhận thức thế giới hiện thực khách quan của con người trong các câu dưới đây:",
    answers: [
        { text: "Con người có khả năng nhận thức thế giới hiện thực khách quan, đối với con người không có điều gì là không thể biết, mà chỉ có cái chưa biết. Sự hiểu biết là một quá trình tuân theo các quy luật biện chứng như quy luật mâu thuẫn, quy luật lượng chất, quy luật phủ định của phủ định và những quy luật khác của tư duy.", correct: true },
        { text: "Con người có khả năng nhận thức thế giới hiện thực khách quan, đối với con người không phải là cái gì cũng biết mà có những cái không thể biết. Sự hiểu biết của con người là quá trình cộng dần những hiểu biết có hạn lại thành cái vô hạn.", correct: false },
        { text: "Con người có khả năng nhận thức thế giới hiện thực khách quan, đối với con người không có gì là không thể biết chỉ có những cái chưa biết. Sự hiểu biết đó diễn ra bằng con đường tích luỹ dần của từng người cộng lại nhiều lần tạo thành.", correct: false },
        { text: "Con người không có khả năng nhận thức thế giới hiện thực khách quan, đối với con người có phần nhận thức đúng, có phần không thể hiểu biết đúng được thế giới. Vì thế giới là mênh mông vô hạn. Còn mỗi con người chỉ là có hạn mà thôi.", correct: false }
    ]
},
{
    question: "Tìm đáp án đúng nhất về những tính chất của Chân lý trong những đáp án dưới đây:",
    answers: [
        { text: "Chân lý có tính cụ thể, có nội dung khách quan, vừa có tính tuyệt đối, vừa có tính tương đối.", correct: true },
        { text: "Không có chân lý trừu tượng, chân lý có hình thức chủ quan, nội dung khách quan, không có tính tương đối vì chân lý luôn luôn đúng trong mọi hoàn cảnh.", correct: false },
        { text: "Chân lý có nội dung khách quan, hình thức chủ quan, chân lý có tính trừu tượng cao siêu, chân lý còn có tính tuyệt đối và tính tương đối.", correct: false },
        { text: "Chân lý có hình thức chủ quan và nội dung khách quan, chân lý bao giờ cũng cụ thể, chỉ có chân lý tương đối, không có chân lý tuyệt đối vì thực tiễn luôn luôn biến đổi và nhận thức của con người là có hạn.", correct: false }
    ]
},
{
    question: "Tìm câu trả lời đúng nhất về ý nghĩa phương pháp luận của quy luật Phủ định của phủ định trong các câu dưới đây:",
    answers: [
        { text: "Phủ định của phủ định là quá trình cái cũ mất đi, cái mới hợp quy luật ra đời. Cần có thái độ tích cực ủng hộ, giúp đỡ, bảo vệ cái mới và kiên quyết từ bỏ cái cũ lỗi thời. Cái mới ra đời thường gặp nhiều khó khăn, trở ngại.", correct: true },
        { text: "Phủ định của phủ định là quá trình cái mới ra đời. Cần có thái độ giúp đỡ, ủng hộ, bảo vệ cái mới. Vì khi nó ra đời thường gặp nhiều khó khăn.", correct: false },
        { text: "Phủ định của phủ định là làm cho cái cũ mất đi, cái mới ra đời phù hợp quy luật. Cần phải xây dựng thái độ ủng hộ, giúp đỡ, phê phán cái mới.", correct: false },
        { text: "Phủ định của phủ định là quá trình cái cũ mất đi, cái mới ra đời hợp quy luật. Cần có nhận thức đúng về vai trò tích cực, tiến bộ của cái mới.", correct: false }
    ]
},
{
    question: "Tìm câu trả lời đúng nhất về quan hệ biện chứng giữa Lượng và Chất trong các câu dưới đây:",
    answers: [
        { text: "Lượng- chất có quan hệ biện chứng. Phải kiên trì tích luỹ về lượng mới có sự thay đổi về chất, tạo ra bước ngoặt. Không được nóng vội, chủ quan, duy ý chí, đốt cháy giai đoạn. Ngược lại, chỉ có thay đổi căn bản về chất mới chuyển được cái cũ sang cái mới.", correct: true },
        { text: "Lượng- chất có quan hệ biện chứng. Không được nóng vội, chủ quan, duy ý chí khi chưa tích luỹ được lượng cần thiết. Nhưng đôi khi chưa tích luỹ đủ lượng cũng phải thay đổi về chất.", correct: false },
        { text: "Lượng- chất có quan hệ biện chứng. Không được nóng vội, chủ quan, duy ý chí khi lượng đã được tích luỹ đầy đủ..", correct: false },
        { text: "Phải kiên quyết, không chần chừ, do dự, thay đổi về chất khi lượng đã được tích luỹ đủ.", correct: false }
    ]
},
{
    question: "Xác định quan niệm siêu hình về Chân lý trong các quan niệm dưới đây:",
    answers: [
        { text: "Nội dung chân lý có tính khách quan, còn hình thức biểu hiện chân lý thì mang tính chủ quan.", correct: false },
        { text: "Chân lý bao giờ cũng cụ thể, không có chân lý trừu tượng.", correct: false },
        { text: "Chân lý không bao giờ chuyển hoá thành sai lầm.", correct: true },
        { text: "Chân lý là kiến thức đúng đắn được thực tiễn kiểm nghiệm.", correct: false }
    ]
},
{
    question: "Hãy xác định nhận định về chủ trương có tính Duy tâm chủ quan trong các nhận định dưới đây:",
    answers: [
        { text: "Đại hội VIII năm 1996 nhận định: Nhiệm vụ chuẩn bị các tiền đề cho công nghiệp hoá đã cơ bản hoàn thành, cho phép chuyển sang thời kì mới đẩy mạnh công nghiệp hoá, hiện đại hoá đất nước.", correct: false },
        { text: "Đại hội IX năm 2001 chủ trương: trước hết phải phát triển mạnh lực lượng sản xuất, rồi tuỳ theo trình độ phát triển của lực lượng sản xuất mà quan hệ sản xuất từng bước được cải tiến theo cho phù hợp.", correct: false },
        { text: "Trong điều kiện lực lượng sản xuất phát triển không đồng đều như ở nước ta hiện nay, chúng ta chủ trương thực hiện nhiều loại hình sở hữu, do đó tồn tại nhiều thành phần kinh tế.", correct: false },
        { text: "Trong 5 năm (1976- 1980) khi bố trí cơ cấu kinh tế, các nhà lãnh đạo nước ta thường xuất phát từ lòng mong muốn đi nhanh, không tính tới điều kiện và khả năng thực tế của đất nước.", correct: true }
    ]
},
{
    question: "Hãy xác định đáp án đúng về cấu trúc của cơ sở hạ tầng trong các đáp án dưới đây:",
    answers: [
        { text: "Bao gồm quan hệ sản xuất thống trị, quan hệ sản xuất tàn dư, quan hệ sản xuất mầm mống. Trong đó quan hệ sản xuất thống trị là đặc trưng cho cơ sở hạ tầng của xã hội đó.", correct: true },
        { text: "Bao gồm quan hệ sản xuất thống trị, quan hệ sản xuất tàn dư, quan hệ sản xuất mầm mống. Trong đó quan hệ sản xuất mầm mống đặc trưng cho cơ sở hạ tầng của xã hội đó.", correct: false },
        { text: "Bao gồm lực lượng sản xuất, quan hệ sản xuất và hoàn cảnh địa lý tự nhiên", correct: false },
        { text: "Bao gồm hệ thống điện, đường, trường, trạm", correct: false }
    ]
},
{
    question: "Luận điểm: 'Cơ sở kinh tế thay đổi thì toàn bộ cái kiến trúc thượng tầng đồ sộ cũng bị đảo lộn ít nhiều nhanh chóng' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy vật lịch sử", correct: true },
        { text: "Chủ nghĩa duy tâm lịch sử", correct: false },
        { text: "Chủ nghĩa duy vật tầm thường", correct: false },
        { text: "Chủ nghĩa duy tâm chủ quan", correct: false }
    ]
},
{
    question: "Xác định lập trường duy vật lịch sử về mối quan hệ giữa cơ sở hạ tầng và kiến trúc thượng tầng trong các đáp án dưới đây:",
    answers: [
        { text: "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là cơ sở khoa học cho việc nhận thức một cách đúng đắn mối quan hệ giữa văn hóa và xã hội", correct: false },
        { text: "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là cơ sở khoa học cho việc nhận thức một cách đúng đắn mối quan hệ giữa kinh tế và chính trị.", correct: true },
        { text: "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là cơ sở khoa học cho việc nhận thức một cách đúng đắn mối quan hệ giữa tôn giáo và nghệ thuật.", correct: false },
        { text: "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là cơ sở khoa học cho việc nhận thức một cách đúng đắn mối quan hệ giữa đạo đức và pháp quyền.", correct: false }
    ]
},
{
    question: "Tìm luận điểm viết sai về đặc trưng cơ bản của giai cấp trong các luận điểm dưới đây:",
    answers: [
        { text: "Giai cấp là những tập đoàn người có địa vị kinh tế - xã hội khác nhau trong một hệ thống sản xuất xã hội nhất định trong lịch sử.", correct: false },
        { text: "Dấu hiệu chủ yếu quy định địa vị kinh tế - xã hội của các giai cấp là các mối quan hệ kinh tế - vật chất giữa các tập đoàn người trong phương thức sản xuất.", correct: false },
        { text: "Thực chất của quan hệ giai cấp là quan hệ giữa bóc lột và bị bóc lột, là tập đoàn người này chiếm đoạt lao động của tập đoàn người khác do đối lập về địa vị trong một chế độ kinh tế - xã hội nhất định.", correct: false },
        { text: "Giai cấp là những tập đoàn người có địa vị văn hóa - xã hội khác nhau trong một hệ thống sản xuất xã hội nhất định trong lịch sử.", correct: true }
    ]
},
{
    question: "Tìm đáp án thiếu chính xác về đặc trưng của dân tộc trong các đáp án dưới đây:",
    answers: [
        { text: "Dân tộc là một cộng đồng người ổn định trên một lãnh thổ thống nhất.", correct: false },
        { text: "Dân tộc là một cộng đồng thống nhất về ngôn ngữ.", correct: false },
        { text: "Dân tộc là một cộng đồng thống nhất về kinh tế.", correct: false },
        { text: "Dân tộc là một cộng đồng bền vững về tình cảm, lối sống", correct: true }
    ]
},
{
    question: "Luận điểm: 'Sự phát triển của chính trị, pháp luật, triết học, tôn giáo, văn học, nghệ thuật, v.v. đều dựa trên cơ sở phát triển kinh tế. Nhưng tất cả chúng cũng có ảnh hưởng lẫn nhau và ảnh hưởng đến cơ sở kinh tế' thuộc lập trường triết học nào dưới đây:",
    answers: [
        { text: "Chủ nghĩa duy vật lịch sử", correct: true },
        { text: "Chủ nghĩa duy tâm lịch sử", correct: false },
        { text: "Chủ nghĩa duy tâm chủ quan", correct: false },
        { text: "Chủ nghĩa duy kinh tế", correct: false }
    ]
},
{
    question: "Phát hiện đáp án sai về con người theo quan điểm của chủ nghĩa Mác Lênin trong các đáp án dưới đây:",
    answers: [
        { text: "Con người là thực thể sinh học - xã hội", correct: false },
        { text: "Con người là sản phẩm của lịch sử và của chính bản thân con người", correct: false },
        { text: "Con người vừa là chủ thể của lịch sử, vừa là sản phẩm của lịch sử", correct: false },
        { text: "Con người là sản phẩm của thượng đế", correct: true }
    ]
},
{
    question: "Phát hiện đáp án sai về Sự phát triển trong các đáp án dưới đây:",
    answers: [
        { text: "Phát triển là quá trình vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn.", correct: false },
        { text: "Phát triển là sự tăng lên hoặc giảm đi về mặt lượng, chỉ là sự tuần hoàn, lặp đi, lặp lại mà không có sự thay đổi về chất.", correct: true },
        { text: "Phát triển là vận động nhưng không phải mọi vận động đều là phát triển.", correct: false },
        { text: "Đặc điểm chung của sự phát triển là tính tiến lên theo đường xoáy ốc, có kế thừa, có sự dường như lặp lại sự vật, hiện tượng cũ nhưng trên cơ sở cao hơn.", correct: false }
    ]
},
{
    question: "Phát hiện đáp án sai về Nhận thức trong các đáp án dưới đây:",
    answers: [
        { text: "Nhận thức là quá trình phản ánh hiện thực khách quan, là quá trình tạo thành tri thức về thế giới khách quan trong bộ óc con người", correct: false },
        { text: "Nhận thức là quá trình tác động biện chứng giữa chủ thể nhận thức và khách thể nhận thức trên cơ sở hoạt động thực tiễn của con người.", correct: false },
        { text: "Nhận thức là quá trình phản ánh hiện thực khách quan một cách tích cực, chủ động, sáng tạo bởi con người trên cơ sở thực tiễn mang tính lịch sử cụ thể.", correct: false },
        { text: "Nhận thức là quá trình phản ánh hiện thực khách quan một cách thụ động của con người trên cơ sở thực tiễn mang tính lịch sử cụ thể.", correct: true }
    ]
},
{
    question: "Tìm đáp án thể hiện quan điểm Duy tâm về vai trò của Ý thức trong các đáp án dưới đây:",
    answers: [
        { text: "Ý thức tự nó chỉ làm thay đổi tư tưởng. Như vậy ý thức hoàn toàn không có tác dụng gì đối với thực tiễn.", correct: false },
        { text: "Ý thức là phản ánh sáng tạo thực tại khách quan và đồng thời có tác động trở lại mạnh mẽ thực tại đó thông qua hoạt động thực tiễn của con người.", correct: false },
        { text: "Ý thức là cái phụ thuộc vào nguồn gốc sinh ra nó. Vì thế chỉ có vật chất mới là cái năng động, tích cực", correct: false },
        { text: "Ý thức là cái quyết định vật chất. Vật chất chỉ là cái thụ động, phụ thuộc vào ý thức.", correct: true }
    ]
},
{
    question: "Tìm đáp án thể hiện đúng nhất quan điểm Duy vật biện chứng về mối liên hệ của các sự vật, hiện tượng trong các đáp án dưới đây:",
    answers: [
        { text: "Là sự tác động lẫn nhau, chi phối chuyển hoá lẫn nhau một cách khách quan, phổ biến, nhiều vẻ giữa các mặt, quá trình của sự vật, hiện tượng, hoặc giữa các sự vật, hiện tượng.", correct: true },
        { text: "Là sự thừa nhận rằng giữa các mặt, các yếu tố cấu thành sự vật, hiện tượng và giữa các sự vật với nhau trong thực tế khách quan không có mối liên hệ nào cả.", correct: false },
        { text: "Sai lầm của phép siêu hình là ở chỗ ngoài tính khách quan, tính phổ biến của mối liên hệ còn đưa ra quan điểm về tính phong phú của mối liên hệ.", correct: false },
        { text: "Là sự tác động lẫn nhau, có tính khách quan, phổ biến, nhiều vẻ, có thể chuyển hoá cho nhau.", correct: false }
    ]
},
{
    question: "Tìm đáp án đúng nhất về tính chất của sự Phát triển theo Phép biện chứng duy vật trong các đáp án dưới đây:",
    answers: [
        { text: "Tính khách quan, tính phổ biến, tính kế thừa và tính đa dạng phong phú", correct: true },
        { text: "Tính sáng tạo, tính phổ biến, tính kế thừa và tính đa dạng phong phú", correct: false },
        { text: "Tính chủ quan, tính phổ biến, tính kế thừa và tính đa dạng phong phú", correct: false },
        { text: "Tính chọn lọc, tính phổ biến, tính kế thừa và tính đa dạng phong phú", correct: false }
    ]
},
{
    question: "Xác định đáp án đúng và đầy đủ nhất về Thực tiễn trong những đáp án dưới đây:",
    answers: [
        { text: "Là toàn bộ những hoạt động của con người có tính vật chất, tính mục đích, tính xã hội - lịch sử làm biến đổi tự nhiên, xã hội theo hướng tích cực, tiến bộ, phục vụ cho lợi ích con người, trong đó sản xuất vật chất là thực tiễn cơ bản nhất.", correct: true },
        { text: "Là toàn bộ những hoạt động của con người có tính mục đích, tính xã hội - lịch sử làm biến đổi tự nhiên, xã hội theo hướng tích cực, tiến bộ, trong đó sản xuất vật chất là thực tiễn cơ bản nhất.", correct: false },
        { text: "Là toàn bộ những hoạt động của con người có tính mục đích, tính vật chất, làm biến đổi tự nhiên - xã hội theo hướng tích cực, trong đó sản xuất vật chất là thực tiễn cơ bản nhất.", correct: false },
        { text: "Là toàn bộ những hoạt động của con người có tính mục đích, tính vật chất, tính lịch sử - xã hội, trong đó sản xuất tinh thần là thực tiễn cơ bản nhất.", correct: false }
    ]
},
{
    question: "Xác định quan niệm sai về Chân lý trong các quan niệm dưới đây:",
    answers: [
        { text: "Nội dung chân lý là chủ quan vì nó do đầu óc con người tạo ra.", correct: true },
        { text: "Chân lý bao giờ cũng cụ thể, không có chân lý trừu tượng.", correct: false },
        { text: "Có thể hiểu chân lý cũng là sự phù hợp giữa chủ quan với khách quan.", correct: false },
        { text: "Chân lý là kiến thức đúng đắn được thực tiễn kiểm nghiệm.", correct: false }
    ]
},
{
    question: "Xác định quan niệm sai về Chân lý trong các quan niệm dưới đây:",
    answers: [
        { text: "Nội dung chân lý có tính khách quan, còn hình thức biểu hiện chân lý thì mang tính chủ quan.", correct: false },
        { text: "Chân lý bao giờ cũng là chân lý trừu tượng.", correct: true },
        { text: "Có thể hiểu chân lý cũng là sự phù hợp giữa chủ quan với khách quan.", correct: false },
        { text: "Chân lý là kiến thức đúng đắn được thực tiễn kiểm nghiệm.", correct: false }
    ]
},
{
    question: "Xác định quan niệm sai về Chân lý trong các quan niệm dưới đây:",
    answers: [
        { text: "Nội dung chân lý có tính khách quan, còn hình thức biểu hiện chân lý thì mang tính chủ quan.", correct: false },
        { text: "Chân lý bao giờ cũng cụ thể, không có chân lý trừu tượng.", correct: false },
        { text: "Có thể hiểu chân lý là sự phù hợp giữa nhận thức với các nguyên lý trong sách vở.", correct: true },
        { text: "Chân lý là kiến thức đúng đắn được thực tiễn kiểm nghiệm.", correct: false }
    ]
},
{
    question: "Xác định quan niệm sai về Chân lý trong các quan niệm dưới đây:",
    answers: [
        { text: "Nội dung chân lý có tính khách quan, còn hình thức biểu hiện chân lý thì mang tính chủ quan.", correct: false },
        { text: "Chân lý bao giờ cũng cụ thể, không có chân lý trừu tượng.", correct: false },
        { text: "Chân lý là kiến thức đúng đắn được thực tiễn kiểm nghiệm.", correct: false },
        { text: "Chân lý là kiến thức được số đông chấp nhận.", correct: true }
    ]
},
{
    question: "Tìm luận điểm đúng nhất về mối quan hệ biện chứng giữa Bản chất và Hiện tượng trong các luận điểm dưới đây:",
    answers: [
        { text: "Hiện tượng biểu hiện ra bên ngoài của bản chất, thường làm sai lệch bản chất nên tốt nhất là nhận thức, hành động đi thẳng vào bản chất sẽ tránh được sai lầm.", correct: false },
        { text: "Phương pháp nhận thức đúng là đi từ hiện tượng đến bản chất, đi từ bản chất ít sâu sắc đến bản chất sâu sắc hơn, không nhầm lẫn hiện tượng với bản chất.", correct: true },
        { text: "Nhận thức và hành động của con người không thể đạt tới bản chất của sự vật vì nó bị vô số hiện tượng bao bọc bên ngoài, trong đó lại có những hiện tượng làm sai lạc, xuyên tạc bản chất.", correct: false },
        { text: "Chỉ có bản chất mới là mối quan hệ khách quan, còn hiện tượng là mối quan hệ chủ quan do tác động tiêu cực của con người tạo ra làm sai lạc bản chất. Nên muốn nhận thức đúng bản chất, con người đi thẳng vào tìm hiểu và nắm lấy bản chất sẽ tránh được sai lầm.", correct: false }
    ]
},
{
    question: "Tìm câu thể hiện đúng nhất về ý nghĩa phương pháp luận của mối quan hệ biện chứng giữa Nội dung và Hình thức trong các câu dưới đây:",
    answers: [
        { text: "Trong nhận thức và hành động không được tách rời hoặc tuyệt đối hoá một mặt nội dung hay hình thức. Phải coi trọng nội dung đồng thời phải chú trọng thích đáng tới hình thức, bảo đảm cho nội dung có một hình thức phù hợp nhất. Khi một trong chúng đã tỏ ra lỗi thời thì phải thay đổi cho phù hợp.", correct: true },
        { text: "Trong nhận thức và hành động không được tách rời, tuyệt đối hoá một mặt nội dung hay hình thức. Trước hết phải chú trọng vai trò quyết định của hình thức đồng thời coi trọng nội dung. Khi một trong chúng đã lỗi thời thì phải thay đổi cho phù hợp, chống chủ nghĩa hình thức.", correct: false },
        { text: "Trong nhận thức và hành động không được tách rời, tuyệt đối hoá một mặt nội dung hay hình thức. Trước hết phải chú trọng vai trò quyết định của nội dung.", correct: false },
        { text: "Trong nhận thức và hành động không được tuyệt đối hoá một mặt nội dung hay hình thức.", correct: false }
    ]
},
{
    question: "Tìm luận điểm thể hiện quan điểm Siêu hình về mối quan hệ giữa Nguyên nhân - Kết quả trong các luận điểm dưới đây:",
    answers: [
        { text: "Trong những điều kiện xác định, nguyên nhân có trước kết quả, một nguyên nhân sinh ra nhiều kết quả và ngược lại, nguyên nhân và kết quả có thể chuyển hoá cho nhau.", correct: false },
        { text: "Trong điều kiện xác định, nguyên nhân có trước kết quả, một nguyên nhân chỉ sinh ra một kết quả và ngược lại, nguyên nhân và kết quả không thể chuyển hoá cho nhau.", correct: true },
        { text: "Trong điều kiện xác định, nguyên nhân có sau kết quả. Một nguyên nhân có thể sinh ra nhiều kết quả và ngược lại. Nguyên nhân và kết quả có thể chuyển hoá cho nhau.", correct: false },
        { text: "Trong điều kiện xác định, nguyên nhân có trước kết quả, một nguyên nhân sinh ra nhiều kết quả và ngược lại. Nguyên nhân và kết quả có thể chuyển hoá cho nhau trong quá trình vận động.", correct: false }
    ]
},
{
    question: "Tìm luận điểm thể hiện quan điểm Duy tâm về ý nghĩa phương pháp luận rút ra từ quan hệ Nguyên nhân – Kết quả trong các luận điểm dưới đây:",
    answers: [
        { text: "Để có kết quả theo mong muốn phải biết phát hiện và điều khiển các nguyên nhân, khắc phục những nguyên nhân ngược chiều, tạo điều kiện cho nguyên nhân cùng chiều hướng tới kết quả.", correct: false },
        { text: "Vì nguyên nhân có trước kết quả nên muốn có kết quả theo mong muốn thì chờ đợi ở nguyên nhân sẽ xảy ra. Sau đó lại sử dụng kết quả đó tạo ra nguyên nhân tiếp sau để được hưởng kết quả cao hơn.", correct: false },
        { text: "Quan hệ nhân quả là quan hệ do chủ quan của con người tạo ra cho nên trong nhận thức và hành động con người chắc chắn nhận được kết quả do mình tạo ra.", correct: true },
        { text: "Nguyên nhân có trước kết quả vì thế cứ chờ đợi thì sớm hay muộn kết quả sẽ tới.", correct: false }
    ]
},
{
    question: "Tìm luận điểm thể hiện đúng nhất về giá trị phương pháp luận của mối quan hệ giữa cái Tất nhiên và Ngẫu nhiên trong các luận điểm dưới đây:",
    answers: [
        { text: "Thông qua nghiên cứu nhiều cái ngẫu nhiên để phát hiện cái tất nhiên. Dựa vào cái tất nhiên để hành động đồng thời dự phòng xử lý kịp thời với cái ngẫu nhiên.", correct: true },
        { text: "Mục đích của nhận thức và hành động là đạt tới cái tất nhiên để có tự do. Nhưng cái tất nhiên tồn tại như vật tự nó nên con người chỉ có thể nắm được cái ngẫu nhiên.", correct: false },
        { text: "Nắm lấy cái tất nhiên, chi phối, điều khiển, phòng ngừa cái ngẫu nhiên. Đó là mục đích của nhận thức và hành động của con người trong khi giải quyết mối quan hệ giữa tất nhiên và ngẫu nhiên.", correct: false },
        { text: "Nắm lấy cái tất nhiên để chi phối, điều khiển, phòng ngừa mặt tác hại của ngẫu nhiên. Nhận thức không phải bằng cách đi từ phân tích ngẫu nhiên mà đi thẳng vào cái tất nhiên", correct: false }
    ]
}
];

// Các biến toàn cục
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = [];
let answeredQuestions = [];
let shuffledQuestions = [];
let answerShuffled = false;
let isCheckingAnswer = false;
let currentGroup = 'easy'; // 'easy' hoặc 'hard'
let currentQuestions = easyQuestions;
// DOM Elements - THÊM DÒNG NÀY
const questionsListElement = document.getElementById('questions-list');
// DOM Elements
const questionElement = document.getElementById('question');
const answersContainer = document.getElementById('answers-container');
const scoreElement = document.getElementById('score');
const progressElement = document.getElementById('progress');
const progressTextElement = document.getElementById('progress-text');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');
const submitButton = document.getElementById('submit-btn');
const showAnswerButton = document.getElementById('show-answer-btn');
const shuffleQuestionsButton = document.getElementById('shuffle-questions');
const shuffleAnswersButton = document.getElementById('shuffle-answers');
const resetButton = document.getElementById('reset-btn');
const resultContainer = document.getElementById('result-container');
const resultSummaryElement = document.getElementById('result-summary');
const scoreBreakdownElement = document.getElementById('score-breakdown');
const reviewButton = document.getElementById('review-btn');
const questionNumberElement = document.getElementById('question-number');
const questionGroupElement = document.getElementById('question-group');
const groupEasyButton = document.getElementById('group-easy');
const groupHardButton = document.getElementById('group-hard');

// Hàm khởi tạo quiz
function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    currentQuestions = currentGroup === 'easy' ? easyQuestions : hardQuestions;
    
    // Khởi tạo mảng với độ dài bằng số câu hỏi
    selectedAnswers = new Array(currentQuestions.length).fill(null);
    answeredQuestions = new Array(currentQuestions.length).fill(false);
    shuffledQuestions = [...Array(currentQuestions.length).keys()];
    answerShuffled = false;
    isCheckingAnswer = false;
    
    // Ẩn kết quả
    resultContainer.style.display = 'none';
    
    // Cập nhật điểm số và tiến độ
    updateScore();
    updateProgress();
    
    // Hiển thị câu hỏi đầu tiên
    showQuestion();
    
    // Cập nhật trạng thái nút
    updateButtons();
    
    // Cập nhật nút nhóm
    updateGroupButtons();
}

// Hàm hiển thị câu hỏi hiện tại
function showQuestion() {
    // Lấy chỉ số câu hỏi thực tế sau khi đảo
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    const questionData = currentQuestions[questionIndex];
    
    // Hiển thị số câu hỏi và nhóm
    const questionNum = currentQuestionIndex + 1;
    const totalQuestions = currentQuestions.length;
    const globalQuestionNum = currentGroup === 'easy' ? questionNum : 100 + questionNum;
    
    questionNumberElement.textContent = `Câu ${globalQuestionNum}:`;
    questionGroupElement.textContent = currentGroup === 'easy' ? 'Nhóm trung bình' : 'Nhóm khó';
    
    // Hiển thị câu hỏi
    questionElement.textContent = questionData.question;
    
    // Xóa các đáp án cũ
    answersContainer.innerHTML = '';
    
    // Tạo mảng các đáp án
    let answers = questionData.answers;
    
    // Nếu đã chọn chế độ đảo đáp án, tạo bản sao và đảo thứ tự
    if (answerShuffled) {
        answers = [...questionData.answers];
        shuffleArray(answers);
    }
    
    // Tạo các nút đáp án
    const letters = ['A', 'B', 'C', 'D'];
    answers.forEach((answer, index) => {
        const answerElement = document.createElement('div');
        answerElement.classList.add('answer-option');
        
        // Kiểm tra xem đáp án này có được chọn trước đó không
        if (selectedAnswers[questionIndex] === index) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `
            <div class="answer-letter">${letters[index]}</div>
            <div class="answer-text">${answer.text}</div>
        `;
        
        // Thêm sự kiện click
        answerElement.addEventListener('click', () => selectAnswer(index, questionIndex));
        
        answersContainer.appendChild(answerElement);
    });
    
    // Nếu đã kiểm tra câu hỏi này trước đó, hiển thị kết quả
    if (answeredQuestions[questionIndex]) {
        showAnswerFeedback(questionIndex);
    }
    
    // Cập nhật tiến độ
    updateProgress();
    updateButtons();
}

// Hàm chọn đáp án
function selectAnswer(answerIndex, questionIndex) {
    // Chỉ cho phép chọn nếu chưa kiểm tra câu hỏi này
    if (!answeredQuestions[questionIndex]) {
        selectedAnswers[questionIndex] = answerIndex;
        showQuestion();
    }
}

// Hàm hiển thị phản hồi đáp án (đúng/sai)
function showAnswerFeedback(questionIndex) {
    const questionData = currentQuestions[questionIndex];
    const answerOptions = document.querySelectorAll('.answer-option');
    const selectedAnswerIndex = selectedAnswers[questionIndex];
    
    // Tìm đáp án đúng trong mảng gốc
    const originalAnswers = questionData.answers;
    const correctAnswerIndex = originalAnswers.findIndex(answer => answer.correct);
    
    // Tìm vị trí của đáp án đúng trong mảng hiện tại (có thể đã bị đảo)
    let currentCorrectAnswerIndex = correctAnswerIndex;
    if (answerShuffled) {
        // Tìm vị trí của đáp án đúng trong mảng hiện tại
        const currentAnswers = Array.from(answerOptions).map(option => 
            option.querySelector('.answer-text').textContent
        );
        
        const correctAnswerText = originalAnswers[correctAnswerIndex].text;
        currentCorrectAnswerIndex = currentAnswers.indexOf(correctAnswerText);
    }
    
    // Đánh dấu các đáp án
    answerOptions.forEach((option, index) => {
        if (index === currentCorrectAnswerIndex) {
            option.classList.add('correct');
        } else if (selectedAnswerIndex === index) {
            option.classList.add('incorrect');
        }
        
        // Vô hiệu hóa tương tác sau khi đã kiểm tra
        option.style.pointerEvents = 'none';
    });
}

// Hàm kiểm tra đáp án
function checkAnswer() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    const selectedAnswerIndex = selectedAnswers[questionIndex];
    
    // Kiểm tra xem người dùng đã chọn đáp án chưa
    if (selectedAnswerIndex === null) {
        alert("Vui lòng chọn một đáp án trước khi kiểm tra!");
        return;
    }
    
    // Kiểm tra đáp án
    const isCorrect = currentQuestions[questionIndex].answers[selectedAnswerIndex].correct;
    
    // Đánh dấu là đã kiểm tra câu hỏi này
    answeredQuestions[questionIndex] = true;
    isCheckingAnswer = true;
    
    // Hiển thị phản hồi
    showAnswerFeedback(questionIndex);
    
    // Cập nhật điểm số nếu đúng
    if (isCorrect) {
        score++;
        updateScore();
    }
    
    // Cập nhật nút
    updateButtons();
    
    // Tự động chuyển sang câu tiếp theo sau 1.5 giây (nếu không phải câu cuối)
    if (currentQuestionIndex < currentQuestions.length - 1) {
        setTimeout(() => {
            if (isCheckingAnswer) {
                currentQuestionIndex++;
                isCheckingAnswer = false;
                showQuestion();
            }
        }, 1500);
    }
}

// Hàm hiển thị đáp án đúng (không tính điểm)
function showCorrectAnswer() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    
    // Nếu đã chọn đáp án, kiểm tra luôn
    if (selectedAnswers[questionIndex] !== null) {
        checkAnswer();
        return;
    }
    
    // Nếu chưa chọn, hiển thị đáp án đúng
    const questionData = currentQuestions[questionIndex];
    const answerOptions = document.querySelectorAll('.answer-option');
    
    // Tìm đáp án đúng trong mảng gốc
    const originalAnswers = questionData.answers;
    const correctAnswerIndex = originalAnswers.findIndex(answer => answer.correct);
    
    // Tìm vị trí của đáp án đúng trong mảng hiện tại (có thể đã bị đảo)
    let currentCorrectAnswerIndex = correctAnswerIndex;
    if (answerShuffled) {
        // Tìm vị trí của đáp án đúng trong mảng hiện tại
        const currentAnswers = Array.from(answerOptions).map(option => 
            option.querySelector('.answer-text').textContent
        );
        
        const correctAnswerText = originalAnswers[correctAnswerIndex].text;
        currentCorrectAnswerIndex = currentAnswers.indexOf(correctAnswerText);
    }
    
    // Hiển thị đáp án đúng
    answerOptions.forEach((option, index) => {
        if (index === currentCorrectAnswerIndex) {
            option.classList.add('correct');
        }
        
        // Vô hiệu hóa tương tác
        option.style.pointerEvents = 'none';
    });
    
    // Đánh dấu là đã xem đáp án
    answeredQuestions[questionIndex] = true;
    
    // Cập nhật nút
    updateButtons();
}

// Hàm hiển thị kết quả cuối cùng
function showFinalResults() {
    // Tính điểm
    score = 0;
    for (let i = 0; i < currentQuestions.length; i++) {
        const questionIndex = shuffledQuestions[i];
        const selectedAnswerIndex = selectedAnswers[questionIndex];
        
        if (selectedAnswerIndex !== null && 
            currentQuestions[questionIndex].answers[selectedAnswerIndex].correct) {
            score++;
        }
    }
    
    updateScore();
    resultContainer.style.display = 'block';
    
    // Tính phần trăm
    const totalQuestions = currentQuestions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    // Hiển thị thông báo kết quả
    const groupName = currentGroup === 'easy' ? '100 câu trung bình' : '50 câu khó';
    let resultMessage = `
        <h4>Kết quả bài kiểm tra - ${groupName}</h4>
        <div class="result-stats">
            <p><strong>Điểm số:</strong> <span class="score-highlight">${score}/${totalQuestions}</span> (${percentage}%)</p>
            <p><strong>Thời gian:</strong> ${new Date().toLocaleDateString('vi-VN')}</p>
        </div>
    `;
    
    let performanceMessage = '';
    if (percentage >= 90) {
        performanceMessage = `<div class="performance excellent">🎉 Xuất sắc! Bạn có kiến thức triết học rất tốt.</div>`;
    } else if (percentage >= 70) {
        performanceMessage = `<div class="performance good">👍 Khá tốt! Bạn đã nắm được nhiều kiến thức triết học.</div>`;
    } else if (percentage >= 50) {
        performanceMessage = `<div class="performance average">😊 Đạt yêu cầu! Hãy ôn tập thêm để cải thiện kết quả.</div>`;
    } else {
        performanceMessage = `<div class="performance poor">📚 Cần cố gắng hơn! Hãy học lại các kiến thức cơ bản về triết học Mác - Lênin.</div>`;
    }
    
    resultMessage += performanceMessage;
    resultSummaryElement.innerHTML = resultMessage;
    
    // Hiển thị chi tiết từng câu hỏi
    scoreBreakdownElement.innerHTML = '<h4>Chi tiết từng câu hỏi:</h4>';
    
    for (let i = 0; i < totalQuestions; i++) {
        const questionIndex = shuffledQuestions[i];
        const questionData = currentQuestions[questionIndex];
        const selectedAnswerIndex = selectedAnswers[questionIndex];
        
        let isCorrect = false;
        let userAnswerText = 'Chưa trả lời';
        let correctAnswerText = '';
        
        if (selectedAnswerIndex !== null) {
            isCorrect = questionData.answers[selectedAnswerIndex].correct;
            userAnswerText = questionData.answers[selectedAnswerIndex].text;
        }
        
        // Tìm đáp án đúng
        const correctAnswer = questionData.answers.find(answer => answer.correct);
        if (correctAnswer) {
            correctAnswerText = correctAnswer.text;
        }
        
        const questionResult = document.createElement('div');
        questionResult.classList.add('question-result');
        questionResult.classList.add(isCorrect ? 'correct' : 'incorrect');
        
        const icon = isCorrect ? '✓' : '✗';
        const resultText = isCorrect ? 'Đúng' : 'Sai';
        const globalQuestionNum = currentGroup === 'easy' ? i + 1 : 100 + i + 1;
        
        questionResult.innerHTML = `
            <span class="result-icon">${icon}</span>
            <div class="result-question">
                <div class="question-text"><strong>Câu ${globalQuestionNum}:</strong> ${questionData.question.substring(0, 100)}...</div>
                <div class="answer-info">
                    <strong>Kết quả:</strong> ${resultText}<br>
                    ${!isCorrect && selectedAnswerIndex !== null ? 
                        `<strong>Đáp án của bạn:</strong> ${userAnswerText}<br>
                         <strong>Đáp án đúng:</strong> ${correctAnswerText}` : 
                        `<strong>Đáp án đúng:</strong> ${correctAnswerText}`}
                </div>
            </div>
        `;
        
        scoreBreakdownElement.appendChild(questionResult);
    }
    
    // Cuộn đến phần kết quả
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// Hàm cập nhật điểm số
function updateScore() {
    scoreElement.textContent = `${score}/${currentQuestions.length}`;
}

// Hàm cập nhật tiến độ
function updateProgress() {
    const progressPercentage = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressElement.style.width = `${progressPercentage}%`;
    
    const questionNum = currentQuestionIndex + 1;
    const globalQuestionNum = currentGroup === 'easy' ? questionNum : 100 + questionNum;
    const totalQuestions = currentGroup === 'easy' ? 100 : 50;
    
    progressTextElement.textContent = `Câu ${globalQuestionNum}/${currentGroup === 'easy' ? 100 : 150}`;
}

// Hàm cập nhật trạng thái nút
function updateButtons() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    
    // Nút "Câu trước"
    prevButton.disabled = currentQuestionIndex === 0;
    
    // Nút "Câu tiếp theo"
    nextButton.disabled = currentQuestionIndex === currentQuestions.length - 1;
    
    // Nút "Kiểm tra đáp án"
    submitButton.disabled = selectedAnswers[questionIndex] === null || 
                           answeredQuestions[questionIndex];
    
    // Nút "Xem đáp án"
    showAnswerButton.disabled = answeredQuestions[questionIndex];
    
    // Thay đổi văn bản nút "Kiểm tra đáp án"
    if (currentQuestionIndex === currentQuestions.length - 1) {
        submitButton.innerHTML = '<i class="fas fa-flag-checkered"></i> Xem kết quả';
        submitButton.onclick = showFinalResults;
    } else {
        submitButton.innerHTML = '<i class="fas fa-check-circle"></i> Kiểm tra đáp án';
        submitButton.onclick = checkAnswer;
    }
    
    // Thay đổi màu nút nếu đã kiểm tra
    if (answeredQuestions[questionIndex]) {
        submitButton.style.backgroundColor = '#e0e0e0';
        submitButton.style.color = '#666';
        submitButton.style.cursor = 'default';
    } else {
        submitButton.style.backgroundColor = '';
        submitButton.style.color = '';
        submitButton.style.cursor = 'pointer';
    }
}

// Hàm cập nhật nút nhóm
function updateGroupButtons() {
    if (currentGroup === 'easy') {
        groupEasyButton.classList.add('active');
        groupHardButton.classList.remove('active');
    } else {
        groupEasyButton.classList.remove('active');
        groupHardButton.classList.add('active');
    }
}

// Hàm đảo mảng (Fisher-Yates shuffle)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Hàm đảo thứ tự câu hỏi
function shuffleQuestions() {
    // Đảo mảng chỉ số câu hỏi
    shuffleArray(shuffledQuestions);
    
    // Đặt lại chỉ số câu hỏi hiện tại
    currentQuestionIndex = 0;
    
    // Đặt lại các đáp án đã chọn
    selectedAnswers.fill(null);
    answeredQuestions.fill(false);
    
    // Hiển thị câu hỏi đầu tiên
    showQuestion();
    
    // Thông báo
    alert(`Thứ tự câu hỏi ${currentGroup === 'easy' ? 'trung bình' : 'khó'} đã được đảo ngẫu nhiên!`);
}

// Hàm đảo thứ tự đáp án
function shuffleAnswers() {
    answerShuffled = !answerShuffled;
    
    // Cập nhật văn bản nút
    if (answerShuffled) {
        shuffleAnswersButton.innerHTML = '<i class="fas fa-retweet"></i> Tắt đảo đáp án';
        shuffleAnswersButton.style.backgroundColor = '#e3f2fd';
        shuffleAnswersButton.style.color = '#1565c0';
        alert("Chế độ đảo đáp án đã được bật!");
    } else {
        shuffleAnswersButton.innerHTML = '<i class="fas fa-retweet"></i> Đảo đáp án';
        shuffleAnswersButton.style.backgroundColor = '';
        shuffleAnswersButton.style.color = '';
        alert("Chế độ đảo đáp án đã được tắt!");
    }
    
    // Hiển thị lại câu hỏi hiện tại với thứ tự đáp án mới
    showQuestion();
}

// Hàm chuyển đổi nhóm câu hỏi
function switchGroup(group) {
    currentGroup = group;
    initQuiz();
}

// Hàm chuyển đến câu hỏi tiếp theo
function goToNextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        isCheckingAnswer = false;
        showQuestion();
    }
}

// Hàm chuyển đến câu hỏi trước đó
function goToPrevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        isCheckingAnswer = false;
        showQuestion();
    }
}

// Hàm xem lại các câu sai
function reviewIncorrectAnswers() {
    // Tìm các câu sai
    const incorrectIndices = [];
    for (let i = 0; i < currentQuestions.length; i++) {
        const questionIndex = shuffledQuestions[i];
        const selectedAnswerIndex = selectedAnswers[questionIndex];
        
        if (selectedAnswerIndex !== null && 
            !currentQuestions[questionIndex].answers[selectedAnswerIndex].correct) {
            incorrectIndices.push(i);
        }
    }
    
    if (incorrectIndices.length === 0) {
        alert("Bạn không có câu nào trả lời sai!");
        return;
    }
    
    // Chuyển đến câu sai đầu tiên
    currentQuestionIndex = incorrectIndices[0];
    showQuestion();
    
    alert(`Bạn có ${incorrectIndices.length} câu trả lời sai. Đang chuyển đến câu sai đầu tiên.`);
}

// Gán sự kiện cho các nút
prevButton.addEventListener('click', goToPrevQuestion);
nextButton.addEventListener('click', goToNextQuestion);
shuffleQuestionsButton.addEventListener('click', shuffleQuestions);
shuffleAnswersButton.addEventListener('click', shuffleAnswers);
resetButton.addEventListener('click', initQuiz);
showAnswerButton.addEventListener('click', showCorrectAnswer);
reviewButton.addEventListener('click', reviewIncorrectAnswers);
groupEasyButton.addEventListener('click', () => switchGroup('easy'));
groupHardButton.addEventListener('click', () => switchGroup('hard'));

// Xử lý nút submit - kiểm tra xem là kiểm tra câu hỏi hay xem kết quả
submitButton.addEventListener('click', function() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    
    if (currentQuestionIndex === currentQuestions.length - 1 && answeredQuestions[questionIndex]) {
        showFinalResults();
    } else if (!answeredQuestions[questionIndex]) {
        checkAnswer();
    }
});

// Khởi tạo quiz khi trang được tải
window.addEventListener('DOMContentLoaded', initQuiz);