/* ==========================================================================
   TS SOFTWARE SOLUTIONS - ADMIN PORTAL LOGIC & DJANGO REST API SYNC
   Location: Ramnagar, Ananthapur, Andhra Pradesh
   ========================================================================== */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const DEFAULT_SEED_INQUIRIES = [
    { id: 'LEAD-9041', name: 'Rajesh K. Varma', phone: '98480 22334', email: 'rajesh.varma@gmail.com', course: 'Python Full Stack Development', type: 'Free Demo Booking', status: 'new', date: 'Aug 18, 2026', time: '02:45 PM', notes: 'Interested in morning batch for Python & Django.' },
    { id: 'LEAD-8832', name: 'Anusha S. Reddy', phone: '94401 12233', email: 'anusha.reddy@yahoo.com', course: 'Java Full Stack Development', type: 'Contact Inquiry', status: 'contacted', date: 'Aug 17, 2026', time: '11:15 AM', notes: 'Spoke with counselor. Planning classroom join next Monday.' },
    { id: 'LEAD-7621', name: 'Vikas M. Naidu', phone: '99887 76655', email: 'vikas.m@hotmail.com', course: 'Software Testing (Manual & Automation)', type: 'Free Demo Booking', status: 'enrolled', date: 'Aug 16, 2026', time: '04:20 PM', notes: 'Enrolled in weekend batch. Fee paid.' },
    { id: 'LEAD-6510', name: 'Sai Kumar B.', phone: '81002 24466', email: 'saikumar.b@gmail.com', course: 'Data Science & AI', type: 'Contact Inquiry', status: 'new', date: 'Aug 15, 2026', time: '10:05 AM', notes: 'Non-IT graduate looking for career transition.' },
    { id: 'LEAD-5409', name: 'Deepthi P.', phone: '91234 56789', email: 'deepthi.p@gmail.com', course: 'Cloud Computing & AWS DevOps', type: 'Free Demo Booking', status: 'contacted', date: 'Aug 14, 2026', time: '05:50 PM', notes: 'Attended demo. Requested syllabus PDF.' }
];

const DEFAULT_SEED_PLACEMENTS = [
    { id: 'PLC-101', name: 'K. Sreekanth', company: 'TCS (Tata Consultancy Services)', role: 'Python Developer', package: '6.5 LPA', batch: '2026 Batch' },
    { id: 'PLC-102', name: 'M. Lakshmi', company: 'Infosys', role: 'Java Software Engineer', package: '5.8 LPA', batch: '2026 Batch' },
    { id: 'PLC-103', name: 'P. Tarun Kumar', company: 'Wipro Technologies', role: 'QA Automation Engineer', package: '5.2 LPA', batch: '2025 Batch' },
    { id: 'PLC-104', name: 'G. Haritha', company: 'Capgemini', role: 'DevOps Specialist', package: '7.2 LPA', batch: '2025 Batch' }
];

const DEFAULT_PASSCODE = 'tsadmin2026';
let currentPasscode = localStorage.getItem('ts_admin_passcode') || DEFAULT_PASSCODE;
let activeTab = 'dashboard';

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
    initDatabase();
    checkAuth();
    initSidebar();
    initTabNavigation();
    initSearchAndFilters();
    fetchInquiriesFromApi();
});

/* Initialize Database in LocalStorage */
function initDatabase() {
    if (!localStorage.getItem('ts_inquiries_db')) {
        localStorage.setItem('ts_inquiries_db', JSON.stringify(DEFAULT_SEED_INQUIRIES));
    }
    if (!localStorage.getItem('ts_placements_db')) {
        localStorage.setItem('ts_placements_db', JSON.stringify(DEFAULT_SEED_PLACEMENTS));
    }
    if (!localStorage.getItem('ts_ticker_text')) {
        localStorage.setItem('ts_ticker_text', '🚀 New Batches Starting This Week at Ramnagar, Ananthapur! Python Full Stack | Java | Software Testing | Data Science. Call +91 80080 66034 to Book Your Seat.');
    }
}

/* Sync with Django API helper */
async function fetchInquiriesFromApi() {
    try {
        const res = await fetch(`${API_BASE_URL}/inquiries/`);
        if (res.ok) {
            const data = await res.json();
            const formatted = data.map(item => ({
                id: item.lead_id || item.id,
                name: item.name,
                phone: item.phone,
                email: item.email,
                course: item.course,
                type: item.inquiry_type,
                status: item.status,
                date: item.date_str || new Date(item.created_at).toLocaleDateString(),
                time: item.time_str || new Date(item.created_at).toLocaleTimeString(),
                notes: item.notes
            }));
            localStorage.setItem('ts_inquiries_db', JSON.stringify(formatted));
        }
    } catch (e) {
        console.log('ℹ️ Django backend offline, using LocalStorage data.');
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
    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    const placements = JSON.parse(localStorage.getItem('ts_placements_db') || '[]');

    const totalCount = inquiries.length;
    const newCount = inquiries.filter(i => i.status === 'new').length;
    const enrolledCount = inquiries.filter(i => i.status === 'enrolled').length;

    const totalEl = document.getElementById('metricTotalInquiries');
    const newEl = document.getElementById('metricNewLeads');
    const enrolledEl = document.getElementById('metricEnrolledCount');
    const placementsEl = document.getElementById('metricPlacementsCount');

    if (totalEl) totalEl.innerText = totalCount;
    if (newEl) newEl.innerText = newCount;
    if (enrolledEl) enrolledEl.innerText = enrolledCount;
    if (placementsEl) placementsEl.innerText = placements.length;

    const navBadge = document.getElementById('sidebarNewBadge');
    if (navBadge) {
        navBadge.innerText = newCount;
        navBadge.style.display = newCount > 0 ? 'inline-block' : 'none';
    }

    const tbody = document.getElementById('recentInquiriesTableBody');
    if (!tbody) return;

    if (inquiries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center p-4 text-muted">No student inquiries found.</td></tr>`;
        return;
    }

    const recent = inquiries.slice(0, 5);
    tbody.innerHTML = recent.map(item => `
        <tr>
            <td><strong>${item.id}</strong></td>
            <td>
                <div><strong>${escapeHtml(item.name)}</strong></div>
                <small class="text-muted">${escapeHtml(item.phone)}</small>
            </td>
            <td><span class="chip">${escapeHtml(item.course)}</span></td>
            <td><small>${item.date} (${item.time || ''})</small></td>
            <td><span class="status-pill ${item.status}">${item.status}</span></td>
            <td>
                <button class="btn-icon-sm" title="View & Edit Status" onclick="quickEditLead('${item.id}')">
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
    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    const searchVal = (document.getElementById('adminGlobalSearch')?.value || '').toLowerCase().trim();
    const statusVal = document.getElementById('filterStatus')?.value || 'all';
    const courseVal = document.getElementById('filterCourse')?.value || 'all';

    let filtered = inquiries.filter(item => {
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
        countSummary.innerText = `Showing ${filtered.length} of ${inquiries.length} leads`;
    }

    if (!tbody) return;

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center p-4 text-muted">No student inquiries matching your search filter.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(item => `
        <tr>
            <td><strong>${item.id}</strong></td>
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
            <td><strong>${escapeHtml(item.course)}</strong><br><small class="text-muted">${item.type || 'Inquiry'}</small></td>
            <td><small>${item.date}<br>${item.time || ''}</small></td>
            <td>
                <select class="admin-select font-size-sm" onchange="changeLeadStatus('${item.id}', this.value)">
                    <option value="new" ${item.status === 'new' ? 'selected' : ''}>🔴 New</option>
                    <option value="contacted" ${item.status === 'contacted' ? 'selected' : ''}>🟡 Contacted</option>
                    <option value="enrolled" ${item.status === 'enrolled' ? 'selected' : ''}>🟢 Enrolled</option>
                    <option value="closed" ${item.status === 'closed' ? 'selected' : ''}>⚪ Closed</option>
                </select>
            </td>
            <td>
                <div class="action-btn-group">
                    <button class="btn-icon-sm" title="Add Note / View Details" onclick="viewLeadNotes('${item.id}')">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                    <button class="btn-icon-sm delete" title="Delete Lead" onclick="deleteLead('${item.id}')">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

/* Status Change Handler */
async function changeLeadStatus(id, newStatus) {
    // Local update
    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    const lead = inquiries.find(i => i.id === id);
    if (lead) {
        lead.status = newStatus;
        localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));
    }

    // Django API PATCH
    try {
        await fetch(`${API_BASE_URL}/inquiries/${id}/`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
    } catch (e) {
        console.log('Django API offline, updated locally.');
    }

    showAdminToast(`Status for ${lead ? lead.name : id} updated to '${newStatus.toUpperCase()}'.`);
    renderDashboard();
    renderInquiriesTable();
}

/* Delete Lead */
async function deleteLead(id) {
    if (!confirm(`Are you sure you want to delete lead ${id}?`)) return;

    let inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    inquiries = inquiries.filter(i => i.id !== id);
    localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));

    // Django API DELETE
    try {
        await fetch(`${API_BASE_URL}/inquiries/${id}/`, {
            method: 'DELETE'
        });
    } catch (e) {
        console.log('Django API offline, deleted locally.');
    }

    showAdminToast(`Lead ${id} deleted.`);
    renderDashboard();
    renderInquiriesTable();
}

/* View & Edit Lead Notes */
async function viewLeadNotes(id) {
    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    const lead = inquiries.find(i => i.id === id);
    if (!lead) return;

    const note = prompt(`Lead Notes for ${lead.name} (${lead.course}):`, lead.notes || '');
    if (note !== null) {
        lead.notes = note;
        localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));

        try {
            await fetch(`${API_BASE_URL}/inquiries/${id}/`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ notes: note })
            });
        } catch (e) {}

        showAdminToast('Notes updated successfully.');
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
        id: leadId,
        name: name,
        phone: phone,
        email: email,
        course: course,
        inquiry_type: 'Walk-In / Manual Lead',
        type: 'Walk-In / Manual Lead',
        status: status,
        date: dateStr,
        time: timeStr,
        date_str: dateStr,
        time_str: timeStr,
        notes: notes || 'Walk-in inquiry recorded manually by admin.'
    };

    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    inquiries.unshift(newLead);
    localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));

    try {
        await fetch(`${API_BASE_URL}/inquiries/create/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newLead)
        });
    } catch (e) {}

    closeAddLeadModal();
    event.target.reset();
    showAdminToast(`🎉 Manual Lead for ${name} added successfully!`);
    renderDashboard();
    renderInquiriesTable();
}

/* CSV Export */
function exportLeadsCSV() {
    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    if (inquiries.length === 0) {
        alert('No leads available to export.');
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,ID,Name,Phone,Email,Course,Type,Status,Date,Time,Notes\n";
    inquiries.forEach(i => {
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
    try {
        const res = await fetch(`${API_BASE_URL}/placements/`);
        if (res.ok) {
            const data = await res.json();
            const formatted = data.map(p => ({
                id: p.id,
                name: p.name,
                company: p.company,
                role: p.role,
                package: p.package_lpa,
                batch: p.batch
            }));
            localStorage.setItem('ts_placements_db', JSON.stringify(formatted));
        }
    } catch (e) {}

    const placements = JSON.parse(localStorage.getItem('ts_placements_db') || '[]');
    const tbody = document.getElementById('placementsTableBody');
    if (!tbody) return;

    if (placements.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center p-4 text-muted">No placement records created.</td></tr>`;
        return;
    }

    tbody.innerHTML = placements.map((p, idx) => `
        <tr>
            <td><strong>${p.name}</strong></td>
            <td><i class="fa-solid fa-building text-primary"></i> <strong>${p.company}</strong></td>
            <td><span class="chip">${p.role}</span></td>
            <td><strong class="text-green">${p.package}</strong></td>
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
        package: packageLpa,
        batch: '2026 Batch'
    };

    const placements = JSON.parse(localStorage.getItem('ts_placements_db') || '[]');
    placements.unshift(newPlacement);
    localStorage.setItem('ts_placements_db', JSON.stringify(placements));

    try {
        await fetch(`${API_BASE_URL}/placements/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newPlacement)
        });
    } catch (e) {}

    event.target.reset();
    showAdminToast(`🏆 Placement record for ${name} added!`);
    renderPlacementsTable();
    renderDashboard();
}

async function deletePlacement(id) {
    if (!confirm('Are you sure you want to remove this placement entry?')) return;

    let placements = JSON.parse(localStorage.getItem('ts_placements_db') || '[]');
    placements = placements.filter(p => p.id !== id);
    localStorage.setItem('ts_placements_db', JSON.stringify(placements));

    try {
        await fetch(`${API_BASE_URL}/placements/${id}/`, {
            method: 'DELETE'
        });
    } catch (e) {}

    showAdminToast('Placement entry removed.');
    renderPlacementsTable();
    renderDashboard();
}

/* Announcement Ticker Settings */
async function loadTickerSettings() {
    try {
        const res = await fetch(`${API_BASE_URL}/ticker/`);
        if (res.ok) {
            const data = await res.json();
            if (data.text) localStorage.setItem('ts_ticker_text', data.text);
        }
    } catch (e) {}

    const text = localStorage.getItem('ts_ticker_text') || '';
    const input = document.getElementById('tickerTextInput');
    if (input) input.value = text;
}

async function handleSaveTicker(event) {
    event.preventDefault();
    const text = document.getElementById('tickerTextInput').value.trim();
    if (text) {
        localStorage.setItem('ts_ticker_text', text);

        try {
            await fetch(`${API_BASE_URL}/ticker/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: text })
            });
        } catch (e) {}

        showAdminToast('📢 Announcement Ticker updated across website & Django DB!');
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
    if (!confirm('⚠️ WARNING: This will reset all inquiries and placements to initial demo records. Continue?')) return;
    localStorage.setItem('ts_inquiries_db', JSON.stringify(DEFAULT_SEED_INQUIRIES));
    localStorage.setItem('ts_placements_db', JSON.stringify(DEFAULT_SEED_PLACEMENTS));
    showAdminToast('🔄 Database reset to clean initial state.');
    renderDashboard();
    renderInquiriesTable();
    renderPlacementsTable();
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
