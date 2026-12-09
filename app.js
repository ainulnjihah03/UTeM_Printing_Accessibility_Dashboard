const faculties = [
  { id: 'ftkek', code: 'FTKEK', name: 'Faculty of Electronics and Computer Technology and Engineering', short: 'Electronics & Computer Technology', distance: 250, color: '#4e84f5' },
  { id: 'ftke', code: 'FTKE', name: 'Faculty of Electrical Technology and Engineering', short: 'Electrical Technology & Engineering', distance: 180, color: '#70b858' },
  { id: 'ftkip', code: 'FTKIP', name: 'Faculty of Industrial and Manufacturing Technology and Engineering', short: 'Industrial & Manufacturing Technology', distance: 320, color: '#f48b42' },
  { id: 'ftmk', code: 'FTMK', name: 'Faculty of Information and Communication Technology', short: 'Information & Communication Technology', distance: 270, color: '#9a72ed' },
  { id: 'ftkm', code: 'FTKM', name: 'Faculty of Mechanical Technology and Engineering', short: 'Mechanical Technology & Engineering', distance: 200, color: '#16b4bd' },
  { id: 'faix', code: 'FAIX', name: 'Faculty of Artificial Intelligence and Cyber Security', short: 'Artificial Intelligence & Cyber Security', distance: 340, color: '#ee70a6' }
];

const totalFacilities = 2;
const facultyList = document.querySelector('#faculty-list');
const chart = document.querySelector('#distance-chart');

faculties.forEach((faculty) => {
  const item = document.createElement('div');
  item.className = 'faculty-item';
  item.setAttribute('aria-label', `${faculty.code}, illustrative sample distance ${faculty.distance} metres`);
  item.innerHTML = `<span class="faculty-swatch" style="--faculty:${faculty.color}"></span><span class="faculty-info"><b>${faculty.code}</b><small>${faculty.name}</small></span><span class="distance-tag ${faculty.distance > 300 ? 'outside' : ''}">${faculty.distance} m*</span>`;
  facultyList.append(item);
});

const accessible = faculties.filter((faculty) => faculty.distance <= 300).length;
const outside = faculties.length - accessible;
const percent = Math.round((accessible / faculties.length) * 100);

document.querySelector('#metric-facilities').textContent = String(totalFacilities).padStart(2, '0');
document.querySelector('#metric-faculties').textContent = String(faculties.length).padStart(2, '0');
document.querySelector('#metric-accessible').textContent = String(accessible).padStart(2, '0');
document.querySelector('#metric-total').textContent = String(faculties.length).padStart(2, '0');
document.querySelector('#list-count').textContent = String(faculties.length).padStart(2, '0');
document.querySelector('#summary-facilities').textContent = String(totalFacilities).padStart(2, '0');
document.querySelector('#summary-total').textContent = String(faculties.length).padStart(2, '0');
document.querySelector('#summary-accessible').textContent = String(accessible).padStart(2, '0');
document.querySelector('#summary-outside').textContent = String(outside).padStart(2, '0');
document.querySelector('#donut-percent').textContent = `${percent}%`;
document.querySelector('#legend-accessible').textContent = `${accessible} faculties`;
document.querySelector('#legend-outside').textContent = `${outside} faculties`;
document.querySelector('#next-distance').textContent = `${Math.min(...faculties.map((faculty) => faculty.distance))} m*`;
document.querySelector('#donut').style.background = `conic-gradient(#1dae7b 0% ${percent}%, #f1ae35 ${percent}% 100%)`;

chart.innerHTML = '<div class="chart-y-labels"><span>400</span><span>300</span><span>200</span><span>100</span><span>0</span></div>';
faculties.forEach((faculty) => {
  const column = document.createElement('div');
  column.className = 'chart-col';
  column.title = `${faculty.code}: illustrative sample value, ${faculty.distance} metres`;
  column.innerHTML = `<span class="chart-bar-value">${faculty.distance}*</span><div class="chart-bar" style="--height:${Math.max(5, (faculty.distance / 400) * 100)}%;--bar:${faculty.color}"></div><span class="chart-x-label">${faculty.code}</span>`;
  chart.append(column);
});

document.querySelector('#today').textContent = new Intl.DateTimeFormat('en-MY', {
  day: '2-digit', month: 'short', year: 'numeric'
}).format(new Date()).toUpperCase();
