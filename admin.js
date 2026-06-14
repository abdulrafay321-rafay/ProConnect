const API_URL = "http://localhost:3000/pressReleases";

// Dashboard Statistic Counters Elements
const statTotal = document.getElementById("statTotal");
const statPublished = document.getElementById("statPublished");
const statPending = document.getElementById("statPending");

const adminTableBody = document.getElementById("adminTableBody");
const editForm = document.getElementById("editForm");
const editPlaceholder = document.getElementById("editPlaceholder");

// Hidden Modifiers Data Inputs Elements 
const editId = document.getElementById("editId");
const editTitle = document.getElementById("editTitle");
const editCompany = document.getElementById("editCompany");
const editCategory = document.getElementById("editCategory");
const editStatus = document.getElementById("editStatus");
const editContent = document.getElementById("editContent");
const cancelEdit = document.getElementById("cancelEdit");

// Fetch System Core Master Data Arrays 
async function loadAdminDashboard() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Could not fetch remote server configuration data arrays.");
        
        const data = await response.json();
        calculateStats(data);
        renderAdminTable(data);
    } catch (err) {
        console.error(err);
    }
}

// Compute Statistics Metrics
function calculateStats(data) {
    const total = data.length;
    const publishedCount = data.filter(item => item.status === "Published").length;
    const pendingCount = data.filter(item => item.status === "Pending").length;

    statTotal.textContent = total;
    statPublished.textContent = publishedCount;
    statPending.textContent = pendingCount;
}

// Render Table Rows Interface 
function renderAdminTable(data) {
    adminTableBody.innerHTML = "";
    if(data.length === 0) {
        adminTableBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Zero listings inside global storage indices.</td></tr>`;
        return;
    }

    data.forEach(pr => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong class="text-dark">${pr.title}</strong></td>
            <td>${pr.company}</td>
            <td><span class="badge bg-light text-dark border">${pr.category}</span></td>
            <td><span class="badge ${pr.status === 'Published' ? 'bg-success' : 'bg-warning'}">${pr.status}</span></td>
            <td class="text-end text-nowrap">
                <button class="btn btn-sm btn-outline-primary me-1" onclick="initiateEdit('${pr.id}')">✏️ Edit</button>
                <button class="btn btn-sm btn-outline-danger" onclick="executeDelete('${pr.id}')">🗑️ Delete</button>
            </td>
        `;
        adminTableBody.appendChild(tr);
    });
}

// Step 1: GET singular record instance and feed it to the UI Form Fields
async function initiateEdit(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if(!response.ok) throw new Error("Record resource fetching failed.");
        const pr = await response.json();

        // Reveal the Editing Box and hide standard placeholders
        editPlaceholder.classList.add("d-none");
        editForm.classList.remove("d-none");

        // Map values onto corresponding form layout sections
        editId.value = pr.id;
        editTitle.value = pr.title;
        editCompany.value = pr.company;
        editCategory.value = pr.category;
        editStatus.value = pr.status;
        editContent.value = pr.content;
    } catch (err) {
        alert("Failed to fetch target record info block.");
    }
}

// Step 2: Handle Form Submission with a PUT request
editForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = editId.value;

    const updatedData = {
        title: editTitle.value,
        company: editCompany.value,
        category: editCategory.value,
        status: editStatus.value,
        content: editContent.value
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedData)
        });

        if(!response.ok) throw new Error("Could not update information entry.");
        
        resetEditorPanel();
        loadAdminDashboard();
    } catch (err) {
        alert("Error while updating tracking entry details blocks.");
    }
});

// Delete Data Entity Rows via target selection parameters
async function executeDelete(id) {
    const confirmation = confirm("Are you completely sure you want to permanently erase this Press Release record entry?");
    if(!confirmation) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if(!response.ok) throw new Error("Item removal processing execution crashed.");
        
        // If the item currently being edited was deleted, reset the editor panel
        if(editId.value === id) {
            resetEditorPanel();
        }
        loadAdminDashboard();
    } catch (err) {
        alert("Network fault experienced during item removal routine sequences.");
    }
}

// Reset Editor UI state hooks
function resetEditorPanel() {
    editForm.reset();
    editId.value = "";
    editForm.classList.add("d-none");
    editPlaceholder.classList.remove("d-none");
}

cancelEdit.addEventListener("click", resetEditorPanel);

// Initialize setup flows 
loadAdminDashboard();