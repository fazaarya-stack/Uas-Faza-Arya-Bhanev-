document.getElementById("game").innerText =
  localStorage.getItem("game");

function order(){
  let data = {
    game: localStorage.getItem("game"),
    userid: document.getElementById("userid").value,
    nominal: document.getElementById("nominal").value,
    status: "Menunggu Pembayaran",
    id: Date.now()
  };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(data);
  localStorage.setItem("orders", JSON.stringify(orders));

  localStorage.setItem("orderId", data.id);
  window.location.href = "payment.html";
}
