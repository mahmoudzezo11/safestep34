function checkAuth() {
    // هنا يمكن إضافة منطق التحقق من كلمة المرور الفعلي
    document.getElementById('auth-gate').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
    renderChart();
    startCamera();
}

function showTab(id, event) {
    // إخفاء كل التبويبات
    document.querySelectorAll('.section-tab').forEach(t => t.classList.remove('active'));
    // إلغاء تفعيل كل الأزرار
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    // إظهار التبويب المختار
    document.getElementById(id).classList.add('active');
    // تفعيل الزر الذي تم الضغط عليه
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

function findNearby(type) {
    const query = type === 'hospital' ? 'مستشفيات قريبة مني' : 'صيدليات قريبة مني';
    const url = `https://www.google.com/maps/search/${encodeURIComponent(query)}`;
    window.open(url, '_blank');
}

async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const videoElement = document.getElementById('video-feed');
        if (videoElement) {
            videoElement.srcObject = stream;
        }
    } catch(e) {
        console.error("Camera access denied or error: - script.js:37", e);
    }
}

function runScan() {
    alert("جاري بدء المسح الرقمي... يرجى توجيه الكاميرا نحو المستند الطبي.");
}

function renderChart() {
    const ctx = document.getElementById('hubChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
            datasets: [{
                label: 'معدل الحيوية %',
                data: [85, 90, 78, 95, 88],
                backgroundColor: '#6366f1',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });
}