/* Mỗi bài: "#số dạng cờ" (c = trọng tâm, s = bài khó (*)), rồi đề; ">h" hướng làm; ">s" lời giải; ">a" đáp số tự kiểm: nhãn|giá trị|đơn vị */
window.C1 = String.raw`
#1.1 B c
Tụ điện $C$ tích điện $Q$ được nối song song với một tụ giống hệt chưa tích điện bằng dây dẫn có điện trở $R$. Tính năng lượng của hệ trước và sau, nhiệt lượng toả ra trên dây. Kết quả có phụ thuộc $R$ không?
>h Điện tích bảo toàn, khi cân bằng hai tụ cùng hiệu điện thế. Muốn kiểm tra, viết phương trình mạch cho $I(t)$ rồi tính $\int RI^2\,dt$.
>s Trước: $W_0=\dfrac{Q^2}{2C}$. Sau khi cân bằng mỗi tụ có $Q/2$: $W=2\cdot\dfrac{(Q/2)^2}{2C}=\dfrac{Q^2}{4C}=\dfrac{W_0}{2}$.
Phương trình mạch: $\dfrac{q_1}{C}-\dfrac{q_2}{C}=RI$, $q_1+q_2=Q$, $I=-\dot q_1$, suy ra $I=\dfrac{Q}{RC}e^{-2t/RC}$.
$$Q_R=\int_0^\infty RI^2dt=\frac{Q^2}{RC^2}\cdot\frac{RC}{4}=\frac{Q^2}{4C}=\frac{W_0}{2}$$
Đúng một nửa năng lượng mất đi, không phụ thuộc $R$. Khi $R\to0$ phải kể độ tự cảm: mạch dao động và năng lượng này bị bức xạ.

#1.2 A c
Cho trường $\mathbf F=(y^2,\;2xy+z^2,\;2yz)$. (a) Tính $\nabla\cdot\mathbf F$ và $\nabla\times\mathbf F$. (b) Chứng minh $\mathbf F$ là trường thế, tìm hàm thế $\phi$ với $\mathbf F=\nabla\phi$. (c) Tính $\int\mathbf F\cdot d\mathbf r$ từ $O(0, 0, 0)$ đến $M(1, 1, 1)$.
>h Rot bằng 0 thì có thế. Tích phân lần lượt theo $x$, rồi so sánh đạo hàm theo $y$, $z$ để tìm "hằng số" tích phân.
>s (a) $\nabla\cdot\mathbf F=0+2x+2y=2(x+y)$.
$\nabla\times\mathbf F=\big(2z-2z,\;0-0,\;2y-2y\big)=0$.
(b) Rot bằng 0 trong toàn không gian nên $\mathbf F$ là trường thế. $\partial_x\phi=y^2\Rightarrow\phi=xy^2+g(y,z)$. $\partial_y\phi=2xy+\partial_yg=2xy+z^2\Rightarrow g=yz^2+h(z)$. $\partial_z\phi=2yz+h'=2yz\Rightarrow h=\text{const}$.
Vậy $\phi=xy^2+yz^2$ (sai khác hằng số).
(c) Tích phân không phụ thuộc đường đi: $\phi(M)-\phi(O)=1+1=2$.
>a Tích phân câu (c)|2|

#1.3 B c
Quả cầu bán kính $R$ tích điện đều với tổng điện tích $Q$. (a) Dùng định lí Gauss tìm $E(r)$. (b) Tính năng lượng điện trường. (c) Nếu toàn bộ năng lượng nghỉ $m_ec^2$ của electron là năng lượng điện trường của một quả cầu như vậy thì $R$ bằng bao nhiêu?
>h Mặt Gauss là mặt cầu bán kính $r$; bên trong chỉ có phần điện tích $Qr^3/R^3$. Năng lượng $W=\frac{\varepsilon_0}{2}\int E^2\,4\pi r^2dr$ chia hai miền.
>s (a) $r<R$: $E\cdot4\pi r^2=\dfrac{Q}{\varepsilon_0}\dfrac{r^3}{R^3}\Rightarrow E=\dfrac{Qr}{4\pi\varepsilon_0R^3}$. $r>R$: $E=\dfrac{Q}{4\pi\varepsilon_0r^2}$.
(b) $$W=\frac{Q^2}{8\pi\varepsilon_0}\left[\int_0^R\frac{r^4}{R^6}dr+\int_R^\infty\frac{dr}{r^2}\right]=\frac{Q^2}{8\pi\varepsilon_0}\cdot\frac{6}{5R}=\frac35\,\frac{Q^2}{4\pi\varepsilon_0R}$$
(c) $m_ec^2=\dfrac35\dfrac{e^2}{4\pi\varepsilon_0R}\Rightarrow R=\dfrac35r_e\approx1,7\cdot10^{-15}$ m, với $r_e=\dfrac{e^2}{4\pi\varepsilon_0m_ec^2}=2,8\cdot10^{-15}$ m.
Thực nghiệm tán xạ cho thấy electron là hạt điểm tới kích thước nhỏ hơn nhiều, nên mô hình này không đúng.
>a $R$ câu (c)|1.69|·10⁻¹⁵ m

#1.4 B s
Cho $V$ thoả mãn phương trình Laplace. Gọi $\bar V(R)$ là giá trị trung bình của $V$ trên mặt cầu bán kính $R$ tâm $O$. Chứng minh $\bar V(R)=V(O)$. Từ đó suy ra định lí Earnshaw.
>h Viết $\bar V$ thành tích phân theo góc khối rồi lấy đạo hàm theo $R$; dùng định lí Gauss – Ostrogradsky để đưa về $\int\nabla^2V\,d\mathcal V$.
>s $\bar V(R)=\dfrac{1}{4\pi}\oint V(R,\theta,\varphi)\,d\Omega$. Đạo hàm theo $R$:
$$\frac{d\bar V}{dR}=\frac1{4\pi}\oint\frac{\partial V}{\partial R}d\Omega=\frac1{4\pi R^2}\oint\nabla V\cdot d\mathbf S=\frac1{4\pi R^2}\int\nabla^2V\,d\mathcal V=0$$
$\bar V$ không phụ thuộc $R$; cho $R\to0$ được $\bar V=V(O)$.
Earnshaw: nếu điện tích $q$ cân bằng bền tại $O$ (nơi không có điện tích khác) thì thế năng $qV$ có cực tiểu thực sự tại $O$, tức $qV$ trên mặt cầu nhỏ quanh $O$ lớn hơn $qV(O)$ ở mọi điểm. Khi đó trung bình phải lớn hơn $qV(O)$, trái với kết quả trên.

#1.5 B c
Điện tích $q$ đặt cách mặt phẳng kim loại nối đất ($z=0$) một khoảng $d$. Tìm mật độ điện tích cảm ứng trên mặt kim loại và tổng điện tích cảm ứng.
>h Thay kim loại bằng điện tích ảnh $-q$ tại $z=-d$, rồi $\sigma=-\varepsilon_0\,\partial V/\partial z$ tại $z=0$.
>s Ở miền $z>0$, với $\rho^2=x^2+y^2$:
$$V=\frac{q}{4\pi\varepsilon_0}\left[\frac1{\sqrt{\rho^2+(z-d)^2}}-\frac1{\sqrt{\rho^2+(z+d)^2}}\right]$$
$\left.\dfrac{\partial V}{\partial z}\right|_{z=0}=\dfrac{q}{4\pi\varepsilon_0}\dfrac{2d}{(\rho^2+d^2)^{3/2}}$, nên
$$\sigma=-\varepsilon_0\left.\frac{\partial V}{\partial z}\right|_0=-\frac{qd}{2\pi(\rho^2+d^2)^{3/2}}$$
Tổng điện tích: $\displaystyle\int_0^\infty\sigma\,2\pi\rho\,d\rho=-qd\int_0^\infty\frac{\rho\,d\rho}{(\rho^2+d^2)^{3/2}}=-qd\cdot\frac1d=-q$, đúng bằng điện tích ảnh.

#1.6 C c
Hạt khối lượng $m$, tốc độ $v_1$ đi từ miền $U=0$ sang miền $U=U_0$ qua mặt $x=x_1$, góc với pháp tuyến là $\theta_1$. Cho $U_0=\frac12\cdot\frac12mv_1^2$ và $\theta_1=30°$. (a) Tìm $v_2$, $\theta_2$. (b) Kiểm tra bằng nguyên lí Fermat, coi hạt như sóng với "chiết suất" tỉ lệ với xung lượng. (c) Bước sóng de Broglie thay đổi bao nhiêu lần?
>h Bảo toàn năng lượng cho $v_2$. Lực chỉ theo phương $x$ nên $p_y$ bảo toàn: $v_1\sin\theta_1=v_2\sin\theta_2$.
>s (a) $\frac12mv_2^2=\frac12mv_1^2-U_0=\frac14mv_1^2\Rightarrow v_2=\dfrac{v_1}{\sqrt2}$. $\sin\theta_2=\dfrac{v_1}{v_2}\sin\theta_1=\sqrt2\cdot\dfrac12=\dfrac{\sqrt2}2\Rightarrow\theta_2=45°$.
(b) $n\propto p$ nên $\dfrac{n_2}{n_1}=\dfrac{p_2}{p_1}=\dfrac1{\sqrt2}$. Snell: $n_1\sin\theta_1=n_2\sin\theta_2\Rightarrow\sin\theta_2=\sqrt2\sin30°$, cùng kết quả. Miền II là môi trường "kém chiết quang", tia lệch xa pháp tuyến.
(c) $\lambda=h/p\Rightarrow\dfrac{\lambda_2}{\lambda_1}=\dfrac{p_1}{p_2}=\sqrt2$: tăng $\sqrt2$ lần.
>a $\theta_2$|45|độ ; $\lambda_2/\lambda_1$|1.414|

#1.7 C c
Hạt khối lượng $m$ chuyển động trong trường xuyên tâm $U(r)$. Dùng toạ độ cực $(r,\varphi)$ trong mặt phẳng quỹ đạo, viết hàm Lagrange và các phương trình Euler – Lagrange. Chỉ ra đại lượng bảo toàn và thế năng hiệu dụng.
>h $\mathbf v=\dot r\hat{\mathbf r}+r\dot\varphi\hat{\boldsymbol\varphi}$. Toạ độ nào không có mặt trong $L$ thì xung lượng suy rộng của nó bảo toàn.
>s $L=\frac12m(\dot r^2+r^2\dot\varphi^2)-U(r)$.
Toạ độ $\varphi$: $L$ không phụ thuộc $\varphi$ (toạ độ cyclic) nên $p_\varphi=\dfrac{\partial L}{\partial\dot\varphi}=mr^2\dot\varphi=\ell$ không đổi: bảo toàn mômen động lượng (định luật II Kepler).
Toạ độ $r$: $m\ddot r-mr\dot\varphi^2+U'(r)=0$. Thay $\dot\varphi=\ell/(mr^2)$:
$$m\ddot r=-\frac{d}{dr}\left[U(r)+\frac{\ell^2}{2mr^2}\right]\equiv-\frac{dU_{hd}}{dr}$$
Chuyển động theo $r$ giống chuyển động một chiều trong thế năng hiệu dụng $U_{hd}=U+\dfrac{\ell^2}{2mr^2}$; số hạng sau là "thế li tâm".

#1.8 D c
(a) Chứng minh chồng chất hai sóng $A\sin(kx-\omega t)$ và $A\sin(kx+\omega t)$ là sóng dừng. (b) Dây đàn hai đầu cố định, dài $L$: tìm các tần số riêng. (c) Dây đàn ghi-ta dài 0,65 m, khối lượng trên đơn vị dài 0,40 g/m, phát âm cơ bản 330 Hz. Tính tốc độ sóng và lực căng dây.
>h Cộng lượng giác, rồi áp điều kiện biên $y(0)=y(L)=0$. Lực căng từ $v=\sqrt{T/\mu}$.
>s (a) $y=2A\sin kx\cos\omega t$: mọi điểm dao động cùng pha hoặc ngược pha với biên độ $2A|\sin kx|$ phụ thuộc vị trí; các nút tại $\sin kx=0$. Đó là sóng dừng.
(b) Đầu $x=0$ đã là nút. $\sin kL=0\Rightarrow k_n=\dfrac{n\pi}L$, $\lambda_n=\dfrac{2L}n$, $f_n=\dfrac{nv}{2L}$, $n=1,\,2,\ldots$
(c) $v=2Lf_1=2\cdot0,65\cdot330=429$ m/s; $T=\mu v^2=4,0\cdot10^{-4}\cdot429^2\approx74$ N.
>a $v$|429|m/s ; $T$|73.6|N

#1.9 D c
Hai dây có cùng lực căng nối với nhau, dây thứ hai có khối lượng trên đơn vị dài gấp 4 lần dây thứ nhất. Sóng hình sin biên độ $A$ truyền từ dây thứ nhất tới chỗ nối. Tìm biên độ, pha của sóng phản xạ và sóng truyền qua, và tỉ lệ công suất của chúng.
>h $v=\sqrt{T/\mu}$ cho $v_2=v_1/2$. Thay vào $A_R=\frac{v_2-v_1}{v_2+v_1}A$, $A_T=\frac{2v_2}{v_2+v_1}A$. Công suất $P=\frac12\mu v\omega^2A^2$.
>s $v_2=\sqrt{T/4\mu_1}=v_1/2$.
$A_R=\dfrac{v_2-v_1}{v_2+v_1}A=-\dfrac13A$ (đổi pha $\pi$, vì sóng đi vào dây nặng hơn), $A_T=\dfrac{2v_2}{v_1+v_2}A=\dfrac23A$ (cùng pha).
$P=\frac12\mu v\omega^2A^2=\frac12\dfrac Tv\omega^2A^2$:
$$\frac{P_R}{P_I}=\frac19,\qquad\frac{P_T}{P_I}=\frac{v_1}{v_2}\cdot\frac49=\frac89$$
Tổng bằng 1: năng lượng được bảo toàn.
>a $A_R/A$ (có dấu)|-0.3333| ; $P_T/P_I$|0.8889|

#1.10 B c
Quả cầu bán kính $R$ tích điện đều với mật độ khối $\rho$. Giải phương trình Poisson trong toạ độ cầu để tìm điện thế ở trong và ngoài quả cầu.
>h $\nabla^2V=\frac1{r^2}(r^2V')'$. Tích phân hai lần ở mỗi miền, bốn hằng số xác định từ: hữu hạn ở tâm, bằng 0 ở vô cùng, $V$ và $V'$ liên tục tại $R$.
>s Bên trong: $\dfrac1{r^2}(r^2V')'=-\dfrac\rho{\varepsilon_0}\Rightarrow r^2V'=-\dfrac{\rho r^3}{3\varepsilon_0}+C_1$. $V'$ hữu hạn tại $r=0$ nên $C_1=0$, $V=-\dfrac{\rho r^2}{6\varepsilon_0}+C_2$.
Bên ngoài: $(r^2V')'=0\Rightarrow V=-\dfrac{C_3}r+C_4$; $V\to0$ ở vô cùng cho $C_4=0$.
Nối tại $r=R$ ($V$, $V'$ liên tục vì không có điện tích mặt): $V'$ cho $C_3=-\dfrac{\rho R^3}{3\varepsilon_0}$; $V$ cho $C_2=\dfrac{\rho R^2}{6\varepsilon_0}+\dfrac{\rho R^2}{3\varepsilon_0}=\dfrac{\rho R^2}{2\varepsilon_0}$.
$$V=\frac{\rho}{6\varepsilon_0}(3R^2-r^2)\;(r\le R),\qquad V=\frac{Q}{4\pi\varepsilon_0r}\;(r\ge R),\qquad Q=\tfrac43\pi R^3\rho$$
Điện thế ở tâm bằng 1,5 lần điện thế ở mặt cầu.
>a $V(0)/V(R)$|1.5|

#1.11 B c
Tấm phẳng rộng vô hạn, dày $2a$ (từ $x=-a$ đến $x=a$), tích điện đều với mật độ $\rho$. Tìm điện trường và điện thế (chọn $V(0)=0$) ở mọi điểm.
>h Đối xứng: $E(-x)=-E(x)$, $E(0)=0$. Mặt Gauss là hộp có hai đáy tại $\pm x$.
>s Mặt Gauss hộp, đáy $S$ tại $\pm x$.
$|x|<a$: $2ES=\dfrac{\rho\cdot2xS}{\varepsilon_0}\Rightarrow E=\dfrac{\rho x}{\varepsilon_0}$. $|x|>a$: $E=\pm\dfrac{\rho a}{\varepsilon_0}$ (dấu theo dấu của $x$), không phụ thuộc khoảng cách, như mặt phẳng tích điện $\sigma=2\rho a$.
Điện thế từ $V=-\int E\,dx$, $V(0)=0$, liên tục tại $\pm a$:
$$V=-\frac{\rho x^2}{2\varepsilon_0}\;(|x|\le a),\qquad V=-\frac{\rho a}{\varepsilon_0}\left(|x|-\frac a2\right)\;(|x|\ge a)$$
Kiểm tra: bên trong $V''=-\rho/\varepsilon_0$ (Poisson), bên ngoài $V''=0$.

#1.12 C s
Môi trường có chiết suất chỉ phụ thuộc độ cao: $n^2(y)=n_0^2(1+ky)$, $k>0$. Tia sáng xuất phát từ gốc toạ độ theo phương ngang. (a) Dùng định luật khúc xạ cho các lớp mỏng, chứng minh $n\cos\alpha$ không đổi dọc theo tia ($\alpha$ là góc với phương ngang). (b) Tìm phương trình của tia. (c) So sánh với quỹ đạo hạt ném ngang trong trường lực đều.
>h Góc tới so với pháp tuyến (thẳng đứng) là $90°-\alpha$. Từ $n\cos\alpha=n_0$ tính $\tan\alpha=dy/dx$ rồi tách biến.
>s (a) Chia thành các lớp nằm ngang, góc tới là $90°-\alpha$. Snell giữa hai lớp liên tiếp: $n\sin(90°-\alpha)=n\cos\alpha=\text{const}$.
(b) Tại gốc $\alpha=0$, $n=n_0$ nên $n\cos\alpha=n_0$. $\tan\alpha=\sqrt{\dfrac1{\cos^2\alpha}-1}=\sqrt{\dfrac{n^2}{n_0^2}-1}=\sqrt{ky}$.
$\dfrac{dy}{dx}=\sqrt{ky}\Rightarrow\dfrac{dy}{\sqrt y}=\sqrt k\,dx\Rightarrow2\sqrt y=\sqrt k\,x$, tức
$$y=\frac k4x^2$$
Tia là parabol, cong về phía chiết suất lớn.
(c) Hạt ném ngang với $v_0$, lực $\mathbf F=mg\hat{\mathbf y}$ (hướng lên để so sánh), $U=-mgy$: $p^2=2m(E-U)=m^2v_0^2\left(1+\dfrac{2gy}{v_0^2}\right)$, cùng dạng $n^2(y)$ với $k=\dfrac{2g}{v_0^2}$. Quỹ đạo $y=\dfrac{g}{2v_0^2}x^2=\dfrac k4x^2$, đúng như tia sáng (Maupertuis tương ứng Fermat, $p\leftrightarrow n$).

#1.13 C
Hạt được ném thẳng đứng lên trong trọng trường đều và rơi trở lại chỗ cũ sau thời gian $T$. Xét họ chuyển động khả dĩ $y_a(t)=at(T-t)$ cùng bắt đầu và kết thúc tại $y=0$. Tính tác dụng $S(a)$ và chứng minh $S$ cực tiểu đúng với chuyển động thực.
>h $S=\int_0^T(\frac12m\dot y^2-mgy)dt$; cần $\int_0^T(T-2t)^2dt=\frac{T^3}3$ và $\int_0^Tt(T-t)dt=\frac{T^3}6$.
>s $L=\frac12m\dot y^2-mgy$, $\dot y_a=a(T-2t)$.
$$S(a)=\frac{ma^2}2\cdot\frac{T^3}3-mga\cdot\frac{T^3}6=\frac{mT^3}6(a^2-ga)$$
$\dfrac{dS}{da}=0\Rightarrow a=\dfrac g2$, tức $y=\dfrac g2t(T-t)$: đúng là chuyển động ném lên với vận tốc đầu $gT/2$. $\dfrac{d^2S}{da^2}=\dfrac{mT^3}3>0$ nên đây là cực tiểu.

#1.14 D
Sóng hình sin $y=A\cos(kx-\omega t)$ truyền trên dây có lực căng $T$, mật độ dài $\mu$. (a) Tính mật độ năng lượng (động năng và thế năng) và giá trị trung bình theo thời gian. (b) Tính công suất trung bình truyền qua một điểm.
>h $u_K=\frac12\mu(\partial_ty)^2$, $u_U=\frac12T(\partial_xy)^2$, công suất $P=-T\,\partial_xy\,\partial_ty$; dùng $Tk^2=\mu\omega^2$.
>s (a) $u_K=\frac12\mu\omega^2A^2\sin^2(kx-\omega t)$, $u_U=\frac12Tk^2A^2\sin^2(kx-\omega t)$. Vì $Tk^2=T\omega^2/v^2=\mu\omega^2$ nên hai phần bằng nhau tại mọi điểm và mọi lúc. Trung bình $\langle u\rangle=\frac12\mu\omega^2A^2$.
(b) Phần dây bên trái truyền cho phần bên phải công suất $P=-T\partial_xy\,\partial_ty=Tk\omega A^2\sin^2(kx-\omega t)$.
$$\langle P\rangle=\tfrac12Tk\omega A^2=\tfrac12\mu v\omega^2A^2=\langle u\rangle v$$
Năng lượng truyền đi với tốc độ của sóng.

#1.15 E c
(a) Máy bay bay với tốc độ gấp đôi tốc độ âm (Mach 2). Tính nửa góc ở đỉnh của nón Mach. (b) Máy bay bay ngang ở độ cao $h=8$ km. Người dưới đất nghe tiếng nổ siêu thanh khi máy bay đã vượt qua đỉnh đầu bao xa?
>h $\sin\alpha=v/v_s$. Người nghe thấy khi mặt nón quét qua: tam giác vuông có cạnh đối $h$, góc $\alpha$.
>s (a) $\sin\alpha=\dfrac v{v_s}=\dfrac12\Rightarrow\alpha=30°$.
(b) Khi mặt nón quét tới người nghe, đường nối người với máy bay hợp với đường bay góc $\alpha$. Khoảng cách ngang $d=\dfrac h{\tan\alpha}=8\sqrt3\approx13,9$ km.
>a $\alpha$|30|độ ; $d$|13.86|km

#1.16 E c
Ống sáo dài $L=0,50$ m, một đầu kín một đầu hở; tốc độ âm 340 m/s. Tìm các tần số cộng hưởng.
>h Đầu kín là nút, đầu hở là bụng của độ dịch chuyển: chiều dài ống bằng số lẻ lần $\lambda/4$.
>s $L=(2n-1)\dfrac\lambda4\Rightarrow f_n=(2n-1)\dfrac v{4L}=(2n-1)\cdot170$ Hz $=170,\;510,\;850,\ldots$ Hz. Chỉ có các hoạ âm bậc lẻ.
>a Tần số thấp nhất|170|Hz ; Tần số kế tiếp|510|Hz

#1.17 A c
Kiểm chứng định lí Gauss – Ostrogradsky cho trường $\mathbf F=(xy,\,yz,\,zx)$ và hình lập phương $0\le x,y,z\le1$.
>h Tính riêng hai vế: tích phân khối của div và thông lượng qua 6 mặt (ba mặt đi qua gốc cho 0).
>s $\nabla\cdot\mathbf F=y+z+x$, $\displaystyle\int_{\mathcal V}(x+y+z)d\mathcal V=3\cdot\frac12=\frac32$.
Thông lượng: mặt $x=1$ có $F_x=y$, $\displaystyle\int_0^1\!\!\int_0^1y\,dy\,dz=\frac12$; mặt $x=0$ có $F_x=0$. Cặp mặt $y=0,1$ cho $\frac12$ (vì $F_y=z$ tại $y=1$), cặp $z=0,1$ cho $\frac12$ ($F_z=x$ tại $z=1$). Tổng $\frac32$, bằng tích phân khối.
>a Mỗi vế|1.5|

#1.18 A c
Kiểm chứng định lí Stokes cho trường $\mathbf A=(-y^3,\,x^3,\,0)$ và đường tròn bán kính $R$ tâm $O$ trong mặt phẳng $xy$.
>h $(\nabla\times\mathbf A)_z=3(x^2+y^2)$. Đường tròn: $x=R\cos\varphi$, $y=R\sin\varphi$.
>s Thông lượng rot: $(\nabla\times\mathbf A)_z=3x^2+3y^2=3s^2$, $\displaystyle\int_0^R3s^2\cdot2\pi s\,ds=\frac{3\pi R^4}2$.
Lưu số: $d\boldsymbol\ell=R(-\sin\varphi,\cos\varphi,0)d\varphi$, $\displaystyle\oint\mathbf A\cdot d\boldsymbol\ell=R^4\int_0^{2\pi}(\sin^4\varphi+\cos^4\varphi)d\varphi=R^4\cdot2\cdot\frac{3\pi}4=\frac{3\pi R^4}2$.
Hai vế bằng nhau.

#1.19 D c
Chồng chất hai sóng cùng biên độ, tần số gần nhau: $y=A\cos(k_1x-\omega_1t)+A\cos(k_2x-\omega_2t)$. (a) Chứng minh $y$ là một sóng mang có tần số trung bình được điều biến bởi một đường bao. (b) Đường bao chuyển động với tốc độ nào? (c) Hai âm thoa 440 Hz và 444 Hz phát đồng thời. Người nghe thấy gì?
>h Đổi tổng thành tích, đặt $\bar k,\bar\omega,\Delta k,\Delta\omega$. Pha đường bao không đổi cho vận tốc của nó.
>s (a) Đặt $\bar k=\frac{k_1+k_2}2$, $\bar\omega=\frac{\omega_1+\omega_2}2$, $\Delta k=k_1-k_2$, $\Delta\omega=\omega_1-\omega_2$:
$$y=2A\cos\left(\frac{\Delta k}2x-\frac{\Delta\omega}2t\right)\cos(\bar kx-\bar\omega t)$$
Thừa số thứ hai là sóng mang, thừa số thứ nhất biến đổi chậm là đường bao.
(b) $\Delta k\,x-\Delta\omega\,t=\text{const}\Rightarrow$ tốc độ $\dfrac{\Delta\omega}{\Delta k}\to\dfrac{d\omega}{dk}=v_g$: vận tốc nhóm. Sóng mang chuyển động với vận tốc pha $\bar\omega/\bar k$.
(c) Nghe âm 442 Hz có cường độ thay đổi tuần hoàn với tần số $|f_1-f_2|=4$ Hz (phách). Người chỉnh đàn dùng phách để so tần số.
>a Tần số phách|4|Hz

#1.20 B
Điện thế trong một vùng không gian có dạng $V=k(x^2-y^2)$, $k>0$. (a) Kiểm tra $V$ thoả mãn phương trình Laplace. (b) Tìm điện trường, vẽ phác các đường đẳng thế và đường sức. (c) Điểm gốc toạ độ có phải là vị trí cân bằng bền của một điện tích dương không?
>h $\mathbf E=-\nabla V$. Đường sức: $dy/dx=E_y/E_x$. Xét dấu đạo hàm bậc hai của $qV$ theo từng phương.
>s (a) $\nabla^2V=2k-2k=0$.
(b) $\mathbf E=(-2kx,\,2ky,\,0)$. Đường đẳng thế là các hypebol $x^2-y^2=\text{const}$. Đường sức: $\dfrac{dy}{dx}=-\dfrac yx\Rightarrow xy=\text{const}$, họ hypebol vuông góc với đường đẳng thế.
(c) Không. Gốc là điểm yên ngựa: điện tích dương bị đẩy về gốc theo phương $x$ (thế năng tăng khi ra xa) nhưng bị đẩy ra xa theo phương $y$. Minh hoạ định lí Earnshaw. (Bẫy ion Paul khắc phục bằng cách cho điện thế đổi dấu tuần hoàn.)

#1.21 B
Viết mật độ điện tích khối $\rho(\mathbf r)$ của: (a) mặt cầu bán kính $R$ tích điện đều với mật độ mặt $\sigma$; (b) dây thẳng dài vô hạn trên trục $z$ với mật độ dài $\lambda$. Kiểm tra bằng cách tính tổng điện tích (trên một đơn vị dài trong trường hợp (b)).
>h Điện tích chỉ có tại $r=R$ thì dùng $\delta(r-R)$; chỉ có tại $x=y=0$ thì dùng $\delta(x)\delta(y)$.
>s (a) $\rho=\sigma\,\delta(r-R)$. Kiểm tra: $\displaystyle\int\rho\,d\mathcal V=\int_0^\infty\sigma\delta(r-R)4\pi r^2dr=4\pi R^2\sigma$.
(b) $\rho=\lambda\,\delta(x)\delta(y)=\lambda\dfrac{\delta(s)}{2\pi s}$. Kiểm tra trên một đơn vị dài: $\iint\lambda\delta(x)\delta(y)dx\,dy=\lambda$.

#1.22 C s
Hàm Lagrange của hạt tích điện. Chứng minh rằng $L=\frac12m\dot{\mathbf r}^2-qV(\mathbf r,t)+q\dot{\mathbf r}\cdot\mathbf A(\mathbf r,t)$ cho phương trình chuyển động $m\ddot{\mathbf r}=q(\mathbf E+\mathbf v\times\mathbf B)$, với $\mathbf E=-\nabla V-\partial_t\mathbf A$, $\mathbf B=\nabla\times\mathbf A$. Xung lượng suy rộng có bằng $m\mathbf v$ không?
>h Làm cho thành phần $x$. Điểm mấu chốt: đạo hàm toàn phần $\frac{dA_x}{dt}=\partial_tA_x+\dot x\partial_xA_x+\dot y\partial_yA_x+\dot z\partial_zA_x$.
>s $p_x=\dfrac{\partial L}{\partial\dot x}=m\dot x+qA_x$: khác $m\dot x$ ("xung lượng chính tắc" $\mathbf p=m\mathbf v+q\mathbf A$).
Euler – Lagrange: $m\ddot x+q\dfrac{dA_x}{dt}=-q\dfrac{\partial V}{\partial x}+q\left(\dot x\dfrac{\partial A_x}{\partial x}+\dot y\dfrac{\partial A_y}{\partial x}+\dot z\dfrac{\partial A_z}{\partial x}\right)$.
Thay $\dfrac{dA_x}{dt}=\partial_tA_x+\dot x\partial_xA_x+\dot y\partial_yA_x+\dot z\partial_zA_x$, chuyển vế và nhóm:
$$m\ddot x=q\left(-\frac{\partial V}{\partial x}-\frac{\partial A_x}{\partial t}\right)+q\left[\dot y\left(\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)-\dot z\left(\frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x}\right)\right]=q[E_x+\dot yB_z-\dot zB_y]$$
Đó là thành phần $x$ của lực Lorentz; hai thành phần kia làm tương tự.

#1.23 A
Dùng kí hiệu chỉ số, chứng minh: (a) $\nabla\times(\nabla\phi)=0$ và $\nabla\cdot(\nabla\times\mathbf A)=0$; (b) $\nabla\cdot(\mathbf A\times\mathbf B)=\mathbf B\cdot(\nabla\times\mathbf A)-\mathbf A\cdot(\nabla\times\mathbf B)$; (c) $\mathbf A\times(\mathbf B\times\mathbf C)=\mathbf B(\mathbf A\cdot\mathbf C)-\mathbf C(\mathbf A\cdot\mathbf B)$.
>h $\varepsilon_{ijk}$ phản xứng còn $\partial_i\partial_j$ đối xứng thì tích bằng 0. Câu (c) dùng $\varepsilon_{ijk}\varepsilon_{klm}=\delta_{il}\delta_{jm}-\delta_{im}\delta_{jl}$.
>s (a) $[\nabla\times\nabla\phi]_i=\varepsilon_{ijk}\partial_j\partial_k\phi$. Đổi tên $j\leftrightarrow k$: $\varepsilon_{ikj}\partial_k\partial_j\phi=-\varepsilon_{ijk}\partial_j\partial_k\phi$, nên biểu thức bằng số đối của chính nó, tức bằng 0. Tương tự $\nabla\cdot(\nabla\times\mathbf A)=\varepsilon_{ijk}\partial_i\partial_jA_k=0$.
(b) $\partial_i(\varepsilon_{ijk}A_jB_k)=\varepsilon_{ijk}(\partial_iA_j)B_k+\varepsilon_{ijk}A_j\partial_iB_k$. Số hạng đầu: $\varepsilon_{ijk}=\varepsilon_{kij}$ nên bằng $B_k\varepsilon_{kij}\partial_iA_j=\mathbf B\cdot(\nabla\times\mathbf A)$. Số hạng sau: $\varepsilon_{ijk}=-\varepsilon_{jik}$ nên bằng $-A_j\varepsilon_{jik}\partial_iB_k=-\mathbf A\cdot(\nabla\times\mathbf B)$.
(c) $[\mathbf A\times(\mathbf B\times\mathbf C)]_i=\varepsilon_{ijk}A_j\varepsilon_{klm}B_lC_m=(\delta_{il}\delta_{jm}-\delta_{im}\delta_{jl})A_jB_lC_m=B_i(A_jC_j)-C_i(A_jB_j)$.

#1.24 A c
Tính $\nabla\cdot\mathbf F$ và $\nabla\times\mathbf F$ của các trường: (a) $\mathbf F=\mathbf r$; (b) $\mathbf F=\boldsymbol\omega\times\mathbf r$ với $\boldsymbol\omega$ không đổi; (c) $\mathbf F=\mathbf r/r^n$. Với giá trị nào của $n$ thì trường (c) không có nguồn ở $r\ne0$?
>h Câu (c) viết $\mathbf F=f(r)\,\mathbf r$: $\nabla\cdot(f\mathbf r)=3f+rf'$ và $\nabla\times(f\mathbf r)=\nabla f\times\mathbf r$.
>s (a) $\nabla\cdot\mathbf r=1+1+1=3$; $\nabla\times\mathbf r=0$.
(b) Chọn $\boldsymbol\omega=\omega\hat{\mathbf z}$: $\mathbf F=(-\omega y,\omega x,0)$. $\nabla\cdot\mathbf F=0$, $\nabla\times\mathbf F=(0,0,2\omega)=2\boldsymbol\omega$.
(c) Với $f=r^{-n}$, $\nabla f=-nr^{-n-2}\mathbf r$:
$$\nabla\cdot\mathbf F=\frac3{r^n}-n\frac{\mathbf r\cdot\mathbf r}{r^{n+2}}=\frac{3-n}{r^n}$$
$\nabla\times\mathbf F=\nabla f\times\mathbf r=0$ vì $\nabla f\parallel\mathbf r$.
Không có nguồn ở $r\ne0$ khi $n=3$: trường $\mathbf r/r^3$, tức định luật nghịch đảo bình phương.
>a $n$ để không có nguồn|3|

#1.25 A c
Tính: (a) $\displaystyle\int_{-\infty}^\infty(x^2+3x+1)\,\delta(2x-4)\,dx$; (b) $\displaystyle\int_{\mathcal V}(r^2+\mathbf r\cdot\mathbf a)\,\delta^3(\mathbf r-\mathbf b)\,d\mathcal V$, $\mathcal V$ là quả cầu bán kính $R$ tâm $O$.
>h $\delta(\alpha x-\beta)=\frac1{|\alpha|}\delta(x-\beta/\alpha)$. Hàm delta ba chiều chỉ đóng góp nếu điểm $\mathbf b$ nằm trong miền.
>s (a) $\delta(2x-4)=\frac12\delta(x-2)$ nên tích phân bằng $\frac12(4+6+1)=\dfrac{11}2$.
(b) Nếu $b<R$ thì điểm $\mathbf b$ nằm trong $\mathcal V$: kết quả $b^2+\mathbf a\cdot\mathbf b$. Nếu $b>R$: bằng 0.
>a Câu (a)|5.5|

#1.26 B s
Điện tích $q$ đặt cách tâm quả cầu kim loại nối đất bán kính $R$ một khoảng $d>R$. Biết điện tích ảnh là $q'=-qR/d$ đặt cách tâm $R^2/d$ trên đường nối tâm với $q$. Tính lực hút giữa quả cầu và điện tích.
>h Lực kim loại tác dụng lên $q$ bằng lực Coulomb của điện tích ảnh; khoảng cách giữa $q$ và $q'$ là $d-R^2/d$.
>s Trước hết kiểm tra ảnh cho $V=0$ trên mặt cầu, ví dụ tại điểm gần $q$ nhất: $\dfrac q{d-R}+\dfrac{-qR/d}{R-R^2/d}=\dfrac q{d-R}-\dfrac q{d-R}=0$.
Theo định lí duy nhất nghiệm, trường bên ngoài quả cầu là trường của $q$ và $q'$. Lực hút:
$$F=\frac{1}{4\pi\varepsilon_0}\frac{q\cdot qR/d}{(d-R^2/d)^2}=\frac{q^2Rd}{4\pi\varepsilon_0(d^2-R^2)^2}$$
Kiểm tra: khi $d-R=h\ll R$ thì $F\to\dfrac{q^2}{16\pi\varepsilon_0h^2}$, trùng với mặt phẳng kim loại.

#1.27 C c
Trong bài toán bậc thế (hạt từ miền $U=0$ sang miền $U=U_0>0$), tìm điều kiện của $\theta_1$ để hạt bị phản xạ toàn phần tại $x=x_1$.
>h $p_y$ bảo toàn. Hạt chỉ vượt qua được nếu phần động năng theo phương $x$ lớn hơn $U_0$.
>s $v_1\sin\theta_1=v_2\sin\theta_2$ với $v_2=\sqrt{v_1^2-2U_0/m}<v_1$. Phản xạ toàn phần khi $\sin\theta_2$ đòi hỏi lớn hơn 1: $v_1\sin\theta_1>v_2$, tức
$$\sin^2\theta_1>1-\frac{2U_0}{mv_1^2}$$
Tương đương $\frac12mv_1^2\cos^2\theta_1<U_0$: động năng theo phương $x$ không đủ vượt bậc.
Nếu $U_0\ge\frac12mv_1^2$ thì hạt bị phản xạ với mọi góc tới.

#1.28 C
Chứng minh định luật phản xạ ánh sáng từ nguyên lí Fermat. Chỉ ra một trường hợp đường đi của ánh sáng ứng với thời gian cực đại.
>h Gọi điểm phản xạ có toạ độ $x$ trên gương phẳng, viết tổng quãng đường và cho đạo hàm bằng 0.
>s Gương là trục $x$; $A(0,a)$, $B(\ell,b)$, điểm phản xạ $M(x,0)$. Thời gian $t=\dfrac1c\left[\sqrt{x^2+a^2}+\sqrt{(\ell-x)^2+b^2}\right]$.
$$\frac{dt}{dx}=\frac1c\left[\frac{x}{\sqrt{x^2+a^2}}-\frac{\ell-x}{\sqrt{(\ell-x)^2+b^2}}\right]=\frac1c(\sin i-\sin i')=0\Rightarrow i=i'$$
Đạo hàm bậc hai dương nên với gương phẳng đây là cực tiểu.
Trường hợp cực đại: xét elip nhận $A$, $B$ làm tiêu điểm, tiếp xúc gương tại điểm tới $M$. Mọi điểm trên elip có cùng $AM+MB$. Gương lõm có độ cong lớn hơn độ cong của elip tại $M$ thì nằm bên trong elip, nên các đường qua điểm lân cận trên gương đều ngắn hơn: đường thực có thời gian cực đại.

#1.29 C c
Viết hàm Lagrange và phương trình chuyển động của con lắc đơn chiều dài $\ell$, toạ độ suy rộng là góc lệch $\varphi$.
>h Vận tốc $\ell\dot\varphi$; chọn gốc thế năng ở điểm treo: $U=-mg\ell\cos\varphi$.
>s $L=T-U=\frac12m\ell^2\dot\varphi^2+mg\ell\cos\varphi$.
$\dfrac{\partial L}{\partial\dot\varphi}=m\ell^2\dot\varphi$, $\dfrac{\partial L}{\partial\varphi}=-mg\ell\sin\varphi$. Euler – Lagrange:
$$\ddot\varphi+\frac g\ell\sin\varphi=0$$
Góc nhỏ: $\ddot\varphi+\frac g\ell\varphi=0$, dao động điều hoà với $\omega=\sqrt{g/\ell}$. Lực căng dây không cần xuất hiện.

#1.30 D c
Hệ thức tán sắc của sóng trên mặt nước sâu là $\omega=\sqrt{gk}$. Tính vận tốc pha và vận tốc nhóm. Trả lời câu hỏi tương tự cho hạt tương đối tính với $E^2=p^2c^2+m^2c^4$, tính tích hai vận tốc.
>h $v_{pha}=\omega/k$, $v_{nhóm}=d\omega/dk$; với hạt: $E/p$ và $dE/dp$.
>s Sóng nước: $v_{pha}=\dfrac\omega k=\sqrt{\dfrac gk}$, $v_{nhóm}=\dfrac{d\omega}{dk}=\dfrac12\sqrt{\dfrac gk}=\dfrac12v_{pha}$.
Hạt: $E=\hbar\omega$, $p=\hbar k$. Vi phân $2E\,dE=2pc^2dp\Rightarrow v_{nhóm}=\dfrac{dE}{dp}=\dfrac{pc^2}E=v$, đúng bằng vận tốc hạt. $v_{pha}=\dfrac Ep=\dfrac{c^2}v>c$.
Tích $v_{pha}v_{nhóm}=c^2$. Vận tốc pha lớn hơn $c$ không mang tín hiệu nên không trái thuyết tương đối.

#1.31 E
Tốc độ âm trong không khí ở 0 °C là 331 m/s. Tính tốc độ âm ở 30 °C, và trong khí heli ở 0 °C ($\gamma_a=5/3$, $M=0,004$ kg/mol).
>h $v_s=\sqrt{\gamma_aRT/M}$ nên $v_s\propto\sqrt T$ với $T$ tính bằng kelvin.
>s Ở 30 °C: $v=331\sqrt{\dfrac{303}{273}}\approx349$ m/s.
Heli ở 0 °C: $v=\sqrt{\dfrac{\frac53\cdot8,314\cdot273}{0,004}}\approx973$ m/s.
>a Không khí 30 °C|348.7|m/s ; Heli 0 °C|972.5|m/s

#1.32 D s
Trong hệ $K'$ chuyển động với vận tốc $V$ (phép biến đổi Galilei), phương trình sóng trở thành $\left(1-\frac{V^2}{v^2}\right)\frac{\partial^2y}{\partial x'^2}+\frac{2V}{v^2}\frac{\partial^2y}{\partial x'\partial t'}-\frac1{v^2}\frac{\partial^2y}{\partial t'^2}=0$. Chứng minh $y=f(x'+Vt'-vt')$ là nghiệm. Tìm tốc độ sóng trong $K'$ theo hai chiều.
>h Đặt $u=x'+(V-v)t'$: mỗi $\partial_{x'}$ cho $f'$, mỗi $\partial_{t'}$ cho $(V-v)f'$.
>s $\partial_{x'}^2y=f''$, $\partial_{x'}\partial_{t'}y=(V-v)f''$, $\partial_{t'}^2y=(V-v)^2f''$. Thay vào:
$$f''\cdot\frac1{v^2}\left[v^2-V^2+2V(V-v)-(V-v)^2\right]=\frac{f''}{v^2}\left[v^2-V^2+2V^2-2Vv-V^2+2Vv-v^2\right]=0$$
Vậy $f$ là nghiệm: sóng theo chiều dương có dạng $f(x'-(v-V)t')$, tốc độ $v-V$. Tương tự $g(x'+(v+V)t')$ là nghiệm: tốc độ $v+V$ theo chiều âm. Phù hợp với cộng vận tốc cổ điển.

#1.33 D c
Với hai dây nối nhau bất kì (tốc độ sóng $v_1$, $v_2$, cùng lực căng), tính tỉ số công suất phản xạ, truyền qua so với công suất tới theo $v_1$, $v_2$.
>h $P=\frac12\frac Tv\omega^2A^2$: cùng $T$ và $\omega$, nên $P\propto A^2/v$.
>s $P=\frac12\mu v\omega^2A^2=\dfrac{T\omega^2A^2}{2v}$.
$$\frac{P_R}{P_I}=\left(\frac{A_R}{A_I}\right)^2=\left(\frac{v_2-v_1}{v_2+v_1}\right)^2,\qquad\frac{P_T}{P_I}=\frac{v_1}{v_2}\left(\frac{2v_2}{v_1+v_2}\right)^2=\frac{4v_1v_2}{(v_1+v_2)^2}$$
Tổng: $\dfrac{(v_2-v_1)^2+4v_1v_2}{(v_1+v_2)^2}=1$.

#1.34 B c
Hình trụ dài vô hạn bán kính $R$ tích điện đều với mật độ khối $\rho$. Tìm điện trường trong và ngoài hình trụ.
>h Mặt Gauss là hình trụ đồng trục bán kính $s$, dài $h$; thông lượng chỉ qua mặt bên.
>s Đối xứng trụ: $\mathbf E=E(s)\hat{\mathbf s}$. Mặt Gauss trụ bán kính $s$, dài $h$: $E\cdot2\pi sh=Q_{trong}/\varepsilon_0$.
$s<R$: $Q_{trong}=\rho\pi s^2h\Rightarrow E=\dfrac{\rho s}{2\varepsilon_0}$.
$s>R$: $Q_{trong}=\rho\pi R^2h\Rightarrow E=\dfrac{\rho R^2}{2\varepsilon_0s}$, như dây thẳng có $\lambda=\rho\pi R^2$.
Tại $s=R$ hai biểu thức bằng nhau: $E$ liên tục, hướng xuyên tâm.

#1.35 A c
Kiểm tra định lí Stokes cho trường $\mathbf A=(-y,x,0)$, với $L$ là đường tròn bán kính $R$ tâm $O$ trong mặt phẳng $xy$.
>h Tính rot, nhân diện tích; rồi tính lưu số với $x=R\cos\varphi$, $y=R\sin\varphi$.
>s $\nabla\times\mathbf A=(0,0,1+1)=2\hat{\mathbf z}$, thông lượng $2\cdot\pi R^2=2\pi R^2$.
Lưu số: $\mathbf A=R(-\sin\varphi,\cos\varphi,0)$, $d\boldsymbol\ell=R(-\sin\varphi,\cos\varphi,0)d\varphi$, $\oint\mathbf A\cdot d\boldsymbol\ell=R^2\int_0^{2\pi}d\varphi=2\pi R^2$. Hai vế bằng nhau.

#1.36 E
Hộp Einstein: hộp kín khối lượng $M$, dài $L$, thành trái phát xung ánh sáng năng lượng $E$ về thành phải. Cho $M=1$ kg, $L=1$ m, $E=1$ J. Hộp dịch chuyển bao nhiêu?
>h Hộp giật lùi với $V=E/(Mc)$ trong thời gian $L/c$.
>s Xung lượng ánh sáng $E/c$ nên hộp giật lùi với tốc độ $V=\dfrac E{Mc}$ trong thời gian $\Delta t\approx\dfrac Lc$:
$$\Delta x=\frac{EL}{Mc^2}=\frac1{9\cdot10^{16}}\approx1,1\cdot10^{-17}\text{ m}$$
Nhỏ hơn kích thước hạt nhân cỡ 100 lần, không đo trực tiếp được.
>a $\Delta x$|1.11|·10⁻¹⁷ m

#1.37 C c
Tính bước sóng de Broglie của electron được gia tốc từ trạng thái nghỉ qua hiệu điện thế 100 V. So sánh với khoảng cách giữa các nguyên tử trong tinh thể.
>h $eU=p^2/2m_e$ (100 eV nhỏ hơn nhiều so với 0,511 MeV nên dùng cơ học cổ điển), $\lambda=h/p$.
>s $p=\sqrt{2m_eeU}=\sqrt{2\cdot9,11\cdot10^{-31}\cdot1,6\cdot10^{-17}}\approx5,40\cdot10^{-24}$ kg·m/s.
$$\lambda=\frac h{\sqrt{2m_eeU}}=\frac{6,63\cdot10^{-34}}{5,40\cdot10^{-24}}\approx0,123\text{ nm}$$
Cùng cỡ khoảng cách nguyên tử (0,1 đến 0,3 nm) nên electron bị nhiễu xạ mạnh trên tinh thể (thí nghiệm Davisson – Germer).
>a $\lambda$|0.1226|nm

#1.38 A c
Dùng các công thức trong toạ độ cầu và trụ, tính $\nabla^2(1/r)$ với $r\ne0$, $\nabla^2(\ln s)$ với $s\ne0$, và $\nabla^2(r^n)$.
>h Hàm chỉ phụ thuộc $r$: $\nabla^2f=\frac1{r^2}(r^2f')'$; chỉ phụ thuộc $s$: $\nabla^2f=\frac1s(sf')'$.
>s $\nabla^2\dfrac1r=\dfrac1{r^2}\dfrac d{dr}\left(r^2\cdot\dfrac{-1}{r^2}\right)=0$.
$\nabla^2\ln s=\dfrac1s\dfrac d{ds}\left(s\cdot\dfrac1s\right)=0$.
$\nabla^2r^n=\dfrac1{r^2}\dfrac d{dr}\left(r^2\cdot nr^{n-1}\right)=\dfrac{n(n+1)r^n}{r^2}=n(n+1)r^{n-2}$.
Kiểm tra: $n=-1$ cho 0, khớp kết quả đầu. Tại $r=0$ phải viết $\nabla^2\frac1r=-4\pi\delta^3(\mathbf r)$.

#1.39 B c
Lưỡng cực điện $\mathbf p$. Tính độ lớn điện trường tại điểm cách lưỡng cực $r$ (a) trên trục, (b) trên mặt phẳng trung trực. Chiều của điện trường trong mỗi trường hợp?
>h Từ $V=\frac{p\cos\theta}{4\pi\varepsilon_0r^2}$ suy ra $E_r$, $E_\theta$, rồi thay $\theta=0$ và $\theta=90°$.
>s $E_r=-\dfrac{\partial V}{\partial r}=\dfrac{2p\cos\theta}{4\pi\varepsilon_0r^3}$, $E_\theta=-\dfrac1r\dfrac{\partial V}{\partial\theta}=\dfrac{p\sin\theta}{4\pi\varepsilon_0r^3}$.
(a) $\theta=0$: $E=\dfrac{2p}{4\pi\varepsilon_0r^3}$, cùng chiều $\mathbf p$ (cả ở $\theta=180°$).
(b) $\theta=90°$: $E=\dfrac p{4\pi\varepsilon_0r^3}$ theo $\hat{\boldsymbol\theta}=-\hat{\mathbf z}$, ngược chiều $\mathbf p$. Cùng khoảng cách, trường trên trục lớn gấp đôi.

#1.40 C
Máy Atwood với $m_1=3$ kg, $m_2=2$ kg. Tính gia tốc và lực căng dây ($g=9,8$ m/s²).
>h Lagrange với toạ độ $x$ cho gia tốc; lực căng phải lấy từ định luật II cho một vật.
>s $L=\frac12(m_1+m_2)\dot x^2+(m_1-m_2)gx\Rightarrow a=\dfrac{m_1-m_2}{m_1+m_2}g=\dfrac15\cdot9,8=1,96$ m/s².
Vật $m_2$ đi lên: $T-m_2g=m_2a\Rightarrow T=2(9,8+1,96)\approx23,5$ N. Kiểm tra với $m_1$: $3(9,8-1,96)=23,5$ N.
>a $a$|1.96|m/s² ; $T$|23.52|N

#1.41 C
Hạt trượt không ma sát trên thanh nằm ngang quay đều quanh trục thẳng đứng với $\omega=2$ rad/s, ban đầu đứng yên đối với thanh ở khoảng cách $r_0=0,1$ m. Sau bao lâu hạt cách trục 1 m?
>h $L=\frac12m(\dot r^2+\omega^2r^2)$ cho $\ddot r=\omega^2r$.
>s Euler – Lagrange: $\ddot r=\omega^2r$, với $r(0)=r_0$, $\dot r(0)=0$: $r=r_0\cosh\omega t$.
$\cosh\omega t=10\Rightarrow t=\dfrac1\omega\operatorname{arcosh}10=\dfrac12\ln(10+\sqrt{99})\approx\dfrac{2,993}2\approx1,50$ s.
>a $t$|1.497|s

#1.42 E c
Nguồn âm đứng yên phát tần số 1000 Hz, tốc độ âm 340 m/s. Tính tần số người quan sát nghe được khi (a) người chạy lại gần nguồn với tốc độ 20 m/s; (b) người đứng yên, nguồn chạy lại gần với tốc độ 20 m/s.
>h $f=f_0\dfrac{v+v_o}{v-v_s}$, vận tốc lấy dương khi lại gần nhau.
>s (a) $f=1000\cdot\dfrac{340+20}{340}\approx1059$ Hz.
(b) $f=1000\cdot\dfrac{340}{340-20}\approx1063$ Hz.
Hai kết quả khác nhau dù vận tốc tương đối như nhau, vì với âm có một HQC ưu tiên là không khí. Với ánh sáng thì không như vậy.
>a (a)|1058.8|Hz ; (b)|1062.5|Hz

#1.43 E c
Viên đạn bay với tốc độ 680 m/s trong không khí ($v=340$ m/s). Tính nửa góc ở đỉnh của nón Mach.
>h $\sin\alpha=v/v_s$.
>s $\sin\alpha=\dfrac{340}{680}=\dfrac12\Rightarrow\alpha=30°$.
>a $\alpha$|30|độ

#1.44 E c
Ống dài 0,50 m hở cả hai đầu. Tính tần số âm cơ bản ($v=340$ m/s).
>h Hai đầu đều là bụng: $L=n\lambda/2$.
>s $f_1=\dfrac v{2L}=\dfrac{340}{2\cdot0,50}=340$ Hz. Gấp đôi ống cùng chiều dài có một đầu kín, và có đủ các hoạ âm.
>a $f_1$|340|Hz

#1.45 D c
Lực căng của dây đàn tăng gấp đôi thì tần số âm cơ bản thay đổi thế nào?
>h $f_1=\frac1{2L}\sqrt{T/\mu}$.
>s $f_1=\dfrac1{2L}\sqrt{\dfrac T\mu}\propto\sqrt T$, nên tần số tăng $\sqrt2\approx1,41$ lần.
>a Số lần tăng|1.414|

#1.46 A c
Kiểm chứng định lí Gauss – Ostrogradsky cho trường $\mathbf F=\mathbf r$ và quả cầu bán kính $R$.
>h $\nabla\cdot\mathbf r=3$; trên mặt cầu $\mathbf r\cdot d\mathbf S=R\,dS$.
>s Tích phân khối: $\displaystyle\int\nabla\cdot\mathbf r\,d\mathcal V=3\cdot\frac43\pi R^3=4\pi R^3$. Thông lượng: trên mặt cầu $\mathbf F\cdot\hat{\mathbf n}=R$ nên $\oint\mathbf F\cdot d\mathbf S=R\cdot4\pi R^2=4\pi R^3$. Hai vế bằng nhau.

#1.47 D c
Dây đàn được chỉnh theo âm thoa 440 Hz; khi gảy đồng thời nghe thấy 3 phách mỗi giây, khi tăng nhẹ lực căng dây thì số phách giảm. Tần số ban đầu của dây là bao nhiêu?
>h Số phách là $|f-440|$. Tăng lực căng làm $f$ tăng: số phách giảm nghĩa là $f$ đang ở phía nào của 440?
>s $|f-440|=3\Rightarrow f=437$ hoặc $443$ Hz. Tăng lực căng thì $f$ tăng; số phách giảm nghĩa là $f$ tiến gần tới 440 Hz từ phía dưới. Vậy $f=437$ Hz.
>a $f$|437|Hz

#1.48 A s
Tính lưu số của $\mathbf A=\hat{\boldsymbol\varphi}/s$ theo đường tròn bán kính $R$ quanh trục $z$ và thông lượng của $\nabla\times\mathbf A$ qua hình tròn đó (tính ở $s\ne0$). Giải thích sự khác nhau.
>h Tính rot trong toạ độ trụ: $(\nabla\times\mathbf A)_z=\frac1s\partial_s(sA_\varphi)$. Trục $s=0$ là điểm kì dị, giống điện tích điểm với div.
>s Lưu số: $\oint\dfrac1R\,R\,d\varphi=2\pi$, không phụ thuộc $R$.
Rot với $s\ne0$: $(\nabla\times\mathbf A)_z=\dfrac1s\dfrac\partial{\partial s}\left(s\cdot\dfrac1s\right)=0$, nên nếu bỏ qua trục thì "thông lượng" bằng 0, có vẻ trái định lí Stokes.
Lí do: $\mathbf A$ không xác định tại $s=0$ nên không được áp dụng Stokes một cách ngây thơ. Lưu số bằng $2\pi$ với mọi $R$ dù nhỏ, nên toàn bộ "xoáy" tập trung trên trục:
$$\nabla\times\mathbf A=2\pi\,\delta(x)\delta(y)\,\hat{\mathbf z}$$
Tương tự $\nabla\cdot(\hat{\mathbf r}/r^2)=4\pi\delta^3(\mathbf r)$, và giống từ trường bên ngoài dây dẫn thẳng.
>a Lưu số|6.283|
`;
