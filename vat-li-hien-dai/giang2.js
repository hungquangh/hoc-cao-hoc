window.GIANG += String.raw`
#2.1
? Trước khi dùng công thức, hãy đặt tên hai hệ quy chiếu. Chiều dài riêng đo ở hệ nào?
! $K$ gắn với Trái Đất, $K'$ gắn với tàu, $V=0,6c$. Chiều dài riêng 100 m là chiều dài trong hệ mà tàu đứng yên, tức $K'$.
$\gamma=\dfrac1{\sqrt{1-0,36}}=1,25$.
? Câu (a): trong $K$ tàu dài hơn hay ngắn hơn?
! Vật chuyển động thì ngắn lại dọc phương chuyển động: $L=\dfrac{L_0}\gamma=80$ m. Chiều dài riêng luôn là lớn nhất.
? Câu (b): "tại cùng một thời điểm của Trái Đất" dịch ra công thức là gì?
! Hai biến cố "đọc đồng hồ mũi" và "đọc đồng hồ đuôi" có $\Delta t=0$ trong $K$. Khoảng cách giữa chúng trong $K'$ là $\Delta x'=L_0$. Cần tìm $\Delta t'$, chính là hiệu số chỉ của hai đồng hồ.
? Chọn công thức nào để nối $\Delta t$, $\Delta t'$ và $\Delta x'$?
! $\Delta t=\gamma\left(\Delta t'+\dfrac{V\Delta x'}{c^2}\right)$. Cho bằng 0:
$$\Delta t'=-\frac{VL_0}{c^2}=-\frac{0,6\cdot100}{3\cdot10^8}=-0,20\ \mu s$$
? Dấu trừ nói đồng hồ nào muộn hơn?
! $t'_{mũi}-t'_{đuôi}<0$: đồng hồ mũi chỉ số nhỏ hơn, đồng hồ đuôi đi trước 0,20 µs.
= Đồng bộ trong hệ này thì không đồng bộ trong hệ kia. Đồng hồ phía trước chỉ thời điểm nhỏ hơn một lượng $L_0V/c^2$.

#2.2
? Khoảng giữa hai biến cố cho ta biết gì mà $\Delta x$, $\Delta t$ riêng rẽ không cho?
! Nó như nhau trong mọi hệ quy chiếu, nên dấu của nó phân loại được cặp biến cố một lần cho tất cả.
Đổi về cùng đơn vị trước: $c\Delta t=3\cdot10^5\cdot5\cdot10^{-6}=1,5$ km.
? Tính $I$ và phân loại.
! $I=\Delta x^2-c^2\Delta t^2=9-2,25=6,75$ km² $>0$: kiểu không gian. Ánh sáng không kịp đi từ biến cố này tới biến cố kia.
? Kiểu không gian thì có hệ nào thấy chúng đồng thời, hay thấy cùng chỗ?
! Đồng thời: có. Cùng chỗ: không. Lí do: nếu cùng chỗ thì $I=-c^2\Delta t'^2\le0$, trái với $I>0$.
? Tìm vận tốc của hệ đồng thời.
! $\Delta t'=\gamma(\Delta t-V\Delta x/c^2)=0$ nên $\dfrac Vc=\dfrac{c\Delta t}{\Delta x}=\dfrac{1,5}3=0,5$.
Trong hệ đó khoảng cách là $\sqrt I\approx2,6$ km.
Còn muốn cùng chỗ thì cần $V=\Delta x/\Delta t=2c$, không thể.
= Kiểu không gian: có hệ đồng thời. Kiểu thời gian: có hệ cùng chỗ. Không bao giờ có cả hai.

#2.3
? Chứng minh một hệ thức dài thì nên xuất phát từ vế nào?
! Từ vế trái, vì $u'$ biểu diễn được qua $u$. Đặt $D=1-\dfrac{Vu_x}{c^2}$ cho gọn: $u'_x=\dfrac{u_x-V}D$, $u'_{y,z}=\dfrac{u_{y,z}}{\gamma D}$.
? Nhân hai vế với gì để hết mẫu?
! Với $c^2D^2$:
$$c^2D^2-u'^2D^2=c^2D^2-(u_x-V)^2-\left(1-\frac{V^2}{c^2}\right)(u_y^2+u_z^2)$$
Ở đây đã dùng $1/\gamma^2=1-V^2/c^2$.
? Khai triển hai số hạng đầu. Số hạng nào mất đi?
! $c^2D^2=c^2-2Vu_x+\dfrac{V^2u_x^2}{c^2}$ và $(u_x-V)^2=u_x^2-2Vu_x+V^2$. Số hạng $2Vu_x$ triệt tiêu, còn lại
$$c^2+\frac{V^2u_x^2}{c^2}-u_x^2-V^2=(c^2-u_x^2)\left(1-\frac{V^2}{c^2}\right)$$
? Giờ thừa số chung đã lộ ra. Gom lại.
! Cả hai phần đều có $1-V^2/c^2$: vế phải là $\left(1-\dfrac{V^2}{c^2}\right)(c^2-u^2)$. Chia cho $c^2D^2$ được điều phải chứng minh.
? Hệ thức này có ý nghĩa gì khi viết theo $\gamma$?
! Lấy căn và nghịch đảo: $\gamma_{u'}=\gamma\gamma_u\left(1-\dfrac{Vu_x}{c^2}\right)$. Đó chính là biến đổi Lorentz của năng lượng $E=\gamma_umc^2$.
Ngoài ra nếu $u<c$ thì $u'<c$: không thể vượt $c$ bằng cách đổi hệ.
= Đặt kí hiệu cho mẫu số chung, nhân lên, tìm nhân tử $1-V^2/c^2$. Kết quả $\gamma_{u'}=\gamma\gamma_u(1-Vu_x/c^2)$ đáng nhớ.

#2.4
? Trong $K$ hai quả cầu có đối xứng nhau không?
! Không. Quả 1 chỉ chạy theo $y$ với tốc độ $u$. Quả 2 ngoài $y$ còn trôi theo $x$ với vận tốc $V$. Vì vậy phải tính kĩ $u_y$ của quả 2.
? Đưa vận tốc quả 2 từ $K'$ về $K$.
! $u'_x=0$ nên $u_x=V$, và $u_y=\dfrac{u'_y}\gamma=\mp\dfrac u\gamma$. Vận tốc ngang nhỏ đi $\gamma$ lần vì thời gian giãn ra. Nếu dùng $\mathbf p=m\mathbf u$ thì $p_y$ của hai quả không cân bằng: định nghĩa cũ thất bại.
? Với $\mathbf p=\gamma_um\mathbf u$ cần $\gamma$ của quả 2 trong $K$. Tìm thế nào?
! Dùng hệ thức bài 2.3 theo chiều ngược với $u'_x=0$: $\gamma_{u_2}=\gamma\gamma_u$.
? Tính $p_{2y}$.
! $|p_{2y}|=\gamma\gamma_um\cdot\dfrac u\gamma=\gamma_umu=|p_{1y}|$. Hai thừa số $\gamma$ khử nhau.
Ngược dấu nên tổng bằng 0, trước cũng như sau va chạm.
= Thừa số $\gamma_u$ trong $\mathbf p=\gamma_um\mathbf u$ là để bù việc vận tốc ngang giảm $\gamma$ lần khi đổi hệ.

#2.5
? Hiệu điện thế 1 MV cho electron động năng hay năng lượng toàn phần 1 MeV?
! Động năng: công của điện trường $eU=K=1$ MeV. Năng lượng toàn phần phải cộng năng lượng nghỉ: $E=1+0,511=1,511$ MeV.
? Từ $E$ suy ra $\gamma$ và tốc độ.
! $\gamma=\dfrac E{mc^2}=\dfrac{1,511}{0,511}=2,957$. $\beta=\sqrt{1-1/\gamma^2}=0,941$.
? Tính xung lượng. Công thức nào không cần đi qua vận tốc?
! $pc=\sqrt{E^2-(mc^2)^2}=\sqrt{1,511^2-0,511^2}=1,422$ MeV.
Kiểm tra: $\beta=pc/E=1,422/1,511=0,941$. Khớp.
? So với cơ học cổ điển.
! $v=\sqrt{2K/m}=c\sqrt{2\cdot1/0,511}=1,98c$. Vô lí, vì $K$ gấp đôi năng lượng nghỉ thì cổ điển không dùng được.
= Chuỗi tính chuẩn: $K\to E\to\gamma\to pc\to\beta$. Làm hết bằng MeV, đừng đổi ra jun.

#2.6
? Tia sáng nghiêng góc trong $K'$. Muốn có góc trong $K$ cần biến đổi cái gì?
! Vận tốc. Trong $K'$: $u'_x=c\cos\theta'$, $u'_y=c\sin\theta'$. Cộng vận tốc để ra $u_x$, $u_y$ rồi suy góc.
? Tính $\cos\theta$ và $\sin\theta$.
! $\cos\theta=\dfrac{u_x}c=\dfrac{\cos\theta'+\beta}{1+\beta\cos\theta'}$, $\sin\theta=\dfrac{u_y}c=\dfrac{\sin\theta'}{\gamma(1+\beta\cos\theta')}$.
Tốc độ vẫn là $c$: thử $\cos^2+\sin^2=1$.
? Câu (b): đẳng hướng trong $K'$. Một nửa số photon bay vào vùng góc nào của $K'$?
! Bán cầu phía trước, $\theta'<90°$. Số photon không đổi khi đổi hệ, nên trong $K$ chính những photon đó nằm trong nón có biên ứng với $\theta'=90°$.
? Thay $\theta'=90°$.
! $\cos\theta_{1/2}=\beta$, $\sin\theta_{1/2}=\dfrac1\gamma$. Với $\gamma$ lớn, nón rất hẹp, $\theta_{1/2}\approx1/\gamma$.
= Bức xạ của nguồn chạy nhanh dồn về phía trước, trong nón cỡ $1/\gamma$. Đếm hạt thì theo dõi cùng một nhóm hạt ở hai hệ.

#2.7
? Câu (a): ai đo thời gian riêng của chuyến đi?
! $B$, vì $B$ có mặt ở cả lúc đi và lúc về với cùng một đồng hồ. $A$: $\dfrac{2\cdot4}{0,8}=10$ năm. $\gamma=\dfrac53$, nên $B$: $\dfrac{10}\gamma=6$ năm.
? Câu (b): đếm tín hiệu thì cần hiện tượng nào?
! Hiệu ứng Doppler, vì tín hiệu mỗi năm một lần cũng là một "tần số". Ra xa: nhân $\sqrt{\dfrac{0,2}{1,8}}=\dfrac13$. Lại gần: nhân 3.
? $B$ nhận từ $A$: chia chuyến đi thành mấy phần?
! Hai nửa bằng nhau, mỗi nửa 3 năm của $B$, vì ngay khi quay đầu $B$ bắt đầu gặp tín hiệu dồn dập. $3\cdot\frac13+3\cdot3=10$ tín hiệu.
? $A$ nhận từ $B$: $A$ thấy $B$ quay đầu lúc nào?
! Không phải lúc $t=5$ năm. Ánh sáng từ chỗ quay đầu còn đi 4 năm nữa, nên tới năm thứ 9 $A$ mới thấy. $9\cdot\frac13+1\cdot3=6$ tín hiệu.
? Vì sao hai người không đối xứng?
! $B$ thật sự đổi hệ quy chiếu khi quay đầu và thấy thay đổi ngay giữa chuyến. $A$ ở yên một hệ và chỉ thấy thay đổi vào năm cuối.
= Số tín hiệu nhận được đúng bằng số tuổi người kia già thêm: 10 và 6. Đây là cách kiểm tra nghịch lí hai anh em mà ai cũng đếm được.

#2.8
? Bảo toàn xung lượng bốn chiều: $k+P=k'+P'$. Đại lượng nào đề không hỏi tới?
! $P'$ của electron bật ra. Mẹo chung: đưa nó về một mình một vế rồi bình phương, vì bình phương của nó đã biết: $P'^2=-m_e^2c^2$.
? Viết $P'=k+P-k'$ và bình phương.
! $$-m_e^2c^2=k^2+k'^2+P^2+2k\cdot P-2k\cdot k'-2P\cdot k'$$
Photon không có khối lượng: $k^2=k'^2=0$. $P^2=-m_e^2c^2$ triệt tiêu với vế trái. Còn $k\cdot P-P\cdot k'=k\cdot k'$.
? Tính ba tích vô hướng. Electron ban đầu đứng yên.
! $P=(m_ec,\mathbf0)$ nên $k\cdot P=-m_eE$, $P\cdot k'=-m_eE'$.
$k\cdot k'=-\dfrac{EE'}{c^2}+\dfrac E c\dfrac{E'}c\cos\theta=-\dfrac{EE'}{c^2}(1-\cos\theta)$.
? Lắp lại và đưa về dạng đề hỏi.
! $m_e(E-E')=\dfrac{EE'}{c^2}(1-\cos\theta)$. Chia cho $m_eEE'$:
$$\frac1{E'}-\frac1E=\frac{1-\cos\theta}{m_ec^2}$$
? Viết theo bước sóng.
! $E=hc/\lambda$: $\lambda'-\lambda=\dfrac h{m_ec}(1-\cos\theta)$. Độ dịch không phụ thuộc bước sóng tới, lớn nhất khi photon bật ngược.
= Cô lập hạt không cần biết rồi bình phương. Một mẹo này giải được phần lớn bài va chạm và phân rã.

#2.9
? "Ngưỡng" nghĩa là gì, xét trong hệ quy chiếu nào thì dễ thấy?
! Trong hệ khối tâm, năng lượng ít nhất là khi các hạt sinh ra đứng yên. Khi đó năng lượng toàn phần trong hệ khối tâm đúng bằng tổng năng lượng nghỉ $(2m_p+m_\pi)c^2$.
? Nhưng năng lượng proton lại cho trong phòng thí nghiệm. Nối hai hệ bằng gì?
! Bằng bất biến $s=E_{tổng}^2-p_{tổng}^2c^2$, tính ở hệ nào cũng ra một giá trị.
Phòng thí nghiệm: $s=(E+m_pc^2)^2-p^2c^2=2m_p^2c^4+2m_pc^2E$.
? Cho hai biểu thức bằng nhau, giải ra $E$ rồi $K$.
! $2m_p^2c^4+2m_pc^2E=(2m_p+m_\pi)^2c^4$. Trừ đi $m_pc^2$ để ra động năng:
$$K=m_\pi c^2\left(2+\frac{m_\pi}{2m_p}\right)=135,0\left(2+\frac{135,0}{1876,6}\right)\approx280\text{ MeV}$$
? Vì sao cần 280 MeV mà chỉ tạo hạt 135 MeV?
! Trong phòng thí nghiệm tổng xung lượng khác 0, nên sau va chạm các hạt buộc phải bay tiếp. Phần động năng đó không dùng để tạo hạt được.
= Bài ngưỡng: $s$ trước tính ở phòng thí nghiệm, $s$ sau tính ở khối tâm với mọi hạt đứng yên. Đề hỏi $K$ thì nhớ trừ năng lượng nghỉ.

#2.10
? Định luật II dạng nào còn đúng trong thuyết tương đối?
! $\dfrac{dp}{dt}=F$ với $p=\gamma_umu$. Không phải $F=ma$. Lực không đổi, xuất phát từ nghỉ: $\gamma_umu=Ft$.
? Giải ra $u$. Khi $t$ rất lớn thì sao?
! Đặt $w=\dfrac{Ft}{mc}$: $\gamma_u\beta=w$, bình phương được $\beta=\dfrac w{\sqrt{1+w^2}}$. Khi $t$ nhỏ $u\approx Ft/m$ như Newton, khi $t$ lớn $u\to c$ nhưng không tới.
? Tích phân để có $x(t)$.
! $x=\displaystyle\int u\,dt=\frac{mc^2}F\left[\sqrt{1+w^2}-1\right]$. Chuyển $-1$ sang rồi bình phương:
$$\left(x+\frac{mc^2}F\right)^2-(ct)^2=\left(\frac{mc^2}F\right)^2$$
Đó là hypebol.
? Thời gian riêng: tích phân cái gì?
! $d\tau=\dfrac{dt}{\gamma_u}$, và $\gamma_u=\sqrt{1+w^2}$. Tích phân ra $\tau=\dfrac{mc}F\operatorname{arsinh}w$, tức $\dfrac{Ft}{mc}=\sinh\dfrac{F\tau}{mc}$ và $x=\dfrac{mc^2}F\left(\cosh\dfrac{F\tau}{mc}-1\right)$.
? Thay số cho nhà du hành: $g$ đóng vai trò nào?
! $F/m=g$. Hai con số tiện: $c^2/g\approx0,97$ năm ánh sáng, $g\tau/c\approx10,3$ với $\tau=10$ năm. $x\approx0,97(\cosh10,3-1)\approx1,5\cdot10^4$ năm ánh sáng. Hàm cosh tăng như hàm mũ nên kết quả lớn bất ngờ.
= Lực không đổi: viết $p=Ft$ trước, mọi thứ còn lại là tích phân. Dạng gọn nhất là theo $\tau$, với sinh và cosh.

#2.11
? Hai tia sét đồng thời trong hệ nào? Viết dữ kiện thành $\Delta x'$, $\Delta t'$.
! Trong hệ tàu $K'$: $\Delta t'=0$, $\Delta x'=x'_{đầu}-x'_{đuôi}=L_0=300$ m. Dấu của $\Delta x'$ phải ghi rõ vì lát nữa quyết định thứ tự.
? Cần $\Delta t$ trong hệ đất. Dùng công thức nào?
! $\Delta t=\gamma\left(\Delta t'+\dfrac{V\Delta x'}{c^2}\right)=\dfrac{\gamma VL_0}{c^2}$. Đừng quên $\gamma$: ở bài này $\Delta t'=0$ nên $\gamma$ còn lại, khác bài 2.1.
? Thay số.
! $\gamma=1,25$: $\dfrac{1,25\cdot0,6\cdot300}{3\cdot10^8}=0,75$ µs.
? Tia nào trước?
! $t_{đầu}-t_{đuôi}>0$ nên tia ở đuôi đánh trước.
Hình dung: người trên đất thấy điểm giữa tàu chạy về phía trước, đón tia ở đầu và chạy khỏi tia ở đuôi. Để hai tia tới giữa cùng lúc, tia ở đuôi phải phát sớm hơn.
= Biến cố phía sau xảy ra trước. Viết $\Delta$ theo cùng một thứ tự (đầu trừ đuôi) từ đầu tới cuối.

#2.12
? Tàu ra xa thì tần số thu được tăng hay giảm? Đoán trước khi tính.
! Giảm, vì mỗi đỉnh sóng phát từ chỗ xa hơn nên tới trễ hơn. Hệ số $\sqrt{\dfrac{1-\beta}{1+\beta}}=\sqrt{\dfrac{0,4}{1,6}}=\dfrac12$.
? Tính (a) và (b).
! (a) $100\cdot\frac12=50$ MHz. (b) Lại gần thì nghịch đảo hệ số: $100\cdot2=200$ MHz.
? Câu (c): tín hiệu đi và về. Trong hệ của tàu, phản xạ có làm đổi tần số không?
! Không. Tàu nhận được tần số nào thì phát lại đúng tần số đó. Vậy hãy coi tàu là máy thu rồi là nguồn phát.
? Tính hai chặng.
! Chặng đi: tàu nhận 50 MHz. Chặng về: Trái Đất nhận $50\cdot\frac12=25$ MHz.
= Phản xạ là Doppler hai lần: nhân hệ số bình phương, $\dfrac{1-\beta}{1+\beta}$. Radar bắn tốc độ dùng đúng điều này.

#2.13
? Tên lửa phụt photon từ từ, khối lượng giảm dần. Có cần theo dõi từng thời điểm không?
! Không. Bảo toàn năng lượng và xung lượng chỉ cần trạng thái đầu và cuối. Gộp mọi photon thành một tổng năng lượng $E_\gamma$, bay về phía sau với xung lượng $E_\gamma/c$.
? Viết hai phương trình.
! Năng lượng: $M_ic^2=\gamma M_fc^2+E_\gamma$. Xung lượng: $0=\gamma M_fv-\dfrac{E_\gamma}c$.
? Khử $E_\gamma$.
! $E_\gamma=\gamma M_f\beta c^2$, thế vào: $M_i=\gamma M_f(1+\beta)$. Vì $\gamma=\dfrac1{\sqrt{(1-\beta)(1+\beta)}}$ nên
$$\frac{M_i}{M_f}=\sqrt{\frac{1+\beta}{1-\beta}}$$
? Áp dụng $\beta=0,8$. Kết quả nói gì về du hành vũ trụ?
! $\sqrt{1,8/0,2}=3$: hai phần ba khối lượng phải biến hết thành ánh sáng, mới chỉ để tăng tốc, chưa kể hãm lại.
= Hỏi trạng thái cuối thì dùng bảo toàn đầu – cuối, bỏ qua quá trình. Tỉ số này trùng với hệ số Doppler.

#2.14
? Nguyên tử kích thích khác nguyên tử ở trạng thái cơ bản thế nào về khối lượng?
! Nặng hơn: $M^*=M+\dfrac{\Delta E}{c^2}$. Vậy đây là phân rã $M^*\to M+$ photon.
? Đại lượng nào không cần biết để cô lập?
! Xung lượng $P'$ của nguyên tử giật lùi: $P'=P^*-k$. Bình phương: $-M^2c^2=-M^{*2}c^2+2M^*E_\gamma$, vì $P^*\cdot k=-M^*E_\gamma$ và $k^2=0$.
? Giải ra $E_\gamma$ và viết theo $\Delta E$.
! $E_\gamma=\dfrac{M^{*2}-M^2}{2M^*}c^2$. Phân tích hiệu bình phương: $M^{*2}-M^2=\dfrac{\Delta E}{c^2}\left(2M^*-\dfrac{\Delta E}{c^2}\right)$, nên
$$E_\gamma=\Delta E\left(1-\frac{\Delta E}{2M^*c^2}\right)$$
? Vì sao photon không lấy được trọn $\Delta E$?
! Photon mang xung lượng nên nguyên tử phải giật lùi, mất một phần nhỏ làm động năng.
? Vậy nguyên tử giống hệt có hấp thụ được photon này không?
! Muốn hấp thụ, photon phải cấp cả $\Delta E$ lẫn động năng giật lùi của nguyên tử nhận, tức cần nhiều hơn $\Delta E$. Photon ta có thì ít hơn. Hai lần thiếu, tổng $\Delta E^2/Mc^2$, lớn hơn độ rộng vạch của tia gamma nên lệch cộng hưởng. Hiệu ứng Mössbauer: cả tinh thể cùng nhận giật lùi, độ lệch gần bằng 0.
= Phát thì hụt, hấp thụ thì cần dư. Độ lệch cỡ $\Delta E^2/Mc^2$.

#2.15
? Hai hạt giống nhau bay ra đối xứng. Đối xứng cho ngay điều gì về năng lượng?
! Mỗi hạt có một nửa năng lượng toàn phần: $E'=\frac12(E+mc^2)$. Đừng quên năng lượng nghỉ của hạt bia.
? Bảo toàn xung lượng dọc phương ban đầu viết thế nào?
! Mỗi hạt hợp góc $\alpha=\varphi/2$ với phương ban đầu: $p=2p'\cos\alpha$. Vậy $\cos^2\alpha=\dfrac{p^2}{4p'^2}$.
? Tính $p^2c^2$ và $4p'^2c^2$ theo năng lượng rồi rút gọn.
! $p^2c^2=(E-mc^2)(E+mc^2)$.
$4p'^2c^2=(E+mc^2)^2-4m^2c^4=(E-mc^2)(E+3mc^2)$.
Chia ra, thừa số $E-mc^2$ mất đi: $\cos^2\alpha=\dfrac{\gamma+1}{\gamma+3}$.
? Đổi sang góc $\varphi$.
! $\cos\varphi=2\cos^2\alpha-1=\dfrac{\gamma-1}{\gamma+3}$.
? So sánh giới hạn chậm và ví dụ $\gamma=3$.
! $\gamma\to1$: $\cos\varphi\to0$, góc $90°$ như bi-a. $\gamma=3$: $\cos\varphi=\frac13$, $\varphi\approx70,5°$. Hạt càng nhanh hai hạt càng chụm về trước.
= Góc nhỏ hơn 90° là dấu hiệu của thuyết tương đối. Viết $p^2c^2$ thành tích hai thừa số để rút gọn.

#2.16
? Tích $p_1\cdot p_2$ là bất biến. Tính nó ở hệ nào thì hạt 1 đơn giản nhất?
! Hệ nghỉ của hạt 1: $p_1=(m_1c,\mathbf0)$. Chỉ còn thành phần thời gian: $p_1\cdot p_2=-m_1c\cdot\dfrac{E_{2/1}}c=-m_1E_{2/1}$. Xong câu (a).
? Câu (b): năng lượng tương đối cho ta tốc độ tương đối thế nào?
! $E_{2/1}=\gamma_{td}mc^2$. Vậy tính $p_1\cdot p_2$ trong phòng thí nghiệm rồi suy ra $\gamma_{td}$.
? Tính tích trong phòng thí nghiệm. Chú ý dấu phần không gian.
! $p_1=m\gamma(c,v)$, $p_2=m\gamma(c,-v)$: $-p_1\cdot p_2=m^2\gamma^2(c^2+v^2)$. Dấu cộng vì hai vận tốc ngược chiều.
Chia cho $m^2c^2$: $\gamma_{td}=\gamma^2(1+\beta^2)=1,5625\cdot1,36=2,125$.
? Ra tốc độ và kiểm tra.
! $\beta_{td}=\sqrt{1-1/2,125^2}=0,882$. Cộng vận tốc: $\dfrac{1,2}{1,36}=0,882$. Khớp.
= Bất biến thì tính ở hệ nào dễ nhất. Muốn năng lượng của hạt 2 do hạt 1 đo, chỉ cần một tích vô hướng.

#2.17
? Có hai hệ quy chiếu và một vật. Đặt tên: $V$ là gì, $u'$ là gì?
! $V=0,8c$ là vận tốc của tàu $B$ đối với $A$. $u'=0,5c$ là vận tốc tên lửa đối với $B$. Cần $u$ của tên lửa đối với $A$. Chọn chiều dương từ $B$ về $A$ thì cả hai đều dương.
? Vì sao không cộng thẳng?
! Vì $B$ đo quãng đường và thời gian bằng thước và đồng hồ của mình, khác với của $A$. Công thức đúng: $u=\dfrac{V+u'}{1+Vu'/c^2}$.
? Tính.
! $\dfrac{0,8+0,5}{1+0,4}c=\dfrac{1,3}{1,4}c\approx0,929c$. Newton cho $1,3c$.
= Trước khi thay số hãy viết rõ "vận tốc của cái gì đối với cái gì". Kết quả luôn nhỏ hơn $c$.

#2.18
? Muon bay ra với năng lượng xác định hay một khoảng? Trong hệ nào thì xác định?
! Trong hệ nghỉ của pion, phân rã hai hạt cho năng lượng xác định $E^*$. Trong phòng thí nghiệm năng lượng phụ thuộc hướng bay, nên là một khoảng. Vậy làm hai bước.
? Bước 1: tính $E^*$ và $p^*$.
! $E^*=\dfrac{m_\pi^2+m_\mu^2}{2m_\pi}c^2=\dfrac{139,6^2+105,7^2}{279,2}=109,8$ MeV (neutrino coi như không khối lượng).
$p^*c=\sqrt{109,8^2-105,7^2}=29,8$ MeV.
? Bước 2: cần $\gamma$ và $\gamma\beta$ của pion.
! 1 GeV là năng lượng toàn phần: $\gamma=\dfrac{1000}{139,6}=7,16$, $\gamma\beta=\sqrt{\gamma^2-1}=7,09$.
? Biến đổi Lorentz năng lượng của muon. Khi nào lớn nhất?
! $E_\mu=\gamma E^*+\gamma\beta p^*c\cos\theta^*$. Lớn nhất khi muon bay về phía trước, nhỏ nhất khi bay ngược:
$7,16\cdot109,8\pm7,09\cdot29,8=786,5\pm211,5$, được khoảng từ 575 đến 998 MeV.
= Phân rã khi bay: tính trong hệ nghỉ trước, rồi biến đổi Lorentz với $\cos\theta^*=\pm1$.

#2.19
? Đặt hai biến cố: phát và nhận. Toạ độ trong $K$ là gì?
! Phát: $(0,0)$. Nhận: $x=L$, $t=L/u$. Với $u>c$ thì $\Delta x>c\Delta t$, khoảng kiểu không gian. Ta đã biết thứ tự của cặp như vậy phụ thuộc hệ.
? Tính $\Delta t'$ và tìm khi nào âm.
! $\Delta t'=\gamma\left(\dfrac Lu-\dfrac{VL}{c^2}\right)=\gamma L\left(\dfrac1u-\dfrac V{c^2}\right)$. Âm khi $V>\dfrac{c^2}u$. Vì $u>c$ nên $\dfrac{c^2}u<c$: hệ như vậy tồn tại thật.
? Chỉ riêng "nhận trước khi phát" trong một hệ đã là mâu thuẫn chưa?
! Chưa hẳn, mới là kì lạ. Mâu thuẫn thật sự khi tin quay về được chính người gửi.
? Dựng vòng kín thế nào?
! $B$ trao tin cho $C$ đang chuyển động cùng $K'$. $C$ cũng dùng tín hiệu tốc độ $u$ trong hệ của mình để gửi về $A$. Áp dụng lại kết quả trên, chọn được tham số để trả lời tới $A$ trước $t=0$.
$A$ nhận trả lời trước khi hỏi, rồi quyết định không hỏi nữa. Vậy trả lời từ đâu ra?
= Vượt $c$ thì gửi được tin về quá khứ. Vì thế không tín hiệu nào vượt $c$, còn vận tốc pha vượt $c$ thì không sao vì không mang tin.

#2.20
? Trước khi lập bảng, viết phương trình chuyển động của đuôi và đầu tàu trong hệ đất.
! $\gamma=1,25$, tàu dài $200/1,25=160$ m trong hệ đất. Đuôi: $x=0,6ct$. Đầu: $x=0,6ct+160$. Hầm từ $x=0$ đến $x=160$.
? Tìm $(x,ct)$ của bốn biến cố.
! $E_2$ đuôi ở cửa vào: $(0,\,0)$. $E_1$ đầu ở cửa ra: $0,6ct+160=160$, được $(160,\,0)$.
$E_3$ đầu ở cửa vào: $0,6ct=-160$, được $(0,\,-266,7)$. $E_4$ đuôi ở cửa ra: $0,6ct=160$, được $(160,\,266,7)$.
? Đổi sang hệ tàu. Có thể đoán trước $x'$ không?
! Có. Đuôi luôn ở $x'=0$, đầu luôn ở $x'=200$. Còn $ct'=\gamma(ct-\beta x)$:
$E_1$: $1,25(0-96)=-120$. $E_2$: 0. $E_3$: $1,25(-266,7)=-333,3$. $E_4$: $1,25(266,7-96)=213,3$.
Tính $x'$ bằng công thức mà không ra 0 hoặc 200 là đã sai.
? Tàu có nằm trọn trong hầm không?
! Hệ đất: $E_1$, $E_2$ đồng thời, tàu vừa khít. Hệ tàu: $E_1$ xảy ra ở $-120$ m, trước $E_2$: đầu đã ló ra khi đuôi chưa vào, vì hầm chỉ dài 128 m.
? Hai kết luận trái nhau, ai đúng?
! Cả hai. "Nằm trọn trong hầm" đòi hai biến cố đồng thời, mà $E_1$, $E_2$ cách nhau kiểu không gian nên đồng thời hay không là tuỳ hệ.
= Bài nghịch lí: liệt kê biến cố, tính toạ độ từng biến cố ở hai hệ, rồi mới trả lời. Đừng tranh luận bằng lời.

#2.21
? Hai photon, hai ẩn $E_1$, $E_2$. Có những phương trình nào?
! Bảo toàn năng lượng và bảo toàn xung lượng dọc phương bay. Với photon, xung lượng là $E/c$.
? Trước huỷ cặp: năng lượng gồm những gì?
! Positron: $E=1+0,511=1,511$ MeV. Electron đứng yên: 0,511 MeV. Tổng 2,022 MeV. Quên năng lượng nghỉ của electron là lỗi hay gặp.
Xung lượng positron: $pc=\sqrt{1,511^2-0,511^2}=1,422$ MeV.
? Viết hệ phương trình.
! $E_1+E_2=2,022$ và $E_1-E_2=1,422$, vì photon 2 bay ngược.
? Giải và kiểm tra bằng bất biến.
! $E_1=1,722$ MeV, $E_2=0,300$ MeV.
$s=2m^2c^4+2mc^2E=2,066$ MeV², và với hai photon ngược chiều $s=4E_1E_2=2,066$. Khớp.
= Hai photon dọc một đường: tổng cho năng lượng, hiệu cho $pc$. Lấy trung bình cộng và nửa hiệu là xong.

#2.22
? Vì sao không lấy ngay hệ mặt đất và nói đồng hồ máy bay chậm lại?
! Vì mặt đất quay nên không phải hệ quán tính. Công thức giãn thời gian chỉ đúng trong hệ quán tính. Dùng hệ gắn với tâm Trái Đất, không quay.
? Trong hệ đó hai đồng hồ có tốc độ bao nhiêu?
! Mặt đất: 465 m/s về phía đông. Máy bay bay đông: $465+250=715$. Bay tây: $465-250=215$ m/s, tức vẫn đi về phía đông nhưng chậm hơn mặt đất.
? Tốc độ rất nhỏ so với $c$. Khai triển để có công thức tiện dùng.
! $\sqrt{1-u^2/c^2}\approx1-\dfrac{u^2}{2c^2}$: đồng hồ tốc độ $u$ chậm phần $\dfrac{u^2}{2c^2}$. So hai đồng hồ thì lấy hiệu:
$$\Delta\tau=-\frac{u_{mb}^2-u_{đất}^2}{2c^2}t$$
? Thay số với $t=40\cdot3600=1,44\cdot10^5$ s.
! Phía đông: $-\dfrac{715^2-465^2}{2\cdot9\cdot10^{16}}\cdot1,44\cdot10^5\approx-236$ ns.
Phía tây: $-\dfrac{215^2-465^2}{2\cdot9\cdot10^{16}}\cdot1,44\cdot10^5\approx+136$ ns: máy bay nhanh hơn mặt đất.
= Luôn hỏi hệ nào quán tính trước. Hiệu của hai bình phương, không phải bình phương của hiệu ($250^2$).

#2.23
? Đồng hồ ở mép chuyển động tròn. Tính thời gian riêng bằng cách nào?
! Cộng dồn $d\tau=\sqrt{1-u^2/c^2}\,dt$ dọc đường đi, trong hệ quán tính gắn với tâm. Tốc độ $u=\omega R$ không đổi nên tích phân thành phép nhân.
? Tính độ chậm sau một vòng.
! Một vòng $T=\dfrac{2\pi}\omega$: $\Delta\tau=T\left(1-\sqrt{1-\dfrac{\omega^2R^2}{c^2}}\right)\approx\dfrac{2\pi}\omega\cdot\dfrac{\omega^2R^2}{2c^2}=\dfrac{\pi\omega R^2}{c^2}$.
? Đồng hồ có gia tốc. Thuyết tương đối hẹp có còn dùng được không?
! Được, vì hệ ta đứng để tính là quán tính. Vật được quan sát có gia tốc thì không sao.
Giả thiết cần thêm: nhịp đồng hồ chỉ phụ thuộc tốc độ tức thời, không phụ thuộc gia tốc. Thí nghiệm với muon trong vòng tích trữ, gia tốc cỡ $10^{18}g$, đã xác nhận.
= Thuyết tương đối hẹp mô tả được vật có gia tốc. Điều kiện là hệ quy chiếu dùng để tính phải quán tính.

#2.24
? Nhận dạng: bài ngưỡng. Trạng thái cuối ở ngưỡng có gì đặc biệt?
! Đơteri và pion đứng yên trong hệ khối tâm: $\sqrt s=(m_d+m_\pi)c^2=1875,6+139,6=2015,2$ MeV.
? Viết $s$ ban đầu trong phòng thí nghiệm.
! Proton năng lượng $E$ bắn vào proton đứng yên: $s=2m_p^2c^4+2m_pc^2E$.
? Giải $E$ rồi $K$.
! $E=\dfrac{2015,2^2-2\cdot938,3^2}{2\cdot938,3}\approx1225,7$ MeV. $K=E-938,3\approx287$ MeV.
? So sánh với năng lượng nghỉ của pion và với bài 2.9.
! Gấp hơn hai lần 139,6 MeV, vì phần lớn động năng đi vào chuyển động khối tâm. Gần bằng ngưỡng tạo $\pi^0$ (280 MeV): $\pi^+$ nặng hơn 4,6 MeV nhưng được bù một phần nhờ năng lượng liên kết đơteri 2,2 MeV.
= Công thức chung cho bia đứng yên: $E_{ngưỡng}=\dfrac{(\sum m_{sau})^2-m_1^2-m_2^2}{2m_2}c^2$.

#2.25
? Trong cơ học Newton, hai định luật nào dùng được cho va chạm đàn hồi?
! Xung lượng: $\mathbf p=\mathbf p_1+\mathbf p_2$. Động năng: khối lượng như nhau nên $p^2=p_1^2+p_2^2$.
? Làm sao so sánh hai phương trình, một vectơ một vô hướng?
! Bình phương phương trình vectơ: $p^2=p_1^2+p_2^2+2\mathbf p_1\cdot\mathbf p_2$. So với phương trình kia: $\mathbf p_1\cdot\mathbf p_2=0$. Va chạm không xuyên tâm nên cả hai khác 0, vậy chúng vuông góc.
? Trong thuyết tương đối, $p^2$ liên hệ với $K$ thế nào?
! $p^2c^2=(K+mc^2)^2-m^2c^4=K^2+2Kmc^2$. Có thêm số hạng $K^2$ so với Newton.
? Lặp lại phép bình phương với $K=K_1+K_2$.
! $2p_1p_2c^2\cos\varphi=p^2c^2-p_1^2c^2-p_2^2c^2$. Các số hạng $2Kmc^2$ triệt tiêu nhờ bảo toàn, còn $K^2-K_1^2-K_2^2=2K_1K_2>0$.
Vậy $\cos\varphi>0$, góc nhỏ hơn $90°$.
= Bình phương phương trình xung lượng là cách lấy góc ra. Số hạng $K^2$ thừa ra chính là phần tương đối tính.

#2.26
? Thời gian sống 2,2 µs đo bằng đồng hồ nào?
! Đồng hồ đi cùng muon: thời gian riêng. Trong phòng thí nghiệm nó dài ra $\gamma$ lần.
? Tính $\gamma$ với $\beta=0,995$.
! $1-0,995^2=0,009975$, căn là 0,0999, nên $\gamma\approx10,0$.
? Tính quãng đường.
! $\ell=v\cdot\gamma\tau_0=0,995\cdot3\cdot10^8\cdot10,0\cdot2,2\cdot10^{-6}\approx6,6$ km.
? Trong hệ của muon, nó chỉ sống 2,2 µs. Nó giải thích thế nào việc đi được 6,6 km?
! Với muon, quãng đường 6,6 km co lại còn khoảng 660 m, và 2,2 µs là đủ. Hai cách kể, một kết quả.
= $\ell=\gamma\beta c\tau_0$. Nhờ vậy muon sinh ở tầng cao khí quyển xuống được tới mặt đất.

#2.27
? Đặt tên các vận tốc và chọn chiều dương.
! $V=0,8c$: tên lửa đối với Trái Đất, chiều dương là chiều bay. $u'=\pm0,6c$: tàu thăm dò đối với tên lửa, dấu cộng khi phóng về trước.
? Phóng về phía trước.
! $u=\dfrac{0,8+0,6}{1+0,48}c=\dfrac{1,4}{1,48}c\approx0,946c$.
? Phóng về phía sau: dấu nào đổi, ở mấy chỗ?
! Cả tử và mẫu: $u=\dfrac{0,8-0,6}{1-0,48}c=\dfrac{0,2}{0,52}c\approx0,385c$. Dương nên tàu thăm dò vẫn đi theo chiều tên lửa, chỉ chậm hơn.
? Newton cho $0,2c$. Vì sao kết quả đúng lại lớn hơn?
! Vì mẫu số nhỏ hơn 1. Khi trừ vận tốc, hiệu ứng tương đối làm kết quả lớn hơn phép trừ thường.
= Đổi chiều $u'$ thì đổi dấu ở cả tử lẫn mẫu.

#2.28
? Chiều dài co lại theo mọi phương hay chỉ một phương?
! Chỉ dọc phương chuyển động $x$. Vậy phải tách thanh thành hai hình chiếu.
? Hình chiếu trong $K'$ và trong $K$.
! $K'$: $L'_x=\cos30°=0,866$ m, $L'_y=0,5$ m. $\gamma=\frac53$ với $V=0,8c$, nên $L_x=0,866\cdot0,6=0,520$ m, $L_y=0,5$ m giữ nguyên.
? Ghép lại.
! $L=\sqrt{0,520^2+0,5^2}\approx0,721$ m. $\tan\theta=\dfrac{0,5}{0,520}$, $\theta\approx43,9°$.
? Góc tăng có hợp lí không?
! Có. Chiều ngang ngắn lại, chiều cao giữ nguyên thì thanh dốc hơn. Tổng quát $\tan\theta=\gamma\tan\theta'$.
= Tách hình chiếu, co một thành phần, rồi ghép lại. Đừng chia cả chiều dài cho $\gamma$.

#2.29
? Bước sóng quan sát dài hơn bước sóng gốc. Thiên hà ra xa hay lại gần?
! Ra xa (dịch về phía đỏ). Với bước sóng, hệ số là $\dfrac\lambda{\lambda_0}=\sqrt{\dfrac{1+\beta}{1-\beta}}>1$.
? Giải ra $\beta$ cho gọn.
! Bình phương, đặt $r=\left(\dfrac\lambda{\lambda_0}\right)^2$: $r(1-\beta)=1+\beta$, nên $\beta=\dfrac{r-1}{r+1}$.
? Thay số.
! $r=\left(\dfrac{700,0}{656,3}\right)^2=1,1376$, $\beta=\dfrac{0,1376}{2,1376}\approx0,0644$, $v\approx1,93\cdot10^4$ km/s.
? Kiểm tra bằng công thức gần đúng.
! $\Delta\lambda/\lambda_0=43,7/656,3=0,067$, gần 0,064. Tốc độ nhỏ nên hai cách sát nhau.
= Nhớ $\beta=\dfrac{r-1}{r+1}$ với $r$ là bình phương tỉ số bước sóng.

#2.30
? Năng lượng cần cung cấp là động năng. Công thức nào?
! $K=(\gamma-1)mc^2$. Không dùng $\frac12mv^2$ vì $v$ gần $c$.
? Tính $\gamma$.
! $\gamma=\dfrac1{\sqrt{1-0,81}}=\dfrac1{0,4359}=2,294$.
? Thay số.
! $K=1,294\cdot1\cdot9\cdot10^{16}\approx1,16\cdot10^{17}$ J.
? So với $\frac12mv^2$ thì lệch bao nhiêu?
! Cổ điển cho $0,405\cdot9\cdot10^{16}=3,6\cdot10^{16}$ J, nhỏ hơn hơn ba lần. Càng gần $c$ càng lệch, và ở $v=c$ thì $K$ vô hạn.
= $K=(\gamma-1)mc^2$. Không vật có khối lượng nào đạt được tốc độ $c$.

#2.31
? Cho $p$, hỏi $E$. Hệ thức nào không cần vận tốc?
! $E^2=(pc)^2+(mc^2)^2$: tam giác vuông với hai cạnh $pc=1$ GeV và $mc^2=0,9383$ GeV.
? Tính $E$, $K$.
! $E=\sqrt{1+0,8804}=1,371$ GeV. $K=E-mc^2=0,433$ GeV.
? Tốc độ tính từ đâu nhanh nhất?
! $\beta=\dfrac{pc}E=\dfrac1{1,371}=0,729$. Vì $p=\gamma mv$, $E=\gamma mc^2$, chia nhau thì $\gamma$ và $m$ mất.
= Đơn vị GeV, GeV/$c$, GeV/$c^2$ làm mọi $c$ biến mất. Nhớ $\beta=pc/E$.

#2.32
? Kaon đứng yên. Tổng xung lượng của hai pion bằng bao nhiêu?
! Bằng 0, nên hai pion bay ngược chiều với xung lượng bằng nhau. Khối lượng bằng nhau nên năng lượng cũng bằng nhau.
? Tính năng lượng mỗi pion.
! $E=\dfrac{497,6}2=248,8$ MeV. Đây là năng lượng toàn phần, gồm cả 139,6 MeV năng lượng nghỉ.
? Tính xung lượng và tốc độ.
! $pc=\sqrt{248,8^2-139,6^2}=205,9$ MeV. $\beta=\dfrac{205,9}{248,8}=0,828$.
= Phân rã thành hai hạt giống nhau: chia đôi năng lượng rồi dùng $E^2=p^2c^2+m^2c^4$. Hai hạt khác nhau thì không được chia đôi.

#2.33
? Va chạm mềm. Động năng có bảo toàn không? Cái gì chắc chắn bảo toàn?
! Động năng không bảo toàn. Xung lượng và năng lượng toàn phần (gồm cả năng lượng nghỉ) thì luôn bảo toàn.
? Xung lượng tổng cho biết gì về hạt tạo thành?
! Hai xung lượng bằng nhau, ngược chiều nên tổng bằng 0: hạt tạo thành đứng yên, năng lượng của nó là $Mc^2$.
? Tính $M$.
! $Mc^2=2\gamma mc^2$, $\gamma=1,25$, nên $M=2,5m$.
? Khối lượng tăng từ $2m$ lên $2,5m$. Phần thêm từ đâu?
! Từ động năng: $2(\gamma-1)mc^2=0,5mc^2$. Hạt mới "nóng" hơn, và năng lượng bên trong có khối lượng.
= Khối lượng không phải đại lượng cộng được. Bảo toàn là năng lượng toàn phần.

#2.34
? Muốn chứng minh không thể xảy ra, chọn hệ quy chiếu nào cho mâu thuẫn hiện rõ?
! Hệ khối tâm của cặp $e^+e^-$. Cặp hạt có khối lượng nên hệ này luôn tồn tại, và ở đó tổng xung lượng bằng 0.
? Trong hệ đó photon trước khi biến đổi phải thế nào?
! Phải có xung lượng 0. Nhưng photon có $p=E/c$, xung lượng 0 thì năng lượng cũng bằng 0, không tạo được gì. Mâu thuẫn.
? Có hạt nhân thì khác ở chỗ nào?
! Hạt nhân nhận bớt xung lượng, nên cả hai định luật thoả được. Ở ngưỡng, mọi hạt đứng yên trong hệ khối tâm: $\sqrt s=(M+2m_e)c^2$.
? Tính $s$ trước va chạm rồi cho bằng nhau.
! $s=(E+Mc^2)^2-E^2=M^2c^4+2EMc^2$. Bằng $(M+2m_e)^2c^4$, trừ $M^2c^4$ hai vế:
$2EMc^2=4Mm_ec^4+4m_e^2c^4$, nên $E=2m_ec^2\left(1+\dfrac{m_e}M\right)$.
? Hạt nhân nặng thì sao?
! $E\approx2m_ec^2=1,02$ MeV: hạt nhân nhận xung lượng mà gần như không lấy năng lượng. Nếu bia là electron ($M=m_e$) thì ngưỡng là $4m_ec^2$.
= Vật nặng là "chỗ dựa": lấy xung lượng, hầu như không lấy năng lượng.

#2.35
? Đề hỏi $E_1$. Hạt nào cần khử đi?
! Hạt 2. Viết $P_2=P-P_1$ rồi bình phương, vì $P_2^2=-m_2^2c^2$ đã biết.
? Khai triển.
! $-m_2^2c^2=-M^2c^2-m_1^2c^2-2P\cdot P_1$.
? Tính $P\cdot P_1$ khi hạt mẹ đứng yên.
! $P=(Mc,\mathbf0)$ nên $P\cdot P_1=-Mc\cdot\dfrac{E_1}c=-ME_1$. Dấu trừ do quy ước metric.
? Giải và kiểm tra.
! $$E_1=\frac{M^2+m_1^2-m_2^2}{2M}c^2$$
Đổi chỉ số được $E_2$; cộng lại $E_1+E_2=Mc^2$. Nếu $m_1=m_2$ thì mỗi hạt $\frac12Mc^2$. Đúng.
= Nên thuộc công thức này và nhớ cách dẫn: hạt nặng hơn lấy phần năng lượng lớn hơn.

#2.36
? Vectơ hiệp biến và phản biến khác nhau ở cách biến đổi. Viết hai luật.
! Phản biến: $\bar a^\mu=\Lambda^\mu{}_\nu a^\nu$. Hiệp biến: $\bar a_\mu=(\Lambda^{-1})^\nu{}_\mu a_\nu$. Hai ma trận nghịch đảo nhau để tích $a_\mu b^\mu$ không đổi.
? Đạo hàm theo toạ độ mới tính qua toạ độ cũ bằng gì?
! Quy tắc hàm hợp: $\dfrac\partial{\partial\bar x^\mu}=\dfrac{\partial x^\nu}{\partial\bar x^\mu}\dfrac\partial{\partial x^\nu}$. Cần $x$ theo $\bar x$, tức phép biến đổi ngược.
? Tính $\partial x^\nu/\partial\bar x^\mu$.
! $x^\nu=(\Lambda^{-1})^\nu{}_\mu\bar x^\mu$ nên đạo hàm là $(\Lambda^{-1})^\nu{}_\mu$. Vậy $\bar\partial_\mu=(\Lambda^{-1})^\nu{}_\mu\partial_\nu$: đúng luật hiệp biến. Vì thế ta viết chỉ số dưới cho $\partial_\mu$.
? Chứng minh $\Box$ bất biến.
! $\partial^\mu=g^{\mu\nu}\partial_\nu$ là phản biến: $\bar\partial^\mu=\Lambda^\mu{}_\lambda\partial^\lambda$. Nhân:
$$\bar\partial_\mu\bar\partial^\mu=(\Lambda^{-1})^\nu{}_\mu\Lambda^\mu{}_\lambda\,\partial_\nu\partial^\lambda=\delta^\nu_\lambda\,\partial_\nu\partial^\lambda=\partial_\nu\partial^\nu$$
? Ý nghĩa vật lí?
! $\Box=\nabla^2-\dfrac1{c^2}\partial_t^2$ có cùng dạng ở mọi hệ quán tính, nên phương trình sóng ánh sáng cũng vậy: tốc độ ánh sáng là $c$ với mọi người.
= Một chỉ số trên cộng một chỉ số dưới lấy tổng thì ra bất biến. $\partial/\partial x^\mu$ tự nhiên có chỉ số dưới.

#2.37
? "Kiểu thời gian hướng tương lai" viết thành điều kiện gì?
! Thành phần thời gian lớn hơn độ dài phần không gian: $a^0>|\mathbf a|$ (gồm cả $a^0>0$).
? Chọn hệ nào để chứng minh gọn nhất?
! Hệ mà $\mathbf a=\mathbf0$, luôn chọn được vì $a$ là kiểu thời gian. Khi đó tổng là $(a^0+b^0,\mathbf b)$.
? Kiểm tra điều kiện cho tổng.
! $a^0+b^0>b^0>|\mathbf b|$. Đúng. Vì kiểu và chiều thời gian không đổi khi đổi hệ, kết luận đúng ở mọi hệ.
? Áp dụng cho xung lượng bốn chiều. Khối lượng của hệ là gì?
! $M^2c^2=-(p_1+p_2)^2$. Trong hệ nghỉ của hạt 1: $M^2c^2=\left(m_1c+\dfrac{E_2}c\right)^2-\mathbf p_2^2=m_1^2c^2+m_2^2c^2+2m_1E_2$.
? So sánh với $(m_1+m_2)^2c^2$.
! $E_2\ge m_2c^2$ nên $2m_1E_2\ge2m_1m_2c^2$, suy ra $M\ge m_1+m_2$. Dấu bằng khi hạt 2 đứng yên đối với hạt 1. Nhiều hạt thì thêm từng hạt một.
= Phần chênh $M-\sum m$ là động năng trong hệ khối tâm chia $c^2$. Đây là nền tảng của mọi bài ngưỡng.

#2.38
? Vì sao dùng độ nhanh $\phi$ thay cho vận tốc?
! Vì vận tốc không cộng được nhưng độ nhanh thì cộng được: $\beta=\tanh\phi$, và công thức cộng vận tốc chính là công thức cộng của tanh.
? Ba lần $0,5c$. Có cách nào tránh bấm artanh không?
! Có: $e^{2\phi}=\dfrac{1+\beta}{1-\beta}$. Cộng $\phi$ thì nhân $e^{2\phi}$. Với $\beta=0,5$: $\dfrac{1,5}{0,5}=3$. Ba lần: $3^3=27$.
? Đổi ngược ra $\beta$.
! $\beta=\dfrac{27-1}{27+1}=\dfrac{13}{14}\approx0,929$.
? Kiểm tra bằng cộng từng bước.
! $\dfrac{0,5+0,5}{1,25}=0,8$; $\dfrac{0,8+0,5}{1,4}=0,929$. Khớp.
= Cộng nhiều vận tốc cùng phương: nhân các hệ số $\dfrac{1+\beta}{1-\beta}$ rồi đổi ngược.

#2.39
? 10 năm ánh sáng và $0,99c$ đo trong hệ nào?
! Cả hai trong hệ Trái Đất. Vậy thời gian Trái Đất tính như thường: $t=\dfrac{10}{0,99}\approx10,1$ năm.
? Đồng hồ trên tàu đo gì?
! Thời gian riêng, vì tàu có mặt ở cả hai biến cố khởi hành và tới nơi. $\gamma=\dfrac1{\sqrt{1-0,9801}}=7,09$, $\tau=\dfrac{10,1}{7,09}\approx1,42$ năm.
? Người trên tàu thấy đi 10 năm ánh sáng trong 1,42 năm. Họ có vượt $c$ không?
! Không. Với họ quãng đường co lại còn $10/7,09=1,41$ năm ánh sáng, đi với tốc độ $0,99c$ mất 1,42 năm.
= Không trộn quãng đường của hệ này với thời gian của hệ kia. Thời gian riêng luôn ngắn nhất.

#2.40
? "Lọt vào kho trong hệ của kho" nghĩa là gì về chiều dài?
! Trong hệ kho, thang chạy nên co lại còn $11/\gamma$. Cần $\dfrac{11}\gamma\le10$.
? Giải ra $\gamma$ rồi $\beta$.
! $\gamma\ge1,1$. $\beta=\sqrt{1-\dfrac1{\gamma^2}}\ge\sqrt{1-\dfrac1{1,21}}\approx0,417$.
? Người mang thang thấy kho chỉ còn 9,1 m, ngắn hơn thang 11 m. Có mâu thuẫn không?
! Không. "Lọt" nghĩa là hai đầu thang cùng ở trong kho tại một thời điểm, mà "cùng thời điểm" phụ thuộc hệ. Với người mang thang, đầu trước chạm cửa sau trước khi đuôi vào cửa trước.
= Đọc kĩ đề hỏi trong hệ nào. Co chừng 9% đã cần hơn 40% tốc độ ánh sáng.

#2.41
? Photon bay lên trong trường hấp dẫn thì mất gì?
! Mất năng lượng như vật ném lên. Photon năng lượng $E$ có "khối lượng" $E/c^2$, lên cao $h$ thì mất $\dfrac E{c^2}gh$. Tần số tỉ lệ với năng lượng nên giảm cùng tỉ lệ.
? Suy ra độ dịch tương đối.
! $\dfrac{\Delta f}f=\dfrac{gh}{c^2}=\dfrac{9,8\cdot22,5}{9\cdot10^{16}}\approx2,45\cdot10^{-15}$. Rất nhỏ, phải dùng hiệu ứng Mössbauer mới đo được.
? Tần số là nhịp đồng hồ. Vậy đồng hồ trên cao thế nào?
! Chạy nhanh hơn cũng theo tỉ lệ $gh/c^2$. Một ngày trên Everest:
$\dfrac{9,8\cdot8848}{9\cdot10^{16}}\cdot86400\approx8,3\cdot10^{-8}$ s, khoảng 83 ns.
? Có thiết bị hằng ngày nào phải hiệu chỉnh điều này?
! GPS. Vệ tinh ở cao nên đồng hồ chạy nhanh hơn, không hiệu chỉnh thì vị trí sai hàng kilômét mỗi ngày.
= Càng cao đồng hồ càng nhanh, phần $gh/c^2$ khi độ cao nhỏ so với bán kính Trái Đất.

#2.42
? Bán kính Schwarzschild là gì?
! Nén một khối lượng vào bên trong bán kính này thì ánh sáng không thoát ra được. Cách nhớ: đặt vận tốc thoát $\sqrt{2GM/r}=c$, được $r_s=\dfrac{2GM}{c^2}$ (trùng với kết quả đúng của thuyết tương đối rộng).
? Tính cho Trái Đất.
! $\dfrac{2\cdot6,67\cdot10^{-11}\cdot5,97\cdot10^{24}}{9\cdot10^{16}}\approx8,9\cdot10^{-3}$ m, cỡ 9 mm.
? Mặt Trời: tính lại từ đầu hay dùng tỉ lệ?
! $r_s$ tỉ lệ với $M$: Mặt Trời nặng gấp $3,33\cdot10^5$ lần nên $r_s\approx2,95$ km.
= Nhớ một số: 3 km cho mỗi khối lượng Mặt Trời.

#2.43
? Ghi dữ kiện và tính trước những gì dùng nhiều lần.
! $\gamma=\dfrac1{\sqrt{1-0,64}}=\dfrac53$. $ct=3\cdot10^8\cdot5\cdot10^{-6}=1500$ m. $x=1000$ m. Đổi tất cả ra mét thì công thức đối xứng và ít nhầm.
? Tính $x'$.
! $x'=\gamma(x-\beta ct)=\frac53(1000-1200)\approx-333$ m. Âm vì gốc $K'$ đã chạy tới 1200 m, vượt qua chỗ biến cố.
? Tính $t'$.
! $ct'=\gamma(ct-\beta x)=\frac53(1500-800)\approx1166,7$ m, nên $t'\approx3,89$ µs.
? Kiểm tra bằng gì?
! Khoảng bất biến: $x^2-(ct)^2=1000^2-1500^2=-1,25\cdot10^6$; $333,3^2-1166,7^2=-1,25\cdot10^6$ m². Khớp.
= Dùng cặp $(x,ct)$: $x'=\gamma(x-\beta ct)$, $ct'=\gamma(ct-\beta x)$. Luôn kiểm tra bằng $I$.

#2.44
? Dịch chuyển đỏ $z$ định nghĩa thế nào?
! $z=\dfrac{\lambda-\lambda_0}{\lambda_0}$, nên $\dfrac\lambda{\lambda_0}=1+z=4$. Bước sóng dài gấp 4.
? Viết Doppler tương đối tính và giải $\beta$.
! $1+z=\sqrt{\dfrac{1+\beta}{1-\beta}}$, bình phương: $16=\dfrac{1+\beta}{1-\beta}$, $\beta=\dfrac{16-1}{16+1}=\dfrac{15}{17}\approx0,882$.
? Dùng công thức gần đúng $\beta\approx z$ thì ra gì?
! $\beta=3$, vô lí. Công thức gần đúng chỉ dùng khi $z$ nhỏ.
= $\beta=\dfrac{(1+z)^2-1}{(1+z)^2+1}$. $z$ có thể lớn tuỳ ý mà $\beta$ vẫn nhỏ hơn 1.

#2.45
? Tỉ số khối lượng của tên lửa photon theo $\beta$ là gì? Thử dẫn lại nhanh.
! Bảo toàn: $M_ic^2=\gamma M_fc^2+E_\gamma$, $E_\gamma=\gamma M_f\beta c^2$, nên $\dfrac{M_i}{M_f}=\gamma(1+\beta)=\sqrt{\dfrac{1+\beta}{1-\beta}}$.
? Đề hỏi tỉ số này hay phần khối lượng biến thành bức xạ?
! Phần biến mất: $1-\dfrac{M_f}{M_i}$. Đừng dừng ở tỉ số.
? Tính hai trường hợp.
! (a) $\sqrt{\dfrac{1,6}{0,4}}=2$: biến một nửa. (b) $\sqrt{\dfrac{1,99}{0,01}}\approx14,1$: biến $1-\dfrac1{14,1}\approx93\%$.
= Đi càng nhanh thì cái giá tăng rất gắt: từ $0,6c$ lên $0,99c$ khối lượng còn lại giảm từ 50% xuống 7%.

#2.46
? Nhớ lại ý chính của bài 2.15: đối xứng cho điều gì?
! Mỗi hạt mang $\frac12(\gamma+1)mc^2$ và bay lệch góc $\varphi/2$ so với phương đầu, với $p=2p'\cos\dfrac\varphi2$.
? Tính bằng số luôn với $\gamma=2$, đặt $mc=1$ cho gọn.
! $p^2=\gamma^2-1=3$. Mỗi hạt có năng lượng 1,5 nên $p'^2=1,5^2-1=1,25$.
$\cos^2\dfrac\varphi2=\dfrac{p^2}{4p'^2}=\dfrac35$.
? Ra góc.
! $\cos\varphi=2\cdot\frac35-1=\frac15$, $\varphi\approx78,5°$. Khớp công thức $\dfrac{\gamma-1}{\gamma+3}=\dfrac15$.
= Không nhớ công thức thì vẫn làm được trong ba dòng: chia đôi năng lượng, tính $p$ và $p'$, lấy cosin.

#2.47
? "Tốc độ tương đối" đo trong hệ nào?
! Hệ gắn với một trong hai hạt. Trong phòng thí nghiệm khoảng cách hai hạt giảm với tốc độ $1,8c$, nhưng đó không phải vận tốc của vật nào cả nên không vi phạm gì.
? Chọn $V$ và $u$.
! Gắn $K'$ với hạt 1: $V=0,9c$. Hạt 2 có $u=-0,9c$. $u'=\dfrac{u-V}{1-uV/c^2}=\dfrac{-1,8}{1+0,81}c$.
? Tính.
! Độ lớn $\dfrac{1,8}{1,81}c\approx0,994c$.
= Hai vật ngược chiều: cộng ở tử, cộng ở mẫu. Kết quả luôn dưới $c$.

#2.48
? Muốn tạo một hạt khối lượng $M_Z$ thì $\sqrt s$ phải bằng bao nhiêu?
! $\sqrt s=M_Zc^2=91,19$ GeV, vì trong hệ khối tâm $Z^0$ đứng yên và toàn bộ năng lượng thành năng lượng nghỉ.
? Bia đứng yên: viết $s$. Số hạng nào bỏ được?
! $s=2m_e^2c^4+2m_ec^2E$. Số hạng đầu cỡ $10^{-6}$ GeV², bỏ được. Vậy $s\approx2m_ec^2E$.
? Tính $E$. Đổi $m_ec^2$ ra GeV.
! $m_ec^2=0,511\cdot10^{-3}$ GeV: $E=\dfrac{91,19^2}{2\cdot0,511\cdot10^{-3}}\approx8,1\cdot10^6$ GeV.
? Va chạm đối đầu thì sao?
! Tổng xung lượng bằng 0, phòng thí nghiệm chính là hệ khối tâm: $\sqrt s=2E$, $E=45,6$ GeV.
? Vì sao chênh nhau hơn trăm nghìn lần?
! Bia đứng yên thì $\sqrt s\propto\sqrt E$: hầu hết năng lượng bị giữ trong chuyển động của khối tâm. Đối đầu thì $\sqrt s\propto E$, không lãng phí.
= Bia cố định $\sqrt s\approx\sqrt{2mc^2E}$, đối đầu $\sqrt s=2E$. Đó là lí do có máy va chạm.

#2.49
? Tính khoảng bất biến và phân loại.
! $I=\Delta x^2-(c\Delta t)^2=25-9=16$ m² $>0$: kiểu không gian.
? Dấu này cho biết gì về thứ tự trước sau?
! Thứ tự không tuyệt đối: có hệ thấy $B$ trước $A$. Nếu $I<0$ thì câu trả lời là không, khỏi tính tiếp.
? Tìm điều kiện của $\beta$.
! $c\Delta t'=\gamma(c\Delta t-\beta\Delta x)=\gamma(3-5\beta)<0$ khi $\beta>0,6$.
? Cho ví dụ và kiểm tra.
! $\beta=0,8$, $\gamma=\frac53$: $c\Delta t'=\frac53(3-4)=-\frac53$ m, $\Delta x'=\frac53(5-2,4)=\frac{13}3$ m. $I=\dfrac{169-25}9=16$. Đúng.
= Kiểu không gian: $\beta=c\Delta t/\Delta x$ là hệ đồng thời; nhanh hơn nữa thì thứ tự đảo.

#2.50
? Có ba hệ và một vật. Vẽ sơ đồ mũi tên trước khi tính.
! Chọn chiều dương là chiều tàu 1. Đối với Trái Đất: tàu 1 có $+0,6c$, tàu 2 có $-0,6c$. Tàu thăm dò có $+0,6c$ đối với tàu 1.
? Bước 1: tàu thăm dò đối với Trái Đất.
! $\dfrac{0,6+0,6}{1+0,36}c=\dfrac{1,2}{1,36}c\approx0,882c$.
? Bước 2: đổi sang hệ tàu 2.
! Trái Đất chuyển động với $+0,6c$ đối với tàu 2, nên lại cộng: $\dfrac{0,882+0,6}{1+0,882\cdot0,6}c\approx0,969c$.
? Kiểm tra bằng độ nhanh.
! Hệ số $\dfrac{1+\beta}{1-\beta}$ của $0,6$ là 4. Ba lần: $64$. $\beta=\dfrac{63}{65}=0,969$. Khớp.
= Cộng vận tốc từng bước, mỗi bước ghi rõ "đối với ai". Bài này tương đương cộng ba lần $0,6c$.

#2.51
? Khác bài 2.18 ở chỗ nào? Đọc kĩ 500 MeV là gì.
! Đây là động năng. Năng lượng toàn phần của pion là 639,6 MeV: $\gamma=1+\dfrac{500}{139,6}=4,58$, $\gamma\beta=\sqrt{\gamma^2-1}=4,47$.
? Trong hệ nghỉ của pion, muon có năng lượng, xung lượng bao nhiêu?
! Không phụ thuộc pion bay nhanh hay chậm: $E^*=\dfrac{m_\pi^2+m_\mu^2}{2m_\pi}c^2=109,8$ MeV, $p^*c=29,8$ MeV.
? Lấy hai trường hợp biên.
! Bay về trước và bay ngược: $E=4,58\cdot109,8\pm4,47\cdot29,8$, được khoảng 636 và 370 MeV.
? Kiểm tra tính hợp lí.
! $E_{max}$ nhỏ hơn 639,6 MeV của pion, phần còn lại (cỡ 3 MeV) là của neutrino. Hợp lí.
= Đọc đề: "động năng" thì $\gamma=1+K/mc^2$, "năng lượng" thì $\gamma=E/mc^2$.

#2.52
? "Từ lúc đầu tàu vào đến lúc đuôi tàu ra": đầu tàu đi được quãng đường bao nhiêu?
! Chiều dài hầm cộng chiều dài tàu, giống bài tàu qua cầu ở phổ thông. Điều cần cẩn thận: hai chiều dài phải đo trong cùng một hệ.
? Hệ mặt đất.
! Hầm 160 m (riêng), tàu co còn $200/1,25=160$ m. Tổng 320 m, tốc độ $0,6c=1,8\cdot10^8$ m/s: $\Delta t\approx1,78$ µs.
? Hệ tàu.
! Tàu 200 m (riêng), hầm co còn 128 m. Tổng 328 m: $\Delta t'\approx1,82$ µs.
? Hai thời gian có liên hệ bằng $\gamma$ không?
! Không, vì hai biến cố xảy ra ở hai chỗ khác nhau trong cả hai hệ (đầu tàu ở cửa vào, đuôi tàu ở cửa ra). Không hệ nào đo thời gian riêng.
= Chỉ dùng $\Delta t=\gamma\Delta\tau$ khi có một hệ mà hai biến cố xảy ra cùng một chỗ.

#2.53
? Cùng kiểu bài 2.21. Viết năng lượng và xung lượng ban đầu.
! Positron $E=2+0,511=2,511$ MeV, $pc=\sqrt{2,511^2-0,511^2}=2,458$ MeV. Cộng electron đứng yên: tổng năng lượng 3,022 MeV.
? Hai phương trình cho hai photon.
! $E_1+E_2=3,022$; $E_1-E_2=2,458$ (photon 2 bay ngược).
? Giải.
! $E_1=2,740$ MeV, $E_2=0,282$ MeV.
? Kiểm tra. Photon phía sau có xu hướng gì khi positron nhanh hơn nữa?
! $4E_1E_2=3,09$ và $s=2\cdot0,511^2+2\cdot0,511\cdot2,511=3,09$ MeV². Khớp.
So với bài 2.21: $E_2$ giảm từ 0,300 xuống 0,282. Khi $E$ rất lớn, $E_2$ tiến tới $\frac12m_ec^2\approx0,256$ MeV.
= Tổng và hiệu. Photon phía sau không bao giờ dưới $\frac12m_ec^2$.

#2.54
? Đổi vòng/phút ra tốc độ của mép.
! $\omega=\dfrac{2\pi\cdot10^4}{60}=1047$ rad/s, $u=\omega R=104,7$ m/s.
? Tính $1-\sqrt{1-u^2/c^2}$ bằng máy tính bỏ túi thì gặp chuyện gì?
! $u^2/c^2\approx1,2\cdot10^{-13}$, máy làm tròn thành 0 hoặc mất hết chữ số. Phải khai triển trước: $1-\sqrt{1-\epsilon}\approx\dfrac\epsilon2$.
? Tính.
! $\dfrac{u^2}{2c^2}=\dfrac{104,7^2}{2\cdot9\cdot10^{16}}\approx6,1\cdot10^{-14}$. Quay suốt một năm mới lệch khoảng 2 µs.
= Tốc độ nhỏ so với $c$ thì luôn dùng khai triển $u^2/2c^2$, vừa nhanh vừa không mất chữ số.
`;
