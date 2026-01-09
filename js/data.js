function getOrders(){
  return JSON.parse(localStorage.getItem("orders")) || [];
}

function getCurrentOrder(){
  let orders = getOrders();
  let id = localStorage.getItem("orderId");
  return orders.find(o => o.id == id);
}

function updateOrderPayment(metode){
  let orders = getOrders();
  let id = localStorage.getItem("orderId");

  orders.forEach(o=>{
    if(o.id == id){
      o.payment = metode;
      o.status = "Diproses";
    }
  });

  localStorage.setItem("orders", JSON.stringify(orders));
}
