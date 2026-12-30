// Simple & Clean Restaurant Management System JS
const USERS = [
  { id: 1, name: 'ADEEL SHAH', email: 'adeel@gmail.com', phone: '0300-1112233', password: 'Admin@123', role: 'admin', status: 'active', address: 'Blue Area, Islamabad' },
  { id: 2, name: 'Zeeshan Ahmed', email: 'zeeshan.staff@foodhub.pk', phone: '0301-4445566', password: 'Staff@123', role: 'staff', status: 'active', address: 'Sector G-9, Islamabad' },
  { id: 3, name: 'Hamza Tariq', email: 'hamza.staff@foodhub.pk', phone: '0302-7778899', password: 'Staff@123', role: 'staff', status: 'active', address: 'Sector F-10, Islamabad' },
  { id: 4, name: 'Kamran Siddiqui', email: 'kamran@islamabad.pk', phone: '0300-9876543', password: 'Customer@123', role: 'customer', status: 'active', address: 'Sector F-7/2, Islamabad' },
  { id: 5, name: 'Fahad Mustafa', email: 'fahad@islamabad.pk', phone: '0333-5551234', password: 'Customer@123', role: 'customer', status: 'active', address: 'Sector F-10/3, Islamabad' }
];

const MENU = [
  { id: 1, name: 'Cheese Burger', category: 'Burgers', price: 450, available: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', desc: 'Flame-grilled beef patty with melted cheddar and fresh lettuce.' },
  { id: 2, name: 'Fajita Supreme Pizza', category: 'Pizza', price: 1250, available: true, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', desc: 'Stone-baked crust with spicy chicken fajita, mozzarella, and olives.' },
  { id: 3, name: 'Special Chicken Biryani', category: 'Biryani', price: 480, available: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', desc: 'Aromatic basmati rice layered with spiced tender chicken and raita.' },
  { id: 4, name: 'Royal Chicken Karahi', category: 'Chicken', price: 1850, available: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80', desc: 'Cooked fresh in an iron wok with tomatoes, ginger, and green chilies.' },
  { id: 5, name: 'Double Zinger Burger', category: 'Burgers', price: 620, available: true, image: 'https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=600&q=80', desc: 'Extra-crunchy chicken thigh fillets with spicy mayo and cheese.' },
  { id: 6, name: 'Fresh Mint Margarita', category: 'Drinks', price: 280, available: true, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80', desc: 'Chilled blend of fresh mint leaves, lime juice, and sparkling soda.' }
];

let state = {
  users: JSON.parse(localStorage.getItem('simple_users')) || USERS,
  menu: JSON.parse(localStorage.getItem('simple_menu')) || MENU,
  tables: JSON.parse(localStorage.getItem('simple_tables')) || [
    { id: 1, number: 'T-01 (Window)', capacity: 2, status: 'available' },
    { id: 2, number: 'T-02 (Main Hall)', capacity: 4, status: 'occupied' },
    { id: 3, number: 'T-03 (Family Booth)', capacity: 6, status: 'available' }
  ],
  orders: JSON.parse(localStorage.getItem('simple_orders')) || [
    { id: 101, customerId: 4, customerName: 'Kamran Siddiqui', type: 'delivery', address: 'Sector F-7/2, Islamabad', items: '1x Royal Chicken Karahi', total: 1850, status: 'completed', payment: 'Cash on Delivery' },
    { id: 102, customerId: 5, customerName: 'Fahad Mustafa', type: 'dine-in', address: 'Table T-02', items: '1x Fajita Pizza, 2x Mint Margarita', total: 1810, status: 'preparing', payment: 'JazzCash' }
  ],
  reservations: JSON.parse(localStorage.getItem('simple_res')) || [],
  cart: [],
  category: 'All',
  currentUser: JSON.parse(sessionStorage.getItem('simple_user')) || null,
  adminTab: 'orders'
};

function save() {
  localStorage.setItem('simple_users', JSON.stringify(state.users));
  localStorage.setItem('simple_menu', JSON.stringify(state.menu));
  localStorage.setItem('simple_tables', JSON.stringify(state.tables));
  localStorage.setItem('simple_orders', JSON.stringify(state.orders));
  localStorage.setItem('simple_res', JSON.stringify(state.reservations));
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}

function openModal(id) {
  if (id === 'cart-modal') renderCart();
  document.getElementById(id).classList.add('open');
}
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Auth
function openAuth(mode) {
  switchAuth(mode);
  openModal('auth-modal');
}
function switchAuth(mode) {
  document.getElementById('login-form').style.display = mode === 'login' ? 'block' : 'none';
  document.getElementById('register-form').style.display = mode === 'register' ? 'block' : 'none';
  document.getElementById('tab-login').classList.toggle('active', mode === 'login');
  document.getElementById('tab-register').classList.toggle('active', mode === 'register');
  document.getElementById('auth-heading').textContent = mode === 'login' ? 'Sign In' : 'Customer Registration';
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pwd = document.getElementById('login-password').value;
  const user = state.users.find(u => u.email.toLowerCase() === email && u.password === pwd);
  if (!user) return toast('Invalid email or password.');
  if (user.status === 'blocked') return toast('Account is blocked.');

  state.currentUser = user;
  sessionStorage.setItem('simple_user', JSON.stringify(user));
  closeModal('auth-modal');
  renderNav();
  renderDashboard();
  toast(`Welcome, ${user.name}!`);
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const phone = document.getElementById('reg-phone').value.trim();
  const address = document.getElementById('reg-address').value.trim();
  const password = document.getElementById('reg-password').value;

  if (state.users.some(u => u.email.toLowerCase() === email)) return toast('Email already exists.');
  const user = { id: Date.now(), name, email, phone, address, password, role: 'customer', status: 'active' };
  state.users.push(user);
  state.currentUser = user;
  sessionStorage.setItem('simple_user', JSON.stringify(user));
  save();
  closeModal('auth-modal');
  renderNav();
  renderDashboard();
  toast('Account created!');
}

function logout() {
  state.currentUser = null;
  sessionStorage.removeItem('simple_user');
  renderNav();
  renderDashboard();
  toast('Logged out.');
}

function renderNav() {
  document.getElementById('cart-count').textContent = state.cart.reduce((s, i) => s + i.qty, 0);
  const box = document.getElementById('nav-auth');
  if (state.currentUser) {
    box.innerHTML = `
      <span class="badge">${state.currentUser.role}</span>
      <strong style="margin:0 6px;">${state.currentUser.name}</strong>
      <button type="button" class="btn btn-danger btn-sm" onclick="logout()">Logout</button>
    `;
  } else {
    box.innerHTML = `
      <button type="button" class="btn btn-light btn-sm" onclick="openAuth('login')">Login</button>
      <button type="button" class="btn btn-primary btn-sm" onclick="openAuth('register')">Register</button>
    `;
  }
}

// Menu & Cart
function renderMenu() {
  const cats = ['All', ...new Set(state.menu.map(m => m.category))];
  document.getElementById('category-tabs').innerHTML = cats.map(c =>
    `<button type="button" class="${state.category === c ? 'active' : ''}" onclick="state.category='${c}';renderMenu()">${c}</button>`
  ).join('');

  const q = document.getElementById('search-input').value.trim().toLowerCase();
  const list = state.menu.filter(m =>
    (state.category === 'All' || m.category === state.category) &&
    (!q || m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q))
  );

  document.getElementById('menu-grid').innerHTML = list.map(m => `
    <div class="card">
      <div>
        <img src="${m.image}" alt="${m.name}" />
        <div class="card-body">
          <span class="badge">${m.category}</span>
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
        </div>
      </div>
      <div class="card-foot">
        <span class="price">Rs. ${m.price}</span>
        <button type="button" class="btn btn-primary btn-sm" ${!m.available ? 'disabled' : ''} onclick="addToCart(${m.id})">
          ${m.available ? '+ Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const found = state.cart.find(c => c.id === id);
  if (found) found.qty++;
  else state.cart.push({ id, qty: 1 });
  renderNav();
  toast('Added to cart');
}

function renderCart() {
  const el = document.getElementById('cart-body');
  if (!state.cart.length) {
    el.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }
  let total = 0;
  const rows = state.cart.map(c => {
    const m = state.menu.find(x => x.id === c.id);
    const sub = m.price * c.qty;
    total += sub;
    return `<tr>
      <td>${m.name}</td>
      <td>
        <button class="btn btn-light btn-sm" onclick="changeQty(${m.id},-1)">-</button>
        <strong style="margin:0 6px;">${c.qty}</strong>
        <button class="btn btn-light btn-sm" onclick="changeQty(${m.id},1)">+</button>
      </td>
      <td>Rs. ${sub}</td>
    </tr>`;
  }).join('');

  el.innerHTML = `
    <div class="table-wrap" style="margin-bottom:14px;">
      <table><thead><tr><th>Item</th><th>Qty</th><th>Subtotal</th></tr></thead><tbody>${rows}</tbody></table>
    </div>
    <p style="margin-bottom:12px;"><strong>Total: Rs. ${total}</strong></p>
    <form onsubmit="placeOrder(event, ${total})">
      <div class="form-group">
        <label>Order Type</label>
        <select id="ord-type" class="input">
          <option value="delivery">Delivery</option>
          <option value="dine-in">Dine-In</option>
          <option value="takeaway">Takeaway</option>
        </select>
      </div>
      <div class="form-group">
        <label>Payment Method</label>
        <select id="ord-pay" class="input">
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="JazzCash">JazzCash</option>
          <option value="Easypaisa">Easypaisa</option>
          <option value="Card">Card</option>
        </select>
      </div>
      <div class="form-group">
        <label>Delivery Address / Table</label>
        <input type="text" id="ord-addr" class="input" placeholder="Enter delivery address or table number" value="${state.currentUser?.address || ''}" required />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Place Order</button>
    </form>
  `;
}

function changeQty(id, delta) {
  const i = state.cart.findIndex(c => c.id === id);
  if (i === -1) return;
  state.cart[i].qty += delta;
  if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
  renderNav();
  renderCart();
}

function placeOrder(e, total) {
  e.preventDefault();
  if (!state.currentUser) { closeModal('cart-modal'); return openAuth('login'); }
  const summary = state.cart.map(c => `${c.qty}x ${state.menu.find(m => m.id === c.id).name}`).join(', ');
  state.orders.unshift({
    id: 101 + state.orders.length,
    customerId: state.currentUser.id,
    customerName: state.currentUser.name,
    type: document.getElementById('ord-type').value,
    address: document.getElementById('ord-addr').value.trim(),
    items: summary,
    total,
    status: 'pending',
    payment: document.getElementById('ord-pay').value
  });
  state.cart = [];
  save();
  renderNav();
  closeModal('cart-modal');
  renderDashboard();
  toast('Order placed successfully!');
}

function openReservationModal() {
  if (!state.currentUser) return openAuth('login');
  const avail = state.tables.filter(t => t.status === 'available');
  document.getElementById('res-table').innerHTML = avail.map(t => `<option value="${t.number}">${t.number} (${t.capacity} Seats)</option>`).join('');
  document.getElementById('res-date').value = new Date().toISOString().split('T')[0];
  openModal('res-modal');
}

function handleReserve(e) {
  e.preventDefault();
  const table = document.getElementById('res-table').value;
  state.reservations.unshift({
    id: Date.now(),
    customer: state.currentUser.name,
    table,
    date: document.getElementById('res-date').value,
    time: document.getElementById('res-time').value,
    guests: document.getElementById('res-guests').value
  });
  const t = state.tables.find(x => x.number === table);
  if (t) t.status = 'reserved';
  save();
  closeModal('res-modal');
  renderDashboard();
  toast('Table reserved!');
}

// Role Dashboards
function renderDashboard() {
  const root = document.getElementById('dashboard-root');
  if (!state.currentUser) {
    root.innerHTML = `
      <div class="dash-box" style="text-align:center;">
        <h2>Role-Based Dashboard</h2>
        <p style="margin:8px 0 16px; color:#5C5550;">Sign in to access your dedicated dashboard portal.</p>
        <button type="button" class="btn btn-primary" onclick="openAuth('login')">Sign In</button>
      </div>`;
    return;
  }

  const u = state.currentUser;

  // ADMIN DASHBOARD
  if (u.role === 'admin') {
    const rev = state.orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
    let tabHtml = '';

    if (state.adminTab === 'orders') {
      tabHtml = `
        <div class="table-wrap"><table>
          <thead><tr><th>Order #</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>${state.orders.map(o => `<tr>
            <td>#${o.id}</td><td>${o.customerName}<br><small>${o.address}</small></td><td>${o.items}</td><td>Rs. ${o.total}</td>
            <td><select class="input" onchange="updateOrderStatus(${o.id},this.value)">
              ${['pending','preparing','ready','completed','cancelled'].map(s => `<option value="${s}" ${o.status===s?'selected':''}>${s.toUpperCase()}</option>`).join('')}
            </select></td>
          </tr>`).join('')}</tbody>
        </table></div>`;
    } else if (state.adminTab === 'menu') {
      tabHtml = `
        <button class="btn btn-primary btn-sm" style="margin-bottom:10px;" onclick="openMenuForm()">+ Add Food Item</button>
        <div class="table-wrap"><table>
          <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Actions</th></tr></thead>
          <tbody>${state.menu.map(m => `<tr>
            <td>${m.name}</td><td>${m.category}</td><td>Rs. ${m.price}</td>
            <td>
              <button class="btn btn-light btn-sm" onclick="openMenuForm(${m.id})">Edit</button>
              <button class="btn btn-danger btn-sm" onclick="deleteDish(${m.id})">Delete</button>
            </td>
          </tr>`).join('')}</tbody>
        </table></div>`;
    } else if (state.adminTab === 'users') {
      tabHtml = `
        <button class="btn btn-primary btn-sm" style="margin-bottom:10px;" onclick="openStaffForm()">+ Add Staff</button>
        <div class="table-wrap"><table>
          <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>${state.users.map(x => `<tr>
            <td>${x.name}</td><td><span class="badge">${x.role}</span></td><td>${x.email}</td><td>${x.status}</td>
            <td>${x.role !== 'admin' ? `<button class="btn btn-light btn-sm" onclick="toggleBlock(${x.id})">${x.status==='active'?'Block':'Activate'}</button>` : '-'}</td>
          </tr>`).join('')}</tbody>
        </table></div>`;
    } else if (state.adminTab === 'tables') {
      tabHtml = `
        <div class="table-wrap"><table>
          <thead><tr><th>Table</th><th>Capacity</th><th>Status</th><th>Update</th></tr></thead>
          <tbody>${state.tables.map(t => `<tr>
            <td>${t.number}</td><td>${t.capacity}</td><td>${t.status}</td>
            <td><select class="input" onchange="updateTable(${t.id},this.value)">
              <option value="available" ${t.status==='available'?'selected':''}>Available</option>
              <option value="reserved" ${t.status==='reserved'?'selected':''}>Reserved</option>
              <option value="occupied" ${t.status==='occupied'?'selected':''}>Occupied</option>
            </select></td>
          </tr>`).join('')}</tbody>
        </table></div>`;
    }

    root.innerHTML = `
      <div class="dash-box">
        <div class="dash-head">
          <div><h2>Admin Dashboard</h2><small>Logged in as ${u.name}</small></div>
        </div>
        <div class="kpi-row">
          <div class="kpi"><span>Total Revenue</span><strong>Rs. ${rev}</strong></div>
          <div class="kpi"><span>Total Orders</span><strong>${state.orders.length}</strong></div>
          <div class="kpi"><span>Menu Items</span><strong>${state.menu.length}</strong></div>
          <div class="kpi"><span>Users</span><strong>${state.users.length}</strong></div>
        </div>
        <div class="tabs">
          <button class="${state.adminTab==='orders'?'active':''}" onclick="state.adminTab='orders';renderDashboard()">Orders</button>
          <button class="${state.adminTab==='menu'?'active':''}" onclick="state.adminTab='menu';renderDashboard()">Menu CRUD</button>
          <button class="${state.adminTab==='users'?'active':''}" onclick="state.adminTab='users';renderDashboard()">Staff &amp; Customers</button>
          <button class="${state.adminTab==='tables'?'active':''}" onclick="state.adminTab='tables';renderDashboard()">Tables</button>
        </div>
        ${tabHtml}
      </div>`;
    return;
  }

  // STAFF DASHBOARD
  if (u.role === 'staff') {
    root.innerHTML = `
      <div class="dash-box">
        <div class="dash-head"><h2>Staff Dashboard (${u.name})</h2></div>
        <h3 style="margin-bottom:10px;">Active Kitchen &amp; Service Orders</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>Order #</th><th>Customer</th><th>Items</th><th>Status</th></tr></thead>
          <tbody>${state.orders.map(o => `<tr>
            <td>#${o.id}</td><td>${o.customerName} (${o.type})</td><td>${o.items}</td>
            <td><select class="input" onchange="updateOrderStatus(${o.id},this.value)">
              ${['pending','preparing','ready','completed'].map(s => `<option value="${s}" ${o.status===s?'selected':''}>${s.toUpperCase()}</option>`).join('')}
            </select></td>
          </tr>`).join('')}</tbody>
        </table></div>
      </div>`;
    return;
  }

  // CUSTOMER DASHBOARD
  const myOrders = state.orders.filter(o => o.customerId === u.id);
  root.innerHTML = `
    <div class="dash-box">
      <div class="dash-head">
        <h2>My Orders (${u.name})</h2>
        <button class="btn btn-primary btn-sm" onclick="openReservationModal()">Book a Table</button>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>Order #</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${myOrders.map(o => `<tr>
          <td>#${o.id}</td><td>${o.items}</td><td>Rs. ${o.total}</td><td><span class="badge">${o.status}</span></td>
          <td>${o.status === 'pending' ? `<button class="btn btn-danger btn-sm" onclick="updateOrderStatus(${o.id},'cancelled')">Cancel</button>` : '-'}</td>
        </tr>`).join('') || '<tr><td colspan="5">No orders yet.</td></tr>'}</tbody>
      </table></div>
    </div>`;
}

// CRUD Actions
function updateOrderStatus(id, status) {
  const o = state.orders.find(x => x.id === id);
  if (o) { o.status = status; save(); renderDashboard(); toast(`Order #${id} updated to ${status}`); }
}

function updateTable(id, status) {
  const t = state.tables.find(x => x.id === id);
  if (t) { t.status = status; save(); renderDashboard(); }
}

function toggleBlock(id) {
  const u = state.users.find(x => x.id === id);
  if (u) { u.status = u.status === 'active' ? 'blocked' : 'active'; save(); renderDashboard(); }
}

function deleteDish(id) {
  state.menu = state.menu.filter(m => m.id !== id);
  save(); renderMenu(); renderDashboard(); toast('Dish deleted');
}

function openMenuForm(id = null) {
  const m = id ? state.menu.find(x => x.id === id) : null;
  const defaultImg = m?.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80';
  document.getElementById('form-modal-title').textContent = m ? 'Edit Food Item' : 'Add Food Item';
  document.getElementById('form-modal-body').innerHTML = `
    <form onsubmit="saveDish(event, ${id || 'null'})">
      <div class="form-group"><label>Food Name</label><input id="m-name" class="input" placeholder="Enter food name" value="${m?.name || ''}" required /></div>
      <div class="form-group"><label>Category</label><input id="m-cat" class="input" placeholder="Enter category (e.g. Burgers)" value="${m?.category || 'Burgers'}" required /></div>
      <div class="form-group"><label>Price (PKR)</label><input type="number" id="m-price" class="input" placeholder="Enter price in PKR" value="${m?.price || 500}" required /></div>
      <div class="form-group"><label>Description</label><input id="m-desc" class="input" placeholder="Enter short description" value="${m?.desc || ''}" required /></div>
      <div class="form-group">
        <label>Browse Picture from Storage</label>
        <input type="file" id="m-file" class="input" accept="image/*" onchange="handleDishFile(event)" ${m ? '' : 'required'} />
        <input type="hidden" id="m-img" value="${defaultImg}" />
        <img id="m-preview" src="${defaultImg}" alt="Dish preview" style="margin-top:8px; width:100%; max-height:150px; object-fit:cover; border-radius:6px;" />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Save</button>
    </form>`;
  openModal('form-modal');
}

function handleDishFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    document.getElementById('m-img').value = ev.target.result;
    document.getElementById('m-preview').src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function saveDish(e, id) {
  e.preventDefault();
  const imgVal = document.getElementById('m-img').value.trim();
  if (!imgVal) return toast('Please browse and select a picture from storage.');
  const data = {
    name: document.getElementById('m-name').value.trim(),
    category: document.getElementById('m-cat').value.trim(),
    price: parseFloat(document.getElementById('m-price').value),
    desc: document.getElementById('m-desc').value.trim(),
    image: imgVal,
    available: true
  };
  if (id) Object.assign(state.menu.find(m => m.id === id), data);
  else state.menu.unshift({ id: Date.now(), ...data });
  save(); closeModal('form-modal'); renderMenu(); renderDashboard(); toast('Menu item saved');
}

function openStaffForm() {
  document.getElementById('form-modal-title').textContent = 'Add Staff Member';
  document.getElementById('form-modal-body').innerHTML = `
    <form onsubmit="saveStaff(event)">
      <div class="form-group"><label>Full Name</label><input id="s-name" class="input" placeholder="Enter staff full name" required /></div>
      <div class="form-group"><label>Email</label><input type="email" id="s-email" class="input" placeholder="Enter staff email" required /></div>
      <div class="form-group"><label>Phone</label><input id="s-phone" class="input" placeholder="Enter staff phone" required /></div>
      <div class="form-group"><label>Password</label><input id="s-pwd" class="input" placeholder="Enter staff password" required /></div>
      <button type="submit" class="btn btn-primary btn-block">Add Staff</button>
    </form>`;
  openModal('form-modal');
}

function saveStaff(e) {
  e.preventDefault();
  state.users.push({
    id: Date.now(),
    name: document.getElementById('s-name').value.trim(),
    email: document.getElementById('s-email').value.trim().toLowerCase(),
    phone: document.getElementById('s-phone').value.trim(),
    password: document.getElementById('s-pwd').value,
    role: 'staff',
    status: 'active'
  });
  save(); closeModal('form-modal'); renderDashboard(); toast('Staff member added');
}

window.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderMenu();
  renderDashboard();
});
