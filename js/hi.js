document.addEventListener("DOMContentLoaded", function () {
  const forms = document.querySelectorAll(
    ".rforsignin, .rforlogin, .aforsignin, .aforlogin, .complaintform, .admin-complaints"
  );

  function showForm(form) {
    forms.forEach(f => f.classList.remove("active"));
    form?.classList.add("active");
  }


  document.getElementById("residentbt")?.addEventListener("click", () => {
    window.location.href = "resident.html";
  });
  document.getElementById("adminbt")?.addEventListener("click", () => {
    window.location.href = "admin.html";
  });


  document.getElementById("sresidentbt")?.addEventListener("click", () => {
    showForm(document.querySelector(".rforsignin"));
  });
  document.getElementById("sresidentbtn")?.addEventListener("click", () => {
    showForm(document.querySelector(".rforlogin"));
  });

  document.getElementById("res-signin-submit")?.addEventListener("click", () => {
    alert("Account created successfully! Please Login now.");
    showForm(document.querySelector(".rforlogin"));
  });

  document.getElementById("res-login-submit")?.addEventListener("click", () => {
    alert("Login successful!");
    showForm(document.querySelector(".complaintform"));
  });


  document.getElementById("complaint-photo")?.addEventListener("change", function () {
    const file = this.files[0];
    const preview = document.getElementById("photo-preview");
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        preview.src = e.target.result;
        preview.style.display = "block";
      };
      reader.readAsDataURL(file);
    } else {
      preview.style.display = "none";
    }
  });

  document.getElementById("submit-complaint")?.addEventListener("click", () => {
    let title = document.getElementById("complaint-title").value;
    let desc = document.getElementById("complaint-desc").value;
    let photoInput = document.getElementById("complaint-photo").files[0];
    let photoData = "";

    if (photoInput) {
      const reader = new FileReader();
      reader.onload = function (e) {
        photoData = e.target.result;
        saveComplaint(title, desc, photoData);
      };
      reader.readAsDataURL(photoInput);
    } else {
      saveComplaint(title, desc, photoData);
    }
  });

  function saveComplaint(title, desc, photoData) {
    let complaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    complaints.push({ title, desc, photo: photoData });
    localStorage.setItem("complaints", JSON.stringify(complaints));

    document.getElementById("complaint-success").innerText =
      "Complaint submitted successfully!";
  }

  document.getElementById("sadminbt")?.addEventListener("click", () => {
    showForm(document.querySelector(".aforsignin"));
  });
  document.getElementById("sadminbtn")?.addEventListener("click", () => {
    showForm(document.querySelector(".aforlogin"));
  });

  document.getElementById("admin-login-submit")?.addEventListener("click", () => {
    alert("Admin Login successful!");
    showForm(document.querySelector(".admin-complaints"));

    let complaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    let list = document.getElementById("complaints-list");
    list.innerHTML = complaints.length
      ? complaints.map(c => `
        <li>
          <b>${c.title}</b><br>
          ${c.desc}<br>
          ${c.photo ? `<img src="${c.photo}" style="max-width:200px; margin-top:5px;">` : "(No photo)"}
        </li>
      `).join("")
      : "<li>No complaints submitted yet.</li>";
  });
  document.getElementById("admin-signin-submit")?.addEventListener("click", () => {
  alert("Admin account created successfully! Please Login now.");
  showForm(document.querySelector(".aforlogin")); // switch to admin login form
});

});








