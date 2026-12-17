import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-v-tuyen-noi-tam-chu-rong-khai-thi-nhung-loi-ich">Mục V: Tuyên nói tâm chú, rộng khai thị những lợi ích</h2>
    <h3 id="doan-i-phong-hao-quang-khap-thi-hien">Đoạn I — Phóng hào quang, khắp thị hiện</h3>
    <p>Ông A Nan đảnh lễ chân Phật mà bạch Phật rằng: “Từ khi xuất gia, tôi ỷ lại nơi lòng thương yêu của Phật; vì cầu tuệ đa văn, chưa chứng quả vô vi, nên bị tà thuật Phạm Thiên kia bắt buộc; tâm tuy rõ ràng, nhưng sức không tự do, nhờ gặp Ngài Văn Thù, khiến cho tôi được giải thoát. Tuy tôi thầm nhờ sức của thần chú Phật đỉnh Như Lai, nhưng chính mình còn chưa được nghe chú ấy, xin nguyện đức Đại từ tuyên nói lại cho, thương xót cứu giúp các hàng tu hành trong Hội nầy và những người đời sau, còn trong luân hồi, được nhờ mật âm của Phật, mà thân ý được giải thoát”. Lúc bấy giờ, tất cả đại chúng trong Hội thảy đều làm lễ, chờ nghe những câu chú bí mật của Như Lai.</p>
    <p>Lúc đó, đức Thế Tôn, từ nơi nhục kế phóng ra trăm thứ hào quang báu, trong hào quang hiện ra hoa sen báu ngàn cánh, có hóa thân Như Lai ngồi trong hoa sen, trên đỉnh phóng ra mười đạo hào quang bách bảo; trong mỗi mỗi đạo hào quang, đều hiện ra những vị Kim Cương Mật Tích, số lượng bằng mười số cát sông Hằng, xách núi, cầm xử, khắp cõi hư không. Đại chúng ngửa lên xem, vừa yêu vừa sợ, cầu Phật thương xót che chở, một tâm nghe đức Phóng Quang Như Lai, nơi Vô kiến đỉnh tướng của Phật, tuyên nói thần chú:</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan, tuy được thần chú gia bị, nhưng chính mình chưa được nghe; nên xin Phật từ bi trùng tuyên lại thần chú. Phật không tự mình tuyên chú, lại để cho vị Hóa Phật trên đỉnh tuyên chú, là cốt chỉ dạy tất cả thần thông biến hóa đều thuộc về diệu dụng, nhưng bản thể vẫn không hề lay động.</em></p>
    </div>
    <h3 id="doan-ii-tuyen-doc-than-chu-phat-dinh-thu-lang-nghiem">Đoạn II — Tuyên đọc thần chú Phật Đỉnh Thủ Lăng Nghiêm</h3>
    <p><strong>1- Na mô tác đát tha tô già đa gia a la ha đế tam diểu tam bồ đà tả.</strong></p>
    <p><strong>2- Tát đát tha Phật đà câu chi sắt ni sam.</strong></p>
    <p><strong>3- Na mô tát bà bột đà bột địa tát đá bệ tệ.</strong></p>
    <p><strong>4- Na mô tát đa nẫm tam diểu tam bồ đà câu chi nẫm.</strong></p>
    <p><strong>5- Sa xá ra bà ca tăng già nẫm.</strong></p>
    <p><strong>6- Na mô lô kê a la hán đá nẫm.</strong></p>
    <p><strong>7- Na mô tô lô đa ba na nẫm.</strong></p>
    <p><strong>8- Na mô sa yết rị đà già di nẫm.</strong></p>
    <p><strong>9- Na mô lô kê tam diểu già đá nẫm.</strong></p>
    <p><strong>10- Tam diểu già ba ra để ba đa na nẫm.</strong></p>
    <p><strong>11- Na mô đề bà ly sắt xiển.</strong></p>
    <p><strong>12- Na mô tất đà gia tỳ địa gia đà ra ly sắt xiển.</strong></p>
    <p><strong>13- Xá ba nô yết ra ha sa ha sa ra ma tha nẫm.</strong></p>
    <p><strong>14- Na mô bạt ra ha ma nê.</strong></p>
    <p><strong>15- Na mô nhân đà ra gia.</strong></p>
    <p><strong>16- Na mô bà già bà đế.</strong></p>
    <p><strong>17- Rô đà ra gia.</strong></p>
    <p><strong>18- Ô ma bát đế.</strong></p>
    <p><strong>19- Sa hê dạ gia.</strong></p>
    <p><strong>20- Na mô bà già bà đế</strong></p>
    <p><strong>21- Na ra dã noa gia.</strong></p>
    <p><strong>22- Bàn giá ma ha tam mộ đà ra.</strong></p>
    <p><strong>23- Na mô tất yết rị đa gia.</strong></p>
    <p><strong>24- Na mô bà già bà đế.</strong></p>
    <p><strong>25- Ma ha ca ra gia.</strong></p>
    <p><strong>26- Địa rị bát lạt na già ra.</strong></p>
    <p><strong>27- Tỳ đà ra ba noa ca ra gia.</strong></p>
    <p><strong>28- A địa mục đế.</strong></p>
    <p><strong>29- Thi ma xá na nê bà tất nê.</strong></p>
    <p><strong>30- Ma đát rị già noa.</strong></p>
    <p><strong>31- Na mô tất yết rị đa gia.</strong></p>
    <p><strong>32- Na mô bà già bà đế.</strong></p>
    <p><strong>33- Đa tha già đá câu ra gia.</strong></p>
    <p><strong>34- Na mô bát đầu ma câu ra gia.</strong></p>
    <p><strong>35- Na mô bạt xà la câu ra gia.</strong></p>
    <p><strong>36- Na mô ma ni câu ra gia.</strong></p>
    <p><strong>37- Na mô già xà câu ra gia.</strong></p>
    <p><strong>38- Na mô bà già bà đế.</strong></p>
    <p><strong>39- Đế rị trà thâu ra tây na.</strong></p>
    <p><strong>40- Ba ra ha ra noa ra xà gia.</strong></p>
    <p><strong>41- Đá tha già đa gia.</strong></p>
    <p><strong>42- Na mô bà già bà đế.</strong></p>
    <p><strong>43- Na mô a di đa bà gia.</strong></p>
    <p><strong>44- Đá tha già đa gia.</strong></p>
    <p><strong>45- A ra ha đế.</strong></p>
    <p><strong>46- Tam diểu tam bồ đà gia.</strong></p>
    <p><strong>47- Na mô bà già bà đế.</strong></p>
    <p><strong>48- A sô bệ gia.</strong></p>
    <p><strong>49- Đá tha già đa gia.</strong></p>
    <p><strong>50- A ra ha đế.</strong></p>
    <p><strong>51- Tam diểu tam bồ đà gia.</strong></p>
    <p><strong>52- Na mô bà già bà đế.</strong></p>
    <p><strong>53- Bệ sa xà gia câu rô phệ trụ rị gia.</strong></p>
    <p><strong>54- Bát ra bà ra xà gia.</strong></p>
    <p><strong>55- Đá tha già đa gia.</strong></p>
    <p><strong>56- Na mô bà già bà đế.</strong></p>
    <p><strong>57- Tam bổ sư bí đa.</strong></p>
    <p><strong>58- Tát lân nại ra lạt xà gia.</strong></p>
    <p><strong>59- Đá tha già đa gia.</strong></p>
    <p><strong>60- A ra ha đế.</strong></p>
    <p><strong>61- Tam diểu tam bồ đà gia.</strong></p>
    <p><strong>62- Na mô bà già bà đế.</strong></p>
    <p><strong>63- Xá kê dã mẫu na duệ.</strong></p>
    <p><strong>64- Đá tha già đa gia.</strong></p>
    <p><strong>65- A ra ha đế.</strong></p>
    <p><strong>66- Tam diểu tam bồ đà gia.</strong></p>
    <p><strong>67- Na mô bà già bà đế.</strong></p>
    <p><strong>68- Lạt đát na kê đô ra xà gia.</strong></p>
    <p><strong>69- Đá tha già đa gia.</strong></p>
    <p><strong>70- A ra ha đế.</strong></p>
    <p><strong>71- Tam diểu tam bồ đà gia.</strong></p>
    <p><strong>72- Đế biều na mô tát yết rị đa.</strong></p>
    <p><strong>73- Ế đàm bà già bà đa.</strong></p>
    <p><strong>74- Tát đát tha già đô sắt ni sam.</strong></p>
    <p><strong>75- Tát đát đa bát đát lam.</strong></p>
    <p><strong>76- Na mô a bà ra thị đam.</strong></p>
    <p><strong>77- Bát ra đế dương kỳ ra.</strong></p>
    <p><strong>78- Tát ra bà bộ đa yết ra ha.</strong></p>
    <p><strong>79- Ni yết ra ha yết ca ra ha ni.</strong></p>
    <p><strong>80- Bạt ra bí địa gia sất đà nễ.</strong></p>
    <p><strong>81- A ca ra mật rị trụ.</strong></p>
    <p><strong>82- Bát rị đát ra gia nãnh yết rị.</strong></p>
    <p><strong>83- Tát ra bà bàn đà na mục xoa ni.</strong></p>
    <p><strong>84- Tát ra bà đột sắt tra.</strong></p>
    <p><strong>85- Đột tất phạp bát na nễ phạt ra ni.</strong></p>
    <p><strong>86- Giả đô ra thất đế nẫm.</strong></p>
    <p><strong>87- Yết ra ha sa ha tát ra nhã xà.</strong></p>
    <p><strong>88- Tỳ đa băng sa na yết rị.</strong></p>
    <p><strong>89- A sắt cha băng xa đế nẫm.</strong></p>
    <p><strong>90- Na xoa sát đát ra nhã xà.</strong></p>
    <p><strong>91- Ba ra tát đà na yết rị.</strong></p>
    <p><strong>92- A sắt cha nẫm.</strong></p>
    <p><strong>93- Ma ha yết ra ha nhã xà.</strong></p>
    <p><strong>94- Tỳ đa băng tát na yết rị.</strong></p>
    <p><strong>95- Tát bà xá đô rô nễ bà ra nhã xà.</strong></p>
    <p><strong>96- Hô lam đột tất phạp nan giá na xá ni.</strong></p>
    <p><strong>97- Bí sa xá tất đát ra.</strong></p>
    <p><strong>98- A cát ni ô đà ca ra nhã xà.</strong></p>
    <p><strong>99- A bát ra thị đa cụ ra.</strong></p>
    <p><strong>100- Ma ha bát ra chiến trì.</strong></p>
    <p><strong>101- Ma ha điệp đa.</strong></p>
    <p><strong>102- Ma ha đế xà.</strong></p>
    <p><strong>103- Ma ha thuế đa xà bà ra.</strong></p>
    <p><strong>104- Ma ha bạt ra bàn đà ra bà tất nễ.</strong></p>
    <p><strong>105- A rị gia đa ra.</strong></p>
    <p><strong>106- Tỳ rị câu chi.</strong></p>
    <p><strong>107- Thệ bà tỳ xà gia.</strong></p>
    <p><strong>108- Bạt xà ra ma lễ để.</strong></p>
    <p><strong>109- Tỳ xá rô đa.</strong></p>
    <p><strong>110- Bột đằng võng ca.</strong></p>
    <p><strong>111- Bạt xà ra chế hát na a giá.</strong></p>
    <p><strong>112- Ma ra chế bà bát ra chất đa.</strong></p>
    <p><strong>113- Bạt xà ra thiện trì.</strong></p>
    <p><strong>114- Tỳ xá ra giá.</strong></p>
    <p><strong>115- Phiến đa xá bệ đề bà bổ thị đa.</strong></p>
    <p><strong>116- Tô ma rô ba.</strong></p>
    <p><strong>117- Ma ha thuế đa.</strong></p>
    <p><strong>118- A ri gia đa ra.</strong></p>
    <p><strong>119- Ma ha bà ra a bát ra.</strong></p>
    <p><strong>120- Bạt xà ra thương yết ra chế bà.</strong></p>
    <p><strong>121- Bạt xà ra câu ma rị.</strong></p>
    <p><strong>122- Câu lam đà rị.</strong></p>
    <p><strong>123- Bạt xà ra hát tát đa giá.</strong></p>
    <p><strong>124- Tỳ địa gia kiền giá na ma rị ca.</strong></p>
    <p><strong>125- Hốt tô mẫu bà yết ra đá na.</strong></p>
    <p><strong>126- Bệ rô giá na câu rị gia.</strong></p>
    <p><strong>127- Dạ ra thỏ sắt ni sam.</strong></p>
    <p><strong>128- Tỳ chiết lam bà ma ni giá.</strong></p>
    <p><strong>129- Bạt xà ra ca na ca ba ra già.</strong></p>
    <p><strong>130- Rô xà na bạt xà ra đốn trĩ giá.</strong></p>
    <p><strong>131- Thế đa giá ca ma ra.</strong></p>
    <p><strong>132- Sát xa thi ba ra bà.</strong></p>
    <p><strong>133- Ế đế di đế.</strong></p>
    <p><strong>134- Mẫu đà ra yết noa.</strong></p>
    <p><strong>135- Sa bệ ra sám.</strong></p>
    <p><strong>136- Quật phạm đô.</strong></p>
    <p><strong>137- Ấn thỏ na mạ mạ tả.</strong></p>
    <p><strong>138- Ô huân.</strong></p>
    <p><strong>139- Rị sắt yết noa.</strong></p>
    <p><strong>140- Bát lạt xá tất đa.</strong></p>
    <p><strong>141- Tát đát tha già đô sắt ni sam.</strong></p>
    <p><strong>142- Hổ huân.</strong></p>
    <p><strong>143- Đô rô úng.</strong></p>
    <p><strong>144- Chiêm bà na.</strong></p>
    <p><strong>145- Hổ huân.</strong></p>
    <p><strong>146- Đô rô úng.</strong></p>
    <p><strong>147- Tất đam bà na.</strong></p>
    <p><strong>148- Hổ huân.</strong></p>
    <p><strong>149- Đô rô úng.</strong></p>
    <p><strong>150- Ba ra sắt địa gia tam bát xoa noa yết ra.</strong></p>
    <p>151-Hổ huân.</p>
    <p><strong>152- Đô rô úng.</strong></p>
    <p><strong>153- Tát bà dược xoa hát ra sát sa.</strong></p>
    <p><strong>154- Yết ra ha nhã xà</strong></p>
    <p><strong>155- Tỳ đằng băng tát na yết ra.</strong></p>
    <p><strong>156- Hổ huân.</strong></p>
    <p><strong>157- Đô rô úng.</strong></p>
    <p><strong>158- Giả đô ra thi để nẫm.</strong></p>
    <p><strong>159- Yết ra ha sa ha tát ra nẫm.</strong></p>
    <p><strong>160- Tỳ đằng băng tát na ra.</strong></p>
    <p><strong>161- Hổ huân.</strong></p>
    <p><strong>162- Đô rô úng.</strong></p>
    <p><strong>163- Ra xoa.</strong></p>
    <p><strong>164- Bà già phạm.</strong></p>
    <p><strong>165- Tát đát tha già đô sắt ni sam.</strong></p>
    <p><strong>166- Ba ra điểm xà cát rị.</strong></p>
    <p><strong>167- Ma ha sa ha cát ra.</strong></p>
    <p><strong>168- Bột thụ sa ha tát ra thất rị sa.</strong></p>
    <p><strong>169- Câu chi sa ha tát nê đế lệ.</strong></p>
    <p><strong>170- A tệ đề thị bà rị đa.</strong></p>
    <p><strong>171- Cha cha anh ca.</strong></p>
    <p><strong>172- Ma ha bạt xà rô đà ra.</strong></p>
    <p><strong>173- Đế rị bồ bà na.</strong></p>
    <p><strong>174- Mạn trà ra.</strong></p>
    <p><strong>175- Ô huân.</strong></p>
    <p><strong>176- Sa tất đế bạc bà đô.</strong></p>
    <p><strong>177- Mạ mạ.</strong></p>
    <p><strong>178- Ấn thỏ na mạ mạ tả.</strong></p>
    <p><strong>179- Ra xà bà dạ.</strong></p>
    <p><strong>180- Chủ ra bạt dạ.</strong></p>
    <p><strong>181- A kỳ ni bà dạ.</strong></p>
    <p><strong>182- Ô đà ca bà dạ.</strong></p>
    <p><strong>183- Tỳ sa bà dạ.</strong></p>
    <p><strong>184- Xá tát đa ra bà dạ.</strong></p>
    <p><strong>185- Bà ra chước yết ra bà dạ.</strong></p>
    <p><strong>186- Đột sắt xoa bà dạ.</strong></p>
    <p><strong>187- A xá nễ bà dạ.</strong></p>
    <p><strong>188- A ca ra mật rị trụ bà dạ.</strong></p>
    <p><strong>189- Đà ra ni bộ di kiếm ba già ba đà bà dạ.</strong></p>
    <p><strong>190- Ô ca ra bà đa bà dạ.</strong></p>
    <p><strong>191- Lạt xà đàn trà bà dạ.</strong></p>
    <p><strong>192- Na già bà dạ.</strong></p>
    <p><strong>193- Tỳ điều đát bà dạ.</strong></p>
    <p><strong>194- Tô ba ra noa bà dạ.</strong></p>
    <p><strong>195- Dược xoa yết ra ha.</strong></p>
    <p><strong>196- Ra xoa tư yết ra ha.</strong></p>
    <p><strong>197- Tất rị đa yết ra ha.</strong></p>
    <p><strong>198- Tỳ xá giá yết ra ha.</strong></p>
    <p><strong>199- Bộ đa yết ra ha.</strong></p>
    <p><strong>200- Cưu bàn trà yết ra ha.</strong></p>
    <p><strong>201- Bổ đan na yết ra ha.</strong></p>
    <p><strong>202- Ca cha bổ đan na yết ra ha.</strong></p>
    <p><strong>203- Tất kiền độ yết ra ha.</strong></p>
    <p><strong>204- A bá tất ma ra yết ra ha.</strong></p>
    <p><strong>205- Ô đàn ma đà yết ra ha.</strong></p>
    <p><strong>206- Sa dạ yết ra ha.</strong></p>
    <p><strong>207- Hê rị bà đế yết ra ha.</strong></p>
    <p><strong>208- Xã đa ha rị nẫm.</strong></p>
    <p><strong>209- Yết bà ha rị nẫm.</strong></p>
    <p><strong>210- Rô địa ra ha rị nẫm.</strong></p>
    <p><strong>211- Mang sa ha rị nẫm.</strong></p>
    <p><strong>212- Mế đà ha rị nẫm.</strong></p>
    <p><strong>213- Ma xà ha rị nẫm.</strong></p>
    <p><strong>214- Xà đa ha rị nữ.</strong></p>
    <p><strong>215- Thị tỷ đa ha rị nẫm.</strong></p>
    <p><strong>216- Tỳ đa ha rị nẫm.</strong></p>
    <p><strong>217- Bà đa ha rị nẫm.</strong></p>
    <p><strong>218- A thâu giá ha rị nữ.</strong></p>
    <p><strong>219- Chất đa ha rị nữ.</strong></p>
    <p><strong>220- Đế sam tát bệ sam.</strong></p>
    <p><strong>221- Tát bà yết ra ha nẫm.</strong></p>
    <p><strong>222- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>223- Kê ra dạ di.</strong></p>
    <p><strong>224- Ba rị bạt ra giả ca hất rị đảm.</strong></p>
    <p><strong>225- Tỳ đà dạ xà sân đà dạ đi.</strong></p>
    <p><strong>226- Kê ra dạ di.</strong></p>
    <p><strong>227- Trà diễn ni hất rị đảm.</strong></p>
    <p><strong>228- Tỳ đà dạ xà sân đà dạ đi.</strong></p>
    <p><strong>229- Kê ra dạ di.</strong></p>
    <p><strong>230- Ma ha bát thâu bát đát dạ.</strong></p>
    <p><strong>231- Rô đà ra hất rị đảm.</strong></p>
    <p><strong>232- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>233- Kê ra dạ di.</strong></p>
    <p><strong>234- Na ra dạ noa hất rị đảm</strong></p>
    <p><strong>235- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>236- Kê ra dạ di.</strong></p>
    <p><strong>237- Đát đỏa già rô trà tây hất rị đảm.</strong></p>
    <p><strong>238- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>239- Kê ra dạ di.</strong></p>
    <p><strong>240- Ma ha ca ra ma đát rị già noa hất rị đảm.</strong></p>
    <p>241-Tỳ đà dạ xà sân đà dạ di.</p>
    <p><strong>242- Kê ra dạ di.</strong></p>
    <p><strong>243- Ca ba rị ca hất rị đảm.</strong></p>
    <p><strong>244- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>245- Kê ra dạ di.</strong></p>
    <p><strong>246- Xà gia yết ra ma độ yết ra.</strong></p>
    <p><strong>247- Tát bà ra tha sa đạt na hất rị đảm.</strong></p>
    <p><strong>248- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>249- Kê ra dạ di.</strong></p>
    <p><strong>250- Giả đốt ra bà kỳ nễ hất rị đảm.</strong></p>
    <p><strong>251- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>252- Kê ra dạ di.</strong></p>
    <p><strong>253- Tỳ rị dương hất rị tri.</strong></p>
    <p><strong>254- Nan đà kê sa ra già noa bát đế.</strong></p>
    <p><strong>255- Sách hê dạ hất rị đảm.</strong></p>
    <p><strong>256- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>257- Kê ra dạ di.</strong></p>
    <p><strong>258- Na yết na xá ra bà noa hất rị đảm.</strong></p>
    <p><strong>259- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>260- Kê ra dạ di.</strong></p>
    <p><strong>261- A la hán hất rị đảm tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>262- Kê ra dạ di.</strong></p>
    <p><strong>263- Tỳ đa ra già hất rị đảm.</strong></p>
    <p><strong>264- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>265- Kê ra dạ di bạt xà ra ba nễ.</strong></p>
    <p><strong>266- Cụ hê dạ cụ hê dạ.</strong></p>
    <p><strong>267- Ca địa bát đế hất rị đảm.</strong></p>
    <p><strong>268- Tỳ đà dạ xà sân đà dạ di.</strong></p>
    <p><strong>269- Kê ra dạ di.</strong></p>
    <p><strong>270- Ra xoa võng.</strong></p>
    <p><strong>271- Bà già phạm.</strong></p>
    <p><strong>272- Ấn thỏ na mạ mạ tà.</strong></p>
    <p><strong>273- Bà già phạm.</strong></p>
    <p><strong>274- Tát đát đa bát đát ra.</strong></p>
    <p><strong>275- Na mô tụy đô đế.</strong></p>
    <p><strong>276- A tất đa na ra lạt ca.</strong></p>
    <p><strong>277- Ba ra bà tất phổ tra.</strong></p>
    <p><strong>278- Tỳ ca tát đát đa bát đế rị.</strong></p>
    <p><strong>279- Thập Phật ra thập Phật ra.</strong></p>
    <p><strong>280- Đà ra đà ra.</strong></p>
    <p><strong>281- Tần đà ra tần đà ra sân đà sân đà.</strong></p>
    <p><strong>282- Hổ huân.</strong></p>
    <p><strong>283- Hổ huân.</strong></p>
    <p><strong>284- Phấn tra.</strong></p>
    <p><strong>285- Phấn tra phấn tra phấn tra phấn tra.</strong></p>
    <p><strong>286- Sa ha.</strong></p>
    <p><strong>287- Hê hê phấn.</strong></p>
    <p><strong>288- A mưu ca gia phấn.</strong></p>
    <p><strong>289- A ba ra đề ha đa phấn.</strong></p>
    <p><strong>290- Bà ra ba ra đà phấn.</strong></p>
    <p><strong>291- A tố ra tỳ đà ra ba ca phấn.</strong></p>
    <p><strong>292- Tát bà đề bệ tệ phấn.</strong></p>
    <p><strong>293- Tát bà na già tệ phấn.</strong></p>
    <p><strong>294- Tát bà dược xoa tệ phấn.</strong></p>
    <p><strong>295- Tát bà càn thát bà tệ phấn.</strong></p>
    <p><strong>296- Tát bà bổ đan na tệ phấn.</strong></p>
    <p><strong>297- Ca tra bổ đan na tệ phấn.</strong></p>
    <p><strong>298- Tát bà đột lang chỉ đế tệ phấn.</strong></p>
    <p><strong>299- Tát bà đột sáp tỷ rê hất sắt đế tệ phấn.</strong></p>
    <p><strong>300- Tát bà thập bà rị tệ phấn.</strong></p>
    <p><strong>301- Tát bà a bá tất ma rê tệ phấn.</strong></p>
    <p><strong>302- Tát bà xá ra bà noa tệ phấn.</strong></p>
    <p><strong>303- Tát bà địa đế kê tệ phấn.</strong></p>
    <p><strong>304- Tát bà đát ma đà kế tệ phấn.</strong></p>
    <p><strong>305- Tát bà tỳ đà gia ra thệ giá rê tệ phấn.</strong></p>
    <p><strong>306- Xà dạ yết ra ma độ yết ra.</strong></p>
    <p><strong>307- Tát bà ra tha sa đà kê tệ phấn.</strong></p>
    <p><strong>308- Tỳ địa dạ giá rê tệ phấn.</strong></p>
    <p><strong>309- Giả đô ra phộc kỳ nễ tệ phấn.</strong></p>
    <p><strong>310- Bạt xà ra câu ma rị.</strong></p>
    <p><strong>311- Tỳ đà dạ ra thệ tệ phấn.</strong></p>
    <p><strong>312- Ma ha ba ra đinh dương xoa kỳ tị tệ phấn.</strong></p>
    <p><strong>313- Bạt xà ra thương yết ra dạ.</strong></p>
    <p><strong>314- Ba ra trượng kỳ ra xà gia phấn.</strong></p>
    <p><strong>315- Ma ha ca ra dạ.</strong></p>
    <p><strong>316- Ma ha mạt đát rị ca noa.</strong></p>
    <p><strong>317- Na mô sa yết rị đa dạ phấn.</strong></p>
    <p><strong>318- Bí sắt noa tì duệ phấn.</strong></p>
    <p><strong>319- Bột ra ha mưu ni duệ phấn.</strong></p>
    <p><strong>320- A kỳ ni duệ phấn.</strong></p>
    <p><strong>321- Ma ha yết rị duệ phấn.</strong></p>
    <p><strong>322- Yết ra đàn trì duệ phấn.</strong></p>
    <p><strong>323- Miệt đát rị duệ phấn.</strong></p>
    <p><strong>324- Rạo đát rị duệ phấn.</strong></p>
    <p><strong>325- Giá văn trà duệ phấn.</strong></p>
    <p><strong>326- Yết lã ra đát rị duệ phấn,</strong></p>
    <p><strong>327- Ca bát rị duệ phấn.</strong></p>
    <p><strong>328- A địa mục chất đa ca thi ma xá na.</strong></p>
    <p><strong>329- Bà tư nễ duệ phấn.</strong></p>
    <p><strong>330- Diễn cát chất.</strong></p>
    <p><strong>331- Tát đỏa bà tả.</strong></p>
    <p><strong>332- Mạ mạ ấn thỏ na mạ mạ tả.</strong></p>
    <p><strong>333- Đột sắt tra chất đa.</strong></p>
    <p><strong>334- A mạt đát rị chất đa.</strong></p>
    <p><strong>335- Ô xà ha ra.</strong></p>
    <p><strong>336- Già bà ha ra.</strong></p>
    <p><strong>337- Rô địa ra ha ra.</strong></p>
    <p><strong>338- Bà sa ha ra.</strong></p>
    <p><strong>339- Ma xà ha ra.</strong></p>
    <p><strong>340- Xà đa ha ra.</strong></p>
    <p><strong>341- Thị bí đa ha ra.</strong></p>
    <p><strong>342- Bạt lược dạ ha ra.</strong></p>
    <p><strong>343- Càn đà ha ra.</strong></p>
    <p><strong>344- Bố sử ba ha ra.</strong></p>
    <p><strong>345- Phả ra ha ra.</strong></p>
    <p><strong>346- Bà tả ha ra.</strong></p>
    <p><strong>347- Bát ba chất đa.</strong></p>
    <p><strong>348- Đột sắt tra chất đa.</strong></p>
    <p><strong>349- Lạo đà ra chất đa.</strong></p>
    <p><strong>350- Dược xoa yết ra ha.</strong></p>
    <p><strong>351- Ra sát sa yết ra ha.</strong></p>
    <p><strong>352- Bế lệ đa yết ra ha.</strong></p>
    <p><strong>353- Tỳ xá giá yết ra ha.</strong></p>
    <p><strong>354- Bộ đa yết ra ha.</strong></p>
    <p><strong>355- Cưu bàn trà yết ra ha.</strong></p>
    <p><strong>356- Tất càn đà yết ra ha.</strong></p>
    <p><strong>357- Ô đát ma đà yết ra ha.</strong></p>
    <p><strong>358- Sa dạ yết ra ha.</strong></p>
    <p><strong>359- A bá tát ma ra yết ra ha.</strong></p>
    <p><strong>360- Trạch khư cách trà kỳ ni yết ra ha.</strong></p>
    <p><strong>361- Rị phật đế yết ra ha.</strong></p>
    <p><strong>362- Xà di ca yết ra ha.</strong></p>
    <p><strong>363- Xá câu ni yết ra ha.</strong></p>
    <p><strong>364- Mỗ đà ra nan địa ca yết ra ha.</strong></p>
    <p><strong>365- A lam bà yết ra ha.</strong></p>
    <p><strong>366- Càn độ ba ni yết ra ha.</strong></p>
    <p><strong>367- Thập phạt ra yên ca hê ca.</strong></p>
    <p><strong>368- Trụy đế dược ca.</strong></p>
    <p><strong>369- Đát lệ đế dược ca.</strong></p>
    <p><strong>370- Giả đột thác ca.</strong></p>
    <p><strong>371- Nặc đề thập phạt ra bí sam ma thập phạt ra.</strong></p>
    <p><strong>372- Bạc để ca.</strong></p>
    <p><strong>373- Tị để ca.</strong></p>
    <p><strong>374- Thất lệ sắt mật ca.</strong></p>
    <p><strong>375- Sa nễ bát đế ca.</strong></p>
    <p><strong>376- Tát bà thập phạt ra.</strong></p>
    <p><strong>377- Thất rô cát đế.</strong></p>
    <p><strong>378- Mạt bà bệ đạt rô chế kiếm.</strong></p>
    <p><strong>379- A ỷ rô kiềm.</strong></p>
    <p><strong>380- Mục khư rô kiềm.</strong></p>
    <p><strong>381- Yết rị đột rô kiềm.</strong></p>
    <p><strong>382- Yết ra ha yết lam.</strong></p>
    <p><strong>383- Yết noa thâu lam.</strong></p>
    <p><strong>384- Đạn đa thâu lam.</strong></p>
    <p><strong>385- Hất rị dạ thâu lam.</strong></p>
    <p><strong>386- Mạt mạ thâu lam.</strong></p>
    <p><strong>387- Bạt rị thất bà thâu lam.</strong></p>
    <p><strong>388- Bí lật sắt tra thâu lam.</strong></p>
    <p><strong>389- Ô đà ra thâu lam.</strong></p>
    <p><strong>390- Yết tri thâu lam.</strong></p>
    <p><strong>391- Bạt tất đế thâu lam.</strong></p>
    <p><strong>392- Ô rô thâu lam.</strong></p>
    <p><strong>393- Thường già thâu lam.</strong></p>
    <p><strong>394- Hát tất đa thâu lam.</strong></p>
    <p><strong>395- Bạt đà thâu lam.</strong></p>
    <p><strong>396- Sa phòng áng già bát ra trượng già thâu lam.</strong></p>
    <p><strong>397- Bộ đa bí đá trà.</strong></p>
    <p><strong>398- Chà kỳ ni thập bà ra.</strong></p>
    <p><strong>399- Đà đột rô ca kiến đốt rô cát tri bà lộ đa tỳ.</strong></p>
    <p><strong>400- Tát, bát rô ha lăng già.</strong></p>
    <p><strong>401- Thâu sa đát ra sa na yết ra.</strong></p>
    <p><strong>402- Tỳ sa dụ ca.</strong></p>
    <p><strong>403- A kỳ ni ô đà ca.</strong></p>
    <p><strong>404- Mạt ra bê ra kiến đá ra.</strong></p>
    <p><strong>405- A ca ra mật rị đốt đát liễm bộ ca.</strong></p>
    <p><strong>406- Địa lật lạt tra.</strong></p>
    <p><strong>407- Bí rị sắt chất ca.</strong></p>
    <p><strong>408- Tát bà na câu ra.</strong></p>
    <p><strong>409- Tứ dẫn già, tệ yết ra rị được xoa đát ra sô.</strong></p>
    <p><strong>410- Mạt ra thị phệ đế sam sa bệ sam.</strong></p>
    <p><strong>411- Tất đát đa bát đát ra.</strong></p>
    <p><strong>412- Ma ha bạt xà rô sắt ni sam.</strong></p>
    <p><strong>413- Ma ha bát lạt trượng kỳ lam.</strong></p>
    <p><strong>414- Dạ ba đột đà xá dụ xà na.</strong></p>
    <p><strong>415- Biện đát lệ noa.</strong></p>
    <p><strong>416- Tỳ đà gia bàn đàm ca rô di.</strong></p>
    <p><strong>417- Đế thù bàn đàm ca rô di.</strong></p>
    <p><strong>418- Bát ra tỳ đà bàn đàm ca rô di.</strong></p>
    <p><strong>419- Đá điệt tha.</strong></p>
    <p><strong>420- Úm.</strong></p>
    <p><strong>421- A na lệ.</strong></p>
    <p><strong>422- Tỳ xá đề.</strong></p>
    <p><strong>423- Bệ ra bạt xà ra đà rị.</strong></p>
    <p><strong>424- Bàn đà bàn đà nễ.</strong></p>
    <p><strong>425- Bà xà ra báng ni phấn.</strong></p>
    <p><strong>426- Hổ huân đô rô úng phấn.</strong></p>
    <p><strong>427- Sa bà ha.</strong></p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Thần chú có 427 câu, từ trước đến nay không có phiên dịch; lối phiên âm, tùy theo cõi nước, cũng có sai chạy ít nhiều, nhưng nếu đem lòng tin đúng đắn mà tụng niệm, thì nhất định có hiệu nghiệm.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-32-than-chu-phat-dinh-thu-lang-nghiem',
  slug: 'bai-32-than-chu-phat-dinh-thu-lang-nghiem',
  title: 'Mục V (Đoạn I – II): Thần chú Phật Đỉnh Thủ Lăng Nghiêm',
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
        { id: 'muc-v-tuyen-noi-tam-chu-rong-khai-thi-nhung-loi-ich', label: 'Mục V: Tuyên nói tâm chú, rộng khai thị những lợi ích' },
        { id: 'doan-i-phong-hao-quang-khap-thi-hien', label: 'Đoạn I — Phóng hào quang, khắp thị hiện', indent: 1 },
        { id: 'doan-ii-tuyen-doc-than-chu-phat-dinh-thu-lang-nghiem', label: 'Đoạn II — Tuyên đọc thần chú Phật Đỉnh Thủ Lăng Nghiêm', indent: 1 },
      ],
    },
  ],
}

export default lesson
