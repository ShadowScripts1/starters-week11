import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function loadData(filename) {
    const filePath = join(__dirname, 'data', filename);
    const data = await readFile(filePath, 'utf-8');
    return JSON.parse(data);
}

async function runDashboard() {
    try {
        console.log('Loading datasets in parallel...');

        // Parallel async work with Promise.all
        const [users, orders] = await Promise.all([
            loadData('users.json'),
            loadData('orders.json')
        ]);

        // Insights using array methods
        const activeUserCount = users.filter(u => u.isActive).length;
        const averageOrderAmount = orders.reduce((sum, o) => sum + o.amount, 0) / orders.length;
        const top3Orders = [...orders].sort((a, b) => b.amount - a.amount).slice(0, 3);

        // Count by category using reduce
        const categoryCounts = orders.reduce((acc, order) => {
            acc[order.category] = (acc[order.category] || 0) + 1;
            return acc;
        }, {});

        // Report
        console.log('\n=== Async Data Dashboard ===');
        console.log(`Total Users: ${users.length} (${activeUserCount} active)`);
        console.log(`Total Orders: ${orders.length}`);
        console.log(`Average Order Value: $${averageOrderAmount.toFixed(2)}`);

        console.log('\nCategory Breakdown:');
        console.table(Object.entries(categoryCounts).map(([category, count]) => ({ category, count })));

        console.log('\nTop 3 Highest Orders:');
        console.table(top3Orders.map(({ id, amount, category }) => ({ id, amount, category })));

    } catch (error) {
        console.error('Error computing dashboard insights:', error.message);
    }
}

runDashboard();
