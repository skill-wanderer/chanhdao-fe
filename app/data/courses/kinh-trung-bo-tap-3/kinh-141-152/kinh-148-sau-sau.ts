import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p class="text-center italic text-text-muted">(Chachakka Sutta)</p>
    <p>Như vầy tôi nghe:</p>
    <p>Một thời Thế Tôn trú ở Savatthi (Xá-vệ), Jetavana (Kỳ-đà Lâm) tại tinh xá ông Anathapindika (Cấp Cô Độc).</p>
    <p>Tại đấy, Thế Tôn gọi các Tỷ-kheo: "Này các Tỷ-kheo".</p>
    <p>-- "Thưa vâng, Bạch Thế Tôn". Các Tỷ-kheo ấy vâng đáp Thế Tôn.</p>
    <p>Thế Tôn nói như sau:</p>
    <p>-- Này các Tỷ-kheo, Ta sẽ giảng pháp cho các Ông, sơ thiện, trung thiện, hậu thiện, có nghĩa, có văn. Ta sẽ nói lên Phạm hạnh hoàn toàn viên mãn, thanh tịnh, tức là sáu sáu. Hãy nghe và suy nghiệm kỹ, Ta sẽ giảng.</p>
    <p>-- Thưa vâng, bạch Thế Tôn.</p>
    <h2 id="tom-luoc">(Tóm lược)</h2>
    <p>Các vị Tỷ-kheo ấy vâng đáp Thế Tôn. Thế Tôn nói như sau:</p>
    <p>-- Sáu nội xứ cần phải được biết. Sáu ngoại xứ cần phải được biết. Sáu thức thân cần phải được biết. Sáu xúc thân cần phải được biết. Sáu thọ thân cần phải được biết. Sáu ái thân cần phải được biết.</p>
    <h2 id="liet-ke">(Liệt kê)</h2>
    <p>Khi được nói đến "Sáu nội xứ cần phải được biết", do duyên gì được nói đến như vậy? Nhãn xứ, nhĩ xứ, tỷ xứ, thiệt xứ, thân xứ, ý xứ. Khi được nói đến "Sáu nội xứ cần phải được biết ", chính do duyên này được nói đến như vậy. Đây là sáu sáu thứ nhất.</p>
    <p>Khi được nói đến "Sáu ngoại xứ cần phải được biết", do duyên gì được nói đến như vậy? Sắc xứ, thanh xứ, hương xứ, vị xứ, xúc xứ, pháp xứ. Khi được nói đến "Sáu ngoại xứ cần phải được biết", chính do duyên này được nói đến như vậy. Đây là sáu sáu thứ hai.</p>
    <p>Khi được nói đến "Sáu thức thân cần phải được biết", do duyên gì được nói đến như vậy? Do duyên mắt và do duyên các sắc, khởi lên nhãn thức. Do duyên tai và do duyên các tiếng, khởi lên nhĩ thức. Do duyên mũi và do duyên các hương, khởi lên tỷ thức. Do duyên lưỡi và do duyên các vị, khởi lên thiệt thức. Do duyên thân và do duyên các xúc, khởi lên thân thức. Do duyên ý và do duyên các pháp, khởi lên ý thức. Khi được nói đến "Sáu thức thân cần phải được biết", chính do duyên này được nói đến như vậy. Đây là sáu sáu thứ ba.</p>
    <p>Khi được nói đến "Sáu xúc thân cần phải được biết", do duyên gì được nói đến như vậy? Do duyên mắt và do duyên các sắc, khởi lên nhãn thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên tai và do duyên các tiếng, khởi lên nhĩ thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên mũi và do duyên các hương khởi lên tỷ thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên lưỡi và do duyên các vị khởi lên thiệt thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên thân và do duyên các xúc khởi lên thân thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên ý và do duyên các pháp khởi lên ý thức. Sự gặp gỡ của ba (pháp này) là xúc. Khi được nói đến "Sáu xúc thân cần phải được biết", chính do duyên này được nói đến như vậy. Đây là sáu sáu thứ tư.</p>
    <p>Khi được nói đến "Sáu thọ thân cần phải được biết", do duyên gì được nói đến như vậy? Do duyên mắt và do duyên các sắc khởi lên nhãn thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên xúc là thọ. Do duyên tai và do duyên các tiếng khởi lên nhĩ thức... Do duyên mũi và do duyên các hương khởi lên tỷ thức... Do duyên lưỡi và do duyên các vị khởi lên thiệt thức... Do duyên thân và do duyên các xúc khởi lên thân thức... Do duyên ý và do duyên các pháp, khởi lên ý thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên xúc là thọ. Khi được nói đến "Sáu thọ thân cần phải được biết", chính do duyên này được nói đến như vậy. Đây là sáu sáu thứ năm.</p>
    <p>Khi được nói đến "Sáu ái thân cần phải được biết", do duyên gì được nói đến như vậy? Do duyên mắt và duyên các sắc khởi lên nhãn thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên xúc là thọ. Do duyên thọ là ái. Do duyên tai và do duyên các tiếng, khởi lên nhĩ thức... Do duyên mũi và do duyên các hương khởi lên tỷ thức... Do duyên lưỡi và do duyên các vị khởi lên thiệt thức... Do duyên thân và do duyên các xúc khởi lên thân thức... Do duyên ý và do duyên các pháp khởi lên ý thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên xúc là thọ. Do duyên thọ là ái. Khi được nói đến "Sáu ái thân cần phải được biết", chính do duyên này được nói đến như vậy. Đây là sáu sáu thứ sáu.</p>
    <h2 id="giang-ve-vo-nga">(Giảng về vô ngã)</h2>
    <p>Nếu ai nói rằng: "Mắt là tự ngã", như vậy là không hợp lý. Sự sanh và sự diệt của mắt đã được thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu ai nói rằng: "Mắt là tự ngã", như vậy không hợp lý. Như vậy, con mắt là vô ngã.</p>
    <p>Nếu ai nói rằng: "Các sắc là tự ngã", như vậy là không hợp lý. Sự sanh và sự diệt của các sắc đã được thấy. Vì rằng sự sanh và sự diệt của các sắc đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu ai nói rằng: "Các sắc là tự ngã", như vậy là không hợp lý. Như vậy, con mắt là vô ngã, các sắc là vô ngã.</p>
    <p>Nếu ai nói rằng: "Nhãn thức là tự ngã", như vậy là không hợp lý. Sự sanh và sự diệt của nhãn thức đã được thấy. Vì rằng sự sanh và sự diệt của nhãn thức đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu ai nói rằng: "Nhãn thức là tự ngã", như vậy là không hợp lý. Như vậy con mắt là vô ngã, các sắc là vô ngã, nhãn thức là vô ngã.</p>
    <p>Nếu có ai nói rằng: "Nhãn xúc là tự ngã, như vậy là không hợp lý. Sự sanh và sự diệt của nhãn xúc đã được thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu ai nói rằng: "Nhãn xúc là tự ngã", như vậy, là không hợp lý. Như vậy con mắt là vô ngã, các sắc là vô ngã, nhãn thức là vô ngã, nhãn xúc là vô ngã.</p>
    <p>Nếu có ai nói rằng: "Thọ là tự ngã", như vậy là không hợp lý. Sự sanh và sự diệt của thọ đã được thấy. Vì rằng sự sanh và sự diệt của thọ đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu ai nói rằng: "Thọ là tự ngã", như vậy là không hợp lý. Như vậy, con mắt là vô ngã, các sắc là vô ngã, nhãn thức là vô ngã, nhãn xúc là vô ngã, thọ là vô ngã.</p>
    <p>Nếu có ai nói rằng: "Ái là tự ngã", như vậy là không hợp lý. Sự sanh và sự diệt của ái đã được thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy nếu ai nói rằng: "Ái là tự ngã", như vậy là không hợp lý. Như vậy con mắt là vô ngã, các sắc là vô ngã, nhãn thức là vô ngã, nhãn xúc là vô ngã, thọ là vô ngã, ái là vô ngã.</p>
    <p>Nếu có ai nói rằng: "Tai là tự ngã"...; nếu có ai nói rằng: ""Mũi là tự ngã"...; nếu có ai nói rằng: "Lưỡi là tự ngã"...; nếu có ai nói rằng: "Thân là tự ngã"...; nếu có ai nói rằng: "Ý là tự ngã", như vậy là không hợp lý. Sự sanh và sự diệt của ý đã được thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy nếu ai nói rằng: "Ý là tự ngã", như vậy là không hợp lý. Như vậy ý là vô ngã.</p>
    <p>Nếu có ai nói rằng: "Các pháp là tự ngã", như vậy, là không hợp lý. Sự sanh và sự diệt của các pháp đã được thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu ai nói rằng: "Các pháp là tự ngã", như vậy là không hợp lý. Như vậy, ý là vô ngã, các pháp là vô ngã. Nếu có ai nói rằng: "Ý thức là tự ngã", như vậy, là không hợp lý. Sự sanh và sự diệt của ý thức đã được thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu ai nói rằng: "Ý thức là tự ngã", như vậy là không hợp lý. Như vậy ý là vô ngã, các pháp là vô ngã, ý thức là vô ngã.</p>
    <p>Nếu có nói rằng: "Ý xúc là tự ngã ", như vậy là không hợp lý. Sự sanh và sự diệt của ý xúc đã được thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu có ai nói rằng: "Ý xúc là tự ngã", như vậy là không hợp lý. Như vậy ý là vô ngã, các pháp là vô ngã, ý thức là vô ngã, ý xúc là vô ngã.</p>
    <p>Nếu có ai nói: "Thọ là tự ngã", như vậy không hợp lý. Sự sanh và sự diệt của thọ đã dược thấy. Vì rằng sự sanh và sự diệt đã được thấy, nên đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy, nếu có ai nói rằng: "Thọ là tự ngã", như vậy là không hợp lý. Như vậy ý là vô ngã, các pháp là vô ngã, ý thức là vô ngã, ý xúc là vô ngã, thọ là vô ngã.</p>
    <p>Nếu có ai nói rằng: "Ái là tự ngã", như vậy là không hợp lý. Vì rằng sự sanh và sự diệt đã được thấy, nên phải đưa đến kết luận: "Tự ngã sanh và diệt ở nơi tôi". Do vậy nếu có ai nói rằng: "Ái là tự ngã", như vậy là không hợp lý. Như vậy ý là vô ngã, các pháp là vô ngã, ý thức là vô ngã, ý xúc là vô ngã, thọ là vô ngã, ái là vô ngã.</p>
    <h2 id="nguon-goc-va-doan-diet-than-kien">(Nguồn gốc và đoạn diệt thân kiến)</h2>
    <p>Này các Tỷ-kheo, nhưng đây là con đường đưa đến sự tập khởi của thân kiến. Ai quán mắt là: "Cái này là của tôi, cái này là tôi, cái này là tự ngã của tôi". Ai quán các sắc... Ai quán nhãn thức... Ai quán nhãn xúc... Ai quán thọ... Ai quán ái... Ai quán tai... Ai quán mũi... Ai quán lưỡi... Ai quán thân... Ai quán ý... Ai quán các pháp... Ai quán ý thức... Ai quán ý xúc... Ai quán ái: "Cái này là của tôi, cái này là tôi, cái này là tự ngã của tôi".</p>
    <p>Nhưng này các Tỷ-kheo, đây là con đường đưa đến sự đoạn diệt của thân kiến. Ai quán mắt: ""Cái này không phải là của tôi, cái này không phải là tôi, cái này không phải là tự ngã của tôi". Ai quán sắc... Ai quán nhãn thức... Ai quán nhãn xúc... Ai quán thọ... Ai quán ái... Ai quán tai... Ai quán mũi... Ai quán lưỡi... Ai quán thân... Ai quán ý... Ai quán các pháp... Ai quán ý thức... Ai quán ý xúc... Ai quán thọ... Ai quán ái: "Cái này không phải của tôi, cái này không phải là tôi, cái này không phải tự ngã của tôi".</p>
    <h2 id="ba-doc-tuy-mien">(Ba độc tùy miên)</h2>
    <p>Này các Tỷ-kheo, do duyên mắt và do duyên các sắc, khởi lên nhãn thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên xúc, khởi lên lạc thọ, khổ thọ hay bất khổ bất lạc thọ. Vị ấy do cảm xúc lạc thọ, mà hoan hỷ, tán thán, trú ở ái trước. Tham tùy miên của vị ấy tùy tăng. Vị ấy do cảm xúc khổ thọ, mà sầu muộn, than van, than khóc, đập ngực, rơi vào bất tỉnh. Sân tùy miên của vị ấy tùy tăng. Vị ấy do cảm xúc bất khổ bất lạc thọ, mà không như thật biết sự tập khởi, sự đoạn diệt, vị ngọt, sự nguy hiểm và sự xuất ly khỏi cảm thọ ấy, vô minh tùy miên của vị ấy tùy tăng. Này các Tỷ-kheo, vị ấy chính do không đoạn tận tham tùy miên đối với lạc thọ, do không tẩy trừ sân tùy miên đối với khổ thọ, do không nhổ lên vô minh tùy miên đối với bất khổ bất lạc thọ, không đoạn tận vô minh, không làm cho minh khởi lên, có thể ngay trong hiện tại là người chấm dứt đau khổ, sự kiện như vậy không xảy ra.</p>
    <p>Này các Tỷ-kheo, do duyên tai và do duyên các tiếng, khởi lên nhĩ thức... Này các Tỷ-kheo, do duyên mũi và do duyên các hương khởi lên tỷ thức... Này các Tỷ-kheo, do duyên lưỡi và do duyên các vị khởi lên thiệt thức... Này các Tỷ-kheo, do duyên thân và do duyên các xúc khởi lên thân thức... Này các Tỷ-kheo, do duyên ý và do duyên các pháp khởi lên ý thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên xúc khởi lên lạc thọ, khổ thọ, hay bất khổ bất lạc thọ. Vị ấy do cảm xúc lạc thọ, mà hoan hỷ, tán thán, trú ở ái trước, tham tùy miên của vị ấy tùy tăng. Vị ấy do cảm xúc khổ thọ mà sầu muốn, than van, than khóc, đập ngực, rơi vào bất tỉnh; sân tùy miên của vị ấy tùy tăng. Vị ấy do cảm xúc bất khổ bất lạc thọ, mà không như thật biết sự tập khởi, sự đoạn diệt, vị ngọt, sự nguy hiểm và sự xuất ly khỏi cảm thọ ấy; vô minh tùy miên của vị ấy tùy tăng. Này các Tỷ-kheo, vị ấy chính do không đoạn tận tham tùy miên đối với lạc thọ, do không tẩy trừ sân tùy miên đối với khổ thọ, do không nhổ lên vô minh tùy miên đối với bất khổ bất lạc thọ, không đoạn tận vô minh, không làm cho minh khởi lên, có thể ngay trong hiện tại là người chấm dứt đau khổ, sự kiện như vậy không xảy ra.</p>
    <h2 id="doan-tan-ba-doc">(Đoạn tận ba độc)</h2>
    <p>Này các Tỷ-kheo do duyên mắt và do duyên các sắc khởi lên nhãn thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên xúc, khởi lên lạc thọ, khổ thọ hay bất khổ bất lạc thọ. Vị ấy cảm xúc lạc thọ, mà không hoan hỷ, tán thán, trú ở ái trước; tham tùy miên của vị ấy không tùy tăng. Vị ấy cảm xúc khổ thọ, mà không sầu muộn, than van, than khóc, đập ngực, rơi vào bất tỉnh; sân tùy miên của vị ấy không tùy tăng. Vị ấy cảm xúc bất khổ bất lạc thọ, mà như thật biết sự tập khởi, sự đoạn diệt, vị ngọt, sự nguy hiểm và sự xuất ly khỏi cảm thọ ấy; vô minh tùy miên của vị ấy không tùy tăng. Này các Tỷ-kheo, vị ấy chính do đoạn tận tham tùy miên đối với lạc thọ, do tẩy trừ sân tùy miên đối với khổ thọ, do nhổ lên vô minh tùy miên đối với bất khổ bất lạc thọ, đoạn tận vô minh, làm cho minh khởi lên, có thể ngay trong hiện tại là người chấm dứt đau khổ, sự kiện như vậy xảy ra.</p>
    <p>Này các Tỷ-kheo, do duyên tai và do duyên các tiếng, khởi lên nhĩ thức... Này các Tỷ-kheo, do duyên mũi và do duyên các hương khởi lên tỷ thức... Này các Tỷ-kheo, do duyên lưỡi và do duyên các vị khởi lên thiệt thức... Này các Tỷ-kheo, do duyên thân và do duyên các xúc khởi lên thân thức... Này các Tỷ-kheo, do duyên ý và do duyên các pháp khởi lên ý thức. Sự gặp gỡ của ba (pháp này) là xúc. Do duyên cảm xúc khởi lên lạc thọ, khổ thọ hay bất khổ bất lạc thọ. Vị ấy cảm xúc lạc thọ mà không hoan hỷ, tán thán, trú ở ái trước; tham tùy miên của vị ấy không tùy tăng. Vị ấy cảm xúc khổ thọ mà không sầu muộn, than van, than khóc, đập ngực, rơi vào bất tỉnh; sân tùy miên của vị ấy không tùy tăng. Vị ấy cảm xúc bất khổ bất lạc thọ mà như thật biết sự tập khởi, sự đoạn diệt, vị ngọt, sự nguy hiểm và sự xuất ly khỏi cảm thọ ấy; vô minh tùy miên của vị ấy không tùy tăng. Này các Tỷ-kheo, vị ấy chính do đoạn tận tham tùy miên đối với lạc thọ, do tẩy trừ sân tùy miên đối với khổ thọ, do nhổ lên vô minh tùy miên đối với bất khổ bất lạc thọ, đoạn tận vô minh, làm cho minh khởi lên, có thể ngay trong hiện tại là người chấm dứt đau khổ, sự kiện như vậy xảy ra.</p>
    <h2 id="giai-thoat">(Giải thoát)</h2>
    <p>Này các Tỷ-kheo, do thấy vậy, vị Đa văn Thánh đệ tử yếm ly mắt, yếm ly các sắc, yếm ly nhãn thức; yếm ly nhãn xúc, yếm ly thọ, yếm ly ái. Vị ấy yếm ly tai, yếm ly các tiếng...; yếm ly mũi, yếm ly các hương...; yếm ly lưỡi, yếm ly các vị...; yếm ly thân, yếm ly các xúc...; yếm ly ý, yếm ly các pháp; yếm ly ý thức, yếm ly ý xúc, yếm ly thọ, yếm ly ái.</p>
    <p>Do yếm ly, vị ấy ly tham. Do ly tham vị ấy giải thoát. Trong sự giải thoát là sự hiểu biết: "Ta đã được giải thoát". Và vị ấy tuệ tri: "Sanh đã tận, Phạm hạnh đã thành, các việc nên làm đã làm, không còn trở lui trạng thái này nữa".</p>
    <p>Thế Tôn thuyết giảng như vậy. Các Tỷ-kheo ấy hoan hỷ tín thọ lời Thế Tôn dạy. Trong khi sự thuyết giảng này được nói lên, tâm của sáu mươi Tỷ-kheo ấy được giải thoát khỏi các lậu hoặc không có chấp thủ.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-trung-bo-tap-3-kinh-148-sau-sau',
  slug: 'kinh-148-sau-sau',
  title: '148. Kinh Sáu Sáu',
  type: 'article',
  status: 'published',
  order: 8,
  createdAt: '2026-12-21',
  updatedAt: '2026-12-21',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'tom-luoc', label: '(Tóm lược)' },
        { id: 'liet-ke', label: '(Liệt kê)' },
        { id: 'giang-ve-vo-nga', label: '(Giảng về vô ngã)' },
        { id: 'nguon-goc-va-doan-diet-than-kien', label: '(Nguồn gốc và đoạn diệt thân kiến)' },
        { id: 'ba-doc-tuy-mien', label: '(Ba độc tùy miên)' },
        { id: 'doan-tan-ba-doc', label: '(Đoạn tận ba độc)' },
        { id: 'giai-thoat', label: '(Giải thoát)' },
      ],
    },
  ],
}

export default lesson
