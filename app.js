const API_URL = "http://localhost:3000/pressReleases";

// DOM Elements
const prForm = document.getElementById("prForm");
const prContainer = document.getElementById("prContainer");
const filterCategory = document.getElementById("filterCategory");
const formFeedback = document.getElementById("formFeedback");
const loadingState = document.getElementById("loadingState");
const errorState = document.getElementById("errorState");

let allPRs = [];

// Fetch Resources via GET
async function fetchPRs() {
    loadingState.classList.remove("d-none");
    errorState.classList.add("d-none");
    prContainer.innerHTML = "";

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Server error occurred.");
        
        allPRs = await response.json();
        renderList(allPRs);
    } catch (error) {
        errorState.classList.remove("d-none");
    } finally {
        loadingState.classList.add("d-none");
    }
}

// Render UI Components Dynamically
function renderList(list) {
    prContainer.innerHTML = "";
    if (list.length === 0) {
        prContainer.innerHTML = `<div class="text-muted text-center py-4 bg-white rounded shadow-sm">No press releases found matches criteria.</div>`;
        return;
    }

    list.forEach(pr => {
        const card = document.createElement("div");
        card.className = "col";
        card.innerHTML = `
            <div class="card shadow-sm border-0 h-100">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <span class="badge bg-secondary">${pr.category}</span>
                        <small class="text-muted fw-semibold">${pr.publishDate}</small>
                    </div>
                    <h5 class="card-title fw-bold text-dark">${pr.title}</h5>
                    <h6 class="card-subtitle mb-2 text-primary small fw-semibold">Issued by: ${pr.company}</h6>
                    <p class="card-text text-muted">${pr.content}</p>
                    <div class="text-end">
                        <span class="badge ${pr.status === 'Published' ? 'bg-success' : 'bg-warning'}">${pr.status}</span>
                    </div>
                </div>
            </div>
        `;
        prContainer.appendChild(card);
    });
}

// Filter the feed by criteria
filterCategory.addEventListener("change", (e) => {
    const selection = e.target.value;
    if (selection === "All") {
        renderList(allPRs);
    } else {
        const filtered = allPRs.filter(pr => pr.category === selection);
        renderList(filtered);
    }
});

// Post form resource submissions + Manual Inline Validations
prForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Essential Viva Concept: Blocks unexpected page reloads
    
    const title = document.getElementById("title").value.trim();
    const company = document.getElementById("company").value.trim();
    const category = document.getElementById("category").value.trim();
    const publishDate = document.getElementById("publishDate").value.trim();
    const content = document.getElementById("content").value.trim();

    // Inline Validation (Required Field Checks without using ugly global alerts)
    if (!title || !company || !category || !publishDate || !content) {
        showFormFeedback("All fields are strictly mandatory to submit a PR notice.", "danger");
        return;
    }

    const payload = {
        title,
        company,
        category,
        publishDate,
        content,
        status: "Pending" // Automatically sets default status state
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("Could not process record post execution.");

        showFormFeedback("Press Release submitted successfully for screening!", "success");
        prForm.reset();
        fetchPRs(); // Auto Re-renders context list dynamically
    } catch (error) {
        showFormFeedback("Network failure while dispatching record data.", "danger");
    }
});

// Helper function for custom validations message box
function showFormFeedback(msg, classification) {
    formFeedback.textContent = msg;
    formFeedback.className = `alert alert-${classification} d-block`;
}

// Fire up foundational fetch logic immediately on initial rendering loops
fetchPRs();