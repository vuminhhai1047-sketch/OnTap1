let students = [  
{ id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
{ id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];

const namesInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const classInput = document.getElementById("class");
const btnAddStudent = document.getElementById("btn-addStudents");
const btnCancel = document.getElementById("btn-cancel");


const loadStudents = () => {
    const data = localStorage.getItem("students");
    students = data ? JSON.parse(data) : students; 
}

const saveStudents = () => {
    localStorage.setItem("students" , JSON.stringify(students));
}


const renderStudentsList = () => {

    loadStudents();

    const tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    students.forEach((todo, index) => {

        const tr = document.createElement("tr");

        tr.innerHTML = `
        <td>${index + 1 }</td>
        <td>${todo.name}</td>
        <td>${todo.age}</td>
        <td>${todo.class}</td>
        <td><button onclick="editStudents(${todo.id})">Sửa</button></td>
        `;
        tbody.appendChild(tr);
    });
}

const addStudents = () => {

    const names = namesInput.value.trim();
    const age = ageInput.value.trim();
    const classs = classInput.value.trim();

    if (!names || !age || !classs ) {
        alert("Bạn chưa nhập đủ thông tin sinh viên mới");
        return;
    }

    const list = {
        id: Date.now(),
        name: names,
        age: +age,
        class: classs,

    }

    students.push(list);

    saveStudents();
    renderStudentsList();

    namesInput.value = "";
    ageInput.value = "";
    classInput.value = "";
}


const editStudents = (id) => {

    const find = students.find(s => s.id === id );

    namesInput.value = find.name;
    ageInput.value = find.age;
    classInput.value = find.class;

    document.getElementById("studentId").value = find.id;

    btnAddStudent.innerText = "Cập nhật";
    btnCancel.style.display = "inline";
}

const updateStudents = () => {

    const id = document.getElementById("studentId").value;

    const index = students.findIndex(s => s.id == id );

    students[index].name = namesInput.value.trim();
    students[index].age = +ageInput.value.trim();
    students[index].class = classInput.value.trim();

    saveStudents();
    renderStudentsList();

    namesInput.value = "";
    ageInput.value ="";
    classInput.value = "";

    document.getElementById("studentId").value = "";
    btnAddStudent.innerText = "Thêm sinh viên";
    btnCancel.style.display = "none";

}

btnCancel.onclick = () => {
     namesInput.value = "";
    ageInput.value ="";
    classInput.value = "";
}

btnAddStudent.onclick = () => {
    const id = document.getElementById("studentId").value;

    if (id) {
        updateStudents();
    } else {
        addStudents();
    }
};



renderStudentsList();












