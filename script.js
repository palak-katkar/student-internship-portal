
// ===================================
// INTERNSHIP DATA
// ===================================

const internships = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "TechNova Solutions",
        domain: "Web Development",
        duration: "2 Months",
        location: "Remote",
        stipend: "₹8,000/month"
    },
    {
        id: 2,
        title: "Data Analyst Intern",
        company: "DataSphere",
        domain: "Data Science",
        duration: "3 Months",
        location: "Remote",
        stipend: "₹10,000/month"
    },
    {
        id: 3,
        title: "UI/UX Design Intern",
        company: "Creative Minds",
        domain: "UI/UX Design",
        duration: "2 Months",
        location: "Hybrid",
        stipend: "₹7,000/month"
    },
    {
        id: 4,
        title: "Machine Learning Intern",
        company: "AI Labs",
        domain: "AI/ML",
        duration: "3 Months",
        location: "Remote",
        stipend: "₹12,000/month"
    },
    {
        id: 5,
        title: "Web Developer Intern",
        company: "CodeCraft",
        domain: "Web Development",
        duration: "1 Month",
        location: "Offline",
        stipend: "₹6,000/month"
    },
    {
        id: 6,
        title: "Data Science Intern",
        company: "Insight Analytics",
        domain: "Data Science",
        duration: "2 Months",
        location: "Remote",
        stipend: "₹9,000/month"
    }
];


// ===================================
// ELEMENTS
// ===================================

const internshipContainer =
    document.getElementById("internshipContainer");

const applicationContainer =
    document.getElementById("applicationContainer");

const searchInput =
    document.getElementById("searchInput");

const domainFilter =
    document.getElementById("domainFilter");


// ===================================
// DISPLAY INTERNSHIPS
// ===================================

function displayInternships(data) {

    if (!internshipContainer) return;

    internshipContainer.innerHTML = "";

    if (data.length === 0) {
        internshipContainer.innerHTML = `
            <p class="no-results">
                No internships found. Try another search.
            </p>
        `;
        return;
    }

    data.forEach(internship => {

        const card = document.createElement("div");

        card.className = "internship-card";

        card.innerHTML = `
            <h3>${internship.title}</h3>

            <p><strong>Company:</strong> ${internship.company}</p>

            <p><strong>Domain:</strong> ${internship.domain}</p>

            <p><strong>Duration:</strong> ${internship.duration}</p>

            <p><strong>Location:</strong> ${internship.location}</p>

            <p><strong>Stipend:</strong> ${internship.stipend}</p>

            <button onclick="applyInternship(${internship.id})">
                Apply Now
            </button>
        `;

        internshipContainer.appendChild(card);
    });
}


// ===================================
// SEARCH AND FILTER
// ===================================

function filterInternships() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedDomain =
        domainFilter.value;

    const filteredData = internships.filter(internship => {

        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.company.toLowerCase().includes(searchText) ||
            internship.domain.toLowerCase().includes(searchText);

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filteredData);
}

searchInput.addEventListener("input", filterInternships);

domainFilter.addEventListener("change", filterInternships);


// ===================================
// APPLICATION STORAGE
// ===================================

function getApplications() {

    return JSON.parse(
        localStorage.getItem("applications") || "[]"
    );
}

function saveApplications(applications) {

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );
}


// ===================================
// APPLY FOR INTERNSHIP
// ===================================

function applyInternship(id) {

    const internship = internships.find(item => item.id === id);

    if (!internship) return;

    const applications = getApplications();

    const alreadyApplied = applications.some(
        application => application.id === id
    );

    if (alreadyApplied) {

        alert("You have already applied for this internship!");

        return;
    }

    applications.push({
        ...internship,
        status: "Pending",
        appliedDate: new Date().toLocaleDateString("en-IN")
    });

    saveApplications(applications);

    alert("Application submitted successfully!");

    displayApplications();
}


// ===================================
// DISPLAY MY APPLICATIONS
// ===================================

function displayApplications() {

    if (!applicationContainer) return;

    const applications = getApplications();

    applicationContainer.innerHTML = "";

    if (applications.length === 0) {

        applicationContainer.innerHTML = `
            <p class="no-results">
                You haven't applied for any internships yet.
            </p>
        `;

        return;
    }

    applications.forEach(application => {

        const card = document.createElement("div");

        card.className = "application-card";

        card.innerHTML = `
            <h3>${application.title}</h3>

            <p><strong>Company:</strong> ${application.company}</p>

            <p><strong>Applied on:</strong> ${application.appliedDate}</p>

            <p>
                <strong>Status:</strong>
                <span>${application.status}</span>
            </p>
        `;

        applicationContainer.appendChild(card);
    });
}


// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");

const closeMenu =
    document.getElementById("closeMenu");

const menuOverlay =
    document.getElementById("menuOverlay");


function openMenu() {

    navMenu.classList.add("active");

    menuOverlay.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";
}


function hideMenu() {

    navMenu.classList.remove("active");

    menuOverlay.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    document.body.style.overflow = "";
}


menuToggle.addEventListener("click", () => {

    if (window.innerWidth <= 768) {
        openMenu();
    }

});


closeMenu.addEventListener("click", hideMenu);

menuOverlay.addEventListener("click", hideMenu);


// Close menu after clicking a navigation link

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", hideMenu);

});


// Close menu using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        hideMenu();
    }

});


// Close mobile menu when resizing to desktop

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
        hideMenu();
    }

});


// ===================================
// INITIAL DISPLAY
// ===================================

displayInternships(internships);

displayApplications();
