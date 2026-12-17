import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p><em>trần có hay, có biết và cũng tức là tâm của mình, thì làm sao cái tâm của một người lại biến được thành hai?</em></p>
    <p><em>Còn như pháp trần không có biết, thì trong cảnh hiện tiền, ngoài 5 trần sắc, thanh, hương, vị, xúc và hư không ra, còn có cái gì có thể chỉ được là pháp trần không? Mà nếu không thể chỉ được, thì cũng như không có, làm sao lại thành một trần cảnh được.</em></p>
    <p><em>Nhưng ngoài pháp trần ra, thì ý căn cũng không thành lập được.</em></p>
    <p><em>Vậy thì biết pháp trần và ý căn đều là duyên khởi như huyễn, không tự tính và vốn là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
    <h2 id="doan-v-thu-muoi-tam-gioi-6-can-6-tran-va-6-thuc">Đoạn V — Thu mười tám giới (6 căn, 6 trần và 6 thức)</h2>
    <p><em>Chi 1- Thu nhãn, sắc và nhãn thức giới</em></p>
    <p>“Lại nữa A Nan: làm sao 18 giới vốn là tính chân như nhiệm mầu của Như Lai tạng?</p>
    <p>A Nan, như ông bày tỏ: Nhãn căn và sắc trần làm duyên, sinh ra nhãn thức. Thức đó lại là nhân nhãn căn sinh ra, lấy nhãn căn làm giới, hay nhân sắc trần sinh ra, lấy sắc trần làm giới?</p>
    <p>A Nan, nếu nhân nhãn căn sinh ra, mà không có sắc có không, thì không thể phân biệt, dầu cho có cái thức của ông thì đem ra dùng về việc gì? Cái thấy của ông, ngoài những sắc xanh, vàng, trắng, đỏ thì không thể biểu hiện được; vậy do đâu mà lập thành giới?</p>
    <p>Nếu nhân sắc trần sinh ra, thì khi chỉ có hư không, không có sắc, lẽ ra cái thức của ông phải diệt, làm sao còn biết được là hư không? Nếu khi sắc tướng biến đổi thành hư không, ông cũng biết rằng sắc tướng biến đổi, mà cái thức của ông thì không biến đổi; thế thì, do đâu mà lập sắc trần làm giới? Nếu theo sắc trần mà biến đổi, thì tự nhiên sắc trần không thành giới được. Nếu không biến đổi thì là thường hằng, cái thức đã do sắc trần sinh ra, lẽ ra không thể biết hư không ở đâu!</p>
    <p>Nếu gồm hai thứ nhãn căn và sắc trần chung cùng sinh ra; vậy, như hợp lại thì ở giữa phải ly, còn như ly ra, thì hai bên lại hợp, thể tính xen lộn, làm sao thành được giới?</p>
    <p>Vậy nên biết rằng nhãn căn sắc trần làm duyên, sinh ra giới nhãn thức, cả ba chỗ đều không, và ba giới nhãn căn, sắc trần và nhãn thức, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 2- Thu nhĩ, thanh và nhĩ thức giới.</em></p>
    <p>“A Nan, lại như ông bày tỏ: Nhĩ căn và thanh trần làm duyên, sinh ra nhĩ thức. Thức đó nhân nhĩ căn sinh ra, lấy nhĩ căn làm giới, hay nhân thanh trần sinh ra, lấy thanh trần làm giới?</p>
    <p>A Nan, nếu nhân nhĩ căn sinh ra, mà không có hai tướng động, tĩnh hiện tiền, thì cái biết của nhĩ căn cũng không thành; mà đã không biết gì, thì cái biết còn không thành, huống nữa cái thức phân biệt còn có tình trạng gì.</p>
    <p>Nếu nhân lỗ tai nghe thì đã không động, tĩnh, cái nghe cũng không thành; làm sao lấy hình sắc lỗ tai đối với xúc trần, mà gọi được là giới nhĩ thức; và cái giới nhĩ thức như thế, do đâu mà lập ra.</p>
    <p>Nếu nhân thanh trần mà sinh, thì cái nhĩ thức nhân thanh trần mà có, không có dính líu gì đến cái nghe; mà đã không nghe, thì cũng không biết các tướng thanh trần ở đâu. Lại nói nhĩ thức do thanh trần sinh ra, dầu cho rằng thanh trần, nhân cái nghe mà có tướng, thì cái nghe, lẽ phải nghe được nhĩ thức. Nếu không nghe được nhĩ thức thì thanh trần không phải là giới của nhĩ thức. Nếu nghe được, thì nhĩ thức cũng đồng như thanh trần, và nhĩ thức đã bị nghe, thì lấy cái gì biết được rằng đã nghe cái thức? Còn nếu cái thức không biết, thì cũng như cỏ như cây.</p>
    <p>Lại không lẽ thanh trần và cái nghe xen lộn, thành ra giới ở giữa? Giới ở giữa đã không có, thì các tướng nội căn, ngoại trần, do đâu mà thành lập được.</p>
    <p>Vậy, nên biết rằng nhĩ căn, thanh trần làm duyên, sinh ra giới nhĩ thức cả ba chỗ đều không và ba giới nhĩ căn, thanh trần và nhĩ thức, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 3: Thu tỷ, hương và tỷ thức giới.</em></p>
    <p>“A Nan, lại như ông bày tỏ: Tỷ căn và hương trần làm duyên, sinh ra tỷ thức. Thức đó lại nhân tỷ căn sinh ra, lấy tỷ căn làm giới, hay nhân hương trần sinh ra, lấy hương trần làm giới?</p>
    <p>A Nan, nếu nhân tỷ căn sinh ra, thì trong tâm ông lấy cái gì làm tỷ căn? Ông lấy cái hình tướng mũi thịt như hai móng tay, hay lấy cái tính ngửi biết lay động làm tỷ căn?</p>
    <p>Nếu lấy cái hình tướng mũi thịt, thì chất thịt là thân căn và cái biết của thân căn là cái biết cảm xúc. Đã gọi là thân căn thì không phải là tỷ căn, đã gọi rằng cảm xúc, thì đó là xúc trần đối với thân căn. Vậy, còn không có gì đáng gọi là tỷ căn, do đâu mà lập thành giới?</p>
    <p>Nếu lấy cái ngửi biết làm tỷ căn, thì trong tâm ông lấy cái gì làm cái có ngửi biết? Nếu lấy lỗ mũi thịt, thì cái biết của chất thịt là xúc trần, chứ không phải như tỷ căn; nếu lấy cái hư không làm cái có ngửi biết, thì hư không tự biết, còn xác thịt thì lẽ ra không biết, như thế, thì lẽ ra hư không là ông; thân của ông mà không có biết, thì ông A Nan hiện nay lẽ cũng không còn đâu nữa.</p>
    <p>Nếu lấy cái hương làm cái có ngửi biết, thì cái biết thuộc về hương trần, nào dính gì đến ông?</p>
    <p>Nếu các mùi thơm, thối sinh ra do tỷ căn của ông, thì hai mùi thơm, thối kia không sinh ra do cây y lan và cây chiên đàn; hai vật đó không tới, ông tự ngửi lỗ mũi là thơm hay là thối; thối thì không phải thơm, thơm thì không phải thối; nếu cả hai mùi thơm, thối đều ngửi được cả, thì một người ông phải có hai tỷ căn và đứng trước tôi hỏi đạo phải có hai ông A Nan, thì ông nào mới là tự thể của ông. Còn nếu tỷ căn là một, thì thơm, thối không hai, thối đã thành thơm, thơm đã thành thối, hai tính đó đã không có, thì lấy gì lập được thành giới?</p>
    <p>Lại nếu nhân hương trần mà có, thì tỷ thức đã nhân hương trần mà có, cũng như nhân con mắt có thấy, không thể thấy được con mắt; tỷ thức nhân hương trần mà có, lẽ ra không biết được hương trần. Nếu biết được hương trần, thì không phải do hương trần sinh ra, nếu không biết được hương trần, thì không phải là tỷ thức.</p>
    <p>Hương trần mà không ngửi biết là có, thì cái giới hương trần không thành; tỷ thức mà không biết hương trần, thì cái giới của nó, không phải do hương trần mà lập. Đã không có cái thức trung gian, thì nội căn, ngoại trần cũng không thành và tất cả những điều ngửi biết kia rốt ráo đều luống dối.</p>
    <p>Vậy, nên biết rằng tỷ căn, hương trần làm duyên, sinh ra tỷ thức, cả ba chỗ đều không và ba giới tỷ căn, hương trần và tỷ thức, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 4 - Thu thiệt, vị và thiệt thức giới.</em></p>
    <p>“A Nan, lại như ông bày tỏ: Thiệt căn và vị trần làm duyên, sinh ra thiệt thức. Thức đó lại nhân thiệt căn sinh ra, lấy thiệt căn làm giới, hay nhân vị trần sinh ra, lấy vị trần làm giới?</p>
    <p>A Nan, nếu nhân thiệt căn sinh ra, thì như trong thế gian, những loại mía ngọt, mơ chua, hoàng liên đắng, muối mặn, tế tân, gừng, quế cay, đều không có vị, ông tự nếm cái lưỡi là ngọt hay là đắng. Nếu cái lưỡi là đắng, thì lấy cái gì mà nếm cái lưỡi; cái lưỡi đã không thể tự nếm được, thì lấy gì mà có hay biết; còn nếu cái lưỡi không đắng, thì tự nhiên vị trần không sinh ra, làm sao mà lập được thành giới?</p>
    <p>Nếu nhân vị trần sinh ra; vậy thiệt thức đã là vị rồi, thì cũng đồng như thiệt căn, không thể tự nếm được, làm sao còn biết được là có vị hay không có vị? Lại tất cả các vị không phải do một vật sinh ra. Các vị đã do nhiều vật sinh ra, thì cái thiệt thức do vị trần sinh ra, cũng phải có nhiều tự thể. Nếu tự thể của thiệt thức là một và tự thể đó thật do vị trần sinh ra, thì các vị mặn, nhạt, chua, cay và nhiều vị khác nhau, do các thứ đó hòa hợp cùng sinh ra, đều chỉ là một vị, lẽ ra không có phân biệt; mà đã không có phân biệt, thì không thể gọi là thức, làm sao còn gọi là giới thiệt thức? Không lẽ hư không lại sinh được cái thức của ông?</p>
    <p>Nếu thiệt căn, vị trần, hòa hợp mà sinh ra cái thức ở giữa, vốn không tự tính, làm sao mà lập được thành giới?</p>
    <p>Vậy, nên biết rằng thiệt căn, vị trần làm duyên, sinh ra thiệt thức, cả ba chỗ đều không, và ba giới thiệt căn, vị trần và thiệt thức, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 5- Thu thân, xúc và thân thức giới.</em></p>
    <p>“A Nan, lại như ông bày tỏ: Thân căn và xúc trần làm duyên, sinh ra thân thức. Thức đó lại là nhân thân căn sinh ra, lấy thân căn làm giới, hay nhân xúc trần sinh ra, lấy xúc trần làm giới?</p>
    <p>A Nan, nếu nhân thân căn sinh ra, không có cái duyên của hai cảm xúc hợp và ly, thì thân căn còn biết gì. Nếu nhân xúc trần sinh ra mà không có thân căn của ông, thì có ai không có thân căn mà biết hợp, biết ly được.</p>
    <p>A Nan, vật thì không biết cảm xúc, thân căn có biết, mới có cảm xúc; tức nơi cảm xúc mà biết có thân căn, tức nơi thân căn mà biết có cảm xúc; nhưng đã tức là cảm xúc, thì không phải thân căn, mà đã tức là thân căn, thì không phải cảm xúc; cả hai tướng thân căn và xúc trần, vốn không có xứ sở. Nếu xúc trần hợp một với thân căn, thì tức là tự thể của thân căn rồi; còn nếu rời hẳn với thân căn, thì thành không có gì, như các tướng hư không.</p>
    <p>Nội căn, ngoại trần đã không thành, thì làm sao lập được cái thức ở giữa; cái thức ở giữa đã không lập được, thì nội căn, ngoại trần, bản tính cũng rỗng không và cái thức của ông do đâu mà lập được thành giới.</p>
    <p>Vậy, nên biết rằng thân căn, xúc trần làm duyên, sinh ra thân thức, cả ba chỗ đều không, và ba giới thân căn, xúc trần và thân thức, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 6- Thu ý, pháp và ý thức giới.</em></p>
    <p>“A Nan, lại như ông bày tỏ: Ý căn và pháp trần làm duyên, sinh ra ý thức. Thức đó lại là nhân ý căn sinh ra, lấy ý căn làm giới, hay nhân pháp trần sinh ra, lấy pháp trần làm giới?</p>
    <p>A Nan, nếu nhân ý căn sinh ra, thì trong ý ông, chắc phải có chỗ nghĩ ngợi mới phát minh được cái ý của ông; nếu không có các pháp trần, thì ý căn không thể sinh ra được. Rời các pháp trần, ý căn còn không có hình tướng, thì đem ý thức ra mà dùng vào việc gì?</p>
    <p>Lại các thức tâm của ông với các thứ nghĩ ngợi, các sự rõ biết là đồng nhau hay khác nhau. Nếu đồng với ý căn, thì tức là ý căn rồi, làm sao lại do ý căn sinh ra? Nếu khác, mà không đồng với ý căn, thì lẽ ra không còn biết gì. Nếu không biết gì, thì làm sao lại do ý căn sinh ra; còn nếu có biết, thì làm sao lại chia ra ý thức và ý căn? Chỉ hai tính đồng nhau, khác nhau còn không thành, làm sao lập được thành giới?</p>
    <p>Nếu nhân pháp trần sinh ra, thì các pháp trong thế gian, không ngoài năm trần. Ông hãy xét các pháp sắc, thanh, hương, vị, xúc, có tướng rõ ràng đối với năm căn, đều không thuộc về phần thu nạp của ý căn. Nếu ý thức của ông quyết định nương nơi pháp trần mà sinh ra, thì ông hãy xét từng pháp, từng pháp, hình trạng thế nào. Nếu rời hẳn các tướng sắc, không, động, tĩnh, thông, bịt, hợp, ly, sinh, diệt, thì rốt ráo không thành một pháp nào cả. Lại, sinh cũng là các pháp như sắc, như không sinh ra, diệt cũng như các pháp như sắc, như không diệt mất. Các nguyên nhân đã không thành, thì cái thức do nó sinh ra còn có hình tướng gì; hình tướng còn không có, làm sao mà lập được thành giới? Vậy, nên biết rằng ý căn, pháp trần làm duyên, sinh ra ý thức, cả ba chỗ đều không, và ba giới ý căn, pháp trần và ý thức, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><strong>Chi 1- Thu nhãn, sắc và nhãn thức giới.</strong></p>
      <p><em>Giới là giới biệt, nghĩa như tiếng giới của giới Phật giáo chúng ta; do 6 căn, 6 trần và 6 thức có tính riêng khác nhau, thành ra giới biệt giữa cái này và cái khác nên gọi là 18 giới.</em></p>
      <p><em>Đoạn này, phá cái riêng biệt giữa 6 căn, 6 trần và 6 thức, để đem về tính Như Lai Tạng. Vì hai đoạn trước đã nghiên cứu về 6 căn và 6 trần, nên đoạn này chú ý đặc biệt đến 6 thức.</em></p>
      <p><em>Theo đạo lý của Tiểu thừa, thì nhãn căn với sắc trần làm duyên, sinh ra nhãn thức. Vậy nên xét nhãn thức ấy, nhân nhãn căn sinh ra và cùng một giới với nhãn căn; hay nhân sắc trần sinh ra và cùng một giới với sắc trần.</em></p>
      <p><em>Sự thật, thì nhãn thức không thể do một mình nhãn căn hay một mình sắc trần mà sinh ra được. Nhãn căn và sắc trần đối đãi với nhau mà phát hiện, do có nhãn căn mới thấy có sắc trần, do có sắc trần mới biết có nhãn căn; ngoài sắc trần ra, nhãn căn không có tự tính, ngoài nhãn căn ra, thì không còn biết thế nào là sắc trần nữa; do đó, nên một mình nhãn căn hay một mình sắc trần không thể sinh ra nhãn thức.</em></p>
      <p><em>Nếu cả hai thứ nhãn căn và sắc trần chung nhau lại mà sinh ra nhãn thức, thì nhãn căn có biết, sắc trần không biết, cái nhãn thức sinh ra ở giữa sẽ như thế nào?</em></p>
      <p><em>Đứng về phương diện căn, trần mà nói, nếu căn, trần hợp lại mà sinh ra nhãn thức, thì đã có cái nhãn thức ở giữa, nhãn căn và sắc trần tất phải rời nhau. Còn nếu nhãn căn và sắc trần rời nhau mà sinh ra nhãn thức, thì căn và trần đối đãi với nhau mà có, luôn luôn phải kết hợp với nhau; nếu căn và trần rời nhau, thì bản thân căn trần đã không có rồi, làm sao sinh ra được thức.</em></p>
      <p><em>Đứng về cái thức chặng giữa mà nói, thì khi nhãn căn và sắc trần hợp lại, sinh ra nhãn thức, cái nhãn thức ấy phải chia làm hai phần, một phần biết, một phần không biết; mà đã chia làm hai phần, thì phần biết theo với căn, phần không biết theo với trần, còn biết lấy gì làm cái nhãn thức.</em></p>
      <p><em>Đứng về phương diện thể tính mà nói, thì cái biết và cái không biết trái ngược lẫn nhau: hễ không phải không biết, tức là có biết, hễ không phải có biết, tức là không biết. Nếu cái nhãn thức không phải không biết và cũng không phải có biết, thì không có thể tính gì cả; còn nếu như cái nhãn thức cũng có biết, cũng không biết, thì thể tính xen lộn, tâm không thành tâm, cảnh không thành cảnh, làm sao mà lập được thành giới.</em></p>
      <p><em>Theo hiểu biết hiện nay, có những ngôi sao cách quả đất rất xa. Phỏng sử có một ngôi sao cách quả đất 5.000 năm ánh sáng, khi ánh sáng của ngôi sao ấy đến con mắt chúng ta, thì ngôi sao đó đi xa lâu rồi, nhưng con mắt ta, lại thấy ngôi sao ở chỗ 5.000 năm về trước. Nếu nói ngôi sao sinh ra cái nhãn thức nhận biết ngôi sao, thì ngôi sao đó đi xa lắm rồi, làm sao còn sinh ra được. Còn như nói cái thấy sinh ra nhãn thức, thì cái thấy như vậy rất sai lầm và cái nhãn thức do cái thấy ấy sinh ra đã không nhận biết được hiện vật, thì cũng không thể gọi là nhãn thức được.</em></p>
      <p><em>Vậy, nên biết rằng cái nhãn căn thấy được, cái sắc trần bị thấy và cái nhãn thức nhận biết các điều đã thấy, đều là duyên khởi như huyễn, không có tự tính và vốn là tính chân như nhiệm mầu của Như Lai Tạng.</em></p>
      <p><strong>Chi 2.- Thu nhĩ, thanh và nhĩ thức giới.</strong></p>
      <p><em>Về nhĩ thức cũng vậy, nhĩ thức không thể do nhĩ căn sinh ra, không thể do thanh trần sinh ra và cũng không thể do cả nhĩ căn và thanh trần hợp lại mà sinh ra.</em></p>
      <p><em>Nhĩ căn, ngoài thanh trần, không có tự tính; thanh trần, ngoài nhĩ căn, cũng không thành cái gì. Nhĩ căn và thanh trần chỉ đối đãi với nhau mà có, chớ không thật có, thì do đâu mà lập được cái nhĩ thức ở giữa, nhận biết tiếng này, tiếng khác.</em></p>
      <p><em>Xét như vậy, thì biết nhĩ căn, thanh trần và nhĩ thức đều là duyên khởi như huyễn, không có tự tính và vốn là tính chân như nhiệm mầu của Như Lai Tạng.</em></p>
      <p><strong>Chi 3- Thu tỷ, hương và tỷ thức giới.</strong></p>
      <p><em>Lại theo đạo lý Tiểu thừa, tỷ căn, hương trần làm duyên, sinh ra tỷ thức nhận biết các mùi thơm, thối.</em></p>
      <p><em>Tỷ thức ấy không thể nhân cái mũi thịt, là phù trần căn sinh ra, vì nếu chất thịt biết thơm, thối, thì làm sao ở các nơi khác, chất thịt lại không biết thơm, thối.</em></p>
      <p><em>Còn nếu tỷ thức do cái ngửi biết mà sinh, thì trong cái mũi, cái gì là cái ngửi biết được? Hoặc chất thịt ngửi biết được hay chỗ rỗng trống ngửi biết được? Nếu chất thịt ngửi biết được, thì tất phải có cái gì đụng chạm vào thịt mới có ngửi biết, nhưng nếu có cái gì đụng chạm vào thịt, thì thịt chỉ biết đụng chạm, sao lại biết được hương trần?</em></p>
      <p><em>Lại khi lỗ mũi bị nghẹt, không thông, sao lại không biết được hương. Nếu cái rỗng trống biết ngửi, thì cái rỗng trống trong lỗ mũi với cái hư không ở ngoài nào có khác gì nhau. Và như thế, thì hư không tự biết, nào dính dáng gì với cái thân của người.</em></p>
      <p><em>Tỷ thức cũng không thể do hương trần sinh ra; vì ngoài tỷ căn không có hương trần; hương trần đã không có, do đâu mà sinh ra được thức. Tỷ căn và hương trần đối đãi với nhau mà thành, không phải thật có, làm sao sinh được cái thức ở giữa. Vậy, nên biết rằng tỷ căn, hương trần và tỷ thức đều duyên khởi như huyễn, không có tự tính, và vốn là tính chân như nhiệm mầu của Như Lai tạng.</em></p>
      <p><strong>Chi 4- Thu thiệt, vị và thiệt thức giới.</strong></p>
      <p><em>Về ba giới thiệt căn, vị trần và thiệt thức, thì thiệt căn và vị trần đối đãi với nhau mà thành, không có tự tính. Thiệt căn có biết, vị trần không biết, thiệt thức sinh ra ở giữa còn có tính cách gì. Vậy, nên biết rằng thiệt căn, vị trần và thiệt thức, vốn là tính chân như nhiệm mầu của Như Lai Tạng.</em></p>
      <p><strong>Chi 5- Thu thân, xúc và thân thức giới.</strong></p>
      <p><em>Lại như nói thân căn và xúc trần làm duyên, sinh ra thân thức. Thân căn là cái biết cảm xúc, xúc trần gồm những cảm xúc: lạnh, nóng, cứng, mềm v.v… Cảm xúc do ngoại vật chạm với thân thể mà có. Ngoại vật là vô tri, tự nhiên không biết thế nào là cảm xúc; do thân căn có biết mới thành có cảm xúc. Biết có cảm xúc tức là thân căn và biết được có thân căn là do cảm xúc. Nhưng cảm xúc lại không phải là thân căn và thân căn lại không phải là cảm xúc. Nếu cảm xúc tức là thân căn, thì làm sao, lại chia có căn, có trần; nếu cảm xúc riêng có ngoài thân căn, thì ngoài thân căn, cảm xúc cũng như hư không, không còn tướng trạng gì nữa.</em></p>
      <p><em>Nội căn và ngoại trần đã không thể thành lập, thì làm sao lại thành lập được cái thân thức ở giữa.</em></p>
      <p><em>Vậy, nên biết rằng thân căn, xúc trần và thân thức, vốn là tính chân như nhiệm mầu của Như Lai Tạng.</em></p>
      <p><strong>Chi 6- Thu ý, pháp và ý thức giới.</strong></p>
      <p><em>Về ba giới ý căn, pháp trần và ý thức thì cũng như vậy. Ngoài ý căn ra, không có pháp trần; ngoài pháp trần ra, không có ý căn; ý căn và pháp trần đã không có tự tính, thì làm sao lại sinh ra được ý thức.</em></p>
      <p><em>Trong đoạn này, về câu “Lại cái tâm thức của ông với các thứ nghĩ ngợi và các sự rõ biết, là đồng nhau hay là khác nhau”, nhiều nhà sớ giải, nương theo pháp tướng, cho rằng các sự rõ biết là 6 thức trước, các thứ nghĩ ngợi là thức thứ bảy, còn hai chữ thức tâm là chỉ về thức thứ tám. Nhưng theo mạch kinh thì giải thích như vậy chưa đúng; một là, vì theo kinh này, Phật gọi thức thứ tám A đà na là Như Lại tạng và đoạn sau, có câu kệ:</em></p>
    </div>
    <blockquote>
      <p><strong>“Thức A đà na rất nhỏ nhiệm,<br />
Tập khí lưu hành như nước dốc,<br />
E lầm là chân hay phi chân,<br />
Nên tôi thường không diễn giảng đến”.</strong></p>
    </blockquote>
    <p><em>tỏ ra rằng Phật chưa muốn chỉ dạy về thức thứ tám; hai là, vì trong đoạn này nói về mười tám giới, trong đó không có thức thứ tám. Vì thế, nên nhận hai chữ tâm thức trong câu đó là ý thức, các thứ nghĩ ngợi là ý căn, còn các sự rõ biết tức là năm thức trước; nhận như thế, phù hợp hơn với các câu kinh sau và cũng phù hợp hơn với mạch kinh.</em></p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-13-thu-muoi-tam-gioi',
  slug: 'bai-13-thu-muoi-tam-gioi',
  title: 'Mục VI · Đoạn V: Thu mười tám giới',
  type: 'article',
  status: 'published',
  order: 3,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'doan-v-thu-muoi-tam-gioi-6-can-6-tran-va-6-thuc', label: 'Đoạn V — Thu mười tám giới (6 căn, 6 trần và 6 thức)' },
      ],
    },
  ],
}

export default lesson
