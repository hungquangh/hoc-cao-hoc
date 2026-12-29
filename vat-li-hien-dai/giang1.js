/* Giảng từng bước. Mỗi bài: "#số"; rồi các cặp "?" câu hỏi cho người học nghĩ, "!" phần giảng (được nhiều dòng); cuối cùng "=" điều cần nhớ */
window.GIANG = String.raw`
#1.1
? Khi nối hai tụ, đại lượng nào chắc chắn được giữ nguyên: điện tích hay năng lượng?
! Điện tích. Hai bản nối với nhau tạo thành một hệ cô lập nên $q_1+q_2=Q$ luôn đúng. Năng lượng điện thì không, vì có dòng chạy qua điện trở và toả nhiệt.
Dòng ngừng chạy khi hai tụ có cùng hiệu điện thế. Hai tụ giống nhau nên mỗi tụ giữ $Q/2$.
? Viết năng lượng trước và sau. Nên dùng $\frac12CU^2$ hay $\frac{q^2}{2C}$?
! Ta đang biết điện tích nên dùng $\dfrac{q^2}{2C}$ là nhanh nhất.
Trước: $W_0=\dfrac{Q^2}{2C}$. Sau: $W=2\cdot\dfrac{(Q/2)^2}{2C}=\dfrac{Q^2}{4C}=\dfrac{W_0}2$.
Mất đúng một nửa. Phần mất đi phải là nhiệt trên dây, nhưng ta nên kiểm tra bằng phép tính độc lập.
? Muốn tính nhiệt trực tiếp cần biết $I(t)$. Lập phương trình cho $I$ thế nào?
! Hiệu điện thế trên $R$ là hiệu của hai tụ: $RI=\dfrac{q_1-q_2}C$, với $I=-\dot q_1=\dot q_2$.
Đạo hàm hai vế: $R\dot I=\dfrac{-I-I}C=-\dfrac{2I}C$. Đây là phương trình tắt dần theo hàm mũ, lúc đầu $I(0)=\dfrac Q{RC}$, nên $I=\dfrac Q{RC}e^{-2t/RC}$.
? Tính nhiệt $\int_0^\infty RI^2dt$. Vì sao $R$ biến mất?
! $\displaystyle\int_0^\infty e^{-4t/RC}dt=\frac{RC}4$, nên
$$Q_R=R\cdot\frac{Q^2}{R^2C^2}\cdot\frac{RC}4=\frac{Q^2}{4C}$$
$R$ nhỏ thì dòng lớn nhưng tắt nhanh, $R$ lớn thì dòng nhỏ nhưng chạy lâu. Hai hiệu ứng bù nhau vừa khít.
= Trạng thái cuối do bảo toàn điện tích quyết định, nên phần năng lượng mất cũng đã định sẵn. $R$ chỉ quyết định mất nhanh hay chậm.

#1.2
? Div và rot khác nhau thế nào về cách tính? Hãy viết hai công thức ra giấy trước.
! Div là một số: đạo hàm mỗi thành phần theo đúng biến của nó rồi cộng lại. Rot là một vectơ: đạo hàm chéo, ví dụ thành phần $x$ là $\partial_yF_z-\partial_zF_y$.
Ở đây $F_x=y^2$, $F_y=2xy+z^2$, $F_z=2yz$.
? Tính div rồi từng thành phần của rot.
! $\nabla\cdot\mathbf F=\partial_x(y^2)+\partial_y(2xy+z^2)+\partial_z(2yz)=0+2x+2y$.
Rot theo $x$: $2z-2z=0$. Theo $y$: $\partial_zF_x-\partial_xF_z=0$. Theo $z$: $\partial_xF_y-\partial_yF_x=2y-2y=0$.
? Rot bằng 0 ở mọi nơi cho ta kết luận gì, và tìm $\phi$ bằng cách nào?
! Rot bằng 0 trong toàn không gian thì trường là trường thế: có $\phi$ để $\mathbf F=\nabla\phi$.
Bắt đầu từ $\partial_x\phi=y^2$, tích phân theo $x$: $\phi=xy^2+g(y,z)$. Chú ý "hằng số" tích phân ở đây được phép phụ thuộc $y$ và $z$, vì đạo hàm theo $x$ của nó vẫn bằng 0.
? Dùng hai phương trình còn lại để tìm $g$.
! $\partial_y\phi=2xy+\partial_yg$ phải bằng $2xy+z^2$, nên $\partial_yg=z^2$, $g=yz^2+h(z)$.
$\partial_z\phi=2yz+h'$ phải bằng $2yz$, nên $h$ là hằng số.
Vậy $\phi=xy^2+yz^2$. Đạo hàm lại để kiểm tra, mất 10 giây mà chắc chắn.
? Câu (c) đề không cho đường đi. Có thiếu dữ kiện không?
! Không thiếu. Với trường thế, tích phân chỉ phụ thuộc hai đầu: $\phi(1,1,1)-\phi(0,0,0)=2-0=2$.
= Rot bằng 0 thì đi tìm thế, có thế rồi thì tích phân đường chỉ còn là phép trừ.

#1.3
? Muốn dùng định lí Gauss, trước hết phải biết điện trường có dạng thế nào. Đối xứng ở đây cho biết gì?
! Quả cầu tích điện đều nhìn từ hướng nào cũng như nhau, nên $\mathbf E$ hướng theo bán kính và độ lớn chỉ phụ thuộc $r$.
Chọn mặt Gauss là mặt cầu bán kính $r$: $E$ không đổi trên mặt nên thông lượng là $E\cdot4\pi r^2$.
? Bên trong mặt Gauss bán kính $r<R$ có bao nhiêu điện tích?
! Tích điện đều nên điện tích tỉ lệ với thể tích: $Q_{trong}=Q\dfrac{r^3}{R^3}$. Vậy $E=\dfrac{Qr}{4\pi\varepsilon_0R^3}$.
Khi $r>R$ mặt Gauss chứa trọn $Q$: $E=\dfrac Q{4\pi\varepsilon_0r^2}$. Tại $r=R$ hai biểu thức bằng nhau, đúng như mong đợi.
? Năng lượng điện trường nằm ở đâu? Phải lấy tích phân trên miền nào?
! Năng lượng nằm ở mọi nơi có điện trường, kể cả ngoài quả cầu. Mật độ là $\frac{\varepsilon_0}2E^2$, phần tử thể tích là lớp vỏ $4\pi r^2dr$. Phải chia hai miền vì $E$ có hai biểu thức.
$$W=\frac{Q^2}{8\pi\varepsilon_0}\left[\int_0^R\frac{r^4}{R^6}dr+\int_R^\infty\frac{dr}{r^2}\right]=\frac{Q^2}{8\pi\varepsilon_0}\left[\frac1{5R}+\frac1R\right]=\frac35\frac{Q^2}{4\pi\varepsilon_0R}$$
Năm phần sáu năng lượng nằm bên ngoài.
? Câu (c): đặt $W=m_ec^2$ rồi thay số sao cho gọn?
! Gom thành bán kính cổ điển của electron $r_e=\dfrac{e^2}{4\pi\varepsilon_0m_ec^2}=2,8\cdot10^{-15}$ m, thì $R=\frac35r_e\approx1,7\cdot10^{-15}$ m.
= Bài Gauss luôn đi theo thứ tự: đối xứng, mặt Gauss, điện tích bên trong, rồi mới tính $E$.

#1.4
? Cần chứng minh $\bar V(R)$ không phụ thuộc $R$. Cách tự nhiên nhất để chứng minh một đại lượng không đổi là gì?
! Lấy đạo hàm theo $R$ và chỉ ra nó bằng 0. Muốn vậy, phải viết trung bình sao cho miền tích phân không phụ thuộc $R$: dùng góc khối, vì $dS=R^2d\Omega$ và diện tích là $4\pi R^2$.
$$\bar V(R)=\frac1{4\pi}\oint V(R,\theta,\varphi)\,d\Omega$$
? Bây giờ đưa đạo hàm vào trong. $\partial V/\partial R$ liên hệ với $\nabla V$ thế nào?
! Đạo hàm theo bán kính là thành phần của $\nabla V$ theo pháp tuyến mặt cầu. Vì vậy $\dfrac{\partial V}{\partial R}\,R^2d\Omega=\nabla V\cdot d\mathbf S$ và
$$\frac{d\bar V}{dR}=\frac1{4\pi R^2}\oint\nabla V\cdot d\mathbf S$$
? Ta có một thông lượng qua mặt kín. Dùng gì để đưa phương trình Laplace vào?
! Định lí Gauss – Ostrogradsky: thông lượng của $\nabla V$ bằng $\int\nabla\cdot\nabla V\,d\mathcal V=\int\nabla^2V\,d\mathcal V=0$.
Vậy $\bar V$ như nhau với mọi $R$. Cho $R\to0$, mặt cầu co về $O$ nên $\bar V=V(O)$.
? Suy ra Earnshaw: giả sử có điểm cân bằng bền thì điều gì sai?
! Cân bằng bền nghĩa là thế năng $qV$ tại $O$ nhỏ hơn ở mọi điểm lân cận. Khi đó trung bình của $qV$ trên mặt cầu nhỏ phải lớn hơn $qV(O)$. Nhưng ta vừa chứng minh trung bình đúng bằng $qV(O)$: mâu thuẫn.
= Nghiệm của phương trình Laplace không có cực đại, cực tiểu ở bên trong miền. Không thể giữ một điện tích đứng yên chỉ bằng trường tĩnh điện.

#1.5
? Kim loại nối đất đặt điều kiện gì lên điện thế? Vì sao ta được phép thay kim loại bằng một điện tích ảnh?
! Trên mặt kim loại $V=0$. Định lí duy nhất nghiệm nói: ở miền $z>0$, nếu tìm được một $V$ có đúng điện tích $q$ và đúng điều kiện biên thì đó là nghiệm duy nhất, tìm bằng cách nào cũng được.
Đặt $-q$ tại $z=-d$: mọi điểm trên mặt $z=0$ cách đều $q$ và $-q$ nên $V=0$. Đạt yêu cầu.
? Viết $V$ ở miền $z>0$.
! Với $\rho^2=x^2+y^2$:
$$V=\frac q{4\pi\varepsilon_0}\left[\frac1{\sqrt{\rho^2+(z-d)^2}}-\frac1{\sqrt{\rho^2+(z+d)^2}}\right]$$
Công thức này chỉ dùng cho $z>0$. Trong kim loại không có điện tích ảnh nào cả.
? Từ điện thế tới mật độ điện tích mặt đi qua công thức nào?
! Ngay sát mặt kim loại $E_n=\sigma/\varepsilon_0$, mà $E_z=-\partial_zV$, nên $\sigma=-\varepsilon_0\,\partial_zV$ tại $z=0$.
Đạo hàm hai số hạng, mỗi số hạng góp $\dfrac d{(\rho^2+d^2)^{3/2}}$, được
$$\sigma=-\frac{qd}{2\pi(\rho^2+d^2)^{3/2}}$$
Dấu trái với $q$ và lớn nhất ngay dưới chân điện tích: hợp lí.
? Tính tổng điện tích cảm ứng. Đoán trước kết quả đi.
! Chia mặt phẳng thành vành khăn $2\pi\rho\,d\rho$:
$$\int_0^\infty\sigma\,2\pi\rho\,d\rho=-qd\left[-\frac1{\sqrt{\rho^2+d^2}}\right]_0^\infty=-qd\cdot\frac1d=-q$$
Đúng bằng điện tích ảnh. Đó là vì mọi đường sức xuất phát từ $q$ đều kết thúc trên mặt kim loại.
= Ảnh điện là mẹo thoả mãn điều kiện biên. Có $V$ rồi thì $\sigma=-\varepsilon_0\partial_nV$.

#1.6
? Hạt đi qua bậc thế. Lực tác dụng theo phương nào, và vì thế cái gì được bảo toàn?
! $U$ chỉ thay đổi theo $x$ nên lực chỉ theo $x$. Vậy xung lượng theo $y$ giữ nguyên, và năng lượng toàn phần cũng bảo toàn. Hai định luật này đủ giải cả bài.
? Dùng năng lượng để tìm $v_2$.
! $\frac12mv_2^2=\frac12mv_1^2-U_0$. Đề cho $U_0$ bằng một nửa động năng đầu, nên động năng còn một nửa: $v_2=\dfrac{v_1}{\sqrt2}$.
? Dùng $p_y$ để tìm $\theta_2$. Góc tính với pháp tuyến thì thành phần dọc mặt là sin hay cos?
! Góc với pháp tuyến thì thành phần dọc mặt phân cách là $v\sin\theta$. Vậy $v_1\sin30°=v_2\sin\theta_2$, $\sin\theta_2=\sqrt2\cdot\frac12$, $\theta_2=45°$.
? Trong bài quang, tia lệch theo $n_1\sin\theta_1=n_2\sin\theta_2$. So với hệ thức vừa dùng thì $n$ đóng vai gì?
! So sánh với $p_1\sin\theta_1=p_2\sin\theta_2$: chiết suất tương ứng với xung lượng $p$. Ở đây $n_2/n_1=1/\sqrt2$, miền II kém chiết quang hơn nên tia lệch xa pháp tuyến. Cùng cho $45°$.
Điều này không tình cờ: nguyên lí Fermat cho ánh sáng và nguyên lí Maupertuis cho hạt có cùng dạng.
? Bước sóng de Broglie đổi thế nào?
! $\lambda=h/p$, xung lượng giảm $\sqrt2$ lần nên bước sóng tăng $\sqrt2$ lần.
= Qua mặt phân cách: năng lượng cho độ lớn vận tốc, thành phần dọc mặt cho góc. Với hạt, $n$ tỉ lệ với $p$.

#1.7
? Bước đầu của mọi bài Lagrange là viết động năng theo toạ độ đã chọn. Vận tốc trong toạ độ cực gồm những phần nào?
! Phần xuyên tâm $\dot r$ và phần ngang $r\dot\varphi$, vuông góc nhau. Vậy
$$L=\tfrac12m(\dot r^2+r^2\dot\varphi^2)-U(r)$$
? Nhìn vào $L$, toạ độ nào không xuất hiện? Điều đó cho gì?
! $\varphi$ không xuất hiện (chỉ có $\dot\varphi$). Khi đó phương trình Euler – Lagrange của $\varphi$ là $\dfrac d{dt}\dfrac{\partial L}{\partial\dot\varphi}=0$, tức
$$p_\varphi=mr^2\dot\varphi=\ell=\text{const}$$
Đây là mômen động lượng. Lực hướng tâm không tạo mômen nên nó bảo toàn.
? Viết phương trình cho $r$. Cẩn thận: $L$ phụ thuộc $r$ ở mấy chỗ?
! Hai chỗ: trong $r^2\dot\varphi^2$ và trong $U(r)$. Vậy $m\ddot r=mr\dot\varphi^2-U'(r)$.
Số hạng $mr\dot\varphi^2$ là thứ hay bị quên nhất.
? Làm sao khử $\dot\varphi$ để còn bài toán một chiều?
! Thay $\dot\varphi=\dfrac\ell{mr^2}$: $mr\dot\varphi^2=\dfrac{\ell^2}{mr^3}=-\dfrac d{dr}\dfrac{\ell^2}{2mr^2}$. Do đó
$$m\ddot r=-\frac d{dr}\left[U+\frac{\ell^2}{2mr^2}\right]$$
Lưu ý chỉ thay vào phương trình chuyển động. Nếu thay thẳng vào $L$ thì dấu của số hạng này sẽ sai.
= Toạ độ vắng mặt trong $L$ cho một đại lượng bảo toàn. Dùng nó để đưa bài hai chiều về một chiều với thế năng hiệu dụng.

#1.8
? Sóng dừng khác sóng chạy ở điểm nào trong công thức?
! Sóng dừng tách được thành tích (hàm của $x$) nhân (hàm của $t$), nên mỗi điểm dao động tại chỗ với biên độ riêng. Vậy ta cần biến tổng thành tích.
? Cộng hai sóng bằng công thức lượng giác.
! $\sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2$ với $a=kx-\omega t$, $b=kx+\omega t$:
$$y=2A\sin kx\cos\omega t$$
Biên độ $2A|\sin kx|$; các nút ở chỗ $\sin kx=0$.
? Hai đầu dây cố định cho điều kiện gì với $k$?
! $y(0)=0$ đã thoả. $y(L)=0$ với mọi $t$ đòi hỏi $\sin kL=0$, tức $kL=n\pi$. Đổi sang bước sóng: $L=n\lambda/2$, dây chứa một số nguyên nửa bước sóng.
Tần số: $f_n=\dfrac v{\lambda_n}=\dfrac{nv}{2L}$.
? Áp dụng cho dây ghi-ta. Âm cơ bản ứng với $n$ bằng mấy?
! $n=1$: $v=2Lf_1=2\cdot0,65\cdot330=429$ m/s.
Từ $v=\sqrt{T/\mu}$: $T=\mu v^2$. Đổi $\mu=0,40$ g/m $=4,0\cdot10^{-4}$ kg/m rồi mới thay: $T\approx74$ N.
Lực căng cỡ vài chục niutơn là hợp lí với dây đàn.
= Điều kiện biên quyết định bước sóng nào được phép, tốc độ sóng biến bước sóng thành tần số.

#1.9
? Khi sóng qua chỗ nối, đại lượng nào của sóng giữ nguyên: tần số, bước sóng hay tốc độ?
! Tần số, vì hai dây tại chỗ nối phải dao động cùng nhau. Lực căng cũng như nhau. Tốc độ $v=\sqrt{T/\mu}$ thì đổi: $\mu_2=4\mu_1$ nên $v_2=v_1/2$.
? Công thức biên độ từ đâu ra? Thử nhớ hai điều kiện tại chỗ nối.
! Dây không đứt nên $y$ liên tục; chỗ nối không có khối lượng nên độ dốc $\partial_xy$ liên tục. Hai điều kiện này cho
$$A_R=\frac{v_2-v_1}{v_2+v_1}A,\qquad A_T=\frac{2v_2}{v_2+v_1}A$$
Thay $v_2=v_1/2$: $A_R=-\frac13A$, $A_T=\frac23A$.
? Dấu trừ của $A_R$ nghĩa là gì?
! Sóng phản xạ ngược pha (đổi pha $\pi$). Điều này xảy ra khi sóng gặp dây nặng hơn; trường hợp giới hạn là đầu cố định. Sóng truyền qua luôn cùng pha.
? Tỉ lệ công suất có phải là $(A_T/A)^2$ không?
! Không, đây là chỗ hay sai. $P=\frac12\mu v\omega^2A^2$, mà $\mu v=T/v$ khác nhau ở hai dây.
Phản xạ (cùng dây 1): $P_R/P_I=\frac19$. Truyền qua: $\dfrac{P_T}{P_I}=\dfrac{v_1}{v_2}\cdot\dfrac49=\dfrac89$. Tổng bằng 1 nên đúng.
= Biên độ không cộng thành 1 nhưng công suất thì có. Luôn dùng $P_R+P_T=P_I$ để kiểm tra.

#1.10
? Phương trình Poisson là phương trình đạo hàm riêng ba chiều. Đối xứng giúp gì?
! $V$ chỉ phụ thuộc $r$ nên còn phương trình thường: $\dfrac1{r^2}(r^2V')'=-\dfrac\rho{\varepsilon_0}$ ở trong, bằng 0 ở ngoài. Ta giải hai miền riêng rồi nối lại.
? Tích phân hai lần ở miền trong. Hằng số nào phải bỏ, vì sao?
! Nhân $r^2$ rồi tích phân: $r^2V'=-\dfrac{\rho r^3}{3\varepsilon_0}+C_1$. Nếu $C_1\ne0$ thì $V'\sim1/r^2$ vô hạn ở tâm, tức có điện tích điểm ở đó, nên $C_1=0$.
Tích phân tiếp: $V=-\dfrac{\rho r^2}{6\varepsilon_0}+C_2$.
? Miền ngoài thì sao?
! $r^2V'=C_3$ nên $V=-\dfrac{C_3}r+C_4$. Chọn $V=0$ ở vô cùng: $C_4=0$.
? Còn hai hằng số $C_2$, $C_3$. Hai điều kiện nào tại $r=R$?
! $V$ liên tục, và $V'$ liên tục vì không có điện tích mặt.
$V'$: $-\dfrac{\rho R}{3\varepsilon_0}=\dfrac{C_3}{R^2}$, được $C_3=-\dfrac{\rho R^3}{3\varepsilon_0}$.
$V$: $-\dfrac{\rho R^2}{6\varepsilon_0}+C_2=\dfrac{\rho R^2}{3\varepsilon_0}$, được $C_2=\dfrac{\rho R^2}{2\varepsilon_0}$.
? Viết kết quả và kiểm tra bằng một cách khác.
! Trong: $V=\dfrac\rho{6\varepsilon_0}(3R^2-r^2)$. Ngoài: $V=\dfrac Q{4\pi\varepsilon_0r}$ với $Q=\frac43\pi R^3\rho$, đúng như điện tích điểm.
Tại tâm $V(0)=\dfrac{\rho R^2}{2\varepsilon_0}$, tại mặt $\dfrac{\rho R^2}{3\varepsilon_0}$: tỉ số 1,5.
= Bốn hằng số cần bốn điều kiện: hữu hạn ở tâm, bằng 0 ở vô cùng, $V$ và $V'$ liên tục tại mặt.

#1.11
? Đối xứng cho biết gì về $\mathbf E$ ở hai phía của mặt phẳng giữa?
! Tấm rộng vô hạn nên $\mathbf E$ chỉ theo $x$ và chỉ phụ thuộc $x$. Lật gương qua mặt $x=0$ thì tấm không đổi, nên $E(-x)=-E(x)$ và $E(0)=0$.
? Chọn mặt Gauss thế nào để tận dụng tính đối xứng đó?
! Hộp có hai đáy diện tích $S$ tại $x$ và $-x$. Mặt bên không có thông lượng, hai đáy cho $2ES$.
? Tính điện tích trong hộp ở hai trường hợp.
! $|x|<a$: hộp chứa $\rho\cdot2xS$ nên $E=\dfrac{\rho x}{\varepsilon_0}$.
$|x|>a$: hộp chỉ chứa phần tấm, $\rho\cdot2aS$, nên $|E|=\dfrac{\rho a}{\varepsilon_0}$, không đổi. Nhìn từ ngoài, tấm như một mặt phẳng có $\sigma=2\rho a$.
? Tìm điện thế với $V(0)=0$. Ở ngoài phải bắt đầu tích phân từ đâu?
! Trong: $V=-\displaystyle\int_0^x\frac{\rho x}{\varepsilon_0}dx=-\frac{\rho x^2}{2\varepsilon_0}$.
Ngoài: bắt đầu từ $V(a)=-\dfrac{\rho a^2}{2\varepsilon_0}$ rồi trừ tiếp $\dfrac{\rho a}{\varepsilon_0}(|x|-a)$, được $V=-\dfrac{\rho a}{\varepsilon_0}\left(|x|-\dfrac a2\right)$.
Quên phần từ 0 đến $a$ thì $V$ bị gãy tại mặt tấm.
= Với vật vô hạn không chọn được $V=0$ ở vô cùng, nên đề phải cho gốc điện thế. Tính $V$ thì đi liên tục từ gốc ra.

#1.12
? Chiết suất thay đổi liên tục. Làm sao dùng được định luật khúc xạ vốn dành cho hai môi trường?
! Chia môi trường thành nhiều lớp nằm ngang rất mỏng, mỗi lớp coi $n$ không đổi. Qua mỗi mặt phân cách $n\sin i$ giữ nguyên, nên nó giữ nguyên dọc cả tia.
? Đề hỏi $n\cos\alpha$ chứ không phải $n\sin i$. Hai góc liên hệ thế nào?
! Pháp tuyến của các lớp là phương thẳng đứng, còn $\alpha$ đo từ phương ngang, nên $i=90°-\alpha$ và $\sin i=\cos\alpha$. Vậy $n\cos\alpha=\text{const}$.
Tại gốc tia nằm ngang, $n=n_0$, nên hằng số là $n_0$.
? Từ $\cos\alpha=n_0/n$, làm sao có phương trình đường cong?
! Độ dốc của tia là $\dfrac{dy}{dx}=\tan\alpha$. Dùng $\tan^2\alpha=\dfrac1{\cos^2\alpha}-1=\dfrac{n^2}{n_0^2}-1=ky$, nên $\dfrac{dy}{dx}=\sqrt{ky}$.
? Giải phương trình vi phân này.
! Tách biến: $\dfrac{dy}{\sqrt y}=\sqrt k\,dx$, tích phân được $2\sqrt y=\sqrt k\,x$, tức $y=\dfrac k4x^2$. Tia là parabol, cong về phía chiết suất lớn.
($y=0$ cũng thoả phương trình bậc nhất, nhưng tia thật bị bẻ cong vì $n$ tăng theo $y$.)
? Parabol gợi nhớ chuyển động nào trong cơ học?
! Vật ném ngang. Với lực đều theo $y$, bảo toàn năng lượng cho $p^2=m^2v_0^2\left(1+\dfrac{2gy}{v_0^2}\right)$, cùng dạng với $n^2$ khi $k=2g/v_0^2$. Quỹ đạo $y=\dfrac{gx^2}{2v_0^2}=\dfrac k4x^2$, trùng khít.
= Ánh sáng trong môi trường $n(\mathbf r)$ đi giống hạt có xung lượng $p$ tỉ lệ với $n$.

#1.13
? Tác dụng $S$ là gì, và "cực tiểu" ở đây nghĩa là so sánh cái gì với cái gì?
! $S=\int_0^TL\,dt$ với $L$ là động năng trừ thế năng. Ta so sánh các chuyển động khác nhau có cùng điểm đầu, điểm cuối và cùng thời gian $T$. Ở đây họ chuyển động được đánh số bằng $a$, nên $S$ trở thành hàm một biến $S(a)$.
? Viết $L$ cho $y_a=at(T-t)$.
! $\dot y_a=a(T-2t)$, nên $L=\frac12ma^2(T-2t)^2-mga\,t(T-t)$.
? Tính hai tích phân.
! $\displaystyle\int_0^T(T-2t)^2dt=\frac{T^3}3$ và $\displaystyle\int_0^Tt(T-t)dt=\frac{T^3}2-\frac{T^3}3=\frac{T^3}6$. Vậy
$$S(a)=\frac{mT^3}6(a^2-ga)$$
? Tìm $a$ làm $S$ cực tiểu rồi so với chuyển động thật.
! $S'(a)=0$ khi $a=g/2$, và hệ số của $a^2$ dương nên đó là cực tiểu.
Chuyển động ném lên rơi về sau thời gian $T$ có $v_0=gT/2$, $y=v_0t-\frac12gt^2=\frac g2t(T-t)$: đúng là $a=g/2$.
= Tự nhiên chọn chuyển động làm $S$ dừng. Các bài kiểu này chỉ là: viết $L$, tích phân ra $S(a)$, đạo hàm.

#1.14
? Năng lượng của một đoạn dây ngắn gồm những phần nào?
! Động năng do dao động ngang: $\frac12\mu(\partial_ty)^2$ trên mỗi đơn vị dài. Thế năng do dây bị kéo dãn khi nghiêng: $\frac12T(\partial_xy)^2$.
? Thay sóng hình sin vào. Hai phần có gì đặc biệt?
! $\partial_ty=\omega A\sin(kx-\omega t)$, $\partial_xy=-kA\sin(kx-\omega t)$. Được $\frac12\mu\omega^2A^2\sin^2$ và $\frac12Tk^2A^2\sin^2$.
Vì $v^2=T/\mu=\omega^2/k^2$ nên $Tk^2=\mu\omega^2$: hai phần bằng nhau tại mọi điểm, mọi lúc. Khác hẳn con lắc, nơi động năng và thế năng thay phiên nhau.
? Trung bình theo thời gian của $\sin^2$ là bao nhiêu?
! Một nửa. Tổng hai phần là $\mu\omega^2A^2\sin^2$, trung bình $\langle u\rangle=\frac12\mu\omega^2A^2$.
? Công suất truyền qua một điểm bằng lực nhân vận tốc. Lực nào?
! Thành phần vuông góc với dây của lực mà phần dây bên trái kéo phần bên phải: $-T\partial_xy$. Nhân với vận tốc $\partial_ty$: $P=Tk\omega A^2\sin^2(kx-\omega t)$.
Trung bình $\langle P\rangle=\frac12Tk\omega A^2=\frac12\mu v\omega^2A^2$.
= $\langle P\rangle=\langle u\rangle v$: năng lượng chảy với tốc độ sóng. Nhớ hệ thức này thì suy được công suất từ mật độ.

#1.15
? Vì sao vật bay nhanh hơn âm lại tạo thành hình nón?
! Trong thời gian $t$, âm phát ra lan thành mặt cầu bán kính $vt$, còn máy bay đã đi $v_st$ xa hơn. Các mặt cầu phát ở những thời điểm khác nhau có chung một mặt tiếp xúc, đó là mặt nón có đỉnh ở máy bay.
? Vẽ tam giác vuông để tìm góc. Cạnh nào là cạnh huyền?
! Cạnh huyền là quãng đường máy bay $v_st$, cạnh đối của $\alpha$ là bán kính mặt cầu $vt$ (vuông góc với mặt nón). Vậy $\sin\alpha=\dfrac v{v_s}=\dfrac12$, $\alpha=30°$.
? Người dưới đất nghe thấy tiếng nổ khi nào?
! Khi mặt nón quét tới. Lúc đó đường nối người với máy bay nằm trên mặt nón, hợp với phương bay góc $\alpha=30°$.
? Lập tam giác thứ hai với độ cao $h$.
! Cạnh đối góc $\alpha$ là $h=8$ km, cạnh kề là khoảng cách ngang $d$: $\tan\alpha=h/d$ nên $d=\dfrac8{\tan30°}\approx13,9$ km.
Máy bay đã qua đầu gần 14 km ta mới nghe tiếng.
= Góc Mach dùng sin (tỉ số tốc độ), khoảng cách ngang dùng tan (hình học). Đừng lẫn hai tam giác.

#1.16
? Tại đầu kín và đầu hở, không khí dao động thế nào?
! Đầu kín: không khí bị thành chặn nên đứng yên, là nút của độ dịch chuyển. Đầu hở: không khí tự do chuyển động, là bụng.
? Khoảng cách ngắn nhất từ nút tới bụng là bao nhiêu bước sóng? Vẽ hình thử.
! Một phần tư bước sóng. Mỗi lần thêm được nửa bước sóng nữa thì vẫn là nút một đầu, bụng một đầu. Vậy $L=(2n-1)\dfrac\lambda4$: số lẻ lần $\lambda/4$.
? Đổi ra tần số và thay số.
! $f=\dfrac v\lambda=(2n-1)\dfrac v{4L}=(2n-1)\dfrac{340}{4\cdot0,50}=(2n-1)\cdot170$ Hz.
Dãy tần số: 170, 510, 850 Hz. Không có 340 Hz.
= Đừng học thuộc công thức ống, hãy vẽ nút và bụng ở hai đầu rồi đếm số phần tư bước sóng.

#1.17
? "Kiểm chứng" yêu cầu làm gì? Có được dùng định lí để suy vế này từ vế kia không?
! Không. Phải tính hai vế độc lập rồi thấy chúng bằng nhau: tích phân khối của div, và thông lượng qua mặt kín.
? Tính vế khối trước.
! $\nabla\cdot\mathbf F=\partial_x(xy)+\partial_y(yz)+\partial_z(zx)=y+z+x$.
Tích phân của $x$ trên hình lập phương đơn vị là $\frac12$, và $y$, $z$ cũng vậy. Tổng là $\frac32$.
? Mặt kín có 6 mặt. Mặt nào cho 0 ngay mà không cần tính?
! Mặt $x=0$: $F_x=xy=0$. Tương tự $y=0$ có $F_y=yz=0$, $z=0$ có $F_z=zx=0$. Chỉ còn ba mặt.
? Tính thông lượng qua mặt $x=1$, rồi suy hai mặt kia.
! Pháp tuyến ngoài là $+\hat{\mathbf x}$, $F_x=y$ tại $x=1$: $\displaystyle\int_0^1\!\!\int_0^1y\,dy\,dz=\frac12$.
Mặt $y=1$ có $F_y=z$, mặt $z=1$ có $F_z=x$, đều cho $\frac12$. Tổng $\frac32$, bằng vế khối.
= Với từng mặt: xác định pháp tuyến ngoài, lấy đúng thành phần của $\mathbf F$, thay toạ độ của mặt đó rồi mới tích phân.

#1.18
? Hai vế của định lí Stokes là gì?
! Lưu số của $\mathbf A$ dọc đường kín, và thông lượng của $\nabla\times\mathbf A$ qua mặt tựa trên đường đó. Ở đây mặt là hình tròn trong mặt phẳng $xy$ nên chỉ cần thành phần $z$ của rot.
? Tính thành phần $z$ của rot và chọn toạ độ thích hợp.
! $\partial_xA_y-\partial_yA_x=3x^2+3y^2=3s^2$. Chỉ phụ thuộc khoảng cách tới tâm nên dùng toạ độ cực, chia thành vành khăn $2\pi s\,ds$:
$$\int_0^R3s^2\cdot2\pi s\,ds=\frac{3\pi R^4}2$$
? Bây giờ là lưu số. Tham số hoá đường tròn thế nào, $d\boldsymbol\ell$ bằng gì?
! $x=R\cos\varphi$, $y=R\sin\varphi$, lấy vi phân: $d\boldsymbol\ell=R(-\sin\varphi,\cos\varphi,0)d\varphi$. Đi ngược chiều kim đồng hồ, hợp với pháp tuyến $+\hat{\mathbf z}$ theo quy tắc bàn tay phải.
? Nhân vô hướng rồi tích phân.
! $\mathbf A=R^3(-\sin^3\varphi,\cos^3\varphi,0)$ nên $\mathbf A\cdot d\boldsymbol\ell=R^4(\sin^4\varphi+\cos^4\varphi)d\varphi$.
Tích phân của $\sin^4$ trên một vòng là $\frac{3\pi}4$, $\cos^4$ cũng vậy. Tổng $R^4\cdot\frac{3\pi}2$, khớp.
= Trên đường tròn luôn tham số hoá bằng $\varphi$, và nên nhớ $\int_0^{2\pi}\sin^4\varphi\,d\varphi=\frac{3\pi}4$.

#1.19
? Có tổng của hai cos. Muốn thấy đường bao thì biến đổi thế nào?
! Đổi tổng thành tích: $\cos a+\cos b=2\cos\frac{a-b}2\cos\frac{a+b}2$. Hiệu của hai pha rất nhỏ nên biến đổi chậm, tổng thì biến đổi nhanh.
? Viết ra với các kí hiệu trung bình và hiệu.
! $$y=2A\cos\left(\frac{\Delta k}2x-\frac{\Delta\omega}2t\right)\cos(\bar kx-\bar\omega t)$$
Thừa số sau là sóng mang tần số trung bình. Thừa số trước là đường bao, thay đổi chậm.
? Một "đỉnh" của đường bao chạy với tốc độ nào?
! Đỉnh giữ nguyên pha: $\Delta k\,x-\Delta\omega\,t=\text{const}$, nên $\dfrac{dx}{dt}=\dfrac{\Delta\omega}{\Delta k}$. Khi hai sóng rất gần nhau, đó là $\dfrac{d\omega}{dk}$, vận tốc nhóm.
Làm y như vậy với sóng mang được vận tốc pha $\bar\omega/\bar k$.
? Với 440 Hz và 444 Hz, tần số phách là 2 Hz hay 4 Hz?
! Đường bao dao động với tần số $\frac12\cdot4=2$ Hz, nhưng tai nghe cường độ, tỉ lệ bình phương biên độ. Mỗi chu kì đường bao có hai lần to nên nghe 4 phách mỗi giây, trên nền âm 442 Hz.
= Vận tốc nhóm là vận tốc đường bao. Tần số phách là $|f_1-f_2|$, không chia đôi.

#1.20
? Phương trình Laplace yêu cầu kiểm tra điều gì?
! Tổng các đạo hàm bậc hai bằng 0. Ở đây $\partial_x^2V=2k$, $\partial_y^2V=-2k$, $\partial_z^2V=0$, tổng bằng 0. Vậy vùng này không có điện tích.
? Tính điện trường và tìm hình dạng đường sức.
! $\mathbf E=-\nabla V=(-2kx,\,2ky,\,0)$.
Đường sức tiếp xúc với $\mathbf E$ tại mọi điểm nên $\dfrac{dy}{dx}=\dfrac{E_y}{E_x}=-\dfrac yx$. Tách biến: $\ln y=-\ln x+C$, tức $xy=\text{const}$.
? Đường đẳng thế là gì, và quan hệ với đường sức?
! $x^2-y^2=\text{const}$, cũng là hypebol, xoay $45°$ so với họ kia. Hai họ vuông góc nhau tại mọi điểm vì $\mathbf E$ vuông góc với mặt đẳng thế.
? Đặt điện tích dương ở gốc: thử đẩy nhẹ theo $x$, rồi theo $y$.
! Theo $x$: $E_x=-2kx$ kéo về gốc. Theo $y$: $E_y=2ky$ đẩy ra xa. Chỉ cần một phương không bền là đủ, nên không cân bằng bền. Gốc là điểm yên ngựa.
= Tổng các đạo hàm bậc hai bằng 0 thì không thể cùng dương hết. Đó là lí do định lí Earnshaw đúng.

#1.21
? Điện tích chỉ nằm trên một mặt hay một đường thì mật độ khối là gì?
! Bằng 0 ở mọi nơi khác và vô hạn tại đó, sao cho tổng điện tích vẫn hữu hạn. Đó đúng là việc của hàm delta.
? Mặt cầu bán kính $R$: delta của biến nào?
! Điện tích chỉ có tại $r=R$ nên thử $\rho=\sigma\,\delta(r-R)$. Đơn vị: $\delta(r-R)$ có đơn vị 1/m, nhân $\sigma$ (C/m²) ra C/m³, đúng.
? Kiểm tra bằng tổng điện tích.
! $\displaystyle\int_0^\infty\sigma\delta(r-R)4\pi r^2dr=4\pi R^2\sigma$. Đúng là diện tích nhân mật độ mặt.
? Dây trên trục $z$ thì cần mấy hàm delta?
! Hai, vì phải ghim cả $x$ và $y$: $\rho=\lambda\,\delta(x)\delta(y)$. Tích phân theo $x$, $y$ cho đúng $\lambda$ trên mỗi đơn vị dài.
= Mặt dùng một delta, đường dùng hai, điểm dùng ba. Kiểm tra đơn vị rồi kiểm tra tổng điện tích.

#1.22
? Chọn thành phần nào để làm, và xung lượng suy rộng của nó là gì?
! Làm thành phần $x$, hai thành phần kia tương tự. $\mathbf v\cdot\mathbf A=\dot xA_x+\dot yA_y+\dot zA_z$, nên
$$p_x=\frac{\partial L}{\partial\dot x}=m\dot x+qA_x$$
Khác $m\dot x$. Trả lời luôn câu hỏi cuối của đề.
? Lấy $\dfrac{dp_x}{dt}$. Vì sao $\dfrac{dA_x}{dt}$ không chỉ là $\partial_tA_x$?
! $A_x$ được tính tại vị trí của hạt, mà hạt đang chuyển động. Theo quy tắc hàm hợp:
$$\frac{dA_x}{dt}=\partial_tA_x+\dot x\partial_xA_x+\dot y\partial_yA_x+\dot z\partial_zA_x$$
Đây là chỗ mấu chốt, quên ba số hạng sau thì không ra lực từ.
? Viết vế phải $\partial L/\partial x$.
! $-q\partial_xV+q(\dot x\partial_xA_x+\dot y\partial_xA_y+\dot z\partial_xA_z)$. Vận tốc coi như không phụ thuộc $x$.
? Chuyển vế. Số hạng nào triệt tiêu, phần còn lại gom thế nào?
! $\dot x\partial_xA_x$ có ở cả hai vế nên mất. Còn lại
$$m\ddot x=q(-\partial_xV-\partial_tA_x)+q\dot y(\partial_xA_y-\partial_yA_x)-q\dot z(\partial_zA_x-\partial_xA_z)$$
Ngoặc đầu là $E_x$, ngoặc hai là $B_z$, ngoặc ba là $B_y$.
? Đọc lại vế phải dưới dạng vectơ.
! $q[E_x+\dot yB_z-\dot zB_y]$, và $\dot yB_z-\dot zB_y$ chính là $(\mathbf v\times\mathbf B)_x$. Đó là lực Lorentz.
= Đạo hàm toàn phần của trường tại vị trí hạt có thêm $(\mathbf v\cdot\nabla)$. Xung lượng chính tắc là $m\mathbf v+q\mathbf A$.

#1.23
? Kí hiệu chỉ số viết div, rot, grad thế nào? Viết ra trước khi chứng minh.
! $[\nabla\phi]_i=\partial_i\phi$, $\nabla\cdot\mathbf A=\partial_iA_i$, $[\nabla\times\mathbf A]_i=\varepsilon_{ijk}\partial_jA_k$. Chỉ số lặp lại thì lấy tổng.
? Câu (a): $\varepsilon_{ijk}\partial_j\partial_k\phi$. Đổi chỗ $j$ và $k$ thì mỗi thừa số thay đổi ra sao?
! $\varepsilon$ đổi dấu, còn $\partial_j\partial_k$ không đổi vì thứ tự đạo hàm không quan trọng. Nhưng $j,k$ chỉ là tên chỉ số lấy tổng nên đổi tên không làm thay đổi giá trị. Vậy biểu thức bằng số đối của chính nó, tức bằng 0.
$\nabla\cdot(\nabla\times\mathbf A)=\varepsilon_{ijk}\partial_i\partial_jA_k=0$ vì cùng lí do.
? Câu (b): viết $\partial_i(\varepsilon_{ijk}A_jB_k)$ rồi dùng quy tắc đạo hàm của tích.
! Được $\varepsilon_{ijk}(\partial_iA_j)B_k+\varepsilon_{ijk}A_j(\partial_iB_k)$.
Số hạng đầu: hoán vị vòng $\varepsilon_{ijk}=\varepsilon_{kij}$, thành $B_k\,\varepsilon_{kij}\partial_iA_j=\mathbf B\cdot(\nabla\times\mathbf A)$.
Số hạng sau: muốn có $\varepsilon_{jik}$ phải đổi chỗ một cặp nên ra dấu trừ: $-\mathbf A\cdot(\nabla\times\mathbf B)$.
? Câu (c) có hai $\varepsilon$. Công thức nào xử lí tích hai $\varepsilon$?
! $\varepsilon_{ijk}\varepsilon_{klm}=\delta_{il}\delta_{jm}-\delta_{im}\delta_{jl}$. Áp vào $A_jB_lC_m$: delta thứ nhất cho $B_i(A_jC_j)$, delta thứ hai cho $C_i(A_jB_j)$. Đúng công thức "BAC trừ CAB".
= Phản xứng nhân đối xứng bằng 0. Hoán vị vòng giữ dấu, đổi chỗ một cặp thì đổi dấu.

#1.24
? Trường $\mathbf r$ là $(x,y,z)$. Div và rot của nó thấy ngay được không?
! $\nabla\cdot\mathbf r=1+1+1=3$. Rot gồm các đạo hàm chéo như $\partial_yz$, đều bằng 0.
? Câu (b): làm sao cho gọn khi $\boldsymbol\omega$ có hướng bất kì?
! Chọn trục $z$ dọc $\boldsymbol\omega$, không mất tổng quát. Khi đó $\mathbf F=(-\omega y,\omega x,0)$: chuyển động quay của vật rắn.
Div bằng 0 (không có nguồn), rot là $(0,0,\omega+\omega)=2\boldsymbol\omega$. Rot đo đúng "độ xoáy".
? Câu (c): $\mathbf F=f(r)\,\mathbf r$ với $f=r^{-n}$. Dùng công thức tích nào?
! $\nabla\cdot(f\mathbf r)=f\,\nabla\cdot\mathbf r+\mathbf r\cdot\nabla f=3f+rf'$, vì $\nabla f=f'\hat{\mathbf r}$.
Với $f=r^{-n}$, $rf'=-nr^{-n}$, nên $\nabla\cdot\mathbf F=\dfrac{3-n}{r^n}$.
? Rot của nó, và $n$ nào làm div bằng 0?
! $\nabla\times(f\mathbf r)=\nabla f\times\mathbf r+f\,\nabla\times\mathbf r=0$, vì $\nabla f$ song song $\mathbf r$. Mọi trường xuyên tâm đều không xoáy.
Div bằng 0 khi $n=3$: $\mathbf r/r^3$ có độ lớn $1/r^2$.
= Chỉ định luật nghịch đảo bình phương mới không có nguồn ngoài gốc. Vì thế định luật Coulomb và định lí Gauss đi đôi với nhau.

#1.25
? Hàm delta làm gì trong tích phân? Ở câu (a) nó khác 0 tại đâu?
! $\int f(x)\delta(x-a)dx=f(a)$: nó lấy giá trị của $f$ tại một điểm. $\delta(2x-4)$ khác 0 khi $2x-4=0$, tức $x=2$.
? Có được viết ngay kết quả là $f(2)$ không?
! Chưa. Hệ số 2 bên trong làm delta "gầy" đi một nửa: đặt $u=2x$ thì $dx=du/2$, nên $\delta(2x-4)=\frac12\delta(x-2)$. Quên hệ số này là lỗi phổ biến nhất.
? Tính nốt câu (a).
! $\frac12(2^2+3\cdot2+1)=\frac12\cdot11=\dfrac{11}2$.
? Câu (b): delta ba chiều ghim $\mathbf r=\mathbf b$. Có luôn cho kết quả khác 0 không?
! Chỉ khi điểm $\mathbf b$ nằm trong miền tích phân. Nếu $b<R$: thay $\mathbf r=\mathbf b$ được $b^2+\mathbf a\cdot\mathbf b$. Nếu $b>R$: bằng 0.
Phải trả lời đủ hai trường hợp mới trọn điểm.
= Ba câu tự hỏi với delta: điểm ghim ở đâu, có hệ số bên trong không, điểm đó có nằm trong miền không.

#1.26
? Quả cầu nối đất nghĩa là gì, và $q'$ phải thoả điều kiện nào?
! $V=0$ trên toàn mặt cầu. Đề cho sẵn $q'$ và vị trí, nhưng nên kiểm tra nhanh tại điểm gần $q$ nhất, cách $q$ là $d-R$ và cách $q'$ là $R-R^2/d$:
$\dfrac q{d-R}-\dfrac{qR/d}{R-R^2/d}=\dfrac q{d-R}-\dfrac q{d-R}=0$. Đúng.
? Lực do quả cầu tác dụng lên $q$ tính thế nào mà không cần biết phân bố điện tích trên mặt cầu?
! Ở bên ngoài, trường của điện tích cảm ứng giống hệt trường của $q'$. Vậy lực lên $q$ bằng lực Coulomb giữa $q$ và $q'$.
? Khoảng cách giữa $q$ và $q'$ là bao nhiêu?
! $q$ cách tâm $d$, $q'$ cách tâm $R^2/d$ cùng phía, nên khoảng cách là $d-\dfrac{R^2}d=\dfrac{d^2-R^2}d$. Không phải $d$.
? Viết lực và rút gọn.
! $$F=\frac1{4\pi\varepsilon_0}\cdot\frac{q\cdot qR/d}{(d^2-R^2)^2/d^2}=\frac{q^2Rd}{4\pi\varepsilon_0(d^2-R^2)^2}$$
Lực hút vì $q'$ trái dấu.
? Kiểm tra giới hạn: $q$ ở rất gần mặt cầu thì phải giống bài nào?
! Giống mặt phẳng. Đặt $d=R+h$, $d^2-R^2\approx2Rh$, $Rd\approx R^2$: $F\to\dfrac{q^2}{16\pi\varepsilon_0h^2}$, đúng lực với ảnh cách $2h$.
= Lực với điện tích ảnh là Coulomb, nhưng khoảng cách là từ điện tích tới ảnh. Luôn thử giới hạn quen thuộc.

#1.27
? Hạt gặp bậc thế nghiêng góc. Phần động năng nào giúp nó leo bậc?
! Lực chỉ theo $x$ nên $p_y$ giữ nguyên. Chỉ động năng theo phương $x$, tức $\frac12mv_1^2\cos^2\theta_1$, bị đổi thành thế năng.
? Điều kiện để không vượt được?
! $\frac12mv_1^2\cos^2\theta_1<U_0$. Đây là điều kiện phản xạ toàn phần, nói bằng ngôn ngữ cơ học.
? Đổi sang điều kiện cho góc $\theta_1$.
! $\cos^2\theta_1<\dfrac{2U_0}{mv_1^2}$, tức
$$\sin^2\theta_1>1-\frac{2U_0}{mv_1^2}$$
? So với quang học: có khớp công thức góc giới hạn $\sin\theta_{gh}=n_2/n_1$ không?
! Khớp, vì $\dfrac{n_2}{n_1}=\dfrac{p_2}{p_1}=\dfrac{v_2}{v_1}=\sqrt{1-\dfrac{2U_0}{mv_1^2}}$.
Nếu $U_0\ge\frac12mv_1^2$ thì vế phải không dương: hạt bị phản xạ với mọi góc.
= Phản xạ toàn phần của hạt nghĩa là động năng theo phương pháp tuyến không đủ. Góc càng xiên càng dễ phản xạ.

#1.28
? Nguyên lí Fermat nói gì, và biến số của bài là gì?
! Ánh sáng đi theo đường có thời gian dừng (đạo hàm bằng 0) so với các đường lân cận. Biến số là vị trí $x$ của điểm phản xạ trên gương.
? Đặt toạ độ và viết thời gian.
! Gương là trục $x$, $A(0,a)$, $B(\ell,b)$, $M(x,0)$:
$$t=\frac1c\left[\sqrt{x^2+a^2}+\sqrt{(\ell-x)^2+b^2}\right]$$
? Đạo hàm rồi nhận ra các góc.
! $\dfrac{dt}{dx}=\dfrac1c\left[\dfrac x{AM}-\dfrac{\ell-x}{MB}\right]$. Tỉ số $x/AM$ là sin góc giữa tia và pháp tuyến, nên đạo hàm bằng $\frac1c(\sin i-\sin i')$. Cho bằng 0: $i=i'$.
? Khi nào đường thật lại có thời gian cực đại?
! Xét elip nhận $A$, $B$ làm tiêu điểm: mọi điểm trên elip cho cùng $AM+MB$. Nếu gương lõm cong hơn elip tại điểm tới thì các điểm lân cận trên gương nằm trong elip, đường qua chúng ngắn hơn. Đường thật khi đó dài nhất.
= Fermat là "dừng", không nhất thiết "nhanh nhất". Trong bài phẳng thì đúng là cực tiểu.

#1.29
? Con lắc có mấy bậc tự do? Chọn toạ độ nào?
! Một bậc, vì dây không dãn. Chọn góc lệch $\varphi$ thì ràng buộc tự thoả mãn, và ta không phải nhắc tới lực căng.
? Viết động năng và thế năng.
! Vật chạy trên đường tròn bán kính $\ell$ nên tốc độ là $\ell\dot\varphi$: $T=\frac12m\ell^2\dot\varphi^2$.
Gốc thế năng ở điểm treo, vật thấp hơn $\ell\cos\varphi$: $U=-mg\ell\cos\varphi$.
? Viết $L$ rồi áp Euler – Lagrange.
! $L=\frac12m\ell^2\dot\varphi^2+mg\ell\cos\varphi$ (chú ý trừ một số âm).
$\dfrac d{dt}(m\ell^2\dot\varphi)=-mg\ell\sin\varphi$, tức $\ddot\varphi+\dfrac g\ell\sin\varphi=0$.
? Kiểm tra với điều đã biết.
! Góc nhỏ $\sin\varphi\approx\varphi$: dao động điều hoà với $\omega=\sqrt{g/\ell}$, đúng công thức phổ thông.
= Bốn bước Lagrange: chọn toạ độ, viết $T$, viết $U$, lắp vào Euler – Lagrange. Lực ràng buộc không xuất hiện.

#1.30
? Định nghĩa hai vận tốc từ hệ thức tán sắc $\omega(k)$.
! Vận tốc pha $\omega/k$ là tốc độ của một ngọn sóng. Vận tốc nhóm $d\omega/dk$ là tốc độ của bó sóng, cũng là tốc độ mang năng lượng, tín hiệu.
? Tính cho sóng nước $\omega=\sqrt{gk}$.
! $v_{pha}=\sqrt{g/k}$. Đạo hàm: $v_{nhóm}=\frac12\sqrt{g/k}=\frac12v_{pha}$.
Nhìn mặt nước: các ngọn sóng chạy nhanh gấp đôi, xuất hiện ở đuôi nhóm và biến mất ở đầu nhóm.
? Với hạt, $\omega$ và $k$ liên hệ gì với $E$ và $p$?
! $E=\hbar\omega$, $p=\hbar k$, nên $v_{pha}=E/p$, $v_{nhóm}=dE/dp$; $\hbar$ rút gọn.
? Tính $dE/dp$ từ $E^2=p^2c^2+m^2c^4$. Có cần khai căn không?
! Không, lấy vi phân hai vế: $2E\,dE=2pc^2dp$, nên $v_{nhóm}=\dfrac{pc^2}E=v$, đúng vận tốc hạt.
$v_{pha}=\dfrac Ep=\dfrac{c^2}v>c$. Tích hai vận tốc bằng $c^2$.
= Hạt chuyển động với vận tốc nhóm. Vận tốc pha vượt $c$ không sao vì không mang tín hiệu.

#1.31
? Tốc độ âm trong khí phụ thuộc gì?
! $v_s=\sqrt{\gamma_aRT/M}$: phụ thuộc nhiệt độ tuyệt đối và loại khí, không phụ thuộc áp suất.
? Câu đầu cùng là không khí. Có cần biết $\gamma_a$ và $M$ không?
! Không, lập tỉ số: $v\propto\sqrt T$. Đổi sang kelvin: 273 K và 303 K. $v=331\sqrt{\dfrac{303}{273}}\approx349$ m/s.
Dùng tỉ số độ C (30/0) là vô nghĩa.
? Với heli thì thay số trực tiếp. Đơn vị của $M$?
! $M=0,004$ kg/mol, không phải 4 g. $v=\sqrt{\dfrac{\frac53\cdot8,314\cdot273}{0,004}}\approx973$ m/s.
Gần gấp ba không khí vì heli nhẹ, nên hít heli thì giọng cao lên.
= Cùng loại khí thì lập tỉ số theo $\sqrt T$ (kelvin). Khác khí thì thay số với $M$ tính bằng kg/mol.

#1.32
? Đề cho phương trình khá rối. Dạng nghiệm $f(x'+Vt'-vt')$ gợi ý đặt biến gì?
! Đặt $u=x'+(V-v)t'$. Khi đó $y=f(u)$ là hàm một biến và mọi đạo hàm riêng quy về $f''$.
? Tính ba đạo hàm bậc hai.
! Mỗi lần đạo hàm theo $x'$ nhân 1, theo $t'$ nhân $(V-v)$. Vậy $\partial_{x'}^2y=f''$, $\partial_{x'}\partial_{t'}y=(V-v)f''$, $\partial_{t'}^2y=(V-v)^2f''$.
? Thay vào rồi khai triển.
! Vế trái là
$$\frac{f''}{v^2}\left[v^2-V^2+2V(V-v)-(V-v)^2\right]$$
Trong ngoặc: $v^2-V^2+2V^2-2Vv-V^2+2Vv-v^2=0$. Đúng với mọi hàm $f$.
? Đọc tốc độ sóng từ nghiệm.
! $f(x'-(v-V)t')$ là sóng chạy chiều dương với tốc độ $v-V$. Chiều âm, thay $v$ bằng $-v$: tốc độ $v+V$.
Đây chính là cộng vận tốc cổ điển: ta chạy theo sóng thì thấy nó chậm lại.
= Phương trình sóng cơ đổi dạng khi đổi hệ quy chiếu, vì môi trường là hệ ưu tiên. Với ánh sáng không có môi trường, nên cần thuyết tương đối.

#1.33
? Công suất phụ thuộc biên độ và cái gì nữa?
! $P=\frac12\mu v\omega^2A^2$. Vì $\mu=T/v^2$ nên $P=\dfrac{T\omega^2A^2}{2v}$. Hai dây có cùng $T$ và $\omega$, vậy $P\propto A^2/v$.
? Sóng phản xạ ở dây nào? Tỉ số của nó thế nào?
! Cùng dây 1 với sóng tới, $v$ như nhau, nên chỉ còn bình phương biên độ: $\dfrac{P_R}{P_I}=\left(\dfrac{v_2-v_1}{v_2+v_1}\right)^2$.
? Sóng truyền qua thì sao?
! Ở dây 2 nên có thêm $v_1/v_2$:
$$\frac{P_T}{P_I}=\frac{v_1}{v_2}\cdot\frac{4v_2^2}{(v_1+v_2)^2}=\frac{4v_1v_2}{(v_1+v_2)^2}$$
? Kiểm tra bằng bảo toàn năng lượng.
! $(v_2-v_1)^2+4v_1v_2=(v_1+v_2)^2$, nên tổng hai tỉ số bằng 1.
= Hai tỉ số đối xứng khi đổi chỗ hai dây: đi từ dây nhẹ sang nặng hay ngược lại, phần năng lượng qua được như nhau.

#1.34
? Đối xứng trụ cho biết gì về hướng và độ lớn của $\mathbf E$?
! $\mathbf E$ hướng ra từ trục và chỉ phụ thuộc khoảng cách $s$ tới trục. Hình trụ dài vô hạn nên không có thành phần dọc trục.
? Mặt Gauss nào phù hợp? Phần nào của nó có thông lượng?
! Hình trụ đồng trục bán kính $s$, dài $h$. Hai đáy có $\mathbf E$ nằm dọc mặt nên thông lượng bằng 0. Mặt bên cho $E\cdot2\pi sh$.
? Tính điện tích bên trong hai trường hợp.
! $s<R$: $Q=\rho\pi s^2h$ nên $E=\dfrac{\rho s}{2\varepsilon_0}$, tăng đều từ trục.
$s>R$: $Q=\rho\pi R^2h$ nên $E=\dfrac{\rho R^2}{2\varepsilon_0s}$. Chiều dài $h$ tự triệt tiêu, đúng như phải thế.
? Kiểm tra tại $s=R$.
! Cả hai cho $\dfrac{\rho R}{2\varepsilon_0}$: liên tục. Bên ngoài giống dây thẳng có $\lambda=\rho\pi R^2$.
= Cầu giảm theo $1/r^2$, trụ theo $1/s$, phẳng không đổi. Nhớ ba quy luật này để kiểm tra nhanh.

#1.35
? Hai vế của Stokes ở đây là gì?
! Lưu số của $\mathbf A$ dọc đường tròn, và thông lượng của $\nabla\times\mathbf A$ qua hình tròn.
? Tính rot. Có cần tích phân không?
! $(\nabla\times\mathbf A)_z=\partial_xx-\partial_y(-y)=2$, không đổi. Chỉ cần nhân diện tích: $2\pi R^2$.
? Tính lưu số với $x=R\cos\varphi$, $y=R\sin\varphi$.
! $\mathbf A=R(-\sin\varphi,\cos\varphi,0)$ và $d\boldsymbol\ell=R(-\sin\varphi,\cos\varphi,0)d\varphi$: hai vectơ cùng hướng. Tích vô hướng là $R^2d\varphi$, tích phân một vòng được $2\pi R^2$. Bằng nhau.
= Trường này là vận tốc của vật rắn quay với $\omega=1$; rot bằng $2\omega$ ở mọi điểm.

#1.36
? Hộp kín đặt cô lập. Khi ánh sáng bay về phía phải, hộp phải làm gì và vì sao?
! Ánh sáng mang xung lượng $E/c$. Tổng xung lượng ban đầu bằng 0 nên hộp giật lùi sang trái với $MV=E/c$, tức $V=\dfrac E{Mc}$.
? Hộp chuyển động trong bao lâu?
! Tới khi ánh sáng đập vào thành phải, $\Delta t\approx L/c$ (bỏ qua độ dịch rất nhỏ của hộp). Lúc đó ánh sáng trả lại xung lượng và hộp dừng.
? Tính độ dịch chuyển và thay số.
! $\Delta x=V\Delta t=\dfrac{EL}{Mc^2}=\dfrac1{9\cdot10^{16}}\approx1,1\cdot10^{-17}$ m.
? Khối tâm có dịch chuyển không? Điều này dẫn Einstein tới kết luận gì?
! Hệ cô lập nên khối tâm phải đứng yên, dù hộp đã dịch. Muốn vậy, ánh sáng phải đã chuyển một khối lượng $m$ qua quãng $L$: $mL=M\Delta x$, nên $m=E/c^2$.
= Từ bảo toàn khối tâm suy ra năng lượng có khối lượng: $E=mc^2$.

#1.37
? Muốn có bước sóng cần biết gì?
! Xung lượng, vì $\lambda=h/p$. Xung lượng lấy từ động năng $K=eU=100$ eV.
? Dùng công thức cổ điển hay tương đối tính?
! So $K$ với năng lượng nghỉ: 100 eV rất nhỏ so với 511 000 eV, nên cổ điển là đủ: $K=\dfrac{p^2}{2m_e}$, $p=\sqrt{2m_eeU}$.
? Thay số, chú ý đổi eV sang jun.
! $eU=1,6\cdot10^{-17}$ J.
$p^2=2m_eeU=2\cdot9,11\cdot10^{-31}\cdot1,6\cdot10^{-17}\approx2,92\cdot10^{-47}$, nên $p\approx5,40\cdot10^{-24}$ kg·m/s.
$\lambda=\dfrac{6,63\cdot10^{-34}}{5,40\cdot10^{-24}}\approx1,23\cdot10^{-10}$ m $=0,123$ nm.
? Con số này nói lên điều gì về tinh thể?
! Khoảng cách nguyên tử là 0,1 đến 0,3 nm, cùng cỡ với $\lambda$. Tinh thể vì thế là cách tử tự nhiên cho electron: thí nghiệm Davisson – Germer.
= Trước khi tính $p$, luôn so $K$ với $mc^2$. Nhớ nhanh: $\lambda(\text{nm})\approx1,23/\sqrt{U(\text{V})}$ cho electron chậm.

#1.38
? Các hàm đều chỉ phụ thuộc một biến. Viết công thức Laplace cho hai trường hợp.
! Chỉ phụ thuộc $r$ (cầu): $\dfrac1{r^2}(r^2f')'$. Chỉ phụ thuộc $s$ (trụ): $\dfrac1s(sf')'$.
Không dùng $f''$ suông: thừa số $r^2$ và $s$ do diện tích mặt cầu, mặt trụ tăng theo bán kính.
? Tính với $1/r$ rồi $\ln s$.
! $f'=-1/r^2$ nên $r^2f'=-1$ là hằng số, đạo hàm bằng 0.
$f'=1/s$ nên $sf'=1$, đạo hàm cũng bằng 0.
Đó là thế của điện tích điểm và của dây thẳng: không có điện tích ở ngoài nguồn.
? Tính $\nabla^2r^n$.
! $r^2\cdot nr^{n-1}=nr^{n+1}$, đạo hàm được $n(n+1)r^n$, chia $r^2$: $n(n+1)r^{n-2}$.
? Kiểm tra với $n=-1$ và $n=2$.
! $n=-1$ cho 0, khớp. $n=2$ cho 6, đúng với $\nabla^2(x^2+y^2+z^2)=2+2+2$.
= Tại $r=0$ kết quả 0 không còn đúng: $\nabla^2\frac1r=-4\pi\delta^3(\mathbf r)$.

#1.39
? Nên tính $\mathbf E$ trực tiếp hay đi qua điện thế?
! Qua điện thế, vì $V=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}$ là một hàm vô hướng gọn, $\theta$ đo từ chiều của $\mathbf p$.
? Lấy gradient trong toạ độ cầu. Thành phần $\theta$ có gì phải nhớ?
! $E_r=-\partial_rV$ và $E_\theta=-\dfrac1r\partial_\theta V$, đừng quên $1/r$.
$$E_r=\frac{2p\cos\theta}{4\pi\varepsilon_0r^3},\qquad E_\theta=\frac{p\sin\theta}{4\pi\varepsilon_0r^3}$$
? Trên trục, $\theta$ bằng bao nhiêu?
! $\theta=0$: $E=\dfrac{2p}{4\pi\varepsilon_0r^3}$, chỉ có $E_r>0$ nên cùng chiều $\mathbf p$. Phía sau, $\theta=180°$: $E_r<0$, hướng về lưỡng cực, vẫn cùng chiều $\mathbf p$.
? Trên mặt trung trực thì sao?
! $\theta=90°$: $E=\dfrac p{4\pi\varepsilon_0r^3}$ theo $\hat{\boldsymbol\theta}$. Ở đó $\hat{\boldsymbol\theta}$ chỉ xuống, tức ngược chiều $\mathbf p$. Độ lớn bằng nửa trên trục.
= Trường lưỡng cực giảm theo $1/r^3$; trên trục cùng chiều $\mathbf p$ và mạnh gấp đôi so với mặt trung trực, nơi nó ngược chiều.

#1.40
? Hai vật nhưng có mấy bậc tự do?
! Một, vì dây không dãn: vật 1 xuống $x$ thì vật 2 lên $x$. Cả hai có tốc độ $\dot x$.
? Viết $L$.
! $T=\frac12(m_1+m_2)\dot x^2$. Thế năng: vật 1 giảm $m_1gx$, vật 2 tăng $m_2gx$, nên $U=-(m_1-m_2)gx$.
$L=\frac12(m_1+m_2)\dot x^2+(m_1-m_2)gx$.
? Tính gia tốc.
! $(m_1+m_2)\ddot x=(m_1-m_2)g$, $a=\dfrac15\cdot9,8=1,96$ m/s².
? $L$ không chứa lực căng. Vậy tìm lực căng bằng cách nào?
! Quay về định luật II cho một vật. Vật 2 đi lên: $T=m_2(g+a)=2\cdot11,76\approx23,5$ N.
Kiểm tra bằng vật 1: $T=m_1(g-a)=3\cdot7,84=23,5$ N. Khớp.
= Lagrange cho chuyển động rất nhanh nhưng bỏ qua lực ràng buộc; cần lực căng thì dùng Newton cho một vật.

#1.41
? Thanh quay với $\omega$ cho trước. Hạt còn mấy bậc tự do, động năng gồm gì?
! Một: khoảng cách $r$. Vận tốc gồm phần dọc thanh $\dot r$ và phần ngang $\omega r$: $L=\frac12m(\dot r^2+\omega^2r^2)$. Thanh nằm ngang nên không có thế năng.
? Viết phương trình chuyển động.
! $\ddot r=\omega^2r$. Giống dao động điều hoà nhưng dấu dương, nên nghiệm tăng theo hàm mũ thay vì dao động.
? Nghiệm nào hợp với điều kiện đầu $r(0)=r_0$, $\dot r(0)=0$?
! Nghiệm chung $Ae^{\omega t}+Be^{-\omega t}$. Vận tốc đầu bằng 0 cho $A=B$, nên $r=r_0\cosh\omega t$.
? Tìm $t$ để $r=1$ m.
! $\cosh\omega t=10$. Đổi ngược: $\omega t=\ln(10+\sqrt{99})\approx2,993$, $t\approx1,50$ s.
= Ràng buộc phụ thuộc thời gian vẫn dùng Lagrange bình thường. $\ddot r=\omega^2r$ thì nghiệm là cosh và sinh.

#1.42
? Nguồn chạy và người chạy có làm thay đổi cùng một thứ không?
! Không. Nguồn chạy làm bước sóng trong không khí ngắn lại. Người chạy không đổi bước sóng, chỉ gặp các ngọn sóng dồn dập hơn. Vì thế công thức có hai vận tốc ở hai chỗ khác nhau.
? Viết công thức chung và quy ước dấu.
! $f=f_0\dfrac{v+v_o}{v-v_s}$, $v_o$ và $v_s$ dương khi lại gần. Lại gần thì tần số phải tăng: tử lớn lên hoặc mẫu nhỏ đi, tự kiểm tra được.
? Tính hai trường hợp.
! (a) $1000\cdot\dfrac{360}{340}\approx1059$ Hz. (b) $1000\cdot\dfrac{340}{320}\approx1063$ Hz.
? Vận tốc tương đối đều là 20 m/s, sao kết quả khác nhau?
! Vì âm truyền trong không khí, và không khí là hệ quy chiếu ưu tiên: ai đứng yên so với không khí là chuyện có thật. Ánh sáng không có môi trường như vậy nên chỉ vận tốc tương đối có ý nghĩa.
= Người ở tử, nguồn ở mẫu. Xét dấu bằng cách hỏi: lại gần thì tần số có tăng không?

#1.43
? Viên đạn có vượt tốc độ âm không, gấp mấy lần?
! $680/340=2$ lần, tức Mach 2, nên có nón Mach.
? Góc liên hệ với tỉ số này thế nào?
! Trong tam giác vuông, cạnh đối là quãng âm truyền $vt$, cạnh huyền là quãng đạn bay $v_st$: $\sin\alpha=\dfrac v{v_s}=\dfrac12$, $\alpha=30°$.
? Nếu đạn bay nhanh hơn nữa thì nón rộng ra hay hẹp lại?
! Hẹp lại, vì $\sin\alpha$ giảm. Đúng tốc độ âm thì $\alpha=90°$, mặt sóng thành mặt phẳng.
= $\sin\alpha$ bằng nghịch đảo của số Mach.

#1.44
? Hai đầu hở là nút hay bụng?
! Cả hai là bụng của độ dịch chuyển. Khoảng cách ngắn nhất giữa hai bụng là nửa bước sóng.
? Viết điều kiện và tính tần số cơ bản.
! $L=\lambda/2$ nên $\lambda=1,0$ m, $f_1=\dfrac v\lambda=\dfrac{340}{1,0}=340$ Hz.
? So với ống cùng dài có một đầu kín (170 Hz).
! Gấp đôi. Ống hở hai đầu cho mọi hoạ âm 340, 680, 1020 Hz; ống kín một đầu chỉ có bậc lẻ. Vì thế âm sắc khác nhau.
= Hai đầu giống nhau: nửa bước sóng. Hai đầu khác nhau: một phần tư bước sóng.

#1.45
? Tần số cơ bản phụ thuộc lực căng qua đại lượng trung gian nào?
! Qua tốc độ sóng: $f_1=\dfrac v{2L}$ và $v=\sqrt{T/\mu}$. Chiều dài dây và $\mu$ không đổi.
? Vậy $f_1$ tỉ lệ với $T$ thế nào?
! $f_1\propto\sqrt T$. Lực căng gấp đôi thì tần số tăng $\sqrt2\approx1,41$ lần.
? Muốn tăng tần số gấp đôi (một quãng tám) thì phải căng bao nhiêu?
! Gấp bốn. Vì vậy người ta không dùng một loại dây cho mọi nốt mà đổi cả $\mu$ và chiều dài.
= Hỏi "thay đổi mấy lần" thì tìm quan hệ tỉ lệ, không cần thay số.

#1.46
? Trường $\mathbf F=\mathbf r$. Div bằng bao nhiêu, tích phân khối có khó không?
! $\nabla\cdot\mathbf r=3$, hằng số. Nhân với thể tích: $3\cdot\frac43\pi R^3=4\pi R^3$.
? Trên mặt cầu, $\mathbf F$ và pháp tuyến quan hệ thế nào?
! Pháp tuyến ngoài là $\hat{\mathbf r}$, cùng hướng với $\mathbf r$, và $|\mathbf r|=R$ trên mặt. Vậy $\mathbf F\cdot\hat{\mathbf n}=R$, không đổi.
? Tính thông lượng và so sánh.
! $R\cdot4\pi R^2=4\pi R^3$. Bằng vế khối.
= Trường xuyên tâm và mặt cầu là cặp dễ nhất: thông lượng bằng giá trị trên mặt nhân diện tích.

#1.47
? Nghe 3 phách mỗi giây cho biết gì?
! $|f-440|=3$, nên $f$ là 437 hoặc 443 Hz. Một phép đo chưa đủ để chọn.
? Tăng lực căng thì tần số dây thay đổi theo chiều nào?
! Tăng, vì $f\propto\sqrt T$.
? Thử từng khả năng: số phách sẽ tăng hay giảm?
! Nếu $f=443$, tăng nữa thì xa 440 hơn, phách nhiều lên. Nếu $f=437$, tăng lên thì gần 440 hơn, phách ít đi. Đề nói phách giảm, vậy $f=437$ Hz.
= Phách chỉ cho độ lớn của hiệu. Thay đổi nhẹ một thứ đã biết chiều để tìm dấu.

#1.48
? Tính lưu số trên đường tròn bán kính $R$. $\mathbf A$ hướng thế nào so với đường tròn?
! $\mathbf A$ dọc theo $\hat{\boldsymbol\varphi}$, tiếp tuyến với đường tròn, độ lớn $1/R$. Lưu số $\dfrac1R\cdot2\pi R=2\pi$, không phụ thuộc $R$.
? Tính rot tại $s\ne0$ trong toạ độ trụ.
! $(\nabla\times\mathbf A)_z=\dfrac1s\partial_s(sA_\varphi)=\dfrac1s\partial_s(1)=0$.
? Lưu số $2\pi$ mà rot bằng 0. Định lí Stokes sai chăng?
! Định lí không sai. Nó đòi $\mathbf A$ xác định trên toàn mặt, nhưng ở $s=0$ thì $\mathbf A$ vô hạn. Ta đã bỏ sót đúng một điểm quan trọng.
? Vậy xoáy nằm ở đâu? Dùng việc lưu số không phụ thuộc $R$ để suy luận.
! Thu đường tròn nhỏ tuỳ ý, lưu số vẫn $2\pi$. Vậy toàn bộ xoáy tập trung trên trục, tức là một hàm delta:
$$\nabla\times\mathbf A=2\pi\,\delta(x)\delta(y)\,\hat{\mathbf z}$$
Tích phân qua hình tròn cho đúng $2\pi$.
? Ta gặp hình ảnh này ở đâu trong điện từ học?
! Từ trường quanh dây dẫn thẳng: $B\propto1/s$, rot bằng 0 ở ngoài dây, dòng điện nằm trên trục. Cũng giống $\nabla\cdot(\hat{\mathbf r}/r^2)=4\pi\delta^3(\mathbf r)$ của điện tích điểm.
= Khi định lí tích phân "sai", hãy tìm điểm kì dị trong miền. Hàm delta ghi lại phần nguồn hoặc xoáy bị giấu ở đó.
`;
