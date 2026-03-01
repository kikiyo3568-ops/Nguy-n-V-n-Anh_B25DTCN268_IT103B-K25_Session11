let students = [
    { id: 1, name: "Nguyễn Văn An", age: 19, gpa: 9.0, status: "active" },
    { id: 2, name: "Nguyễn Văn Bằng", age: 22, gpa: 5.0, status: "active" },
    { id: 3, name: "Nguyễn Văn Công", age: 39, gpa: 2.0, status: "inactive" },
    { id: 4, name: "Lê Thành Đạt", age: 29, gpa: 5.0, status: "inactive" }
];

let nextId = 5;

const createStudent = () => {
    let name = prompt("Mời nhập tên:");
    if (!name || name.trim() === "") {
        alert("Tên không được để trống");
        return;
    }

    let age = Number(prompt("Mời nhập tuổi:"));
    if (age <= 0 || isNaN(age)) {
        alert("Tuổi không hợp lệ");
        return;
    }

    let gpa = Number(prompt("Mời nhập điểm:"));
    if (gpa < 0 || gpa > 10 || isNaN(gpa)) {
        alert("Điểm không hợp lệ");
        return;
    }

    let status = prompt("Mời nhập trạng thái (active/inactive):");
    if (!status || (status !== "active" && status !== "inactive")) {
        alert("Trạng thái không hợp lệ");
        return;
    }

    students.push({
        id: nextId++,
        name,
        age,
        gpa,
        status
    });

    alert("Thêm sinh viên thành công!");
};

const ReadAllStudent = () => {
    if (students.length === 0) {
        alert("Danh sách trống");
        return;
    }

    let output = "Danh Sách:\n";
    students.forEach(student => {
        output += `ID:${student.id} | ${student.name} | Age:${student.age} | GPA:${student.gpa} | ${student.status}\n`;
    });
    alert(output);
};

const filterScholarship = () => {
    let list = students.filter(s => s.gpa > 8.0);

    if (list.length === 0) {
        alert("Không có sinh viên đạt học bổng");
        return;
    }

    let output = "Sinh viên đạt học bổng:\n";
    list.forEach(s => {
        output += `${s.name} - GPA: ${s.gpa}\n`;
    });
    alert(output);
};

const updateStudent = (findId) => {
    let student = students.find(s => s.id === findId);

    if (!student) {
        alert("Không tìm thấy sinh viên");
        return;
    }

    let newName = prompt(`Tên mới (${student.name}):`);
    if (!newName || newName.trim() === "") {
        alert("Tên không hợp lệ");
        return;
    }

    let newGpa = Number(prompt(`GPA mới (${student.gpa}):`));
    if (newGpa < 0 || newGpa > 10 || isNaN(newGpa)) {
        alert("GPA không hợp lệ");
        return;
    }

    student.name = newName;
    student.gpa = newGpa;

    alert("Cập nhật thành công!");
};

const deleteStudent = () => {
    const id = Number(prompt("Nhập ID cần xóa:"));
    const initialLength = students.length;

    students = students.filter(s => s.id !== id);

    if (students.length === initialLength) {
        alert("Không tìm thấy sinh viên!");
    } else {
        alert("Xóa thành công!");
    }
};

const complianceVerification = () => {
    let invalidStudents = students.filter(s => s.age < 18 || s.gpa < 0 || s.gpa > 10);

    if (invalidStudents.length === 0) {
        alert("Tất cả sinh viên hợp lệ");
        return;
    }

    let output = "Sinh viên không hợp lệ:\n";
    invalidStudents.forEach(s => {
        output += `${s.name}\n`;
    });

    alert(output);
};

const academicStatistics = () => {
    if (students.length === 0) {
        alert("Không có dữ liệu");
        return;
    }

    let totalGpa = 0;
    let activeCount = 0;

    students.forEach(s => {
        totalGpa += s.gpa;
        if (s.status === "active") activeCount++;
    });

    let avg = (totalGpa / students.length).toFixed(2);

    alert(`GPA trung bình: ${avg}\nSố sinh viên active: ${activeCount}`);
};

const dataNormalization = () => {
    students.forEach(s => {
        s.name = s.name.toUpperCase();
    });
    alert("Đã chuẩn hóa tên thành chữ hoa!");
};

let choice;

while (choice !== 9) {
    choice = Number(prompt(`
1. Create Student
2. Read All Students
3. Filter Scholarship
4. Update Student
5. Delete Student
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
9. Exit
`));

    switch (choice) {
        case 1: createStudent(); break;
        case 2: ReadAllStudent(); break;
        case 3: filterScholarship(); break;
        case 4:
            let idUpdate = Number(prompt("Nhập ID cần cập nhật:"));
            updateStudent(idUpdate);
            break;
        case 5: deleteStudent(); break;
        case 6: complianceVerification(); break;
        case 7: academicStatistics(); break;
        case 8: dataNormalization(); break;
        case 9: alert("Đã thoát!"); break;
        default: alert("Lựa chọn không hợp lệ");
    }
}
