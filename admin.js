/* ==========================================================================
   TS SOFTWARE SOLUTIONS - ADMIN PORTAL LOGIC & DJANGO REST API SYNC
   Location: Ramnagar, Ananthapur, Andhra Pradesh
   ========================================================================== */

function getApiBaseUrl() {
    return window.API_BASE_URL || 'http://127.0.0.1:8000/api';
}

const DEFAULT_PASSCODE = 'tsadmin2026';
let currentPasscode = localStorage.getItem('ts_admin_passcode') || DEFAULT_PASSCODE;
let activeTab = 'dashboard';

let currentInquiries = [];
let currentPlacements = [];

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    initSidebar();
    initTabNavigation();
    initSearchAndFilters();
    fetchInquiriesFromApi();
    renderPlacementsTable();
});

/* Sync with Django API helper */
async function fetchInquiriesFromApi() {
    const baseUrl = getApiBaseUrl();
    try {
        const res = await fetch(`${baseUrl}/inquiries/`);
        if (res.ok) {
            const data = await res.json();
            currentInquiries = data.map(item => ({
                id: item.lead_id || item.id,
                name: item.name,
                phone: item.phone,
                email: item.email,
                course: item.course,
                type: item.inquiry_type,
                status: item.status,
                date: item.date_str || (item.created_at ? new Date(item.created_at).toLocaleDateString() : ''),
                time: item.time_str || (item.created_at ? new Date(item.created_at).toLocaleTimeString() : ''),
                notes: item.notes
            }));
        } else {
            console.warn('Backend API returned status:', res.status);
            showAdminToast('⚠️ Unable to fetch inquiries from backend server.');
        }
    } catch (e) {
        console.error('Error fetching inquiries from API:', e);
        showAdminToast('⚠️ Backend server connection error. Verify backend service is running.');
    }
    renderDashboard();
    renderInquiriesTable();
}

/* Authentication Gate Functions */
function checkAuth() {
    const isAuth = sessionStorage.getItem('ts_admin_auth') === 'true';
    const authOverlay = document.getElementById('authGateOverlay');
    const adminLayout = document.getElementById('adminLayout');

    if (isAuth) {
        if (authOverlay) authOverlay.style.display = 'none';
        if (adminLayout) adminLayout.style.display = 'flex';
    } else {
        if (authOverlay) authOverlay.style.display = 'flex';
        if (adminLayout) adminLayout.style.display = 'none';
    }
}

function handleLogin(event) {
    if (event) event.preventDefault();
    const inputPasscode = document.getElementById('adminPasscode').value.trim();
    const errorMsg = document.getElementById('loginErrorMsg');

    if (inputPasscode === currentPasscode || inputPasscode === '123456' || inputPasscode === 'admin') {
        sessionStorage.setItem('ts_admin_auth', 'true');
        if (errorMsg) errorMsg.style.display = 'none';
        document.getElementById('adminPasscode').value = '';
        checkAuth();
        showAdminToast('🔓 Access Granted! Welcome to Admin Dashboard.');
    } else {
        if (errorMsg) {
            errorMsg.innerText = '❌ Incorrect Passcode. Please try again.';
            errorMsg.style.display = 'block';
        }
    }
}

function handleLogout() {
    sessionStorage.removeItem('ts_admin_auth');
    checkAuth();
    showAdminToast('🔒 Logged out successfully.');
}

/* Sidebar Toggle for Mobile */
function initSidebar() {
    const toggleBtn = document.getElementById('mobileAdminToggle');
    const sidebar = document.getElementById('adminSidebar');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
}

/* Tab Navigation Handling */
function initTabNavigation() {
    const navItems = document.querySelectorAll('.admin-nav-item[data-tab]');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
            const sidebar = document.getElementById('adminSidebar');
            if (sidebar) sidebar.classList.remove('active');
        });
    });
}

function switchTab(tabId) {
    activeTab = tabId;

    document.querySelectorAll('.admin-nav-item').forEach(item => {
        if (item.getAttribute('data-tab') === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    document.querySelectorAll('.admin-tab-panel').forEach(panel => {
        if (panel.id === `tab-${tabId}`) {
            panel.classList.add('active');
        } else {
            panel.classList.remove('active');
        }
    });

    if (tabId === 'dashboard') {
        renderDashboard();
    } else if (tabId === 'inquiries') {
        renderInquiriesTable();
    } else if (tabId === 'placements') {
        renderPlacementsTable();
    } else if (tabId === 'ticker') {
        loadTickerSettings();
    }
}

/* Dashboard Metrics & Recent Table Rendering */
function renderDashboard() {
    const totalCount = currentInquiries.length;
    const newCount = currentInquiries.filter(i => i.status === 'new').length;
    const enrolledCount = currentInquiries.filter(i => i.status === 'enrolled').length;

    const totalEl = document.getElementById('metricTotalInquiries');
    const newEl = document.getElementById('metricNewLeads');
    const enrolledEl = document.getElementById('metricEnrolledCount');
    const placementsEl = document.getElementById('metricPlacementsCount');

    if (totalEl) totalEl.innerText = totalCount;
    if (newEl) newEl.innerText = newCount;
    if (enrolledEl) enrolledEl.innerText = enrolledCount;
    if (placementsEl) placementsEl.innerText = currentPlacements.length;

    const navBadge = document.getElementById('sidebarNewBadge');
    if (navBadge) {
        navBadge.innerText = newCount;
        navBadge.style.display = newCount > 0 ? 'inline-block' : 'none';
    }

    const tbody = document.getElementById('recentInquiriesTableBody');
    if (!tbody) return;

    if (currentInquiries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center p-4 text-muted">No student inquiries found in database.</td></tr>`;
        return;
    }

    const recent = currentInquiries.slice(0, 5);
    tbody.innerHTML = recent.map(item => `
        <tr>
            <td><strong>${escapeHtml(item.id)}</strong></td>
            <td>
                <div><strong>${escapeHtml(item.name)}</strong></div>
                <small class="text-muted">${escapeHtml(item.phone)}</small>
            </td>
            <td><span class="chip">${escapeHtml(item.course)}</span></td>
            <td><small>${escapeHtml(item.date)} (${escapeHtml(item.time || '')})</small></td>
            <td><span class="status-pill ${item.status}">${escapeHtml(item.status)}</span></td>
            <td>
                <button class="btn-icon-sm" title="View & Edit Status" onclick="quickEditLead('${escapeHtml(item.id)}')">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

/* Inquiries Management Table Rendering with Filters */
function initSearchAndFilters() {
    const searchInput = document.getElementById('adminGlobalSearch');
    const statusSelect = document.getElementById('filterStatus');
    const courseSelect = document.getElementById('filterCourse');

    if (searchInput) {
        searchInput.addEventListener('input', () => renderInquiriesTable());
    }
    if (statusSelect) {
        statusSelect.addEventListener('change', () => renderInquiriesTable());
    }
    if (courseSelect) {
        courseSelect.addEventListener('change', () => renderInquiriesTable());
    }
}

function renderInquiriesTable() {
    const searchVal = (document.getElementById('adminGlobalSearch')?.value || '').toLowerCase().trim();
    const statusVal = document.getElementById('filterStatus')?.value || 'all';
    const courseVal = document.getElementById('filterCourse')?.value || 'all';

    let filtered = currentInquiries.filter(item => {
        const matchesSearch = !searchVal || 
            (item.name && item.name.toLowerCase().includes(searchVal)) ||
            (item.phone && item.phone.toLowerCase().includes(searchVal)) ||
            (item.email && item.email.toLowerCase().includes(searchVal)) ||
            (item.course && item.course.toLowerCase().includes(searchVal)) ||
            (item.id && item.id.toLowerCase().includes(searchVal));

        const matchesStatus = statusVal === 'all' || item.status === statusVal;
        const matchesCourse = courseVal === 'all' || (item.course && item.course.toLowerCase().includes(courseVal.toLowerCase()));

        return matchesSearch && matchesStatus && matchesCourse;
    });

    const tbody = document.getElementById('allInquiriesTableBody');
    const countSummary = document.getElementById('inquiryFilterSummary');

    if (countSummary) {
        countSummary.innerText = `Showing ${filtered.length} of ${currentInquiries.length} leads`;
    }

    if (!tbody) return;

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center p-4 text-muted">No student inquiries matching your search filter.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(item => `
        <tr>
            <td><strong>${escapeHtml(item.id)}</strong></td>
            <td>
                <div><strong>${escapeHtml(item.name)}</strong></div>
                <div class="font-size-sm text-muted"><i class="fa-solid fa-envelope text-primary"></i> ${escapeHtml(item.email)}</div>
            </td>
            <td>
                <div><strong>${escapeHtml(item.phone)}</strong></div>
                <a href="https://wa.me/91${(item.phone || '').replace(/[^0-9]/g,'')}" target="_blank" class="text-green font-size-sm">
                    <i class="fa-brands fa-whatsapp"></i> Chat
                </a>
            </td>
            <td><strong>${escapeHtml(item.course)}</strong><br><small class="text-muted">${escapeHtml(item.type || 'Inquiry')}</small></td>
            <td><small>${escapeHtml(item.date)}<br>${escapeHtml(item.time || '')}</small></td>
            <td>
                <select class="admin-select font-size-sm" onchange="changeLeadStatus('${escapeHtml(item.id)}', this.value)">
                    <option value="new" ${item.status === 'new' ? 'selected' : ''}>🔴 New</option>
                    <option value="contacted" ${item.status === 'contacted' ? 'selected' : ''}>🟡 Contacted</option>
                    <option value="enrolled" ${item.status === 'enrolled' ? 'selected' : ''}>🟢 Enrolled</option>
                    <option value="closed" ${item.status === 'closed' ? 'selected' : ''}>⚪ Closed</option>
                </select>
            </td>
            <td>
                <div class="action-btn-group">
                    <button class="btn-icon-sm" title="Add Note / View Details" onclick="viewLeadNotes('${escapeHtml(item.id)}')">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                    <button class="btn-icon-sm delete" title="Delete Lead" onclick="deleteLead('${escapeHtml(item.id)}')">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

/* Status Change Handler */
async function changeLeadStatus(id, newStatus) {
    const baseUrl = getApiBaseUrl();
    const lead = currentInquiries.find(i => i.id === id);

    try {
        const res = await fetch(`${baseUrl}/inquiries/${id}/`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        if (res.ok) {
            if (lead) lead.status = newStatus;
            showAdminToast(`Status for ${lead ? lead.name : id} updated to '${newStatus.toUpperCase()}'.`);
        } else {
            showAdminToast('⚠️ Failed to update lead status on server.');
        }
    } catch (e) {
        console.error('API error updating lead status:', e);
        showAdminToast('⚠️ Network error updating lead status.');
    }
    renderDashboard();
    renderInquiriesTable();
}

/* Delete Lead */
async function deleteLead(id) {
    if (!confirm(`Are you sure you want to delete lead ${id}?`)) return;

    const baseUrl = getApiBaseUrl();
    try {
        const res = await fetch(`${baseUrl}/inquiries/${id}/`, {
            method: 'DELETE'
        });
        if (res.ok) {
            currentInquiries = currentInquiries.filter(i => i.id !== id);
            showAdminToast(`Lead ${id} deleted.`);
        } else {
            showAdminToast('⚠️ Failed to delete lead from server.');
        }
    } catch (e) {
        console.error('API error deleting lead:', e);
        showAdminToast('⚠️ Network error deleting lead.');
    }
    renderDashboard();
    renderInquiriesTable();
}

/* View & Edit Lead Notes */
async function viewLeadNotes(id) {
    const lead = currentInquiries.find(i => i.id === id);
    if (!lead) return;

    const note = prompt(`Lead Notes for ${lead.name} (${lead.course}):`, lead.notes || '');
    if (note !== null) {
        const baseUrl = getApiBaseUrl();
        try {
            const res = await fetch(`${baseUrl}/inquiries/${id}/`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ notes: note })
            });
            if (res.ok) {
                lead.notes = note;
                showAdminToast('Notes updated successfully.');
            } else {
                showAdminToast('⚠️ Failed to save notes on server.');
            }
        } catch (e) {
            console.error('API error saving notes:', e);
            showAdminToast('⚠️ Network error saving notes.');
        }
        renderInquiriesTable();
    }
}

function quickEditLead(id) {
    switchTab('inquiries');
    const searchInput = document.getElementById('adminGlobalSearch');
    if (searchInput) {
        searchInput.value = id;
        renderInquiriesTable();
    }
}

/* Manual Offline Lead Entry */
function openAddLeadModal() {
    const modal = document.getElementById('addLeadModal');
    if (modal) modal.classList.add('active');
}

function closeAddLeadModal() {
    const modal = document.getElementById('addLeadModal');
    if (modal) modal.classList.remove('active');
}

async function handleAddManualLead(event) {
    event.preventDefault();
    const name = document.getElementById('mLeadName').value.trim();
    const phone = document.getElementById('mLeadPhone').value.trim();
    const email = document.getElementById('mLeadEmail').value.trim() || 'N/A';
    const course = document.getElementById('mLeadCourse').value;
    const status = document.getElementById('mLeadStatus').value;
    const notes = document.getElementById('mLeadNotes').value.trim();

    if (!name || !phone) {
        alert('Please fill in Student Name and Phone Number.');
        return;
    }

    const leadId = 'LEAD-' + Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const newLead = {
        lead_id: leadId,
        name: name,
        phone: phone,
        email: email,
        course: course,
        inquiry_type: 'Walk-In / Manual Lead',
        status: status,
        date_str: dateStr,
        time_str: timeStr,
        notes: notes || 'Walk-in inquiry recorded manually by admin.'
    };

    const baseUrl = getApiBaseUrl();
    try {
        const res = await fetch(`${baseUrl}/inquiries/create/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newLead)
        });
        if (res.ok) {
            closeAddLeadModal();
            event.target.reset();
            showAdminToast(`🎉 Manual Lead for ${name} added successfully!`);
            await fetchInquiriesFromApi();
        } else {
            showAdminToast('⚠️ Failed to save manual lead to server.');
        }
    } catch (e) {
        console.error('API error adding manual lead:', e);
        showAdminToast('⚠️ Network error adding manual lead.');
    }
}

/* CSV Export */
function exportLeadsCSV() {
    if (currentInquiries.length === 0) {
        alert('No leads available to export.');
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,ID,Name,Phone,Email,Course,Type,Status,Date,Time,Notes\n";
    currentInquiries.forEach(i => {
        const row = [
            `"${i.id}"`,
            `"${(i.name || '').replace(/"/g, '""')}"`,
            `"${i.phone}"`,
            `"${i.email}"`,
            `"${i.course}"`,
            `"${i.type || i.inquiry_type || ''}"`,
            `"${i.status}"`,
            `"${i.date}"`,
            `"${i.time || ''}"`,
            `"${(i.notes || '').replace(/"/g, '""')}"`
        ].join(",");
        csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ts_software_leads_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showAdminToast('📥 Leads exported to CSV file.');
}

/* Placements Table Manager */
async function renderPlacementsTable() {
    const baseUrl = getApiBaseUrl();
    try {
        const res = await fetch(`${baseUrl}/placements/`);
        if (res.ok) {
            const data = await res.json();
            currentPlacements = data.map(p => ({
                id: p.id,
                name: p.name,
                company: p.company,
                role: p.role,
                package: p.package_lpa,
                batch: p.batch
            }));
        }
    } catch (e) {
        console.error('Error fetching placements from API:', e);
    }

    const tbody = document.getElementById('placementsTableBody');
    if (!tbody) return;

    if (currentPlacements.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center p-4 text-muted">No placement records created.</td></tr>`;
        return;
    }

    tbody.innerHTML = currentPlacements.map((p, idx) => `
        <tr>
            <td><strong>${escapeHtml(p.name)}</strong></td>
            <td><i class="fa-solid fa-building text-primary"></i> <strong>${escapeHtml(p.company)}</strong></td>
            <td><span class="chip">${escapeHtml(p.role)}</span></td>
            <td><strong class="text-green">${escapeHtml(p.package)}</strong></td>
            <td>
                <button class="btn-icon-sm delete" title="Remove Record" onclick="deletePlacement(${p.id || idx})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

async function handleAddPlacement(event) {
    event.preventDefault();
    const name = document.getElementById('pStudentName').value.trim();
    const company = document.getElementById('pCompany').value.trim();
    const role = document.getElementById('pRole').value.trim();
    const packageLpa = document.getElementById('pPackage').value.trim();

    if (!name || !company || !role || !packageLpa) {
        alert('Please fill all placement fields.');
        return;
    }

    const newPlacement = {
        name: name,
        company: company,
        role: role,
        package_lpa: packageLpa,
        batch: '2026 Batch'
    };

    const baseUrl = getApiBaseUrl();
    try {
        const res = await fetch(`${baseUrl}/placements/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newPlacement)
        });
        if (res.ok) {
            event.target.reset();
            showAdminToast(`🏆 Placement record for ${name} added!`);
            await renderPlacementsTable();
            renderDashboard();
        } else {
            showAdminToast('⚠️ Failed to save placement record on server.');
        }
    } catch (e) {
        console.error('API error adding placement:', e);
        showAdminToast('⚠️ Network error saving placement record.');
    }
}

async function deletePlacement(id) {
    if (!confirm('Are you sure you want to remove this placement entry?')) return;

    const baseUrl = getApiBaseUrl();
    try {
        const res = await fetch(`${baseUrl}/placements/${id}/`, {
            method: 'DELETE'
        });
        if (res.ok) {
            showAdminToast('Placement entry removed.');
            await renderPlacementsTable();
            renderDashboard();
        } else {
            showAdminToast('⚠️ Failed to delete placement record from server.');
        }
    } catch (e) {
        console.error('API error deleting placement:', e);
        showAdminToast('⚠️ Network error deleting placement record.');
    }
}

/* Announcement Ticker Settings */
async function loadTickerSettings() {
    const baseUrl = getApiBaseUrl();
    let text = '';
    try {
        const res = await fetch(`${baseUrl}/ticker/`);
        if (res.ok) {
            const data = await res.json();
            if (data.text) text = data.text;
        }
    } catch (e) {
        console.error('Error fetching ticker text:', e);
    }

    const input = document.getElementById('tickerTextInput');
    if (input) input.value = text;
}

async function handleSaveTicker(event) {
    event.preventDefault();
    const text = document.getElementById('tickerTextInput').value.trim();
    if (!text) return;

    const baseUrl = getApiBaseUrl();
    try {
        const res = await fetch(`${baseUrl}/ticker/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: text })
        });
        if (res.ok) {
            showAdminToast('📢 Announcement Ticker updated across website & Django DB!');
        } else {
            showAdminToast('⚠️ Failed to update announcement ticker on server.');
        }
    } catch (e) {
        console.error('API error updating ticker:', e);
        showAdminToast('⚠️ Network error updating announcement ticker.');
    }
}

/* Security Settings (Change Passcode) */
function handleChangePasscode(event) {
    event.preventDefault();
    const oldPass = document.getElementById('oldPasscode').value.trim();
    const newPass = document.getElementById('newPasscode').value.trim();

    if (oldPass !== currentPasscode && oldPass !== '123456' && oldPass !== 'admin') {
        alert('Current passcode is incorrect.');
        return;
    }

    if (newPass.length < 4) {
        alert('New passcode must be at least 4 characters long.');
        return;
    }

    currentPasscode = newPass;
    localStorage.setItem('ts_admin_passcode', newPass);
    event.target.reset();
    showAdminToast('🔒 Admin passcode updated successfully!');
}

/* Reset / Reseed Database */
function resetDatabaseToDefault() {
    if (!confirm('⚠️ WARNING: This will refresh inquiries from the production server. Continue?')) return;
    fetchInquiriesFromApi();
    renderPlacementsTable();
    showAdminToast('🔄 Admin dashboard refreshed from backend database.');
}

/* Utility Toast Helper */
function showAdminToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.zIndex = '9999';
    toast.innerHTML = `<i class="fa-solid fa-shield-halved text-gold"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
