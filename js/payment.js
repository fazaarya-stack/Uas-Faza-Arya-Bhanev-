function bayar(metode){
  let orders = JSON.parse(localStorage.getItem("orders"));
  let id = localStorage.getItem("orderId");

  orders.forEach(o=>{
    if(o.id == id){
      o.status = "Diproses";
      o.payment = metode;
    }
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  alert("Pembayaran berhasil!");
  window.location.href = "track.html";
}
