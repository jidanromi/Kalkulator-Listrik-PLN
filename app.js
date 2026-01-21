// Data Storage Manager
class StorageManager {
    constructor() {
        this.STORAGE_KEY = 'pln_calculator_data';
    }

    getData() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : { devices: [], tariff: 900 };
    }

    saveData(data) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    }

    clearData() {
        localStorage.removeItem(this.STORAGE_KEY);
    }
}

// PLN Tariff Data (2026)
const PLN_TARIFFS = {
    450: { name: '450 VA', rate: 415, limit: 450 },
    900: { name: '900 VA', rate: 1352, limit: 900 },
    1300: { name: '1300 VA', rate: 1444, limit: 1300 },
    2200: { name: '2200 VA', rate: 1444, limit: 2200 }
};

// Tips Data
const ELECTRICITY_TIPS = [
    {
        icon: '💡',
        title: 'Gunakan Lampu LED',
        description: 'Lampu LED menghemat hingga 80% energi dibanding lampu pijar dan lebih awet.'
    },
    {
        icon: '❄️',
        title: 'Atur Suhu AC 24-26°C',
        description: 'Setiap penurunan 1°C meningkatkan konsumsi listrik hingga 10%.'
    },
    {
        icon: '🔌',
        title: 'Cabut Charger Setelah Penuh',
        description: 'Charger yang tetap tertancap tetap mengonsumsi listrik meski tidak digunakan.'
    },
    {
        icon: '🌞',
        title: 'Manfaatkan Cahaya Alami',
        description: 'Buka jendela dan gorden di siang hari untuk mengurangi penggunaan lampu.'
    },
    {
        icon: '🧊',
        title: 'Jangan Terlalu Sering Buka Kulkas',
        description: 'Setiap kali membuka kulkas, suhu naik dan kompresor bekerja lebih keras.'
    },
    {
        icon: '⚡',
        title: 'Matikan Perangkat Standby',
        description: 'Perangkat dalam mode standby tetap mengonsumsi 5-10% listrik.'
    },
    {
        icon: '🌡️',
        title: 'Bersihkan Filter AC Rutin',
        description: 'Filter AC yang kotor membuat AC bekerja lebih berat dan boros listrik.'
    },
    {
        icon: '🔋',
        title: 'Pilih Perangkat Hemat Energi',
        description: 'Cari label Energy Star atau rating bintang saat membeli elektronik baru.'
    }
];

// Main App Class
class PLNCalculator {
    constructor() {
        this.storage = new StorageManager();
        this.data = this.storage.getData();
        this.chart = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadTariff();
        this.renderDevices();
        this.updateCalculations();
        this.renderTips();
        this.initChart();
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('deviceForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addDevice();
        });

        // Tariff change
        document.querySelectorAll('input[name="tariff"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.data.tariff = parseInt(e.target.value);
                this.storage.saveData(this.data);
                this.updateCalculations();
            });
        });

        // Clear all button
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            if (confirm('Apakah Anda yakin ingin menghapus semua perangkat?')) {
                this.clearAllDevices();
            }
        });
    }

    loadTariff() {
        const tariffRadio = document.querySelector(`input[name="tariff"][value="${this.data.tariff}"]`);
        if (tariffRadio) {
            tariffRadio.checked = true;
        }
    }

    addDevice() {
        const name = document.getElementById('deviceName').value.trim();
        const power = parseInt(document.getElementById('devicePower').value);
        const hours = parseFloat(document.getElementById('deviceHours').value);
        const quantity = parseInt(document.getElementById('deviceQuantity').value);

        if (!name || !power || !hours || !quantity) {
            alert('Mohon lengkapi semua field!');
            return;
        }

        const device = {
            id: Date.now(),
            name,
            power,
            hours,
            quantity,
            dailyKwh: (power * hours * quantity) / 1000
        };

        this.data.devices.push(device);
        this.storage.saveData(this.data);
        this.renderDevices();
        this.updateCalculations();
        
        // Reset form
        document.getElementById('deviceForm').reset();
        document.getElementById('deviceName').focus();

        // Show success animation
        this.showNotification('Perangkat berhasil ditambahkan!');
    }

    deleteDevice(id) {
        if (confirm('Hapus perangkat ini?')) {
            this.data.devices = this.data.devices.filter(d => d.id !== id);
            this.storage.saveData(this.data);
            this.renderDevices();
            this.updateCalculations();
            this.showNotification('Perangkat berhasil dihapus!');
        }
    }

    clearAllDevices() {
        this.data.devices = [];
        this.storage.saveData(this.data);
        this.renderDevices();
        this.updateCalculations();
        this.showNotification('Semua perangkat berhasil dihapus!');
    }

    renderDevices() {
        const container = document.getElementById('devicesList');
        
        if (this.data.devices.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg class="empty-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" fill="currentColor" opacity="0.3"/>
                    </svg>
                    <p>Belum ada perangkat. Tambahkan perangkat elektronik Anda untuk mulai menghitung.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.data.devices.map(device => `
            <div class="device-item">
                <div class="device-info">
                    <div class="device-name">${device.name}</div>
                    <div class="device-detail">
                        <span class="device-detail-label">Daya</span>
                        <span class="device-detail-value">${device.power}W</span>
                    </div>
                    <div class="device-detail">
                        <span class="device-detail-label">Jam/Hari</span>
                        <span class="device-detail-value">${device.hours}h</span>
                    </div>
                    <div class="device-detail">
                        <span class="device-detail-label">Jumlah</span>
                        <span class="device-detail-value">${device.quantity}x</span>
                    </div>
                    <div class="device-detail">
                        <span class="device-detail-label">Konsumsi</span>
                        <span class="device-detail-value device-consumption">${device.dailyKwh.toFixed(2)} kWh/hari</span>
                    </div>
                </div>
                <div class="device-actions">
                    <button class="btn btn-danger btn-icon" onclick="app.deleteDevice(${device.id})" title="Hapus">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
                        </svg>
                    </button>
                </div>
            </div>
        `).join('');
    }

    updateCalculations() {
        const totalDailyKwh = this.data.devices.reduce((sum, device) => sum + device.dailyKwh, 0);
        const totalMonthlyKwh = totalDailyKwh * 30;
        
        const tariffRate = PLN_TARIFFS[this.data.tariff].rate;
        const dailyCost = totalDailyKwh * tariffRate;
        const monthlyCost = totalMonthlyKwh * tariffRate;

        const totalPower = this.data.devices.reduce((sum, device) => 
            sum + (device.power * device.quantity), 0
        );

        // Update header stats
        document.getElementById('totalDevices').textContent = this.data.devices.length;
        document.getElementById('totalPower').textContent = totalPower.toLocaleString('id-ID');

        // Update cost summary
        document.getElementById('dailyKwh').textContent = `${totalDailyKwh.toFixed(2)} kWh`;
        document.getElementById('monthlyKwh').textContent = `${totalMonthlyKwh.toFixed(2)} kWh`;
        document.getElementById('dailyCost').textContent = this.formatCurrency(dailyCost);
        document.getElementById('monthlyCost').textContent = this.formatCurrency(monthlyCost);

        // Update chart
        this.updateChart();
    }

    initChart() {
        const ctx = document.getElementById('consumptionChart');
        
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Konsumsi (kWh/hari)',
                    data: [],
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 2,
                    borderRadius: 8,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(26, 26, 46, 0.95)',
                        titleColor: '#ffffff',
                        bodyColor: '#b4b4c8',
                        borderColor: 'rgba(102, 126, 234, 0.5)',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: (context) => {
                                const device = this.data.devices[context.dataIndex];
                                return [
                                    `Konsumsi: ${context.parsed.y.toFixed(2)} kWh/hari`,
                                    `Daya: ${device.power}W`,
                                    `Jam: ${device.hours}h/hari`,
                                    `Jumlah: ${device.quantity}x`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#7a7a8c',
                            callback: (value) => value.toFixed(1) + ' kWh'
                        }
                    },
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            color: '#7a7a8c',
                            maxRotation: 45,
                            minRotation: 45
                        }
                    }
                }
            }
        });
    }

    updateChart() {
        if (!this.chart) return;

        const labels = this.data.devices.map(d => d.name);
        const data = this.data.devices.map(d => d.dailyKwh);

        // Create gradient colors for each bar
        const colors = this.data.devices.map((_, index) => {
            const hue = (index * 360 / this.data.devices.length) + 250;
            return `hsla(${hue}, 70%, 60%, 0.8)`;
        });

        this.chart.data.labels = labels;
        this.chart.data.datasets[0].data = data;
        this.chart.data.datasets[0].backgroundColor = colors;
        this.chart.update();
    }

    renderTips() {
        const container = document.getElementById('tipsList');
        container.innerHTML = ELECTRICITY_TIPS.map(tip => `
            <div class="tip-item">
                <div class="tip-icon">${tip.icon}</div>
                <div class="tip-content">
                    <div class="tip-title">${tip.title}</div>
                    <div class="tip-description">${tip.description}</div>
                </div>
            </div>
        `).join('');
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
            font-weight: 500;
        `;
        notification.textContent = message;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new PLNCalculator();
});
