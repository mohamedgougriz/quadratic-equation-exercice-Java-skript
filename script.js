
let a = Number(prompt());
let b = Number(prompt());
let c = Number(prompt());
let Δ = (b**2)-4*a*c
if (Δ>0){X1 = ((-b-(Δ**(1/2)))/2*a), X2 = ((-b+(Δ**(1/2)))/2*a)} else if (Δ==0){X3 = ((-b)/2*a)} else if (Δ<0){X4 = "error"};

let X = ("X1 =" + X1=${X1} + "X2 =" + ${X2} + "X3 =" + ${X3} + "X4 =" + ${X4})
window.alert(a*(X**2) + (b*X) + c)
window.alert(X)


