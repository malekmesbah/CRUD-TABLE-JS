let form = document.getElementById('phoneForm');
let table = document.getElementById('phoneTable');
let phones = [];
let editIndex = null;

function renderTable() {
    table.innerHTML = "";
    phones.forEach((phone, index) => {
        let total = phone.price * phone.qty;
        let row = document.createElement("tr");
        row.innerHTML = `
        <td>${index + 1}</td>
        <td>${phone.name}</td>
        <td>${phone.price}</td>
        <td>${phone.qty}</td>
        <td>${total}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" onclick="editPhone(${index})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deletePhone(${index})">Delete</button>
        </td>
      `;
        table.appendChild(row);
    });
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    let name = document.getElementById('phoneName').value;
    let price = parseFloat(document.getElementById('phonePrice').value);
    let qty = parseInt(document.getElementById('phoneQty').value);

    if (editIndex !== null) {
        phones[editIndex] = { name, price, qty };
        editIndex = null;
        form.querySelector('button').innerText = "Add new phone";
    } else {
        phones.push({ name, price, qty });
    }

    form.reset();
    renderTable();
});

window.editPhone = function (index) {
    let phone = phones[index];
    document.getElementById('phoneName').value = phone.name;
    document.getElementById('phonePrice').value = phone.price;
    document.getElementById('phoneQty').value = phone.qty;
    editIndex = index;
    form.querySelector('button').innerText = "Update phone";
};

window.deletePhone = function (index) {
    phones.splice(index, 1);
    renderTable();
};