// Sample hospital data
const hospitals = [
    {name: "City Hospital", service: "Cardiology", contact: "1234567890"},
    {name: "Green Clinic", service: "Pediatrics", contact: "9876543210"},
    {name: "Health Plus", service: "ENT", contact: "5555555555"},
    {name: "Care & Cure", service: "Orthopedics", contact: "8888888888"},
];

// Elements
const searchBtn = document.getElementById("search-btn");
const serviceInput = document.getElementById("service-input");
const hospitalCards = document.getElementById("hospital-cards");

// Search hospitals and show as cards
searchBtn.addEventListener("click", () => {
    const query = serviceInput.value.toLowerCase();
    hospitalCards.innerHTML = "";
    const results = hospitals.filter(h => h.service.toLowerCase().includes(query));
    if(results.length === 0){
        hospitalCards.innerHTML = "<p>No hospitals found.</p>";
    } else {
        results.forEach(h => {
            const card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `
                <h3>${h.name}</h3>
                <p>Service: ${h.service}</p>
                <p>Contact: ${h.contact}</p>
            `;
            hospitalCards.appendChild(card);
        });
    }
});

// Appointment Booking
const form = document.getElementById("appointment-form");
const appointmentsDiv = document.getElementById("appointments");

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const hospital = document.getElementById("hospital-name").value;
    const dept = document.getElementById("department").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    const appointment = {hospital, dept, date, time};
    let stored = JSON.parse(localStorage.getItem("appointments")) || [];
    stored.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(stored));

    displayAppointments();
    form.reset();
});

// Display saved appointments
function displayAppointments(){
    const stored = JSON.parse(localStorage.getItem("appointments")) || [];
    if(stored.length === 0){
        appointmentsDiv.innerHTML = "<p>No appointments booked yet.</p>";
        return;
    }
    appointmentsDiv.innerHTML = "<h3>Your Appointments:</h3>";
    stored.forEach(a => {
        appointmentsDiv.innerHTML += `<p>${a.hospital} - ${a.dept} - ${a.date} at ${a.time}</p>`;
    });
}

// Load appointments on page load
displayAppointments();
