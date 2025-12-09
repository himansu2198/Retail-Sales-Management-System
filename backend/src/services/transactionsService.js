// backend/src/services/transactionsService.js

// --- Helper: normalize a single CSV row into a clean JS object ---
function normalizeRow(row) {
  // Parse numeric fields safely
  const quantity = Number(row["Quantity"] || 0);
  const pricePerUnit = Number(row["Price per Unit"] || 0);
  const discountPercentage = Number(row["Discount Percentage"] || 0);
  const totalAmount = Number(row["Total Amount"] || 0);
  const finalAmount = Number(row["Final Amount"] || 0);
  const age = Number(row["Age"] || 0);

  // Normalize payment method key (for filtering)
  const paymentMethodRaw = row["Payment Method"] || "";
  const paymentMethodKey = paymentMethodRaw.toLowerCase().replace(/\s+/g, "_");

  const customerRegion = row["Customer Region"] || "";
  const gender = row["Gender"] || "";
  const productCategory = row["Product Category"] || "";
  const tagsRaw = row["Tags"] || "";

  // Normalize tags into an array of lowercase tokens
  const tagsList = tagsRaw
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);

  const normalized = {
    // Core IDs
    transactionId: row["Transaction ID"],
    date: row["Date"],

    // Customer fields
    customerId: row["Customer ID"],
    customerName: row["Customer Name"],
    phoneNumber: row["Phone Number"],
    gender,
    age,
    customerRegion,
    customerType: row["Customer Type"],

    // Product fields
    productId: row["Product ID"],
    productName: row["Product Name"],
    brand: row["Brand"],
    productCategory,
    tags: tagsRaw,
    tagsList,

    // Sales fields
    quantity,
    pricePerUnit,
    discountPercentage,
    totalAmount,
    finalAmount,

    // Operational fields
    paymentMethod: paymentMethodRaw,
    paymentMethodKey,
    orderStatus: row["Order Status"],
    deliveryType: row["Delivery Type"],
    storeId: row["Store ID"],
    storeLocation: row["Store Location"],
    salespersonId: row["Salesperson ID"],
    employeeName: row["Employee Name"],
  };

  // Aliases some older frontend code might rely on
  normalized.region = customerRegion;
  normalized.category = productCategory;

  return normalized;
}

// --- Filtering helpers ---

function matchesSearch(item, search) {
  if (!search) return true;
  const q = search.toLowerCase();

  return (
    (item.customerName && item.customerName.toLowerCase().includes(q)) ||
    (item.phoneNumber && item.phoneNumber.toLowerCase().includes(q)) ||
    (item.productName && item.productName.toLowerCase().includes(q))
  );
}

function matchesRegions(item, regions) {
  if (!regions || regions.length === 0) return true;
  const region = (item.customerRegion || "").toLowerCase();
  return regions.some((r) => r.toLowerCase() === region);
}

function matchesGenders(item, genders) {
  if (!genders || genders.length === 0) return true;
  const g = (item.gender || "").toLowerCase();
  return genders.some((val) => val.toLowerCase() === g);
}

function matchesPayments(item, paymentMethods) {
  if (!paymentMethods || paymentMethods.length === 0) return true;
  const key = item.paymentMethodKey || "";
  return paymentMethods.some((p) => p === key);
}

function matchesAgeRange(item, minAge, maxAge) {
  if (!minAge && !maxAge) return true;
  const age = Number(item.age || 0);

  if (minAge && !Number.isNaN(Number(minAge)) && age < Number(minAge)) {
    return false;
  }
  if (maxAge && !Number.isNaN(Number(maxAge)) && age > Number(maxAge)) {
    return false;
  }
  return true;
}

function matchesProductCategories(item, categories) {
  if (!categories || categories.length === 0) return true;
  const cat = (item.productCategory || "").toLowerCase();
  return categories.some((c) => c.toLowerCase() === cat);
}

function matchesTags(item, tags) {
  if (!tags || tags.length === 0) return true;
  if (!item.tagsList || item.tagsList.length === 0) return false;

  // tags are expected already in lowercase from the frontend
  return tags.some((t) => item.tagsList.includes(t.toLowerCase()));
}

function matchesDateRange(item, minDate, maxDate) {
  if (!minDate && !maxDate) return true;

  const itemDate = new Date(item.date);
  if (Number.isNaN(itemDate.getTime())) return true; // if bad data, don't filter it out

  if (minDate) {
    const dMin = new Date(minDate);
    if (!Number.isNaN(dMin.getTime()) && itemDate < dMin) return false;
  }

  if (maxDate) {
    const dMax = new Date(maxDate);
    if (!Number.isNaN(dMax.getTime()) && itemDate > dMax) return false;
  }

  return true;
}

// --- Sorting helper ---

function sortData(data, sortBy, sortOrder) {
  const order = sortOrder === "asc" ? 1 : -1;

  return [...data].sort((a, b) => {
    if (sortBy === "date") {
      const da = new Date(a.date);
      const db = new Date(b.date);
      return (da - db) * order;
    }

    if (sortBy === "quantity") {
      return (a.quantity - b.quantity) * order;
    }

    if (sortBy === "customerName") {
      return (a.customerName || "").localeCompare(b.customerName || "") * order;
    }

    if (sortBy === "finalAmount" || sortBy === "amount") {
      return (a.finalAmount - b.finalAmount) * order;
    }

    return 0;
  });
}

// --- Main service function ---

export function getTransactions(
  rawData,
  {
    page = 1,
    pageSize = 10,
    search,
    regions = [],
    genders = [],
    paymentMethods = [],
    categories = [],
    tags = [],
    minAge,
    maxAge,
    minDate,
    maxDate,
    sortBy = "date",
    sortOrder = "desc",
  } = {}
) {
  // 1. Normalize all rows
  const normalized = rawData.map(normalizeRow);

  // 2. Apply filters
  const filtered = normalized.filter((item) => {
    return (
      matchesSearch(item, search) &&
      matchesRegions(item, regions) &&
      matchesGenders(item, genders) &&
      matchesPayments(item, paymentMethods) &&
      matchesAgeRange(item, minAge, maxAge) &&
      matchesProductCategories(item, categories) &&
      matchesTags(item, tags) &&
      matchesDateRange(item, minDate, maxDate)
    );
  });

  // 3. Sort
  const sorted = sortData(filtered, sortBy, sortOrder);

  // 4. Pagination
  const pageNum = Math.max(1, Number(page) || 1);
  const sizeNum = Math.max(1, Number(pageSize) || 10);
  const start = (pageNum - 1) * sizeNum;
  const end = start + sizeNum;
  const paginated = sorted.slice(start, end);

  // 5. Return result
  return {
    total: filtered.length,
    page: pageNum,
    pageSize: sizeNum,
    data: paginated,
  };
}



