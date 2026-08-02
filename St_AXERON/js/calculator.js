(function () {
  'use strict';

  var form = document.getElementById('calculator-form');
  if (!form) return;

  var resultsEl = document.getElementById('calculator-results');

  function parseNum(id) {
    var val = parseFloat(document.getElementById(id).value);
    return isNaN(val) || val < 0 ? 0 : val;
  }

  function formatCurrency(num) {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0
    }).format(num);
  }

  function formatMonths(months) {
    if (!isFinite(months) || months <= 0) return '—';
    if (months > 120) return 'более 10 лет';
    var years = Math.floor(months / 12);
    var rem = Math.round(months % 12);
    if (years === 0) return rem + ' мес.';
    if (rem === 0) return years + ' лет';
    return years + ' лет ' + rem + ' мес.';
  }

  function calculate() {
    var workers = parseNum('workers');
    var workerCost = parseNum('worker-cost');
    var shifts = parseNum('shifts') || 1;
    var workDays = parseNum('work-days') || 250;
    var defectRate = parseNum('defect-rate') / 100;
    var defectCost = parseNum('defect-cost');
    var complexCost = parseNum('complex-cost');
    var maintenance = parseNum('maintenance');
    var lifetime = parseNum('lifetime') || 5;

    var laborCostAnnual = workers * workerCost * shifts * 12;
    var defectCostAnnual = defectRate * defectCost;

    var productivityGain = 0.25;
    var laborSaving = laborCostAnnual * productivityGain;
    var defectSaving = defectCostAnnual * 0.5;
    var annualEffect = laborSaving + defectSaving - maintenance;

    var paybackMonths = annualEffect > 0 ? (complexCost / annualEffect) * 12 : Infinity;

    var effect3 = annualEffect * 3 - complexCost;
    var effect5 = annualEffect * 5 - complexCost;

    resultsEl.innerHTML =
      '<div class="calculator__result-item">' +
        '<span class="calculator__result-label">Текущие годовые трудовые затраты</span>' +
        '<span class="calculator__result-value">' + formatCurrency(laborCostAnnual) + '</span>' +
      '</div>' +
      '<div class="calculator__result-item">' +
        '<span class="calculator__result-label">Оценка стоимости брака в год</span>' +
        '<span class="calculator__result-value">' + formatCurrency(defectCostAnnual) + '</span>' +
      '</div>' +
      '<div class="calculator__result-item">' +
        '<span class="calculator__result-label">Предварительный годовой эффект</span>' +
        '<span class="calculator__result-value">' + formatCurrency(annualEffect) + '</span>' +
      '</div>' +
      '<div class="calculator__result-item">' +
        '<span class="calculator__result-label">Ориентировочный срок окупаемости</span>' +
        '<span class="calculator__result-value">' + formatMonths(paybackMonths) + '</span>' +
      '</div>' +
      '<div class="calculator__result-item">' +
        '<span class="calculator__result-label">Накопленный эффект за 3 года</span>' +
        '<span class="calculator__result-value">' + formatCurrency(effect3) + '</span>' +
      '</div>' +
      '<div class="calculator__result-item">' +
        '<span class="calculator__result-label">Накопленный эффект за 5 лет</span>' +
        '<span class="calculator__result-value">' + formatCurrency(effect5) + '</span>' +
      '</div>' +
      '<div class="calculator__warning">' +
        'Расчёт является предварительным. Фактические показатели определяются после технического обследования, ' +
        'уточнения производительности, состава оборудования, режима эксплуатации и стоимости проекта.' +
      '</div>';
  }

  form.querySelectorAll('input').forEach(function (input) {
    input.addEventListener('input', calculate);
  });

  calculate();
})();
