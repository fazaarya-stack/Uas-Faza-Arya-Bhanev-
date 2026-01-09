let orders = JSON.parse(localStorage.getItem("orders")) || [];
let html = "";

orders.forEach(o=>{
  html += `
  <tr>
    <td>${o.id}</td>
    <td>${o.game}</td>
    <td>${o.userid}</td>
    <td>${o.nominal}</td>
    <td>${o.payment || '-'}</td>
    <td>${o.status}</td>
  </tr>`;
});

document.getElementById("data").innerHTML = html;
