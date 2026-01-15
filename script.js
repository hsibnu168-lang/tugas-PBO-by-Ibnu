document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');
    const errorMsg = document.createElement('div');
    errorMsg.id = 'errorMsg';
    errorMsg.style.cssText = 'color: #ff4444; font-size: 0.9rem; margin-top: 5px; display: none; font-weight: bold;';
    taskInput.parentNode.appendChild(errorMsg);

    // Fungsi update total count
    function updateTotalCount() {
        const countNum = document.getElementById('countNum');
        const count = taskList.children.length;
        countNum.textContent = count;
    }

    // VALIDASI TEXT LENGTH
    function validateTask(taskText) {
        const length = taskText.length;
        
        if (length === 0) {
            return { valid: false, message: '❌ Tugas tidak boleh kosong!' };
        }
        if (length < 3) {
            return { valid: false, message: '❌ Minimal 3 huruf! (sekarang ' + length + ')' };
        }
        if (length > 10) {
            return { valid: false, message: '❌ Maksimal 10 huruf! (sekarang ' + length + ')' };
        }
        return { valid: true };
    }

    // Fungsi untuk menambah tugas
    function addTask() {
        const taskText = taskInput.value.trim();
        
        // Reset error
        errorMsg.style.display = 'none';
        taskInput.style.borderColor = '#ccc';
        taskInput.style.backgroundColor = '';
        
        // VALIDASI
        const validation = validateTask(taskText);
        if (!validation.valid) {
            errorMsg.textContent = validation.message;
            errorMsg.style.display = 'block';
            taskInput.style.borderColor = '#ff4444';
            taskInput.focus();
            taskInput.style.backgroundColor = '#ffe6e6';
            setTimeout(() => {
                taskInput.style.backgroundColor = '';
            }, 1500);
            return;
        }

        // Buat elemen li baru
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${taskText}</span>
            <button class="delete-btn">Hapus</button>
        `;

        // Event listener untuk tombol hapus
        li.querySelector('.delete-btn').addEventListener('click', function() {
            li.style.transform = 'rotateX(60deg) rotateY(30deg) translateZ(-100px) scale(0.8)';
            li.style.opacity = '0';
            setTimeout(() => {
                taskList.removeChild(li);
                updateTotalCount();
            }, 500);
        });

        taskList.appendChild(li);
        taskInput.value = '';
        updateTotalCount();
    }

    // Event listener untuk tombol Tambah
    addBtn.addEventListener('click', addTask);

    // Event listener untuk Enter
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Hilangkan error saat user ketik
    taskInput.addEventListener('input', function() {
        errorMsg.style.display = 'none';
        taskInput.style.borderColor = '#ccc';
        taskInput.style.backgroundColor = '';
    });
});
