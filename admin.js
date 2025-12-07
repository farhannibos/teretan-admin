function loadUsersPage() {
    const container = document.getElementById('usersPage');
    container.innerHTML = `
        <div class="mb-8">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div class="relative w-full md:w-64">
                    <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    <input id="userSearchBox" placeholder="Cari user..." 
                           class="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                </div>
                <button id="addUserBtn" class="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black rounded-lg font-medium whitespace-nowrap">
                    <i class="fas fa-user-plus mr-2"></i> Tambah User
                </button>
            </div>
            
            <div class="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 backdrop-blur overflow-x-auto">
                <h3 class="text-xl font-bold mb-4">Daftar User</h3>
                <p class="text-gray-400 mb-4">Total: ${users.length} user</p>
                
                <table class="w-full text-left min-w-[800px]">
                    <thead>
                        <tr class="border-b border-white/20">
                            <th class="py-3 px-2">User</th>
                            <th class="py-3 px-2">Telepon</th>
                            <th class="py-3 px-2">Bergabung</th>
                            <th class="py-3 px-2">Tipe</th>
                            <th class="py-3 px-2">Total Rental</th>
                            <th class="py-3 px-2">Alamat</th>
                            <th class="py-3 px-2">Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="usersTableBody">
                        <!-- User data will be populated here -->
                    </tbody>
                </table>
                
                <!-- Empty State -->
                <div id="emptyUsers" class="text-center py-8 ${users.length === 0 ? '' : 'hidden'}">
                    <i class="fas fa-users text-4xl text-gray-600 mb-4"></i>
                    <h3 class="text-xl font-bold mb-2">Tidak ada user</h3>
                    <p class="text-gray-400 mb-4">Tambahkan user pertama Anda</p>
                    <button id="addFirstUser" class="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black rounded-lg">
                        Tambah User
                    </button>
                </div>
            </div>
        </div>
    `;

    // Initialize user page events
    initializeUserPage();
}

function initializeUserPage() {
    // Render users table
    renderUsersTable();

    // Add event listeners
    const addUserBtn = document.getElementById('addUserBtn');
    const addFirstUser = document.getElementById('addFirstUser');
    const userSearchBox = document.getElementById('userSearchBox');
    const closeUserBtn = document.getElementById('closeUserBtn');
    const cancelUserBtn = document.getElementById('cancelUserBtn');
    const saveUserBtn = document.getElementById('saveUserBtn');

    if (addUserBtn) {
        addUserBtn.addEventListener('click', openAddUserModal);
    }

    if (addFirstUser) {
        addFirstUser.addEventListener('click', openAddUserModal);
    }

    if (userSearchBox) {
        userSearchBox.addEventListener('input', searchUsers);
    }

    if (closeUserBtn) {
        closeUserBtn.addEventListener('click', closeUserModal);
    }

    if (cancelUserBtn) {
        cancelUserBtn.addEventListener('click', closeUserModal);
    }

    if (saveUserBtn) {
        saveUserBtn.addEventListener('click', function(e) {
            e.preventDefault();
            saveUser();
        });
    }

    // Close modal when clicking outside
    const userModal = document.getElementById('userModal');
    if (userModal) {
        userModal.addEventListener('click', function(e) {
            if (e.target.id === 'userModal') {
                closeUserModal();
            }
        });
    }

    // Submit form on Enter
    const userForm = document.getElementById('userForm');
    if (userForm) {
        userForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveUser();
        });
    }
}