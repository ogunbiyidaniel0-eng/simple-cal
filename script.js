function calDiscount(){
    let salesPrice = document.getElementById("bill").value
    let disPercent = document.getElementById("discount").value
    let disCal= (salesPrice * disPercent) / 100
    let discount = "Your discount is N " + disCal
    let totalPay = salesPrice - disCal
     let total = "You will pay  N " + totalPay
     document.getElementById("result").innerHTML= discount
      document.getElementById("total").innerHTML= total
}