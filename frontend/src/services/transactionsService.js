// backend/src/services/transactionsService.js


function normalizeRow(row) {
 

  const quantity = Number(row["Quantity"] || 0);
  const pricePerUnit = Number(row["Price per Unit"] || 0);
  const discountPercentage = Number(row["Discount Percentage"] || 0);
  const totalAmount = Number(row["Total Amount"] || 0);
  const finalAmount = Number(row["Final Amount"] || 0);
  const age = Number(row["Age"] || 0);

  const paymentMethodRaw = row["Payment Method"] || "";
  const paymentMethodKey = paymentMethodRaw.toLowerCase().replace(/\s+/g, "_"); 
  

  const customerRegion = row["Customer Region"] || "";
  const gender = row["Gender"] || "";

  const normalized = {
    
    transactionId: row["Transaction ID"],
    date: row["Date"],

    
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
    productCategory: row["Product Category"],
    tags: row["Tags"],

    
    quantity,
    pricePerUnit,
    discountPercentage,
    totalAmount,
    finalAmount,

    // Operational fields
    paymentMethod: paymentMethodRaw,
    paymentMethodKey, // normalized for filtering (credit_card / upi / cash / etc.)
    orderStatus: row["Order Status"],
    deliveryType: row["Delivery Type"],
    storeId: row["Store ID"],
    storeLocation: row["Store Location"],
    salespersonId: row["Salesperson ID"],
    employeeName: row["Employee Name"],
  };

  
  normalized.region = customerRegion;
  normalized.category = normalized.productCategory;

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

    // default: no sorting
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
    sortBy = "date",
    sortOrder = "desc",
  } = {}
) {
  // 1. Normalize all rows (map CSV headers -> clean keys, parse numbers)
  const normalized = rawData.map(normalizeRow);

  // 2. Apply filters
  const filtered = normalized.filter((item) => {
    return (
      matchesSearch(item, search) &&
      matchesRegions(item, regions) &&
      matchesGenders(item, genders) &&
      matchesPayments(item, paymentMethods)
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
