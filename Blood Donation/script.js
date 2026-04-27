function calculateAge(dob) {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    return age;
}

function setupAgeCalculator(dobId, ageId) {
    const dobElement = document.getElementById(dobId);
    const ageElement = document.getElementById(ageId);

    if (!dobElement || !ageElement) {
        return;
    }

    dobElement.addEventListener("change", function () {
        if (!this.value) {
            ageElement.value = "";
            return;
        }

        const dob = new Date(this.value);
        ageElement.value = calculateAge(dob);
    });
}

// FORM SHOW / HIDE
const roleSelect = document.getElementById("roleSelect");
if (roleSelect) {
    roleSelect.addEventListener("change", function () {
        const donor = document.getElementById("donorForm");
        const hospital = document.getElementById("hospitalForm");
        const patient = document.getElementById("patientForm");

        [donor, hospital, patient].forEach(form => {
            if (form) {
                form.style.display = "none";
            }
        });

        if (this.value === "donor" && donor) {
            donor.style.display = "block";
        } else if (this.value === "hospital" && hospital) {
            hospital.style.display = "block";
        } else if (this.value === "patient" && patient) {
            patient.style.display = "block";
        }
    });
}

setupAgeCalculator("dob", "age");
setupAgeCalculator("dob2", "age2");