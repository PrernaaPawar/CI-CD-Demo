
// controllers/sysController.js
const si = require('systeminformation');
exports.getSystemStats = async (req, res) => {
    try {
        const cpu = await si.currentLoad();
        const mem = await si.mem();
        res.json({
            cpuLoad: cpu.currentLoad.toFixed(2),
            totalMem: (mem.total / 1e9).toFixed(2),
            freeMem: (mem.free / 1e9).toFixed(2)
        });
    } catch (e) {
        res.status(500).json({ error: 'Data fetch failed' });
    }
};

