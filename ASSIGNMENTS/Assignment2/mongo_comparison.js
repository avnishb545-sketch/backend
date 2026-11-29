// Assignment 2 Part B - Task 7: MongoDB (mongosh) Equivalent Script

db.products.drop();

db.products.insertMany([
  {
    name: "Clean Code",
    category: "book",
    price: 499.00,
    attributes: { author: "Robert C. Martin", pages: 464 }
  },
  {
    name: "Designing Data-Intensive Applications",
    category: "book",
    price: 899.00,
    attributes: { author: "Martin Kleppmann", pages: 616 }
  },
  {
    name: "ThinkPad X1 Carbon",
    category: "laptop",
    price: 124999.00,
    attributes: { ram_gb: 16, cpu: "Intel Core i7", storage_gb: 512 }
  },
  {
    name: "MacBook Air M3",
    category: "laptop",
    price: 114900.00,
    attributes: { ram_gb: 8, cpu: "Apple M3", storage_gb: 256 }
  },
  {
    name: "Wireless Mouse",
    category: "accessory",
    price: 1299.00,
    attributes: { color: "Matte Black", wireless: true, dpi: 1600 }
  }
]);

// Task 3 equivalents
db.products.find(
  { "attributes.pages": { $gt: 500 } },
  { _id: 0, name: 1, "attributes.author": 1, "attributes.pages": 1 }
);

db.products.find(
  { "attributes.ram_gb": { $gte: 16 } },
  { _id: 0, name: 1, "attributes.cpu": 1, "attributes.ram_gb": 1 }
);

db.products.find(
  { "attributes.wireless": true },
  { _id: 0, name: 1, "attributes.color": 1, "attributes.dpi": 1 }
);

// Wildcard index equivalent for dynamic attributes
db.products.createIndex({ "attributes.$**": 1 });
