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

  const getUl = document.getElementById("ul");
  getUl.innerHTML = "";

  students.forEach(student => {
    const li = document.createElement("li");
    li.innerHTML = `
      id: ${student.id}, 
      name: ${student.name}, 
      age: ${student.age}, 
      class: ${student.class}
    `;
    getUl.appendChild(li);
  });
};

renderStudents();