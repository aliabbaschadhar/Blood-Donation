// FORM SHOW / HIDE
document.getElementById("roleSelect").addEventListener("change", function () {

    var donor = document.getElementById("donorForm");
    var hospital = document.getElementById("hospitalForm");
    var patient = document.getElementById("patientForm");

    // hide all first
    donor.style.display = "none";
    hospital.style.display = "none";
    patient.style.display = "none";

    // show selected
    if (this.value === "donor") {
        donor.style.display = "block";
    } 
    else if (this.value === "hospital") {
        hospital.style.display = "block";
    } 
    else if (this.value === "patient") {
        patient.style.display = "block";
    }
});

//  Auto AGE CALCULATION (DONOR)
document.getElementById("dob").addEventListener("change", function () {
    let dob = new Date(this.value);
    let today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    document.getElementById("age").value = age;
});


// AGE CALCULATION (PATIENT)
document.getElementById("dob2").addEventListener("change", function () {
    let dob = new Date(this.value);
    let today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    document.getElementById("age2").value = age;
});