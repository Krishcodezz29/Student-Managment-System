let students = JSON.parse(localStorage.getItem("students")) || [];

// Initial Load
renderTable();
updateStats();

// Modal Functions
function openModal(editIndex = -1) {
    document.getElementById("modalOverlay").classList.add("open");
    document.getElementById("editIndex").value = editIndex;

    if (editIndex >= 0) {
        const s = students[editIndex];

        document.getElementById("modalTitle").textContent = "Edit Student";
        document.getElementById("submitBtn").innerHTML =
            '<i class="fa-solid fa-floppy-disk"></i> Update Student';

        document.getElementById("name").value = s.name;
        document.getElementById("dob").value = s.dob;
        document.getElementById("rollNo").value = s.rollNo;
        document.getElementById("examRollNo").value = s.examRollNo;
        document.getElementById("registration").value = s.registration;
        document.getElementById("course").value = s.course;
        document.getElementById("courseDuration").value = s.courseDuration;
        document.getElementById("session").value = s.session;
        document.getElementById("fees").value = s.fees;
        document.getElementById("address").value = s.address;
    } else {
        document.getElementById("modalTitle").textContent = "Add New Student";
        document.getElementById("submitBtn").innerHTML =
            '<i class="fa-solid fa-floppy-disk"></i> Save Student';

        document.getElementById("studentForm").reset();
        document.getElementById("editIndex").value = -1;
    }
}

function closeModal() {
    document.getElementById("modalOverlay").classList.remove("open");
}

function closeModalOutside(event) {
    if (event.target.id === "modalOverlay") {
        closeModal();
    }
}

// Form Submit
function handleSubmit(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        dob: document.getElementById("dob").value,
        rollNo: document.getElementById("rollNo").value,
        examRollNo: document.getElementById("examRollNo").value,
        registration: document.getElementById("registration").value,
        course: document.getElementById("course").value,
        courseDuration: document.getElementById("courseDuration").value,
        session: document.getElementById("session").value,
        fees: Number(document.getElementById("fees").value),
        address: document.getElementById("address").value
    };

    const editIndex = Number(document.getElementById("editIndex").value);

    if (editIndex >= 0) {
        students[editIndex] = student;
        showToast("Student updated successfully");
    } else {
        students.push(student);
        showToast("Student added successfully");
    }

    localStorage.setItem("students", JSON.stringify(students));

    renderTable();
    updateStats();
    closeModal();
}

function renderTable() {
    const tbody = document.getElementById("studentTableBody");

    const search = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const filterCourse =
        document.getElementById("filterCourse").value;

    let filteredStudents = students.filter(student => {

        const matchSearch =
            student.name.toLowerCase().includes(search) ||
            student.rollNo.toLowerCase().includes(search) ||
            student.course.toLowerCase().includes(search);

        const matchCourse =
            filterCourse === "" ||
            student.course === filterCourse;

        return matchSearch && matchCourse;
    });

    if (filteredStudents.length === 0) {
        tbody.innerHTML = `
        <tr class="empty-row">
            <td colspan="10">
                <i class="fa-solid fa-inbox"></i><br>
                No students found
            </td>
        </tr>`;
        return;
    }

    tbody.innerHTML = filteredStudents
        .map((student, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.rollNo}</td>
            <td>${student.examRollNo}</td>
            <td>${student.registration}</td>
            <td>${student.course}</td>
            <td>${student.courseDuration}</td>
            <td>${student.session}</td>
            <td>₹${student.fees}</td>
            <td>
                <button onclick="editStudent(${students.indexOf(student)})">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button onclick="deleteStudent(${students.indexOf(student)})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>
    `)
        .join("");
}

function editStudent(index) {
    openModal(index);
}

function deleteStudent(index) {

    if (!confirm("Delete this student?")) {
        return;
    }

    students.splice(index, 1);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    renderTable();
    updateStats();

    showToast("Student deleted");
}

function updateStats() {

    document.getElementById("statTotal").textContent =
        students.length;

    const javaStudents = students.filter(s =>
        s.course.includes("Java")
    ).length;

    const cStudents = students.filter(s =>
        s.course.includes("C")
    ).length;

    const totalFees = students.reduce(
        (sum, s) => sum + Number(s.fees),
        0
    );

    document.getElementById("statJava").textContent =
        javaStudents;

    document.getElementById("statC").textContent =
        cStudents;

    document.getElementById("statFees").textContent =
        "₹" + totalFees.toLocaleString();
}

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}