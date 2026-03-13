// =====================================================
// STUDENT REGISTRATION
// =====================================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const data = {
            name: document.getElementById("name").value,
            address: document.getElementById("address").value,
            phone: document.getElementById("phone").value,
            stream: document.getElementById("stream").value,
            joining_year: document.getElementById("joining").value,
            passing_year: document.getElementById("passing").value
        };

        const res = await fetch("../backend/register_student.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if (result.status === "success") {

            alert("Registration Successful!\nRegister Number: " + result.register_number);
            registerForm.reset();

        } else {

            alert("Registration Failed");

        }

    });

}



// =====================================================
// ADMIN SEARCH STUDENT
// =====================================================

async function searchStudent() {

    const value = document.getElementById("adminSearch").value;

    if (!value) {
        alert("Enter student name or register number");
        return;
    }

    const res = await fetch("../backend/get_results.php?search=" + value);
    const data = await res.json();

    if (data.status === "not_found") {
        alert("Student not found");
        return;
    }

    // Show student details
    document.getElementById("studentDetails").innerHTML = `
        <strong>Name:</strong> ${data.student.name}<br>
        <strong>Register No:</strong> ${data.student.register_number}<br>
        <strong>Stream:</strong> ${data.student.stream}
    `;

    // Show result entry section
    document.getElementById("resultSection").style.display = "block";

    // Generate subject inputs
    generateSubjectTable();
}



// =====================================================
// GENERATE SUBJECT TABLE
// =====================================================

function generateSubjectTable() {

    const table = document.getElementById("subjectTable");

    if (!table) return;

    table.innerHTML = "";

    for (let i = 1; i <= 6; i++) {

        table.innerHTML += `
        <tr>
            <td>
                <input type="text" id="subject${i}" placeholder="Enter Subject Name">
            </td>

            <td>
                <input type="text" id="grade${i}" placeholder="A/B/C/D/F">
            </td>
        </tr>
        `;
    }
}



// =====================================================
// SAVE RESULT
// =====================================================

async function saveResult() {

    const regno = document.getElementById("adminSearch").value;
    const semester = document.getElementById("semester").value;

    if (!semester) {
        alert("Select Semester");
        return;
    }

    const data = {
        register_number: regno,
        semester: semester
    };

    for (let i = 1; i <= 6; i++) {

        const gradeValue = document.getElementById(`grade${i}`).value;

        if (!gradeValue) {
            alert("Please enter all grades");
            return;
        }

        data[`sub${i}`] = gradeValue.toUpperCase();
    }

    const res = await fetch("../backend/save_result.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    if (result.status === "success") {

        alert("Result Saved!\nSGPA: " + result.sgpa);

    } else {

        alert("Error saving result");

    }

}



// =====================================================
// HOME BUTTON
// =====================================================

function goHome() {

    // hide result section
    document.getElementById("resultSection").style.display = "none";

    // clear student details
    document.getElementById("studentDetails").innerHTML = "";

    // clear search input
    document.getElementById("adminSearch").value = "";

    // clear subject table
    const table = document.getElementById("subjectTable");
    if (table) table.innerHTML = "";

}



// =====================================================
// STUDENT VIEW RESULTS
// =====================================================

async function getResults() {

    const searchValue = document.getElementById("search").value;

    if (!searchValue) {
        alert("Enter Name or Register Number");
        return;
    }

    const res = await fetch("../backend/get_results.php?search=" + searchValue);
    const data = await res.json();

    if (data.status === "not_found") {
        alert("Student not found");
        return;
    }

    let html = `
        <h3>${data.student.name}</h3>
        <p><strong>Register No:</strong> ${data.student.register_number}</p>
        <p><strong>Stream:</strong> ${data.student.stream}</p>
        <hr>
    `;

    if (data.results.length === 0) {

        html += `<p>No semester results available.</p>`;

    } else {

        data.results.forEach(result => {

            html += `
            <div class="sem-card">

                <h4>Semester ${result.semester}</h4>

                <table style="width:100%;border-collapse:collapse;">
                    <tr><td>Subject 1</td><td>${result.sub1 || "-"}</td></tr>
                    <tr><td>Subject 2</td><td>${result.sub2 || "-"}</td></tr>
                    <tr><td>Subject 3</td><td>${result.sub3 || "-"}</td></tr>
                    <tr><td>Subject 4</td><td>${result.sub4 || "-"}</td></tr>
                    <tr><td>Subject 5</td><td>${result.sub5 || "-"}</td></tr>
                    <tr><td>Subject 6</td><td>${result.sub6 || "-"}</td></tr>
                </table>

                <p><strong>SGPA:</strong> ${result.sgpa}</p>

            </div>
            `;
        });

    }

    html += `
        <hr>
        <h3>Final CGPA: ${data.cgpa}</h3>
    `;

    document.getElementById("resultArea").innerHTML = html;

}