// ====== DATA BAN ĐẦU ======
let students = [
    { id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },
    { id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },
    { id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },
    { id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },
    { id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];

const loadStudents = () => {
    const data = localStorage.getItem("students");
    students = data ? JSON.parse(data) : students;
};

const saveStudents = () => {
    localStorage.setItem("students", JSON.stringify(students));
};

const renderStudents = () => {
    loadStudents();

    const tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    students.forEach((s, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${s.name}</td>
            <td>${s.age}</td>
            <td>${s.class}</td>
            <td></td>
        `;

        tbody.appendChild(tr);
    });
};

const createStudents = (e) => {
    e.preventDefault(); 

    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");
    const classInput = document.getElementById("class");

    let studentName = nameInput.value.trim();
    let studentAge = ageInput.value.trim();
    let studentClass = classInput.value.trim();

    if (!studentName || !studentAge || !studentClass) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    let newStudent = {
        id: Date.now(),
        name: studentName,
        age: Number(studentAge),
        class: studentClass
    };

    students.push(newStudent);

    saveStudents();
    renderStudents();

    nameInput.value = "";
    ageInput.value = "";
    classInput.value = "";
};

const btn = document.getElementById("btn-student");
btn.addEventListener("click" , createStudents);

renderStudents();