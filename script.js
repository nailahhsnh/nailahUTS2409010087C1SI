let dataPasien = [];
let nextId = 1;

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('registrasiForm');

  loadFromStorage();
  tampilkanData();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let nama = document.getElementById('nama').value;
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    let umur = document.getElementById('umur').value;
    let layanan = document.getElementById('layananSelect').value;

    let kelaminChecked = document.querySelector('input[name="kelamin"]:checked');

    document.getElementById('errorNama').textContent = '';
    document.getElementById('errorEmail').textContent = '';
    document.getElementById('errorPassword').textContent = '';
    document.getElementById('errorUmur').textContent = '';
    document.getElementById('errorKelamin').textContent = '';
    document.getElementById('errorLayanan').textContent = '';

    let valid = true;

    if (nama.trim() === '') {
      document.getElementById('errorNama').textContent = 'Nama wajib diisi';
      valid = false;
    }

    if (email.trim() === '') {
      document.getElementById('errorEmail').textContent = 'Email wajib diisi';
      valid = false;
    }

    if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
      document.getElementById('errorEmail').textContent = 'Email tidak valid';
      valid = false;
    }

    if (password.length < 6) {
      document.getElementById('errorPassword').textContent = 'Minimal 6 karakter';
      valid = false;
    }

    if (umur === '' || umur <= 0) {
      document.getElementById('errorUmur').textContent = 'Harus angka positif';
      valid = false;
    }

    if (!kelaminChecked) {
      document.getElementById('errorKelamin').textContent = 'Pilih salah satu';
      valid = false;
    }

    if (layanan === '') {
      document.getElementById('errorLayanan').textContent = 'Pilih layanan';
      valid = false;
    }

    if (!valid) return;

    let pasien = {
      id: nextId++,
      nama: nama,
      email: email,
      umur: umur,
      layanan: layanan,
      kelamin: kelaminChecked.value,
    };

    dataPasien.push(pasien);

    saveToStorage();
    tampilkanData();

    alert('Berhasil daftar!');
    form.reset();
  });
});

function saveToStorage() {
  localStorage.setItem('dataPasien', JSON.stringify(dataPasien));
}

function loadFromStorage() {
  const data = localStorage.getItem('dataPasien');

  if (data) {
    dataPasien = JSON.parse(data);

    let maxId = dataPasien.reduce((max, item) => (item.id > max ? item.id : max), 0);
    nextId = maxId + 1;
  } else {
    dataPasien = [
      {
        id: 1,
        nama: 'Andi Saputra',
        email: 'andi@gmail.com',
        umur: 24,
        layanan: 'Pemeriksaan Umum',
        kelamin: 'Laki-laki',
      },
      {
        id: 2,
        nama: 'Siti Aminah',
        email: 'siti@gmail.com',
        umur: 30,
        layanan: 'Konsultasi Dokter',
        kelamin: 'Perempuan',
      },
      {
        id: 3,
        nama: 'Budi Santoso',
        email: 'budi@gmail.com',
        umur: 12,
        layanan: 'Vaksinasi',
        kelamin: 'Laki-laki',
      },
      {
        id: 4,
        nama: 'Rina Marlina',
        email: 'rina@gmail.com',
        umur: 45,
        layanan: 'Konsultasi Spesialis',
        kelamin: 'Perempuan',
      },
    ];

    nextId = 5;

    saveToStorage();
  }
}

function tampilkanData() {
  const container = document.getElementById('itemContainer');

  container.innerHTML = '';

  dataPasien.forEach((item) => {
    let div = document.createElement('div');
    div.classList.add('item-card');

    div.innerHTML = `
      <p><b>${item.nama}</b></p>
      <p>${item.email}</p>
      <p>Umur: ${item.umur}</p>
      <p>Gender: ${item.kelamin}</p>
      <p>Layanan: ${item.layanan}</p>
      <button onclick="hapusData(${item.id})">Hapus</button>
    `;

    container.appendChild(div);
  });
}

function hapusData(id) {
  dataPasien = dataPasien.filter((item) => item.id !== id);

  saveToStorage();
  tampilkanData();
}
