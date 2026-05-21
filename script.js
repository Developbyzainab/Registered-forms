const form = document.getElementById("studentForm");
    const tableBody = document.querySelector("#studentsTable tbody");
    const msg = document.getElementById("msg");
    let editingId = null;

    // Fetch all students initially
    async function fetchStudents() {
      const res = await fetch("http://localhost:5000/students");
      const students = await res.json();          
    //   Ye tumhe res me ek HTTP Response object return karega.
    //   Abhi tak data sirf raw stream form me hota hai (JSON string).
    // Ye res ko parse karke usko ek JavaScript array/object bana deta hai.
    // Ab tum students variable me direct object ke properties use kar sakte ho.
      
      renderTable(students);
    }

    // Render table
    function renderTable(students) {
      tableBody.innerHTML = "";
      students.forEach(s => {
        const row = `<tr>
          <td>${s.name}</td>
          <td>${s.email}</td>
          <td>${s.phone}</td>
          <td>${s.course}</td>
          <td>${s.dob ? s.dob.split("T")[0] : ""}</td>
          <td>${s.gender}</td>
          <td>${s.address}</td>
          <td>
            <button onclick="editStudent('${s._id}')">Edit</button>
            <button onclick="deleteStudent('${s._id}')">Delete</button>
          </td>
        </tr>`;
        tableBody.insertAdjacentHTML("beforeend", row);
      });
    }

    // Submit form (Create or Update)
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        phone: document.getElementById("phone").value,
        course: document.getElementById("course").value,
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        address: document.getElementById("address").value,
      };

      let url = "http://localhost:5000/students";
      let method = "POST";
      if (editingId) {
        url = `http://localhost:5000/students/${editingId}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });

      const result = await res.json();
      msg.innerText = result.message;
      form.reset();
      editingId = null;
      fetchStudents();
    });

    // Edit student
    async function editStudent(id) {
      const res = await fetch(`http://localhost:5000/students/${id}`);
      const s = await res.json();
      document.getElementById("name").value = s.name;
      document.getElementById("email").value = s.email;
      document.getElementById("password").value = s.password;
      document.getElementById("phone").value = s.phone;
      document.getElementById("course").value = s.course;
      document.getElementById("dob").value = s.dob ? s.dob.split("T")[0] : "";
      document.getElementById("gender").value = s.gender;
      document.getElementById("address").value = s.address;
      editingId = s._id;
    }

    // Delete student
    async function deleteStudent(id) {
      await fetch(`http://localhost:5000/students/${id}`, { method: "DELETE" });
      fetchStudents();
    }

    fetchStudents();