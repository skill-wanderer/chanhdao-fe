import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p><strong>Chi 6 - Thu ý nhập.</strong></p>
    <p><em>Ý nhập là sự thu nạp của ý căn. Lúc thức, ý căn thường sinh ra ý thức; do ý thức tác dụng mạnh mẽ nên khó biết ý căn như thế nào. Đến khi ngủ, trừ lúc chiêm bao, ý thức không phát khởi; nhưng trong lúc ngủ, không phải hoàn toàn không biết có mình, nên đến khi có ai gọi tỉnh dậy, thì liền biết là mình tỉnh dậy, chứ không phải người khác. Cái biết ngấm ngầm trong lúc ngủ đó là ý căn. Ý căn không duyên với ngoại cảnh, mà chỉ duyên với các danh tướng đã học tập từ trước, lại thường duyên với những điều, hoặc đã qua rồi, hoặc không có trước mắt, do trong tiềm thức đưa ra. Trong lúc ý căn duyên với pháp trần như thế, thì cái thấy, cái nghe hình như rời bỏ ngoại cảnh, xoay về bên trong, mà thu nạp những điều đã ghi nhớ từ trước, nhưng sự thật thì cái thấy nghe đó, cũng chỉ đi đến pháp trần, do tiềm thức đưa ra, chứ không thể đi đến tiềm thức. Cũng vì vậy, mà ý căn không tự do duyên với tất cả các điều đã học tập được, lúc nào tiềm thức đưa ra được điều ấy, thì gọi là nhớ, lúc nào tiềm thức không đưa ra được điều ấy thì gọi là quên. Do những việc nhớ, quên, thức, ngủ như vậy đối đãi thành có ý căn; ngoài những việc ấy ra, ý căn không có tự thể. Nhưng ý căn không phải do thức, ngủ, sinh, diệt mà sinh ra, cũng không phải do hư không mà có; vậy nên biết, ý căn là duyên khởi như huyễn, không tự tính và vốn là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
    <h2 id="doan-iv-thu-muoi-hai-xu-6-can-va-6-tran">Đoạn IV — Thu mười hai xứ (6 căn và 6 trần)</h2>
    <p><em>Chi 1- Thu 2 xứ sắc trần và nhãn căn.</em></p>
    <p>“Lại nữa, A Nan, vì sao bản tính của 12 xứ, vốn là tính chân như nhiệm mầu của Như Lai tạng?</p>
    <p>A Nan, ông hãy xem rừng cây Kỳ Đà và các suối ao đó; ý ông nghĩ thế nào? Như thế là sắc trần sinh ra cái thấy, hay cái thấy sinh ra sắc tướng?</p>
    <p>A Nan, nếu cái thấy sinh ra sắc tướng, thì khi thấy hư không, không có sắc tướng, lẽ ra tính thấy sinh ra sắc tướng đã tiêu mất rồi. Mà đã tiêu mất, thì tỏ ra hết thảy đều không; sắc tướng đã không, thì lấy gì rõ được tướng hư không? Đối với hư không thì cũng như vậy.</p>
    <p>Lại nếu sắc trần sinh ra cái thấy, thì khi thấy hư không, không có sắc, cái thấy liền tiêu mất đi, tiêu mất thì tất cả đều không, lấy gì rõ được hư không và sắc tướng?”</p>
    <p>Vậy nên biết rằng cái thấy cùng sắc, không, đều không có xứ sở; tức sắc trần và cái thấy, hai xứ đó đều luống dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 2- Thu 2 xứ thanh trần và nhĩ căn.</em></p>
    <p>“A Nan, ông lại nghe trong vườn Kỳ Đà nầy, khi đồ ăn dọn rồi thì đánh trống, khi chúng nhóm lại thì đánh chuông, tiếng chuông, tiếng trống trước sau nối nhau. Ý ông nghĩ thế nào? Như thế là, cái tiếng đến bên cái nghe hay cái nghe đến chỗ cái tiếng? A Nan, nếu như cái tiếng đó đến bên cái nghe, thì cũng như tôi khất thực trong thành Thất La Phiệt, tại rừng Kỳ Đà không có tôi nữa. Cái tiếng đó đã đến bên cái nghe của ông A Nan, thì lẽ ra ông Mục Liên, ông Ca Diếp không cùng nghe một lần, huống chi, trong nầy có 1250 vị Sa môn, một khi nghe tiếng chuông, đồng đến chỗ ăn cơm cả.</p>
    <p>Lại như cái nghe của ông đến bên cái tiếng, thì cũng như tôi đã về rừng Kỳ Đà rồi, trong thành Thất La Phiệt không còn tôi nữa; vậy khi ông nghe tiếng trống, cái nghe của ông đã đến bên tiếng trống rồi, thì khi tiếng chuông cũng phát ra, lẽ ra ông không thể nghe được cả hai bên, huống nữa, ông còn nghe được cả tiếng voi, ngựa, trâu, dê và nhiều tiếng khác. Còn nếu không đi đến với nhau, thì lại không nghe.</p>
    <p>Vậy nên biết rằng cái nghe và cái tiếng đều không có xứ sở; tức cái nghe và thanh trần, hai xứ đều luống dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 3- Thu 2 xứ hương trần và tỷ căn.</em></p>
    <p>“A Nan, ông hãy ngửi hương chiên đàn trong lư nầy, hương ấy, nếu đốt đến một thù, thì cả thành Thất La Phiệt, trong 40 dặm, đồng thời đều ngửi mùi thơm. Ý ông nghĩ thế nào? Mùi thơm ấy sinh ra, do cây chiên đàn, do nơi lỗ mũi của ông hay do nơi hư không? Nếu như mùi thơm ấy sinh ra do lỗ mũi của ông, thì đã gọi là do lỗ mũi sinh ra, tất phải từ lỗ mũi mà ra, lỗ mũi không phải chiên đàn, làm sao trong lỗ mũi, lại có được mùi thơm chiên đàn? Lại đã gọi rằng ông ngửi mùi thơm, thì mùi thơm phải vào trong lỗ mũi, còn trong lỗ mũi phát ra mùi thơm, mà nói rằng ngửi được, thì không đúng nghĩa.</p>
    <p>Nếu sinh ra do nơi hư không, thì tính hư không thường còn, mùi thơm cũng phải thường có, cần gì phải đốt cây khô chiên đàn trong lư rồi mới có. Nếu mùi thơm sinh ra do cây chiên đàn, thì cái chất thơm ấy nhân đốt mà thành khói; nếu lỗ mũi ngửi được, thì lẽ ra khói phải xông đến lỗ mũi, làm sao, khói đó lên trên không, chưa được bao xa, mà trong 40 dặm đều ngửi thơm cả.</p>
    <p>Vậy, nên biết rằng hương trần và cái ngửi đều không có xứ sở, tức cái ngửi và hương trần hai xứ đều luống dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 4- Thu 2 xứ vị trần và thiệt căn.</em></p>
    <p>“A Nan, ông thường hai thời, ở trong chúng cầm bình khất thực. Trong đó, hoặc gặp những món tô, lạc, đề hồ, gọi là vị quý.</p>
    <p>Ý ông nghĩ thế nào? Vị đó sinh ra, do nơi hư không, do nơi cái lưỡi hay do nơi đồ ăn?</p>
    <p>A Nan, nếu vị ấy sinh ra do nơi cái lưỡi của ông, thì ở trong miệng ông chỉ có một cái lưỡi; cái lưỡi lúc bấy giờ đã thành vị tô rồi, nếu gặp đường phèn, lẽ ra cái vị không dời đổi, mà nếu không dời đổi, thì không gọi được là biết vị, còn nếu dời đổi, thì cái lưỡi không phải có nhiều tự thể, làm sao, một cái lưỡi lại biết được nhiều vị? Nếu sinh ra do đồ ăn, thì đồ ăn không có tri giác, làm sao tự biết được vị? Lại đồ ăn tự biết, thì cũng đồng như người khác ăn, nào có dính líu gì đến ông, mà gọi rằng ông biết vị? Nếu sinh ra do hư không, thì ông hãy nếm cái hư không xem là vị gì. Nếu cái hư không đó vị mặn, thì đã làm mặn cái lưỡi của ông, cũng phải làm mặn cái mặt của ông và mọi người trong cõi nầy, cũng giống như cá bể, đã thường chịu cái mặn, không còn biết thế nào là nhạt nữa. Nhưng nếu không biết nhạt, thì lại cũng không biết mặn. Mà đã không biết cái gì, thì làm sao còn gọi là biết vị?</p>
    <p>Vậy nên biết rằng các vị và cái lưỡi biết nếm đều không có xứ sở; tức cái biết nếm cùng với các vị, hai xứ đều luống dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 5.- Thu 2 xứ xúc trần và thân căn.</em></p>
    <p>“A Nan, ông thường sớm mai lấy tay xoa đầu, ý ông nghĩ thế nào? Trong việc biết xoa đó, lấy cái gì làm cái biết cảm xúc? Cái biết ở nơi tay hay ở nơi đầu? Nếu nó ở nơi tay, mà cái đầu không biết, thì làm sao thành cái cảm xúc ấy? Còn nếu nó ở nơi đầu, mà cái tay vô dụng, thì làm sao gọi là cảm xúc được? Nếu cả cái đầu và cái tay, mỗi cái đều có biết, thì một mình ông A Nan phải có hai cái biết cảm xúc.</p>
    <p>Nếu cả đầu và tay đều do một cảm xúc sinh ra, thì tay và đầu lẽ ra chỉ có một tự thể; mà nếu chỉ có một tự thể, thì không năng, không sở, cảm xúc không thành lập được. Còn nếu là hai thể, thì cảm xúc ở phía nào, ở bên năng, thì không ở bên sở, ở bên sở, thì không ở bên năng; không lẽ hư không tạo thành cảm xúc cho ông?</p>
    <p>Vậy nên biết rằng cảm xúc và thân căn đều không có xứ sở; tức cái thân biết cảm xúc cùng cái cảm xúc, hai thứ đều luống dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 6 - Thu 2 xứ pháp trần và ý căn.</em></p>
    <p>“A Nan, ông thường trong ý duyên với ba tính: thiện, ác và vô ký, sinh ra có các pháp trần. Những pháp trần đó tức nơi tâm mà sinh ra hay là rời cái tâm, riêng có chỗ khác?</p>
    <p>A Nan, nếu tức nơi tâm, thì pháp trần không phải là trần cảnh nữa, và như thế, thì nó không phải là cái sở duyên của tự tâm, làm sao thành một xứ được?</p>
    <p>Nếu rời cái tâm, riêng có chỗ khác, thì bản tính của pháp trần là có biết hay không có biết?</p>
    <p>Nếu có biết, thì gọi là tâm, nhưng nếu nó khác với ông và không phải trần cảnh, thì cũng như cái tâm của người khác; còn nếu nó tức là ông và cũng tức là tâm, thì làm sao cái tâm nơi ông lại thành hai được?</p>
    <p>Lại nếu như không có biết, cái pháp trần đó đã không phải sắc, thanh, hương, vị, ly, hợp, lạnh, nóng, và tướng hư không, thì nó sẽ ở chỗ nào? Hiện nay nơi sắc, không, không thể chỉ nó ra được; không lẽ trong nhân gian lại có cái ngoài hư không?</p>
    <p>Không có cảnh sở duyên, thì ý căn do đâu mà lập thành một xứ được?</p>
    <p>Vậy nên biết rằng pháp trần cũng ý căn đều không có xứ sở; tức ý căn cùng pháp trần, hai xứ đều luống dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><strong>Chi 1-Thu 2 xứ sắc trần và nhãn căn.</strong></p>
      <p><em>Theo Tiểu thừa, 6 căn nhãn, nhĩ, tỷ, thiệt, thân, ý và 6 trần sắc, thanh, hương, vị, xúc, pháp, là những nơi sinh ra mọi sự hay biết và mọi tâm niệm nhận, xét, thủ, xả v.v… Do 6 căn, 6 trần là sinh xứ của các thức và của các tâm niệm nên gọi 6 căn, 6 trần là 12 xứ. Trong đoạn trước, Phật đã thu 6 nhập về Như Lai tạng. Ý nghĩa 6 nhập có chỗ giống với 6 căn, nhưng cũng có chỗ khác. Nói về 6 căn, thì có khi nói về phù trần căn, tức là con mắt thịt, lỗ tai thịt v.v…, có khi nói về tịnh sắc căn do 4 đại vi tế tạo thành, 4 đại vi tế, người ta không thể thấy được, nhưng vẫn có tác dụng rõ ràng như luồng điện nên gọi là tịnh sắc (tịnh sắc căn, theo chỗ hiểu biết hiện nay, là cái luồng thần kinh, theo thần kinh hệ đi vào trong các căn); có khi nói về thắng nghĩa căn, tức là cái biết thấy, cái biết nghe v.v… Đoạn trên nói về lục nhập, nghiên cứu đặc biệt về thắng nghĩa căn rồi, nên trong đoạn nầy, chú ý nhiều về 6 trần. Phật dạy: Cả 12 xứ, nghĩa là cả 6 căn và 6 trần, đều là duyên khởi như huyễn, không tự tính và đều là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
      <p><em>Như chúng ta lấy con mắt xem các sắc tướng và hư không, hai tướng sắc, không trái ngược lẫn nhau; chỗ có sắc tướng thì gọi là sắc, chỗ không có sắc tướng thì gọi là không. Vậy, nếu nhãn căn sinh ra sắc tướng, thì không thể sinh được hư không, nếu nhãn căn sinh ra hư không, thì không thể sinh ra sắc tướng. Nếu nhãn căn luôn luôn sinh ra sắc tướng thì khi không có sắc tướng, tức là không có nhãn căn; mà đã không có nhãn căn, thì lấy gì thấy được hư không. Còn nếu sắc tướng sinh ra nhãn căn, thì khi không có sắc tướng, nhãn căn cũng không còn nữa; nhãn căn đã không còn, thì không thấy được hư không, mà không có hư không, thì đối đãi với cái gì mà gọi là sắc tướng. Xét như vậy thì biết nhãn căn và sắc trần bản thân còn không có sinh xứ, làm sao lại sinh được tâm thức. Nhãn căn và sắc trần chỉ đối đãi với nhau mà phát hiện như huyễn như hóa, không có tự tính, do đó đều là tính chân như mầu nhiệm của Như Lai tạng.</em></p>
      <p><em>Theo sự hiểu biết hiện nay, con mắt có nhận được các tia sáng, thì mới thấy được sắc tướng. Nhưng tia sáng là tia sáng, đâu phải là sắc tướng. Tia sáng vào con mắt rất ít và tạo thành những cái bóng rất nhỏ, vậy do đâu, mà chúng ta lại thấy được rộng khắp mọi nơi. Lại có khi, như lúc soi gương, con mắt cũng tạo được những hình ảnh của sự vật tại một nơi, khác hẳn với chỗ ở của sự vật và cũng thấy rất rõ ràng các hình ảnh ấy. Xét như vậy, thì biết con mắt, hư không, sự vật, tia sáng v.v… là pháp giới duyên khởi, làm cho có thấy và hình ảnh của sự vật, chỉ như bóng trong gương, do cái thấy hiện ra. Hình ảnh đó, tùy con mắt tốt hay xấu, tùy thần kinh có bệnh hay không có bệnh của mỗi người mà hiện ra, không nhất thiết giống nhau. Thế thì biết tất cả các hình ảnh thấy được và cả cái thấy như thế, đều là duyên khởi, không có tự tính.</em></p>
      <p><strong>Chi 2- Thu 2 xứ thanh trần và nhĩ căn.</strong></p>
      <p><em>Lại như khi chúng ta đến chùa, nghe một bên đánh chuông, một bên đánh trống. Nếu cái tiếng và cái nghe không đi đến với nhau, thì quyết không thể nghe được. Còn nếu như nhĩ căn và thanh trần đi đến với nhau, thì thanh trần đi đến nơi nhĩ căn hay nhĩ căn đi đến nơi thanh trần?</em></p>
      <p><em>Nếu thanh trần tiếng trống đi đến nơi nhĩ căn, thì tiếng trống chỉ có một, khi đến nơi nhĩ căn người này, lẽ ra không thể đồng thời đi đến nhĩ căn người khác, làm sao mọi người đều nghe thấy tiếng trống một cách đầy đủ chứ không phải người nầy nghe, rồi mới đến người khác nghe và cũng không phải mỗi người chỉ được nghe một phần tiếng trống. Còn nếu nhĩ căn đi đến nơi thanh trần, thì nhĩ căn đã đi đến bên tiếng trống, lẽ ra đồng thời không thể đi đến bên tiếng chuông, làm sao chúng ta, chẳng những đồng thời nghe được cả tiếng chuông, tiếng trống, mà còn nghe được cả tiếng tụng niệm và nhiều tiếng khác nữa.</em></p>
      <p><em>Theo sự hiểu biết hiện nay, khi đánh trống, đánh chuông thì không khí rung động. Do những rung động không khí ấy, đến nơi lỗ tai, đập vào lá nhĩ, nên mới nghe được các tiếng. Nhưng không khí không phải là tiếng, cái rung động cũng không phải là tiếng, lại những luồng rung động vào được lỗ tai rất ít, làm sao lại nghe được tiếng to như thế? Lại cái rung động đập vào lá lỗ nhĩ tai, sao lại nghe được cái tiếng, như ở từ phương xa tới? Lại trong lúc sấm sét, tiếng sấm phát ra đã lâu, rồi về sau người ta mới nghe được tiếng sấm, thế cái tiếng sấm ấy do ai tạo ra? Lại khi lấy cái cây nhỏ ngoáy trong lỗ tai, tuy rung động rất ít, nhưng nghe tiếng rất lớn, cái nghe như vậy, nào có xác thật gì đâu. Thế thì biết cả thanh trần và nhĩ căn đều như huyễn, không tự tính, đối đãi với nhau mà phát hiện không có sinh xứ; thật ra thanh trần và nhĩ căn chỉ là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
      <p><strong>Chi 3- Thu 2 xứ hương trần và tỷ căn.</strong></p>
      <p><em>Lại như khi đốt hương trong lư, thì ngửi thấy mùi thơm. Nếu hương ấy là hương tốt như hương chiên đàn và đốt đến một thù, tức là độ một gam rưỡi, thì trong 40 dặm đều ngửi thơm cả.</em></p>
      <p><em>Mùi thơm ấy, tất nhiên không do lỗ mũi sinh ra vì lỗ mũi không phải hương chiên đàn, sao lại sinh được mùi thơm chiên đàn; lại khi chưa đốt hương chiên đàn tự ngửi lỗ mũi, sao lại không thấy mùi thơm.</em></p>
      <p><em>Nếu do chiên đàn sinh ra, thì cái khói chiên đàn, tất phải đến tận lỗ mũi mới ngửi được mùi thơm, làm sao khói mới lên không bao xa, mà cả 40 dặm đều ngửi được mùi thơm.</em></p>
      <p><em>Còn nếu do hư không sinh ra thì hư không tự có mùi thơm, cần gì phải đốt hương chiên đàn. Lại như thế thì hư không luôn luôn có mùi thơm, do đó người ta cũng sẽ không ngửi được mùi thơm; cũng như người ở trong xưởng làm nước mắm, không ngửi được mùi nước mắm.</em></p>
      <p><em>Nếu do những chất rất nhỏ lan trong không khí, mà ngửi được mùi thơm, thì chất đó rất ít, đến nỗi không thể thấy được làm sao lại ngửi được mùi thơm đậm đà đến thế.</em></p>
      <p><em>Xét như vậy thì biết tỷ căn và hương trần đều là duyên khởi như huyễn, không có tự tính và chỉ là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
      <p><strong>Chi 4.- Thu 2 xứ vị trần và thiệt căn.</strong></p>
      <p><em>Lại như người ta trong lúc ăn cơm, khi gặp vị mặn, khi gặp vị ngọt, khi gặp vị chua, các vị như thế, do hư không sinh ra, do cái lưỡi sinh ra hay do đồ ăn sinh ra?</em></p>
      <p><em>Nếu các vị đó do cái lưỡi sinh ra, thì khi không có vật gì, ta hãy tự nếm cái lưỡi là ngọt hay là mặn. Lại cái lưỡi chỉ có một, thì chỉ sinh được một vị, chứ làm sao lại sinh ra được nhiều vị.</em></p>
      <p><em>Còn nếu các vị do đồ ăn sinh ra, thì đồ ăn là vật chất vô tri, làm sao lại tự biết mình là ngọt hay là đắng. Lại khi mới ăn đường, thì ăn cam có vị chua, ăn chuối có vị nhạt, nếu các vị do đồ ăn sinh ra, thì làm sao lại có những sự thay đổi như thế, không lẽ đồ ăn lại biết tự thay đổi cái vị của mình.</em></p>
      <p><em>Còn như các vị do hư không mà sinh, thì hư không thường còn, vị phải thường có; vậy nếu vị hư không là mặn thì cái lưỡi luôn luôn phải nếm vị mặn, rốt cuộc cũng không biết vị mặn là gì nữa.</em></p>
      <p><em>Xét như vậy thì biết vị trần cùng thiệt căn đều là duyên khởi như huyễn, không có tự tính, chỉ đối đãi với nhau mà có, không có gì đáng gọi là sinh xứ và thiệt căn cùng vị trần, vốn là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
      <p><strong>Chi 5- Thu 2 xứ xúc trần và thân căn.</strong></p>
      <p><em>Lại như lấy tay xoa đầu thì đầu cũng biết có cái tay xoa và tay cũng biết là xoa trên đầu.</em></p>
      <p><em>Trong cái cảm xúc như thế, lấy cái gì làm năng, lấy cái gì làm sở.</em></p>
      <p><em>Nếu như cái biết cảm xúc ở nơi tay, thì cái đầu lẽ ra không biết được có cái tay xoa. Nếu cái biết cảm xúc ở nơi đầu, thì cái tay lẽ ra không biết được đã xoa cái đầu.</em></p>
      <p><em>Còn nếu cả hai bên đều biết, thì một người hóa ra có hai thân căn, còn biết cái thân căn nào thật là của mình. Còn nếu cả đầu và tay đều chỉ một thân căn, thì đầu và tay như nhau không khác; như thế là căn đối với căn, chứ không có cảnh, tức là không có năng, không có sở, làm sao lại thành cảm xúc được.</em></p>
      <p><em>Chính cái căn và cái cảnh, còn không phân biệt được, làm sao lại thành được sinh xứ. Vậy thì biết thân căn và xúc trần đều là duyên khởi như huyễn, không có tự tính và vốn là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
      <p><strong>Chi 6.- Thu 2 xứ pháp trần và ý căn.</strong></p>
      <p><em>Người ta, đối với các việc làm, thường có ý nghĩ việc này là thiện, việc này là ác còn việc này là vô ký, không thiện không ác. Những danh từ như thế cùng tất cả danh tướng trong thế gian, đều gọi là pháp trần. Nếu pháp trần do tâm sinh ra, thì pháp trần là tâm, mà đã là tâm, thì thuộc về năng, chứ không phải thuộc về sở, làm sao lại thành một trần cảnh được. Còn nếu pháp trần không do tâm sinh ra và có phần riêng biệt, thì bản tính của pháp trần là có biết hay không có biết? Có biết thì gọi là tâm. Nếu pháp trần là tâm, chứ không phải trần cảnh, lại khác với tâm mình, thì pháp trần thành ra như cái tâm của một người khác. Còn nếu pháp</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-12-thu-muoi-hai-xu',
  slug: 'bai-12-thu-muoi-hai-xu',
  title: 'Mục VI · Đoạn IV: Thu mười hai xứ',
  type: 'article',
  status: 'published',
  order: 2,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'doan-iv-thu-muoi-hai-xu-6-can-va-6-tran', label: 'Đoạn IV — Thu mười hai xứ (6 căn và 6 trần)' },
      ],
    },
  ],
}

export default lesson
