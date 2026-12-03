import '../admin.bundle-CBXoUBAg.js';
import '../main-B7Jkv9i9.js';
import DataTable from '../datatables.js';

const groupColumn = 2;
const table = new DataTable('#basicTable', {
  columnDefs: [{ targets: groupColumn, visible: false }],
  order: [[groupColumn, 'asc']],
  pageLength: 25,
  rowGroup: { dataSrc: groupColumn },
});

document.querySelector('#basicTable tbody').addEventListener('click', event => {
  if (!event.target.closest('tr.dtrg-group')) return;
  const [column, direction] = table.order()[0] || [];
  table.order([groupColumn, column === groupColumn && direction === 'asc' ? 'desc' : 'asc']).draw();
});
