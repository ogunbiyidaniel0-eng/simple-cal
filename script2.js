function calInt(){
    let PrinCipal = Number(document.getElementById("principal").value)
    let TimE = Number(document.getElementById("time").value)
    let RAte = Number(document.getElementById("rate").value)
    let inTCal= ( PrinCipal * RAte * TimE ) / 100
    let intR = "Your interest is N " + inTCal
    let totalpay =  PrinCipal + inTCal
     let Total = "After interest added your balance is N " + totalpay
     document.getElementById("resulT").innerHTML= intR
      document.getElementById("totaL").innerHTML= Total
}