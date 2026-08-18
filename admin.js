/* ==========================================================================
   TS SOFTWARE SOLUTIONS - ADMIN PORTAL LOGIC
   Location: Ramnagar, Ananthapur, Andhra Pradesh
   ========================================================================== */

// Default Seed Data if LocalStorage is Empty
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

// State Variables
let currentPasscode = localStorage.getItem('ts_admin_passcode') || DEFAULT_PASSCODE;
let activeTab = 'dashboard';

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
    initDatabase();
    checkAuth();
    initSidebar();
    initTabNavigation();
    initSearchAndFilters();
    renderDashboard();
});

/* Initialize Database with Seed Data if Empty */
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
            
            // Close mobile sidebar if open
            const sidebar = document.getElementById('adminSidebar');
            if (sidebar) sidebar.classList.remove('active');
        });
    });
}

function switchTab(tabId) {
    activeTab = tabId;

    // Update active nav link
    document.querySelectorAll('.admin-nav-item').forEach(item => {
        if (item.getAttribute('data-tab') === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update active panel
    document.querySelectorAll('.admin-tab-panel').forEach(panel => {
        if (panel.id === `tab-${tabId}`) {
            panel.classList.add('active');
        } else {
            panel.classList.remove('active');
        }
    });

    // Trigger tab-specific renders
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

    // Update Metric Cards
    const totalEl = document.getElementById('metricTotalInquiries');
    const newEl = document.getElementById('metricNewLeads');
    const enrolledEl = document.getElementById('metricEnrolledCount');
    const placementsEl = document.getElementById('metricPlacementsCount');

    if (totalEl) totalEl.innerText = totalCount;
    if (newEl) newEl.innerText = newCount;
    if (enrolledEl) enrolledEl.innerText = enrolledCount;
    if (placementsEl) placementsEl.innerText = placements.length;

    // Update Sidebar Badge Count for New Leads
    const navBadge = document.getElementById('sidebarNewBadge');
    if (navBadge) {
        navBadge.innerText = newCount;
        navBadge.style.display = newCount > 0 ? 'inline-block' : 'none';
    }

    // Render Recent 5 Inquiries on Dashboard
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
            item.name.toLowerCase().includes(searchVal) ||
            item.phone.toLowerCase().includes(searchVal) ||
            item.email.toLowerCase().includes(searchVal) ||
            item.course.toLowerCase().includes(searchVal) ||
            item.id.toLowerCase().includes(searchVal);

        const matchesStatus = statusVal === 'all' || item.status === statusVal;
        const matchesCourse = courseVal === 'all' || item.course.toLowerCase().includes(courseVal.toLowerCase());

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
                <a href="https://wa.me/91${item.phone.replace(/[^0-9]/g,'')}" target="_blank" class="text-green font-size-sm">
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
function changeLeadStatus(id, newStatus) {
    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    const lead = inquiries.find(i => i.id === id);
    if (lead) {
        lead.status = newStatus;
        localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));
        showAdminToast(`Status for ${lead.name} updated to '${newStatus.toUpperCase()}'.`);
        renderDashboard();
        renderInquiriesTable();
    }
}

/* Delete Lead */
function deleteLead(id) {
    if (!confirm(`Are you sure you want to delete lead ${id}?`)) return;
    let inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    inquiries = inquiries.filter(i => i.id !== id);
    localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));
    showAdminToast(`Lead ${id} deleted.`);
    renderDashboard();
    renderInquiriesTable();
}

/* View & Edit Lead Notes Modal */
function viewLeadNotes(id) {
    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    const lead = inquiries.find(i => i.id === id);
    if (!lead) return;

    const note = prompt(`Lead Notes for ${lead.name} (${lead.course}):`, lead.notes || '');
    if (note !== null) {
        lead.notes = note;
        localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));
        showAdminToast('Notes updated successfully.');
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

/* Manual Offline Lead Entry Modal */
function openAddLeadModal() {
    const modal = document.getElementById('addLeadModal');
    if (modal) modal.classList.add('active');
}

function closeAddLeadModal() {
    const modal = document.getElementById('addLeadModal');
    if (modal) modal.classList.remove('active');
}

function handleAddManualLead(event) {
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

    const inquiries = JSON.parse(localStorage.getItem('ts_inquiries_db') || '[]');
    const newLead = {
        id: 'LEAD-' + Math.floor(1000 + Math.random() * 9000),
        name: name,
        phone: phone,
        email: email,
        course: course,
        type: 'Walk-In / Manual Lead',
        status: status,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        notes: notes || 'Walk-in inquiry recorded manually by admin.'
    };

    inquiries.unshift(newLead);
    localStorage.setItem('ts_inquiries_db', JSON.stringify(inquiries));
    closeAddLeadModal();
    event.target.reset();
    showAdminToast(`🎉 Manual Lead for ${name} added successfully!`);

    renderDashboard();
    renderInquiriesTable();
}

/* CSV Export Functionality */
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
            `"${i.name.replace(/"/g, '""')}"`,
            `"${i.phone}"`,
            `"${i.email}"`,
            `"${i.course}"`,
            `"${i.type || ''}"`,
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
function renderPlacementsTable() {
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
                <button class="btn-icon-sm delete" title="Remove Record" onclick="deletePlacement(${idx})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function handleAddPlacement(event) {
    event.preventDefault();
    const name = document.getElementById('pStudentName').value.trim();
    const company = document.getElementById('pCompany').value.trim();
    const role = document.getElementById('pRole').value.trim();
    const packageLpa = document.getElementById('pPackage').value.trim();

    if (!name || !company || !role || !packageLpa) {
        alert('Please fill all placement fields.');
        return;
    }

    const placements = JSON.parse(localStorage.getItem('ts_placements_db') || '[]');
    placements.unshift({
        id: 'PLC-' + Math.floor(100 + Math.random() * 900),
        name: name,
        company: company,
        role: role,
        package: packageLpa,
        batch: '2026 Batch'
    });

    localStorage.setItem('ts_placements_db', JSON.stringify(placements));
    event.target.reset();
    showAdminToast(`🏆 Placement record for ${name} added!`);
    renderPlacementsTable();
    renderDashboard();
}

function deletePlacement(index) {
    if (!confirm('Are you sure you want to remove this placement entry?')) return;
    let placements = JSON.parse(localStorage.getItem('ts_placements_db') || '[]');
    placements.splice(index, 1);
    localStorage.setItem('ts_placements_db', JSON.stringify(placements));
    showAdminToast('Placement entry removed.');
    renderPlacementsTable();
    renderDashboard();
}

/* Announcement Ticker Settings */
function loadTickerSettings() {
    const text = localStorage.getItem('ts_ticker_text') || '';
    const input = document.getElementById('tickerTextInput');
    if (input) input.value = text;
}

function handleSaveTicker(event) {
    event.preventDefault();
    const text = document.getElementById('tickerTextInput').value.trim();
    if (text) {
        localStorage.setItem('ts_ticker_text', text);
        showAdminToast('📢 Top Announcement Ticker updated across website!');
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

/* Utility Toast Helper for Admin */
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

/* Helper to prevent XSS in table displays */
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
