const faculties = [
  { code: 'FTKEK', name: 'Faculty of Electronics and Computer Technology and Engineering', color: '#4e84f5' },
  { code: 'FTKE', name: 'Faculty of Electrical Technology and Engineering', color: '#70b858' },
  { code: 'FTKIP', name: 'Faculty of Industrial and Manufacturing Technology and Engineering', color: '#f48b42' },
  { code: 'FTMK', name: 'Faculty of Information and Communication Technology', color: '#9a72ed' },
  { code: 'FTKM', name: 'Faculty of Mechanical Technology and Engineering', color: '#16b4bd' },
  { code: 'FAIX', name: 'Faculty of Artificial Intelligence and Cyber Security', color: '#ee70a6' }
];

const facultyList = document.querySelector('#faculty-list');
const chart = document.querySelector('#distance-chart');

faculties.forEach((faculty) => {
  const item = document.createElement('div');
  item.className = 'faculty-item';
  item.innerHTML = `<span class="faculty-swatch" style="--faculty:${faculty.color}"></span><span class="faculty-info"><b>${faculty.code}</b><small>${faculty.name}</small></span>`;
  facultyList.append(item);
});

document.querySelector('#metric-facilities').textContent = '02';
document.querySelector('#metric-faculties').textContent = String(faculties.length).padStart(2, '0');
document.querySelector('#list-count').textContent = String(faculties.length).padStart(2, '0');

chart.innerHTML = `<div class="chart-placeholder-copy">Distance values to be determined after GIS analysis.</div><div class="chart-placeholder-labels">${faculties.map((faculty) => `<span>${faculty.code}</span>`).join('')}</div>`;

document.querySelector('#today').textContent = new Intl.DateTimeFormat('en-MY', {
  day: '2-digit', month: 'short', year: 'numeric'
}).format(new Date()).toUpperCase();
