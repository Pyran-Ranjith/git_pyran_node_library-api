const API_BASE_URL = 'http://localhost:3000/api';

// Load members when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadMembers();
});

async function loadMembers() {
    showLoading();
    hideError();
    hideTable();
    hideNoData();

    try {
        const response = await fetch(`${API_BASE_URL}/members`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const members = await response.json();
        displayMembers(members);
        
    } catch (error) {
        console.error('Error fetching members:', error);
        showError('Failed to load members: ' + error.message);
    }
}

function displayMembers(members) {
    const tbody = document.getElementById('members-tbody');
    tbody.innerHTML = '';

    if (members.length === 0) {
        showNoData();
        return;
    }

    members.forEach(member => {
        const row = document.createElement('tr');
        
        // Format date
        const createdAt = new Date(member.created_at).toLocaleDateString();
        
        row.innerHTML = `
            <td>${member.id}</td>
            <td>
                <span class="badge bg-primary">${member.member_id}</span>
            </td>
            <td>${member.name}</td>
            <td>${member.address}</td>
            <td>${member.phone}</td>
            <td>${createdAt}</td>
        `;
        
        tbody.appendChild(row);
    });

    showTable();
}

// UI Helper functions
function showLoading() {
    document.getElementById('loading').classList.remove('d-none');
}

function hideLoading() {
    document.getElementById('loading').classList.add('d-none');
}

function showTable() {
    hideLoading();
    document.getElementById('members-table').classList.remove('d-none');
}

function hideTable() {
    document.getElementById('members-table').classList.add('d-none');
}

function showError(message) {
    hideLoading();
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.classList.remove('d-none');
}

function hideError() {
    document.getElementById('error-message').classList.add('d-none');
}

function showNoData() {
    hideLoading();
    document.getElementById('no-data').classList.remove('d-none');
}

function hideNoData() {
    document.getElementById('no-data').classList.add('d-none');
}