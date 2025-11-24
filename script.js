var selectedRow = null;

function form1(event){
    event.preventDefault();
    var formData = readFormData();
    if(selectedRow === null){
        insertNewRecord(formData);
    }
    else{
        updateRecord();
    }
    resetForm();
}

function readFormData(){
    return {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        discipline: document.getElementById("discipline").value
    };
}

function insertNewRecord(data){
    var table = document.getElementById("table1").getElementsByTagName("tbody")[0];
    var newRow = table.insertRow();
    newRow.insertCell(0).innerHTML = data.name;
    newRow.insertCell(1).innerHTML = data.email;
    newRow.insertCell(2).innerHTML = data.discipline;
    newRow.insertCell(3).innerHTML = '<button onClick="onEdit()">Edit</button> <button onClick="onDelete(this)">Delete</button>';
}

function onEdit(td){
selectedRow=td.parentElement.parentElement;
document.getElementById('name').value=selectedRow.cells[0].innerHTML;
document.getElementById('email').value=selectedRow.cells[1].innerHTML;
document.getElementById('discipline').value=selectedRow.cells[2].innerHTML;
}

//deleting the data
function onDelete(td){
    if(confirm('Do you want to delete this record')){
        row=td.parentElement.parentElement;
        document.getElementById('table1').deleteRow(row.rowIndex);
    }
    resetForm();
}

//updating the record
function updateRecord(formData){
selectedRow.cells[0].innerHTML=formData.name;
selectedRow.cells[1].innerHTML=formData.email;
selectedRow.cells[2].innerHTML=formData.discipline;
}

//reset the data
function resetForm(){
    document.getElementById('name').value='';
    document.getElementById('email').value='';
    document.getElementById('discipline').value='';
}
