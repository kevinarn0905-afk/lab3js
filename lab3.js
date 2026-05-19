// main.js

/**
 * Массив транзакций
 */
const transactions = [
  {
    transaction_id: 1,
    transaction_date: "2025-01-10",
    transaction_amount: 150,
    transaction_type: "debit",
    transaction_description: "Продукты",
    merchant_name: "Linella",
    card_type: "debit",
  },
  {
    transaction_id: 2,
    transaction_date: "2025-01-15",
    transaction_amount: 2000,
    transaction_type: "credit",
    transaction_description: "Зарплата",
    merchant_name: "IT Company",
    card_type: "credit",
  },
  {
    transaction_id: 3,
    transaction_date: "2025-02-05",
    transaction_amount: 300,
    transaction_type: "debit",
    transaction_description: "Одежда",
    merchant_name: "H&M",
    card_type: "debit",
  },
  {
    transaction_id: 4,
    transaction_date: "2025-02-20",
    transaction_amount: 100,
    transaction_type: "debit",
    transaction_description: "Кофе",
    merchant_name: "Coffee House",
    card_type: "debit",
  },
  {
    transaction_id: 5,
    transaction_date: "2025-03-01",
    transaction_amount: 500,
    transaction_type: "credit",
    transaction_description: "Фриланс",
    merchant_name: "Upwork",
    card_type: "credit",
  },
];

/**
 * Возвращает уникальные типы транзакций
 * @param {Array} transactions
 * @returns {Array}
 */
function getUniqueTransactionTypes(transactions) {
  return [...new Set(transactions.map(t => t.transaction_type))];
}

/**
 * Вычисляет сумму всех транзакций
 * @param {Array} transactions
 * @returns {number}
 */
function calculateTotalAmount(transactions) {
  return transactions.reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Вычисляет сумму транзакций по дате
 * @param {Array} transactions
 * @param {number} [year]
 * @param {number} [month]
 * @param {number} [day]
 * @returns {number}
 */
function calculateTotalAmountByDate(transactions, year, month, day) {
  return transactions
    .filter(t => {
      const date = new Date(t.transaction_date);

      const matchYear = year ? date.getFullYear() === year : true;
      const matchMonth = month ? date.getMonth() + 1 === month : true;
      const matchDay = day ? date.getDate() === day : true;

      return matchYear && matchMonth && matchDay;
    })
    .reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Возвращает транзакции по типу
 * @param {Array} transactions
 * @param {string} type
 * @returns {Array}
 */
function getTransactionByType(transactions, type) {
  return transactions.filter(t => t.transaction_type === type);
}

/**
 * Возвращает транзакции в диапазоне дат
 * @param {Array} transactions
 * @param {string} startDate
 * @param {string} endDate
 * @returns {Array}
 */
function getTransactionsInDateRange(transactions, startDate, endDate) {
  return transactions.filter(t => {
    const date = new Date(t.transaction_date);
    return date >= new Date(startDate) && date <= new Date(endDate);
  });
}

/**
 * Возвращает транзакции по магазину
 * @param {Array} transactions
 * @param {string} merchantName
 * @returns {Array}
 */
function getTransactionsByMerchant(transactions, merchantName) {
  return transactions.filter(t => t.merchant_name === merchantName);
}

/**
 * Возвращает среднюю сумму транзакций
 * @param {Array} transactions
 * @returns {number}
 */
function calculateAverageTransactionAmount(transactions) {
  if (transactions.length === 0) return 0;

  return calculateTotalAmount(transactions) / transactions.length;
}

/**
 * Возвращает транзакции по диапазону суммы
 * @param {Array} transactions
 * @param {number} minAmount
 * @param {number} maxAmount
 * @returns {Array}
 */
function getTransactionsByAmountRange(
  transactions,
  minAmount,
  maxAmount
) {
  return transactions.filter(
    t =>
      t.transaction_amount >= minAmount &&
      t.transaction_amount <= maxAmount
  );
}

/**
 * Вычисляет сумму дебетовых транзакций
 * @param {Array} transactions
 * @returns {number}
 */
function calculateTotalDebitAmount(transactions) {
  return transactions
    .filter(t => t.transaction_type === "debit")
    .reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Возвращает месяц с наибольшим количеством транзакций
 * @param {Array} transactions
 * @returns {string}
 */
function findMostTransactionsMonth(transactions) {
  const months = {};

  transactions.forEach(t => {
    const month = new Date(t.transaction_date).getMonth() + 1;
    months[month] = (months[month] || 0) + 1;
  });

  let maxMonth = null;
  let maxCount = 0;

  for (const month in months) {
    if (months[month] > maxCount) {
      maxCount = months[month];
      maxMonth = month;
    }
  }

  return maxMonth;
}

/**
 * Возвращает месяц с наибольшим количеством debit транзакций
 * @param {Array} transactions
 * @returns {string}
 */
function findMostDebitTransactionMonth(transactions) {
  const months = {};

  transactions
    .filter(t => t.transaction_type === "debit")
    .forEach(t => {
      const month = new Date(t.transaction_date).getMonth() + 1;
      months[month] = (months[month] || 0) + 1;
    });

  let maxMonth = null;
  let maxCount = 0;

  for (const month in months) {
    if (months[month] > maxCount) {
      maxCount = months[month];
      maxMonth = month;
    }
  }

  return maxMonth;
}

/**
 * Определяет каких транзакций больше
 * @param {Array} transactions
 * @returns {string}
 */
function mostTransactionTypes(transactions) {
  let debit = 0;
  let credit = 0;

  transactions.forEach(t => {
    if (t.transaction_type === "debit") debit++;
    else if (t.transaction_type === "credit") credit++;
  });

  if (debit > credit) return "debit";
  if (credit > debit) return "credit";

  return "equal";
}

/**
 * Возвращает транзакции до указанной даты
 * @param {Array} transactions
 * @param {string} date
 * @returns {Array}
 */
function getTransactionsBeforeDate(transactions, date) {
  return transactions.filter(
    t => new Date(t.transaction_date) < new Date(date)
  );
}

/**
 * Находит транзакцию по ID
 * @param {Array} transactions
 * @param {number} id
 * @returns {Object|undefined}
 */
function findTransactionById(transactions, id) {
  return transactions.find(t => t.transaction_id === id);
}

/**
 * Возвращает массив описаний транзакций
 * @param {Array} transactions
 * @returns {Array}
 */
function mapTransactionDescriptions(transactions) {
  return transactions.map(t => t.transaction_description);
}

// ---------------- ТЕСТЫ ----------------

console.log("Уникальные типы:");
console.log(getUniqueTransactionTypes(transactions));

console.log("Общая сумма:");
console.log(calculateTotalAmount(transactions));

console.log("Сумма за 2025 год:");
console.log(calculateTotalAmountByDate(transactions, 2025));

console.log("Debit транзакции:");
console.log(getTransactionByType(transactions, "debit"));

console.log("Транзакции в диапазоне дат:");
console.log(
  getTransactionsInDateRange(
    transactions,
    "2025-01-01",
    "2025-02-01"
  )
);

console.log("Транзакции магазина H&M:");
console.log(getTransactionsByMerchant(transactions, "H&M"));

console.log("Средняя сумма:");
console.log(calculateAverageTransactionAmount(transactions));

console.log("Транзакции по сумме:");
console.log(
  getTransactionsByAmountRange(transactions, 100, 500)
);

console.log("Сумма debit:");
console.log(calculateTotalDebitAmount(transactions));

console.log("Месяц с максимумом транзакций:");
console.log(findMostTransactionsMonth(transactions));

console.log("Месяц с максимумом debit:");
console.log(findMostDebitTransactionMonth(transactions));

console.log("Каких транзакций больше:");
console.log(mostTransactionTypes(transactions));

console.log("Транзакции до даты:");
console.log(
  getTransactionsBeforeDate(transactions, "2025-02-01")
);

console.log("Поиск по ID:");
console.log(findTransactionById(transactions, 3));

console.log("Описания:");
console.log(mapTransactionDescriptions(transactions));

// Проверка пустого массива
console.log("Пустой массив:");
console.log(calculateTotalAmount([]));

// Проверка массива с одной транзакцией
const oneTransaction = [transactions[0]];

console.log("Одна транзакция:");
console.log(calculateAverageTransactionAmount(oneTransaction));