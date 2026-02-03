// ===== DOM Elements =====
    const form = document.getElementById("jobForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const positionInput = document.getElementById("position");
    const experienceInput = document.getElementById("experience");
    const applicantList = document.getElementById("applicantList");
    const message = document.getElementById("message");

    // ===== Temporary Storage (RAM) =====
    let applicants = [];

    // ===== Form Submit Event =====
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // no reload
      submitForm();
    });

    // ===== Submit Function =====
    function submitForm() {
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput.value.trim();
      const position = positionInput.value;
      const experience = experienceInput.value.trim();

      // ===== Validation =====
      if (name === "" || email === "" || phone === "" || position === "") {
        showMessage("Fadlan dhammaan xogta buuxi", "red");
        return;
      }

      if (!/^[A-Za-z\s]+$/.test(name)) {
        showMessage("Magaca waa inuu xarfo kaliya noqdaa", "red");
        return;
      }

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        showMessage("Email sax ah geli", "red");
        return;
      }

      if (!/^61\d{6}$/.test(phone)) {
        showMessage("Phone-ka waa inuu ka bilaabmaa 61 oo noqdaa 8 lambar", "red");
        return;
      }

      // ===== Create Object =====
      const applicant = {
        name,
        email,
        phone,
        position,
        experience
      };

      // ===== Save in Array =====
      applicants.push(applicant);

      // ===== Update UI =====
      updateApplicantList();
      showMessage("Application si guul leh ayaa loo diray ✅", "green");

      // ===== Reset Form =====
      form.reset();
    }

    // ===== Dynamic Update =====
    function updateApplicantList() {
      applicantList.innerHTML = "";

      applicants.forEach((app, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <strong>${index + 1}. ${app.name}</strong><br>
          📧 Email: ${app.email}<br>
          📞 Phone: ${app.phone}<br>
          💼 Position: ${app.position}<br>
          🧠 Experience: ${app.experience || 0} years
        `;
        applicantList.appendChild(li);
      });
    }

    function showMessage(text, color) {
      message.textContent = text;
      message.style.color = color;
    }