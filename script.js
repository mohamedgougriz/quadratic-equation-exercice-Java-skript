
let a = Number(prompt('a='));
let b = Number(prompt("b="));
let c = Number(prompt("c="));
let Δ = (b**2)-4*a*c;
if (Δ>0){X1 = ((-b-(Δ**(1/2)))/2*a), X2 = ((-b+(Δ**(1/2)))/2*a)} else if (Δ==0){X3 = ((-b)/2*a)} else if (Δ<0){X4 = "اعداد عقدية"};
if (Δ>0){X = "X1 =" + X1 + " X2 =" + X2} else if (Δ==0){ X= "X =" + X3 } else if (Δ<0){ X ="X =" + X4};
window.alert(X);


