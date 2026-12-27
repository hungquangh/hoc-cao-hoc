window.C2 = String.raw`
#2.1 F c
Tàu vũ trụ có chiều dài riêng 100 m bay qua Trái Đất với tốc độ $0,6c$. (a) Người trên Trái Đất đo được chiều dài của tàu là bao nhiêu? (b) Hai đồng hồ ở mũi và đuôi tàu đã đồng bộ trong HQC của tàu. Tại cùng một thời điểm của Trái Đất, người trên Trái Đất thấy hai đồng hồ đó chỉ lệch nhau bao nhiêu? Đồng hồ nào chỉ giờ muộn hơn?
>h (b) Người Trái Đất đọc hai đồng hồ cùng lúc: $\Delta t=0$. Dùng biến đổi ngược $\Delta t=\gamma(\Delta t'+V\Delta x'/c^2)$.
>s (a) $\gamma=\dfrac1{\sqrt{1-0,36}}=1,25$; $L=L_0/\gamma=80$ m.
(b) Trong $K'$ gắn với tàu, đuôi ở $x'=0$, mũi ở $x'=L_0$. Với $\Delta t=0$: $0=\gamma(\Delta t'+VL_0/c^2)$ nên
$$\Delta t'=t'_{mũi}-t'_{đuôi}=-\frac{VL_0}{c^2}=-\frac{0,6\cdot100}{3\cdot10^8}=-0,20\ \mu s$$
Đồng hồ ở đuôi chỉ thời điểm lớn hơn (đi trước) 0,20 µs. Quy tắc: trong HQC mà tàu chuyển động, đồng hồ phía trước chỉ thời điểm nhỏ hơn đồng hồ phía sau một lượng $L_0V/c^2$.
>a (a) $L$|80|m ; (b) Độ lệch|0.2|µs

#2.2 G c
Trong $K$, biến cố 1 xảy ra tại $x_1=0$, $t_1=0$; biến cố 2 tại $x_2=3$ km, $t_2=5$ µs. (a) Tìm khoảng giữa hai biến cố. (b) Có HQC nào trong đó hai biến cố đồng thời không? (c) Có HQC nào trong đó hai biến cố xảy ra cùng một chỗ không?
>h So sánh $c\Delta t$ với $\Delta x$. Đồng thời: $V=c^2\Delta t/\Delta x$. Cùng chỗ: $V=\Delta x/\Delta t$.
>s (a) $c\Delta t=1,5$ km. $I=-c^2\Delta t^2+\Delta x^2=-2,25+9=6,75$ km² $>0$: khoảng kiểu không gian.
(b) Có. $\Delta t'=\gamma(\Delta t-V\Delta x/c^2)=0$ khi $V=\dfrac{c^2\Delta t}{\Delta x}=c\cdot\dfrac{1,5}3=0,5c$ theo chiều dương trục $x$. Khi đó khoảng cách giữa hai biến cố là $\sqrt I\approx2,6$ km.
(c) Không, vì cần $V=\Delta x/\Delta t=2c>c$. Hai biến cố không thể có quan hệ nhân quả.
>a $I$|6.75|km² ; $V/c$ câu (b)|0.5|

#2.3 H s
Chứng minh hệ thức $1-\dfrac{u'^2}{c^2}=\dfrac{(1-V^2/c^2)(1-u^2/c^2)}{(1-Vu_x/c^2)^2}$.
>h Đặt $D=1-Vu_x/c^2$, thay công thức cộng vận tốc vào $c^2D^2(1-u'^2/c^2)$ rồi khai triển.
>s Từ $u'_x=\dfrac{u_x-V}D$, $u'_{y,z}=\dfrac{u_{y,z}}{\gamma D}$:
$$c^2D^2\left(1-\frac{u'^2}{c^2}\right)=c^2D^2-(u_x-V)^2-\left(1-\frac{V^2}{c^2}\right)(u_y^2+u_z^2)$$
Khai triển: $c^2D^2-(u_x-V)^2=c^2-2Vu_x+\dfrac{V^2u_x^2}{c^2}-u_x^2+2Vu_x-V^2=(c^2-u_x^2)\left(1-\dfrac{V^2}{c^2}\right)$.
Vế phải thành $\left(1-\dfrac{V^2}{c^2}\right)(c^2-u_x^2-u_y^2-u_z^2)=c^2\left(1-\dfrac{V^2}{c^2}\right)\left(1-\dfrac{u^2}{c^2}\right)$. Chia cho $c^2D^2$ được điều phải chứng minh.
Hệ quả: $\gamma_{u'}=\gamma\gamma_u\left(1-\dfrac{Vu_x}{c^2}\right)$.

#2.4 I
Trong thí nghiệm Lewis – Tolman: trong $K$ quả cầu 1 có vận tốc $(0,\pm u)$; quả cầu 2 đứng yên theo phương $x'$ trong $K'$ với vận tốc $(0,\mp u)$. Chứng minh rằng với định nghĩa $\mathbf p=\gamma_um\mathbf u$, thành phần $p_y$ của hệ được bảo toàn trong $K$ với mọi giá trị của $u$.
>h Đưa vận tốc quả cầu 2 về $K$, rồi dùng $\gamma_{u_2}=\gamma\gamma_u$ (hệ thức bài 2.3 với $u'_x=0$).
>s Quả cầu 1: $|p_{1y}|=\gamma_umu$.
Quả cầu 2 trong $K$ có vận tốc $(V,\mp u/\gamma)$. Áp dụng hệ thức bài 2.3 cho phép biến đổi ngược với $u'_x=0$: $\gamma_{u_2}=\gamma\gamma_u$. Vậy
$$|p_{2y}|=\gamma\gamma_um\cdot\frac u\gamma=\gamma_umu=|p_{1y}|$$
Hai thành phần ngược dấu nên trước va chạm $p_{1y}+p_{2y}=0$; sau va chạm cả hai đổi chiều, tổng vẫn bằng 0. Bảo toàn với mọi $u$.

#2.5 I c
Electron được gia tốc từ trạng thái nghỉ qua hiệu điện thế $U=1$ MV ($m_ec^2=0,511$ MeV). Tính năng lượng toàn phần, $\gamma$, tốc độ và xung lượng của electron. So sánh với kết quả tính theo cơ học cổ điển.
>h $K=eU$, $E=K+mc^2$, $\gamma=E/mc^2$, $pc=\sqrt{E^2-m^2c^4}$, $\beta=pc/E$.
>s $K=1$ MeV; $E=1,511$ MeV; $\gamma=\dfrac{1,511}{0,511}=2,957$; $\beta=\sqrt{1-1/\gamma^2}=0,941$.
$pc=\sqrt{1,511^2-0,511^2}=1,422$ MeV, tức $p=1,422$ MeV/$c=7,60\cdot10^{-22}$ kg·m/s.
Cổ điển: $v=\sqrt{2K/m_e}=c\sqrt{2\cdot1/0,511}=1,98c$: vô lí. Với electron, cơ học cổ điển chỉ dùng được khi $K\ll0,5$ MeV.
>a $E$|1.511|MeV ; $\gamma$|2.957| ; $v/c$|0.941| ; $pc$|1.422|MeV

#2.6 H s
Tia sáng trong $K'$ truyền theo phương hợp với trục $x'$ góc $\theta'$. (a) Tìm góc $\theta$ trong $K$ (hiện tượng tinh sai). (b) Một nguồn phát sáng đẳng hướng trong HQC riêng $K'$. Chứng minh rằng trong $K$ một nửa số photon tập trung trong hình nón có nửa góc ở đỉnh $\theta_{1/2}$ với $\sin\theta_{1/2}=1/\gamma$.
>h Cộng vận tốc ngược với $u'_x=c\cos\theta'$, $u'_y=c\sin\theta'$. Nửa số photon ứng với $\theta'<90°$.
>s (a) $\cos\theta=\dfrac{u_x}c=\dfrac{\cos\theta'+\beta}{1+\beta\cos\theta'}$, $\sin\theta=\dfrac{\sin\theta'}{\gamma(1+\beta\cos\theta')}$.
(b) Trong $K'$ một nửa số photon bay vào bán cầu $\theta'<90°$. Biên $\theta'=90°$ ứng với $\cos\theta_{1/2}=\beta$, $\sin\theta_{1/2}=\dfrac1\gamma$.
Khi $\gamma\gg1$, $\theta_{1/2}\approx1/\gamma$: bức xạ dồn về phía trước (hiệu ứng "đèn pha").

#2.7 F c
Anh $A$ ở lại Trái Đất, em $B$ bay đến một ngôi sao cách 4 năm ánh sáng với tốc độ $0,8c$ rồi quay về ngay. Mỗi người gửi cho người kia một tín hiệu sáng vào mỗi dịp sinh nhật (theo đồng hồ của mình). (a) Khi gặp lại, mỗi người già thêm bao nhiêu tuổi? (b) Mỗi người nhận được bao nhiêu tín hiệu, vào những khoảng thời gian nào?
>h Tần số nhận nhân hệ số Doppler $\sqrt{\frac{1-\beta}{1+\beta}}$ khi ra xa, nghịch đảo khi lại gần. Lưu ý $A$ thấy $B$ quay đầu muộn 4 năm.
>s (a) $A$: $2\cdot4/0,8=10$ năm. $B$: $\gamma=5/3$, thời gian riêng $10/\gamma=6$ năm.
(b) Hệ số Doppler khi ra xa $\sqrt{0,2/1,8}=1/3$; khi lại gần: 3.
$B$ nhận từ $A$: lượt đi 3 năm nhận với tần suất 1/3 mỗi năm, được 1 tín hiệu; lượt về 3 năm với tần suất 3, được 9 tín hiệu. Tổng 10: $A$ già thêm 10 tuổi.
$A$ nhận từ $B$: $B$ quay đầu lúc $t=5$ năm (theo $A$) ở cách 4 năm ánh sáng, ánh sáng lúc đó tới $A$ ở $t=9$ năm. Trong 9 năm đầu $A$ nhận $9\cdot\frac13=3$ tín hiệu; năm cuối nhận 3 tín hiệu. Tổng 6: $B$ già thêm 6 tuổi.
Kết quả của hai người phù hợp nhau. Bất đối xứng ở chỗ $B$ thấy thay đổi ngay khi quay đầu (giữa chuyến), còn $A$ thấy thay đổi muộn, sau 9 năm.
>a $A$ già thêm|10|năm ; $B$ già thêm|6|năm

#2.8 J c
Dùng bảo toàn xung lượng bốn chiều, chứng minh công thức Compton cho photon năng lượng $E$ tán xạ trên electron đứng yên, ra theo góc $\theta$ với năng lượng $E'$: $\dfrac1{E'}-\dfrac1E=\dfrac{1-\cos\theta}{m_ec^2}$.
>h Chuyển đại lượng không cần biết ($P'$ của electron) sang một vế rồi bình phương: $P'=k+P-k'$.
>s Gọi $k,k'$ là xung lượng bốn chiều của photon trước và sau, $P,P'$ của electron. $P'=k+P-k'$, bình phương:
$$-m_e^2c^2=k^2+k'^2+P^2+2k\cdot P-2k\cdot k'-2P\cdot k'$$
Với $k^2=k'^2=0$, $P^2=-m_e^2c^2$, $k\cdot P=-m_eE$, $P\cdot k'=-m_eE'$, $k\cdot k'=-\dfrac{EE'}{c^2}(1-\cos\theta)$, ta được
$$m_e(E-E')=\frac{EE'}{c^2}(1-\cos\theta)$$
Chia hai vế cho $m_eEE'$ được điều phải chứng minh. Với $E=hc/\lambda$: $\lambda'-\lambda=\dfrac h{m_ec}(1-\cos\theta)$.

#2.9 J c
Tìm động năng ngưỡng của proton bắn vào proton đứng yên để xảy ra phản ứng $p+p\to p+p+\pi^0$ ($m_pc^2=938,3$ MeV, $m_\pi c^2=135,0$ MeV).
>h Bất biến $s$: trước va chạm tính trong phòng thí nghiệm, ở ngưỡng các hạt sau đứng yên trong HQC khối tâm nên $\sqrt s=(2m_p+m_\pi)c^2$.
>s $s=2m_p^2c^4+2m_pc^2E=(2m_p+m_\pi)^2c^4$, suy ra
$$E=\frac{(2m_p+m_\pi)^2-2m_p^2}{2m_p}c^2,\qquad K=E-m_pc^2=m_\pi c^2\left(2+\frac{m_\pi}{2m_p}\right)\approx280\text{ MeV}$$
Ngưỡng lớn hơn nhiều năng lượng nghỉ của pion (135 MeV) vì phần lớn động năng phải dùng cho chuyển động của khối tâm.
>a $K$|279.7|MeV

#2.10 I s
Hạt khối lượng $m$ chịu lực không đổi $F$ dọc trục $x$ (trong HQC $K$), bắt đầu chuyển động từ trạng thái nghỉ ở gốc toạ độ. (a) Tìm $u(t)$, $x(t)$, chứng minh đường thế giới là hypebol. (b) Tìm thời gian riêng $\tau(t)$. (c) Một nhà du hành chịu gia tốc riêng $g=9,8$ m/s² trong 10 năm theo đồng hồ của mình. Người đó đi được bao xa đối với Trái Đất?
>h $dp/dt=F\Rightarrow\gamma_umu=Ft$, giải ra $u$. Rồi $x=\int u\,dt$, $\tau=\int dt/\gamma_u$. (c) dùng $g=F/m$.
>s (a) $\gamma_umu=Ft\Rightarrow u=\dfrac{Ft/m}{\sqrt{1+(Ft/mc)^2}}$. Tích phân:
$$x=\frac{mc^2}F\left[\sqrt{1+\left(\frac{Ft}{mc}\right)^2}-1\right]\Rightarrow\left(x+\frac{mc^2}F\right)^2-(ct)^2=\left(\frac{mc^2}F\right)^2$$
Đó là hypebol.
(b) $d\tau=\dfrac{dt}{\gamma_u}=\dfrac{dt}{\sqrt{1+(Ft/mc)^2}}\Rightarrow\tau=\dfrac{mc}F\operatorname{arsinh}\dfrac{Ft}{mc}$, tức $t=\dfrac{mc}F\sinh\dfrac{F\tau}{mc}$ và $x=\dfrac{mc^2}F\left(\cosh\dfrac{F\tau}{mc}-1\right)$.
(c) Lực dọc không đổi trong $K$ tương ứng gia tốc riêng không đổi $g=F/m$ vì $F_\parallel$ không đổi khi đổi HQC. Với $\tau=10$ năm: $g\tau/c\approx10,3$, $c^2/g\approx0,97$ năm ánh sáng, $x\approx0,97(\cosh10,3-1)\approx1,5\cdot10^4$ năm ánh sáng.

#2.11 F c
Tàu hoả dài riêng 300 m chạy với tốc độ $0,6c$. Hai tia sét đánh vào đầu và đuôi tàu, đồng thời trong HQC của tàu. Trong HQC mặt đất, hai tia sét cách nhau bao lâu, tia nào đánh trước?
>h Trong $K'$ của tàu $\Delta t'=0$, $\Delta x'=L_0$. Biến đổi ngược về mặt đất.
>s Đuôi ở $x'=0$, đầu ở $x'=L_0$, $\Delta t'=0$. Từ $t=\gamma(t'+Vx'/c^2)$:
$$t_{đầu}-t_{đuôi}=\frac{\gamma VL_0}{c^2}=\frac{1,25\cdot0,6\cdot300}{3\cdot10^8}=0,75\ \mu s$$
Tia sét ở đuôi đánh trước.
>a Khoảng thời gian|0.75|µs

#2.12 H c
Tàu vũ trụ chuyển động thẳng ra xa Trái Đất với tốc độ $0,6c$, phát tín hiệu vô tuyến tần số 100 MHz. (a) Trái Đất thu được tần số nào? (b) Khi tàu quay về với cùng tốc độ? (c) Trái Đất phát tín hiệu 100 MHz tới tàu và tàu phản xạ lại khi đang ra xa; tần số tín hiệu phản xạ về Trái Đất là bao nhiêu?
>h Hệ số Doppler $D=\sqrt{\frac{1-\beta}{1+\beta}}$. Phản xạ là hai lần Doppler liên tiếp.
>s (a) $f=f_0\sqrt{\dfrac{1-\beta}{1+\beta}}=100\sqrt{\dfrac{0,4}{1,6}}=50$ MHz.
(b) $100\cdot2=200$ MHz.
(c) Tàu nhận 50 MHz và phát lại 50 MHz (trong HQC của tàu); Trái Đất nhận $50\cdot\frac12=25$ MHz.
>a (a)|50|MHz ; (b)|200|MHz ; (c)|25|MHz

#2.13 I c
Tên lửa photon có khối lượng ban đầu $M_i$, đứng yên, phụt photon ra phía sau cho đến khi đạt tốc độ $v$ với khối lượng còn lại $M_f$. Chứng minh $\dfrac{M_i}{M_f}=\sqrt{\dfrac{1+\beta}{1-\beta}}$. Áp dụng cho $\beta=0,8$.
>h Gọi $E_\gamma$ là tổng năng lượng photon, viết bảo toàn năng lượng và xung lượng giữa trạng thái đầu và cuối, rồi khử $E_\gamma$.
>s Bảo toàn: $M_ic^2=\gamma M_fc^2+E_\gamma$; $0=\gamma M_fv-\dfrac{E_\gamma}c$.
Thế $E_\gamma=\gamma M_f\beta c^2$: $M_i=\gamma M_f(1+\beta)$, nên
$$\frac{M_i}{M_f}=\gamma(1+\beta)=\sqrt{\frac{1+\beta}{1-\beta}}$$
Với $\beta=0,8$: tỉ số bằng 3, hai phần ba khối lượng ban đầu biến thành bức xạ. Kết quả không phụ thuộc phụt nhanh hay chậm, chỉ cần photon bay đúng về phía sau.
>a $M_i/M_f$|3|

#2.14 J s
Nguyên tử khối lượng $M$ (ở trạng thái cơ bản), đứng yên ở trạng thái kích thích có năng lượng kích thích $\Delta E$, phát photon và trở về trạng thái cơ bản. Tính năng lượng photon. Vì sao photon phát ra không bị nguyên tử giống hệt hấp thụ cộng hưởng?
>h Phân rã hai hạt với một hạt không khối lượng: khối lượng đầu $M^*=M+\Delta E/c^2$.
>s Bảo toàn xung lượng bốn chiều: $P'=P^*-k$, bình phương: $M^2c^2=M^{*2}c^2-2M^*E_\gamma$, nên
$$E_\gamma=\frac{M^{*2}-M^2}{2M^*}c^2=\Delta E\left(1-\frac{\Delta E}{2M^*c^2}\right)$$
Photon có năng lượng nhỏ hơn $\Delta E$ một lượng bằng động năng giật lùi của nguyên tử. Để bị hấp thụ, photon lại phải cung cấp thêm động năng giật lùi cho nguyên tử hấp thụ, tức cần năng lượng lớn hơn $\Delta E$. Với tia gamma hạt nhân ($\Delta E\sim10$ keV, $Mc^2\sim50$ GeV) độ lệch $\Delta E^2/Mc^2\sim10^{-3}$ eV lớn hơn nhiều độ rộng vạch, nên không có hấp thụ cộng hưởng. Mössbauer (1958) khắc phục bằng cách cho cả tinh thể nhận xung lượng giật lùi.

#2.15 J s
Hạt khối lượng $m$, năng lượng $E=\gamma mc^2$, va chạm đàn hồi với hạt giống hệt đứng yên; sau va chạm hai hạt bay ra đối xứng qua phương ban đầu. Tìm góc $\varphi$ giữa hai phương bay ra. So sánh với cơ học cổ điển.
>h Đối xứng: mỗi hạt có năng lượng $(E+mc^2)/2$ và cùng $p'$; $p=2p'\cos\alpha$ với $\alpha=\varphi/2$.
>s Mỗi hạt có năng lượng $\frac12(E+mc^2)$, xung lượng $p'$ hợp với phương đầu góc $\alpha=\varphi/2$. $p^2c^2=E^2-m^2c^4$; $p'^2c^2=\frac14(E+mc^2)^2-m^2c^4$.
$$\cos^2\alpha=\frac{p^2}{4p'^2}=\frac{E^2-m^2c^4}{(E+mc^2)^2-4m^2c^4}=\frac{(E-mc^2)(E+mc^2)}{(E-mc^2)(E+3mc^2)}=\frac{\gamma+1}{\gamma+3}$$
$$\cos\varphi=2\cos^2\alpha-1=\frac{\gamma-1}{\gamma+3}>0\Rightarrow\varphi<90°$$
Khi $\gamma\to1$: $\varphi\to90°$ (kết quả cổ điển). Với $\gamma=3$: $\cos\varphi=1/3$, $\varphi\approx70,5°$.
>a $\varphi$ khi $\gamma=3$|70.5|độ

#2.16 J
(a) Chứng minh rằng năng lượng của hạt 2 đo trong HQC nghỉ của hạt 1 là $E_{2/1}=-p_{1\mu}p_2^\mu/m_1$. (b) Hai hạt chuyển động ngược chiều nhau, mỗi hạt có tốc độ $0,6c$ trong phòng thí nghiệm. Tìm tốc độ của hạt này đối với hạt kia bằng cách dùng bất biến trên.
>h Tích vô hướng là bất biến nên tính nó trong HQC tiện nhất: nơi $p_1^\mu=(m_1c,\mathbf 0)$.
>s (a) $p_1\cdot p_2$ là bất biến. Trong HQC nghỉ của hạt 1, $p_1^\mu=(m_1c,\mathbf0)$: $p_1\cdot p_2=-m_1c\cdot\dfrac{E_{2/1}}c=-m_1E_{2/1}$.
(b) Phòng thí nghiệm: $p_1=m\gamma(c,v)$, $p_2=m\gamma(c,-v)$, $-p_1\cdot p_2=m^2\gamma^2(c^2+v^2)$. Hệ số Lorentz tương đối
$$\gamma_{td}=\gamma^2(1+\beta^2)=1,25^2\cdot1,36=2,125\Rightarrow\beta_{td}=\sqrt{1-\frac1{2,125^2}}=0,882$$
Kiểm tra bằng cộng vận tốc: $\dfrac{1,2}{1,36}=0,882$.
>a $v_{td}/c$|0.882|

#2.17 H c
Phi hành gia trên tàu $A$ thấy tàu $B$ lao tới với tốc độ $0,8c$. Tàu $B$ bắn về phía $A$ một tên lửa với tốc độ $0,5c$ đối với $B$. (a) Phi hành gia trên $A$ thấy tên lửa có tốc độ bao nhiêu? (b) Theo cơ học Newton thì sao?
>h Cộng hai vận tốc cùng phương, cùng chiều.
>s (a) Chọn chiều dương từ $B$ về $A$: $u=\dfrac{0,8+0,5}{1+0,8\cdot0,5}c=\dfrac{1,3}{1,4}c\approx0,929c$.
(b) $1,3c$, lớn hơn tốc độ ánh sáng.
>a (a) $u/c$|0.929|

#2.18 J s
Pion $\pi^+$ có năng lượng $E_\pi=1$ GeV phân rã trong khi bay: $\pi^+\to\mu^++\nu_\mu$ ($m_\pi c^2=139,6$ MeV, $m_\mu c^2=105,7$ MeV). Tìm khoảng giá trị năng lượng của muon trong phòng thí nghiệm.
>h Hai bước: tính $E^*$, $p^*$ trong HQC nghỉ của pion; rồi biến đổi Lorentz $E_\mu=\gamma E^*+\gamma\beta p^*c\cos\theta^*$.
>s HQC nghỉ của pion: $E^*=\dfrac{m_\pi^2+m_\mu^2}{2m_\pi}c^2=109,8$ MeV, $p^*c=\sqrt{E^{*2}-m_\mu^2c^4}=29,8$ MeV.
Pion: $\gamma=\dfrac{1000}{139,6}=7,16$, $\gamma\beta=\sqrt{\gamma^2-1}=7,09$.
$E_\mu=\gamma E^*+\gamma\beta p^*c\cos\theta^*$, muon bay đẳng hướng trong HQC nghỉ nên $\cos\theta^*$ từ $-1$ đến 1:
$$E_{min}=\gamma E^*-\gamma\beta p^*c\approx575\text{ MeV},\qquad E_{max}=\gamma E^*+\gamma\beta p^*c\approx998\text{ MeV}$$
>a $E_{min}$|575|MeV ; $E_{max}$|998|MeV

#2.19 G s
Tín hiệu nhanh hơn ánh sáng và quan hệ nhân quả. Giả sử có tín hiệu truyền với tốc độ $u>c$. $A$ đứng yên ở gốc toạ độ của $K$ phát tín hiệu lúc $t=0$ tới $B$ đứng yên tại $x=L$. (a) Chứng minh rằng trong HQC $K'$ chuyển động với vận tốc $V$ thoả mãn $c^2/u<V<c$, tín hiệu được nhận trước khi được phát. (b) Giải thích vì sao điều đó dẫn tới mâu thuẫn nhân quả.
>h Biến cố phát $(0, 0)$, nhận $x=L$, $t=L/u$. Xét dấu $\Delta t'$.
>s (a) Trong $K'$:
$$\Delta t'=\gamma\left(\frac Lu-\frac{VL}{c^2}\right)=\gamma L\left(\frac1u-\frac V{c^2}\right)<0\quad\text{khi }V>\frac{c^2}u$$
Vì $u>c$ nên $c^2/u<c$: luôn có HQC như vậy.
(b) Giả sử một người $C$ chuyển động cùng $K'$ đi ngang qua $B$ đúng lúc $B$ nhận tín hiệu và nhận lại tin từ $B$. $C$ dùng cùng loại tín hiệu (tốc độ $u$ trong HQC của $C$) gửi ngược về vị trí $A$. Tính tương tự cho thấy có thể chọn tham số để tín hiệu trả lời tới $A$ trước $t=0$. Khi đó $A$ nhận được trả lời trước khi gửi câu hỏi và có thể quyết định không gửi nữa: mâu thuẫn logic. Vậy tín hiệu, năng lượng, thông tin không thể truyền nhanh hơn $c$. Vận tốc pha hay vận tốc biểu kiến lớn hơn $c$ không mang tín hiệu nên không trái điều này.

#2.20 F c
Đoàn tàu có chiều dài riêng $L_0=200$ m chạy với tốc độ $0,6c$ qua đường hầm có chiều dài riêng 160 m. Trong HQC mặt đất, lúc $t=0$ đuôi tàu ở cửa vào $x=0$. Lập bảng toạ độ $(x,ct)$ và $(x',ct')$ trong HQC tàu của bốn biến cố: $E_1$ đầu tàu tới cửa ra; $E_2$ đuôi tàu ở cửa vào; $E_3$ đầu tàu ở cửa vào; $E_4$ đuôi tàu tới cửa ra. Trong HQC nào tàu nằm trọn trong hầm?
>h Trong $K$ tàu dài $200/1,25=160$ m. Đặt gốc $K'$ tại đuôi tàu: đuôi $x=0,6ct$, đầu $x=0,6ct+160$.
>s $\gamma=1,25$: trong HQC đất tàu dài đúng 160 m, bằng hầm. Dùng $x'=\gamma(x-\beta ct)$, $ct'=\gamma(ct-\beta x)$ (đơn vị m):
$E_2$: $x=0$, $ct=0$; $x'=0$, $ct'=0$.
$E_1$: $x=160$, $ct=0$; $x'=200$, $ct'=-120$.
$E_3$: $x=0$, $ct=-266,7$; $x'=200$, $ct'=-333,3$.
$E_4$: $x=160$, $ct=266,7$; $x'=0$, $ct'=213,3$.
HQC mặt đất: $E_1$, $E_2$ đồng thời, tại $t=0$ tàu vừa khít trong hầm. HQC tàu: hầm chỉ dài $160/1,25=128$ m, $E_1$ xảy ra trước $E_2$ ($ct'=-120$ m so với 0): đầu tàu đã ra khỏi hầm trước khi đuôi vào hầm, tàu không bao giờ nằm trọn trong hầm.
Hai biến cố $E_1$, $E_2$ cách nhau khoảng kiểu không gian ($I=160^2>0$) nên thứ tự của chúng phụ thuộc HQC, không có mâu thuẫn.
>a $ct'$ của $E_1$|-120|m ; $ct'$ của $E_4$|213.3|m

#2.21 J s
Positron có động năng 1 MeV huỷ cặp với electron đứng yên, tạo ra hai photon bay dọc theo phương chuyển động của positron (một photon bay về phía trước, một về phía sau). Tìm năng lượng của hai photon ($m_ec^2=0,511$ MeV).
>h Hai ẩn, hai phương trình: tổng năng lượng $E+m_ec^2$; hiệu năng lượng bằng $pc$ của positron.
>s $E=1,511$ MeV, $pc=\sqrt{1,511^2-0,511^2}=1,422$ MeV.
Năng lượng: $E_1+E_2=1,511+0,511=2,022$ MeV. Xung lượng: $E_1-E_2=pc=1,422$ MeV.
$$E_1=\frac{2,022+1,422}2=1,722\text{ MeV},\qquad E_2=\frac{2,022-1,422}2=0,300\text{ MeV}$$
Kiểm tra bằng bất biến: $\sqrt s=\sqrt{2m^2c^4+2mc^2E}=1,437$ MeV và $4E_1E_2=2,066=s$.
>a $E$ phía trước|1.722|MeV ; $E$ phía sau|0.300|MeV

#2.22 F s
Ước lượng hiệu ứng thuyết tương đối hẹp trong thí nghiệm Hafele – Keating. Máy bay bay dọc xích đạo với tốc độ 250 m/s đối với mặt đất trong 40 giờ. Mặt đất ở xích đạo chuyển động với tốc độ 465 m/s trong HQC quán tính gắn với tâm Trái Đất. So sánh đồng hồ trên máy bay với đồng hồ mặt đất (chỉ tính hiệu ứng chuyển động) khi máy bay bay (a) về phía đông, (b) về phía tây.
>h Dùng HQC gắn với tâm Trái Đất (không quay). Đồng hồ tốc độ $u$ chậm phần $u^2/2c^2$; lấy hiệu của hai đồng hồ.
>s Trong HQC quán tính gắn với tâm Trái Đất, đồng hồ tốc độ $u$ chậm đi phần $u^2/(2c^2)$. Độ lệch sau thời gian $t=1,44\cdot10^5$ s: $\Delta\tau=-\dfrac{u_{mb}^2-u_{đất}^2}{2c^2}t$.
(a) Phía đông: $u_{mb}=465+250=715$ m/s, $\Delta\tau\approx-\dfrac{715^2-465^2}{2\cdot9\cdot10^{16}}\cdot1,44\cdot10^5\approx-236$ ns (đồng hồ máy bay chậm hơn).
(b) Phía tây: $u_{mb}=215$ m/s, $\Delta\tau\approx+136$ ns (nhanh hơn).
Bất đối xứng đông – tây chỉ hiểu được khi tính trong HQC quán tính, không phải HQC gắn với mặt đất quay. Thực nghiệm còn cộng thêm hiệu ứng hấp dẫn do độ cao, cỡ $+150$ ns.
>a (a) Độ lớn|236|ns ; (b) Độ lớn|136|ns

#2.23 F
Đồng hồ gắn ở mép một đĩa quay đều với vận tốc góc $\omega$, bán kính $R$. (a) Sau một vòng quay (theo đồng hồ ở tâm), đồng hồ ở mép chậm hơn bao nhiêu? (b) Đồng hồ ở mép có cảm thấy gia tốc. Kết quả (a) có mâu thuẫn với việc chỉ dùng thuyết tương đối hẹp không?
>h Thời gian riêng $\tau=\int\sqrt{1-u^2/c^2}\,dt$ với $u=\omega R$ không đổi.
>s (a) Đồng hồ ở tâm đứng yên trong HQC quán tính, đồng hồ mép có tốc độ $\omega R$. Sau $T=2\pi/\omega$:
$$\Delta\tau=T\left(1-\sqrt{1-\frac{\omega^2R^2}{c^2}}\right)\approx\frac{\pi\omega R^2}{c^2}$$
(b) Không mâu thuẫn. Thời gian riêng được tính dọc theo đường thế giới trong một HQC quán tính; đồng hồ không cần có gia tốc bằng 0, chỉ cần nhịp của nó phụ thuộc vận tốc tức thời ("giả thiết đồng hồ"). Thí nghiệm với muon trong vòng tích trữ (gia tốc hướng tâm cỡ $10^{18}g$) xác nhận giả thiết này.

#2.24 J c
Tìm động năng ngưỡng của proton bắn vào proton đứng yên để xảy ra phản ứng $p+p\to d+\pi^+$ ($m_pc^2=938,3$ MeV, $m_dc^2=1875,6$ MeV, $m_\pi c^2=139,6$ MeV). So sánh với năng lượng nghỉ của pion.
>h Như bài 2.9 nhưng $\sqrt s=(m_d+m_\pi)c^2$.
>s $2m_p^2+2m_pE/c^2=(m_d+m_\pi)^2$:
$$E_{ng}=\frac{(m_d+m_\pi)^2-2m_p^2}{2m_p}c^2=\frac{2015,2^2-2\cdot938,3^2}{2\cdot938,3}\approx1225,7\text{ MeV}$$
$K\approx287$ MeV, gấp khoảng hai lần năng lượng nghỉ của pion. Gần bằng ngưỡng của $p+p\to p+p+\pi^0$ (280 MeV): $\pi^+$ nặng hơn $\pi^0$ khoảng 4,6 MeV nhưng năng lượng liên kết 2,2 MeV của đơteri bù lại một phần.
>a $K$|287.4|MeV

#2.25 J
Quả cầu thứ nhất va chạm đàn hồi không xuyên tâm với quả cầu giống hệt đứng yên. Chứng minh rằng (theo cơ học Newton) sau va chạm hai quả cầu chuyển động theo hai phương vuông góc. Trong thuyết tương đối, góc đó nhỏ hơn hay lớn hơn 90°?
>h Bình phương $\mathbf p=\mathbf p_1+\mathbf p_2$ rồi so với bảo toàn năng lượng. Trường hợp tương đối: $p^2c^2=K^2+2Kmc^2$.
>s Newton: $\mathbf p=\mathbf p_1+\mathbf p_2$ và $p^2=p_1^2+p_2^2$ (bảo toàn động năng). Bình phương phương trình đầu: $2\mathbf p_1\cdot\mathbf p_2=0$. Va chạm không xuyên tâm nên cả hai khác 0, suy ra hai phương vuông góc.
Tương đối: $p^2c^2=K^2+2Kmc^2$ cho mỗi hạt và $K=K_1+K_2$:
$$2p_1p_2c^2\cos\varphi=p^2c^2-p_1^2c^2-p_2^2c^2=K^2-K_1^2-K_2^2=2K_1K_2>0$$
Vậy $\cos\varphi>0$: góc nhỏ hơn 90°.

#2.26 F c
Muon có thời gian sống riêng 2,2 µs, chuyển động với tốc độ $0,995c$. Tính quãng đường trung bình muon đi được trước khi phân rã.
>h Thời gian sống trong HQC phòng thí nghiệm là $\gamma\tau_0$.
>s $\gamma=\dfrac1{\sqrt{1-0,995^2}}\approx10,0$. $\ell=\gamma v\tau_0=10,0\cdot0,995\cdot3\cdot10^8\cdot2,2\cdot10^{-6}\approx6,6$ km. Nếu không có giãn thời gian chỉ được khoảng 660 m.
>a $\ell$|6.58|km

#2.27 H c
Tên lửa bay với tốc độ $0,8c$ đối với Trái Đất, phóng một tàu thăm dò với tốc độ $0,6c$ đối với tên lửa. Tìm tốc độ của tàu thăm dò đối với Trái Đất khi nó được phóng (a) về phía trước, (b) về phía sau.
>h $u=\dfrac{V+u'}{1+Vu'/c^2}$ với $u'=\pm0,6c$.
>s (a) $u=\dfrac{0,8+0,6}{1+0,48}c=\dfrac{1,4}{1,48}c\approx0,946c$.
(b) $u=\dfrac{0,8-0,6}{1-0,48}c=\dfrac{0,2}{0,52}c\approx0,385c$, vẫn cùng chiều với tên lửa.
>a (a) $u/c$|0.946| ; (b) $u/c$|0.385|

#2.28 H c
Thanh dài 1 m nằm trong mặt phẳng $x'y'$, hợp với trục $x'$ góc 30° trong HQC riêng $K'$. $K'$ chuyển động với tốc độ $0,8c$ dọc trục $x$. Tìm chiều dài của thanh và góc hợp với trục $x$ trong $K$.
>h Chỉ hình chiếu dọc $x$ bị co, hình chiếu $y$ giữ nguyên.
>s $L_x=\dfrac{\cos30°}\gamma=0,866\cdot0,6=0,520$ m; $L_y=\sin30°=0,5$ m.
$L=\sqrt{0,520^2+0,5^2}\approx0,721$ m; $\tan\theta=\dfrac{0,5}{0,520}\Rightarrow\theta\approx43,9°$.
>a $L$|0.721|m ; $\theta$|43.9|độ

#2.29 H c
Vạch $H_\alpha$ (656,3 nm) trong phổ của một thiên hà được quan sát ở bước sóng 700,0 nm. Tìm tốc độ ra xa của thiên hà.
>h $\dfrac\lambda{\lambda_0}=\sqrt{\dfrac{1+\beta}{1-\beta}}$, giải ra $\beta$ theo bình phương tỉ số.
>s Đặt $r=\left(\dfrac{700,0}{656,3}\right)^2=1,1376$. $\beta=\dfrac{r-1}{r+1}=\dfrac{0,1376}{2,1376}\approx0,0644$, $v\approx1,93\cdot10^4$ km/s.
>a $v/c$|0.0644|

#2.30 I c
Tính năng lượng cần thiết để gia tốc vật 1 kg từ trạng thái nghỉ đến tốc độ $0,9c$.
>h $K=(\gamma-1)mc^2$.
>s $\gamma=\dfrac1{\sqrt{1-0,81}}=2,294$; $K=1,294\cdot1\cdot9\cdot10^{16}\approx1,16\cdot10^{17}$ J.
>a $K$|1.165|·10¹⁷ J

#2.31 I c
Proton ($m_pc^2=938,3$ MeV) có xung lượng 1 GeV/$c$. Tính năng lượng toàn phần, động năng và tốc độ.
>h $E=\sqrt{p^2c^2+m^2c^4}$, $K=E-mc^2$, $\beta=pc/E$.
>s $E=\sqrt{1^2+0,9383^2}=1,371$ GeV; $K=1,371-0,938=0,433$ GeV; $v=\dfrac{pc}Ec=\dfrac1{1,371}c=0,729c$.
>a $E$|1.371|GeV ; $K$|0.433|GeV ; $v/c$|0.729|

#2.32 J c
Kaon $K^0$ (497,6 MeV/$c^2$) đứng yên phân rã thành $\pi^+$ và $\pi^-$ (139,6 MeV/$c^2$). Tính năng lượng, xung lượng và tốc độ của mỗi pion.
>h Hai hạt cùng khối lượng, xung lượng đối nhau nên chia đều năng lượng.
>s $E=\dfrac{497,6}2=248,8$ MeV; $p=\sqrt{248,8^2-139,6^2}=205,9$ MeV/$c$; $v=\dfrac{205,9}{248,8}c=0,828c$. Hai pion bay ngược chiều nhau.
>a $E$|248.8|MeV ; $pc$|205.9|MeV ; $v/c$|0.828|

#2.33 J c
Hai hạt cùng khối lượng $m$, chuyển động ngược chiều với tốc độ $0,6c$, va chạm và dính vào nhau. Tìm khối lượng và vận tốc của hạt tạo thành.
>h Tổng xung lượng bằng 0; năng lượng toàn phần chuyển hết thành $Mc^2$.
>s Xung lượng tổng bằng 0 nên hạt tạo thành đứng yên. $Mc^2=2\gamma mc^2\Rightarrow M=2\cdot1,25m=2,5m$. Lớn hơn $2m$: động năng đã chuyển thành năng lượng nghỉ.
>a $M/m$|2.5|

#2.34 J s
Chứng minh rằng một photon tự do không thể biến thành cặp electron – positron. Tìm năng lượng ngưỡng của photon để tạo cặp khi va chạm với hạt nhân khối lượng $M$ đứng yên.
>h Phần đầu: xét HQC khối tâm của cặp. Phần sau: ở ngưỡng $\sqrt s=(M+2m_e)c^2$.
>s Giả sử được. Cặp $e^+e^-$ có khối lượng hệ $\ge2m_e>0$ nên có HQC khối tâm, trong đó tổng xung lượng bằng 0. Nhưng photon có $p=E/c\ne0$ trong mọi HQC. Mâu thuẫn. (Theo bất biến: $k^2=0$ còn $(p_++p_-)^2\le-4m_e^2c^2$.)
Với hạt nhân: trước va chạm $s=(E+Mc^2)^2-E^2=M^2c^4+2EMc^2$; ở ngưỡng $s=(M+2m_e)^2c^4$. Suy ra $2EM=4m_eMc^2+4m_e^2c^2$, tức
$$E=2m_ec^2\left(1+\frac{m_e}M\right)$$
Hạt nhân nặng ($M\gg m_e$): $E\approx2m_ec^2=1,02$ MeV.

#2.35 J c
Hạt khối lượng $M$ đứng yên phân rã thành hai hạt khối lượng $m_1$, $m_2$. Tìm năng lượng của hạt thứ nhất.
>h Viết $P_2=P-P_1$ rồi bình phương để hạt 2 biến mất.
>s $P_2=P-P_1$, bình phương: $-m_2^2c^2=-M^2c^2-m_1^2c^2-2P\cdot P_1$, với $P\cdot P_1=-Mc\cdot\dfrac{E_1}c=-ME_1$:
$$E_1=\frac{M^2+m_1^2-m_2^2}{2M}c^2$$
Đổi chỉ số được $E_2$; kiểm tra $E_1+E_2=Mc^2$. Nên thuộc công thức này, nhiều bài phân rã chỉ là thay số.

#2.36 G s
Chứng minh rằng $\partial_\mu=\partial/\partial x^\mu$ biến đổi như vectơ hiệp biến; từ đó chứng minh $\Box=\partial_\mu\partial^\mu$ là toán tử bất biến.
>h Đạo hàm hàm hợp: $\frac\partial{\partial\bar x^\mu}=\frac{\partial x^\nu}{\partial\bar x^\mu}\frac\partial{\partial x^\nu}$, trong đó $x=\Lambda^{-1}\bar x$.
>s $\bar x^\mu=\Lambda^\mu{}_\nu x^\nu$ nên $x^\nu=(\Lambda^{-1})^\nu{}_\mu\bar x^\mu$. Quy tắc hàm hợp:
$$\bar\partial_\mu=\frac{\partial x^\nu}{\partial\bar x^\mu}\frac\partial{\partial x^\nu}=(\Lambda^{-1})^\nu{}_\mu\,\partial_\nu$$
Đó là luật biến đổi của vectơ hiệp biến: với $a_\mu=g_{\mu\nu}a^\nu$, từ $\Lambda^Tg\Lambda=g$ ta có $\bar a_\mu=(\Lambda^{-1})^\nu{}_\mu a_\nu$.
Nâng chỉ số: $\partial^\mu=g^{\mu\nu}\partial_\nu$ biến đổi như vectơ phản biến $\bar\partial^\mu=\Lambda^\mu{}_\lambda\partial^\lambda$. Do đó $\bar\partial_\mu\bar\partial^\mu=(\Lambda^{-1})^\nu{}_\mu\Lambda^\mu{}_\lambda\partial_\nu\partial^\lambda=\delta^\nu_\lambda\partial_\nu\partial^\lambda=\partial_\nu\partial^\nu$.
Vậy $\Box=\nabla^2-\dfrac1{c^2}\dfrac{\partial^2}{\partial t^2}$ bất biến: phương trình sóng $\Box\psi=0$ có cùng dạng trong mọi HQC quán tính.

#2.37 G s
Chứng minh rằng tổng của hai vectơ kiểu thời gian hướng về tương lai là vectơ kiểu thời gian hướng về tương lai. Suy ra khối lượng của một hệ hạt không nhỏ hơn tổng khối lượng các hạt.
>h Chọn HQC trong đó vectơ thứ nhất chỉ có thành phần thời gian: $a=(a^0,\mathbf0)$.
>s Chọn HQC có $a^\mu=(a^0,\mathbf0)$, $a^0>0$; $b^\mu=(b^0,\mathbf b)$, $b^0>|\mathbf b|$. Tổng $(a^0+b^0,\mathbf b)$ có thành phần thời gian dương và $a^0+b^0>b^0>|\mathbf b|$, nên là kiểu thời gian hướng tương lai. Tính chất này không phụ thuộc HQC.
Với xung lượng bốn chiều, đặt $a^0=m_1c$, $b^0=E_2/c\ge m_2c$. Khối lượng $M$ của hệ:
$$M^2c^2=(a^0+b^0)^2-\mathbf b^2=m_1^2c^2+m_2^2c^2+2m_1E_2\ge(m_1+m_2)^2c^2$$
Vậy $M\ge m_1+m_2$, dấu bằng khi hai hạt đứng yên đối với nhau. Hệ nhiều hạt: thêm dần từng hạt (quy nạp).

#2.38 H
Dùng độ nhanh, tính kết quả cộng liên tiếp ba vận tốc $0,5c$ cùng chiều.
>h Độ nhanh cộng được: $\phi=3\operatorname{artanh}0,5$; $\beta=\tanh\phi$. Có thể đổi $e^{2\phi}=\frac{1+\beta}{1-\beta}$.
>s $\beta=\tanh\phi$, độ nhanh cộng được. $e^{2\phi_1}=\dfrac{1+0,5}{1-0,5}=3$ nên $e^{2\phi}=3^3=27$:
$$\beta=\frac{27-1}{27+1}=\frac{13}{14}\approx0,929$$
Kiểm tra: $0,5\oplus0,5=0,8$; $0,8\oplus0,5=1,3/1,4=0,929$.
>a $\beta$|0.929|

#2.39 F c
Tàu vũ trụ bay đến ngôi sao cách 10 năm ánh sáng với tốc độ $0,99c$. Tính thời gian chuyến bay theo đồng hồ Trái Đất và theo đồng hồ trên tàu.
>h Trái Đất: $t=d/v$; tàu: $\tau=t/\gamma$.
>s $t=\dfrac{10}{0,99}\approx10,1$ năm. $\gamma=\dfrac1{\sqrt{1-0,9801}}=7,09$; $\tau=\dfrac{10,1}{7,09}\approx1,42$ năm.
>a Trái Đất|10.1|năm ; Trên tàu|1.425|năm

#2.40 F c
Thang dài riêng 11 m, kho dài riêng 10 m. Tìm tốc độ tối thiểu để thang lọt vào kho trong HQC của kho.
>h Chiều dài co của thang phải không vượt quá 10 m.
>s $\dfrac{11}\gamma\le10\Rightarrow\gamma\ge1,1\Rightarrow\beta\ge\sqrt{1-\dfrac1{1,21}}\approx0,417$. Vậy $v\ge0,417c$.
>a $v/c$|0.4166|

#2.41 F
(a) Tính $\Delta f/f$ trong thí nghiệm Pound – Rebka ($h=22,5$ m). (b) Một đồng hồ đặt trên đỉnh Everest (8848 m) chạy nhanh hơn đồng hồ ở mực nước biển bao nhiêu trong một ngày?
>h Dịch chuyển hấp dẫn: $\dfrac{\Delta f}f=\dfrac{gh}{c^2}$. Nội dung mục 2.5, sách ghi là phần mở rộng dành cho tự học.
>s (a) $\dfrac{\Delta f}f=\dfrac{gh}{c^2}=\dfrac{9,8\cdot22,5}{9\cdot10^{16}}\approx2,45\cdot10^{-15}$.
(b) $\Delta t=\dfrac{gh}{c^2}t=\dfrac{9,8\cdot8848}{9\cdot10^{16}}\cdot86400\approx8,3\cdot10^{-8}$ s, khoảng 83 ns.
>a (a)|2.45|·10⁻¹⁵ ; (b)|83.2|ns

#2.42 F
Tính bán kính Schwarzschild của Trái Đất ($5,97\cdot10^{24}$ kg) và Mặt Trời ($1,99\cdot10^{30}$ kg).
>h $r_s=2GM/c^2$. Mục 2.5, phần mở rộng.
>s Trái Đất: $r_s=\dfrac{2\cdot6,67\cdot10^{-11}\cdot5,97\cdot10^{24}}{9\cdot10^{16}}\approx8,9$ mm. Mặt Trời: $r_s=\dfrac{2\cdot6,67\cdot10^{-11}\cdot1,99\cdot10^{30}}{9\cdot10^{16}}\approx2,95$ km.
>a Trái Đất|8.85|mm ; Mặt Trời|2.95|km

#2.43 G c
Trong $K$, biến cố xảy ra tại $x=1$ km, $t=5$ µs. Tìm toạ độ của biến cố trong $K'$ chuyển động với $V=0,8c$ ($c=3\cdot10^8$ m/s).
>h Tính $\gamma$, $Vt$, $Vx/c^2$ rồi thay vào phép biến đổi Lorentz. Kiểm tra bằng khoảng bất biến.
>s $\gamma=5/3$; $Vt=0,8\cdot1500=1200$ m; $Vx/c^2=0,8\cdot\dfrac{1000}{3\cdot10^8}=2,667$ µs.
$x'=\frac53(1000-1200)\approx-333$ m; $t'=\frac53(5-2,667)\approx3,89$ µs.
Kiểm tra: $-(ct)^2+x^2=-1500^2+1000^2=-1,25\cdot10^6$ m²; $-(1166,7)^2+333,3^2=-1,25\cdot10^6$ m².
>a $x'$|-333.3|m ; $t'$|3.889|µs

#2.44 H c
Quasar có dịch chuyển đỏ $z=3$. Nếu dịch chuyển đỏ chỉ do hiệu ứng Doppler thì tốc độ ra xa là bao nhiêu?
>h $1+z=\sqrt{\dfrac{1+\beta}{1-\beta}}$.
>s $(1+z)^2=16=\dfrac{1+\beta}{1-\beta}\Rightarrow\beta=\dfrac{15}{17}\approx0,882$.
>a $\beta$|0.882|

#2.45 I c
Tên lửa photon phải biến bao nhiêu phần khối lượng thành bức xạ để đạt tốc độ (a) $0,6c$; (b) $0,99c$?
>h $\dfrac{M_i}{M_f}=\sqrt{\dfrac{1+\beta}{1-\beta}}$; phần biến thành bức xạ là $1-M_f/M_i$.
>s (a) $\sqrt{1,6/0,4}=2$: biến một nửa khối lượng. (b) $\sqrt{1,99/0,01}=14,1$: biến $1-\dfrac1{14,1}\approx93\%$ khối lượng.
>a (a) $M_i/M_f$|2| ; (b) $M_i/M_f$|14.1|

#2.46 J c
Trong va chạm đàn hồi đối xứng của hai hạt giống nhau (một hạt ban đầu đứng yên), tìm góc giữa hai phương bay ra khi $\gamma=2$.
>h Dùng kết quả bài 2.15: $\cos\varphi=\dfrac{\gamma-1}{\gamma+3}$. Nên tự dẫn lại được.
>s $\cos\varphi=\dfrac{2-1}{2+3}=\dfrac15\Rightarrow\varphi\approx78,5°$.
>a $\varphi$|78.46|độ

#2.47 H c
Hai hạt chuyển động ngược chiều, mỗi hạt có tốc độ $0,9c$ trong phòng thí nghiệm. Tìm tốc độ tương đối của chúng.
>h Lấy HQC gắn với một hạt.
>s $u=\dfrac{0,9+0,9}{1+0,81}c=\dfrac{1,8}{1,81}c\approx0,994c$.
>a $u/c$|0.9945|

#2.48 J c
(a) Muốn tạo hạt $Z^0$ (91,19 GeV/$c^2$) bằng positron bắn vào electron đứng yên thì positron cần năng lượng tối thiểu bao nhiêu? (b) Với máy va chạm $e^+e^-$ đối đầu thì mỗi chùm cần năng lượng bao nhiêu?
>h Bia cố định: $s\approx2m_ec^2E$. Va chạm đối đầu: $\sqrt s=2E$.
>s (a) $s=2m_e^2c^4+2m_ec^2E\approx2m_ec^2E=(M_Zc^2)^2$:
$$E\approx\frac{(M_Zc^2)^2}{2m_ec^2}=\frac{91,19^2}{2\cdot0,511\cdot10^{-3}}\approx8,1\cdot10^6\text{ GeV}$$
(b) $2E=M_Zc^2\Rightarrow E=45,6$ GeV. Chênh nhau hơn năm bậc: lí do dùng máy va chạm chùm đối đầu.
>a (a)|8.14|·10⁶ GeV ; (b)|45.6|GeV

#2.49 G c
Trong phòng thí nghiệm có hai biến cố: $A$ tại $(x,ct)=(0, 0)$ và $B$ tại $(x,ct)=(5\text{ m},3\text{ m})$. Tìm khoảng bất biến. Có HQC nào trong đó $B$ xảy ra trước $A$ không? Nếu có, cho một ví dụ về vận tốc của HQC đó.
>h Dấu của $I$ quyết định. $c\Delta t'=\gamma(c\Delta t-\beta\Delta x)<0$ khi nào?
>s $I=25-9=16$ m² $>0$: kiểu không gian, thứ tự thời gian phụ thuộc HQC.
$c\Delta t'=\gamma(3-5\beta)<0\Rightarrow\beta>0,6$: mọi HQC có $V>0,6c$ theo chiều dương trục $x$. Ví dụ $V=0,8c$: $c\Delta t'=\frac53(3-4)=-\dfrac53$ m.
>a $I$|16|m² ; $V/c$ giới hạn|0.6|

#2.50 H s
Hai tàu vũ trụ bay ngược chiều nhau, mỗi tàu có tốc độ $0,6c$ đối với Trái Đất. Tàu thứ nhất phóng về phía trước một tàu thăm dò với tốc độ $0,6c$ đối với nó. Tìm tốc độ của tàu thăm dò đối với Trái Đất và đối với tàu thứ hai.
>h Hai lần cộng vận tốc nối tiếp: tàu 1 về Trái Đất, rồi Trái Đất sang tàu 2.
>s Đối với Trái Đất: $\dfrac{0,6+0,6}{1+0,36}c=\dfrac{1,2}{1,36}c\approx0,882c$.
Đối với tàu thứ hai (chuyển động ngược chiều $0,6c$): $\dfrac{0,882+0,6}{1+0,882\cdot0,6}c=\dfrac{1,482}{1,529}c\approx0,969c$.
>a Đối với Trái Đất ($/c$)|0.882| ; Đối với tàu 2 ($/c$)|0.969|

#2.51 J s
Pion có động năng 500 MeV phân rã thành muon và neutrino. Tìm năng lượng lớn nhất và nhỏ nhất của muon trong phòng thí nghiệm ($m_\pi c^2=139,6$; $m_\mu c^2=105,7$ MeV).
>h Chú ý 500 MeV là động năng: $\gamma=1+K/m_\pi c^2$. Còn lại như bài 2.18.
>s $\gamma=1+\dfrac{500}{139,6}=4,58$; $\gamma\beta=\sqrt{\gamma^2-1}=4,47$. Trong HQC nghỉ $E^*=109,8$ MeV, $p^*c=29,8$ MeV.
$E_{min}=4,58\cdot109,8-4,47\cdot29,8\approx370$ MeV; $E_{max}=4,58\cdot109,8+4,47\cdot29,8\approx636$ MeV.
>a $E_{min}$|370|MeV ; $E_{max}$|636|MeV

#2.52 F c
Trong bài toán đoàn tàu và đường hầm (tàu dài riêng 200 m, hầm dài riêng 160 m, tốc độ $0,6c$), tính khoảng thời gian (trong mỗi HQC) từ lúc đầu tàu vào hầm đến lúc đuôi tàu ra khỏi hầm.
>h Quãng đường = chiều dài hầm + chiều dài tàu, mỗi chiều dài đo trong HQC đang xét.
>s HQC mặt đất: tàu dài 160 m, đi quãng đường $160+160=320$ m: $\Delta t=\dfrac{320}{1,8\cdot10^8}\approx1,78$ µs.
HQC tàu: hầm dài 128 m chạy qua tàu 200 m: $\Delta t'=\dfrac{128+200}{1,8\cdot10^8}\approx1,82$ µs.
Kiểm tra với bảng ở bài 2.20: $c\Delta t=266,7+266,7=533,3$ m; $c\Delta t'=213,3+333,3=546,7$ m.
>a Mặt đất|1.778|µs ; Trên tàu|1.822|µs

#2.53 J c
Positron có động năng 2 MeV huỷ cặp với electron đứng yên; hai photon bay dọc phương chuyển động. Tìm năng lượng mỗi photon.
>h Tổng $E_1+E_2=K+2m_ec^2$; hiệu $E_1-E_2=pc$.
>s $E=2,511$ MeV; $pc=\sqrt{2,511^2-0,511^2}=2,458$ MeV. $E_1+E_2=3,022$ MeV; $E_1-E_2=2,458$ MeV.
$E_1\approx2,740$ MeV (phía trước), $E_2\approx0,282$ MeV (phía sau).
Kiểm tra: $4E_1E_2=s=2m^2c^4+2mc^2E=3,09$ MeV².
>a Phía trước|2.740|MeV ; Phía sau|0.282|MeV

#2.54 F c
Một máy li tâm có bán kính 0,1 m quay $10^4$ vòng/phút. Đồng hồ ở mép chậm đi bao nhiêu phần so với đồng hồ ở tâm?
>h $u=\omega R$; phần chậm $\approx u^2/2c^2$.
>s $\omega=\dfrac{2\pi\cdot10^4}{60}=1047$ rad/s; $u=\omega R=104,7$ m/s.
$1-\sqrt{1-\dfrac{u^2}{c^2}}\approx\dfrac{u^2}{2c^2}=\dfrac{104,7^2}{2\cdot9\cdot10^{16}}\approx6,1\cdot10^{-14}$.
>a Phần chậm|6.09|·10⁻¹⁴
`;
