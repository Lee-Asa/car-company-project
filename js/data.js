// Mock inventory. Replace images with your own files in /images if you like.
const vehicles = [
  { id: 1,  year: 2024, make: "Toyota", model: "RAV4",      condition: "New",       body: "SUV",   price: 32500, mileage: 12,    transmission: "Automatic", drivetrain: "AWD", image: "" },
  { id: 2,  year: 2021, make: "Toyota", model: "Camry",     condition: "Used",      body: "Sedan", price: 22900, mileage: 38500, transmission: "Automatic", drivetrain: "FWD", image: "" },
  { id: 3,  year: 2023, make: "Toyota", model: "Tacoma",    condition: "Certified", body: "Truck", price: 37800, mileage: 14200, transmission: "Automatic", drivetrain: "4WD", image: "" },
  { id: 4,  year: 2024, make: "Ford",   model: "F-150",     condition: "New",       body: "Truck", price: 46900, mileage: 8,     transmission: "Automatic", drivetrain: "4WD", image: "" },
  { id: 5,  year: 2020, make: "Ford",   model: "Escape",    condition: "Used",      body: "SUV",   price: 19800, mileage: 52000, transmission: "Automatic", drivetrain: "FWD", image: "" },
  { id: 6,  year: 2023, make: "Ford",   model: "Mustang Mach-E", condition: "Certified", body: "EV", price: 41200, mileage: 16800, transmission: "Automatic", drivetrain: "AWD", image: "" },
  { id: 7,  year: 2022, make: "Honda",  model: "Civic",     condition: "Used",      body: "Sedan", price: 21400, mileage: 27600, transmission: "Manual",    drivetrain: "FWD", image: "" },
  { id: 8,  year: 2024, make: "Honda",  model: "CR-V",      condition: "New",       body: "SUV",   price: 34100, mileage: 15,    transmission: "Automatic", drivetrain: "AWD", image: "" },
  { id: 9,  year: 2023, make: "Tesla",  model: "Model 3",   condition: "Used",      body: "EV",    price: 31900, mileage: 21000, transmission: "Automatic", drivetrain: "RWD", image: "" },
  { id: 10, year: 2024, make: "Tesla",  model: "Model Y",   condition: "New",       body: "EV",    price: 47900, mileage: 5,     transmission: "Automatic", drivetrain: "AWD", image: "" },
  { id: 11, year: 2019, make: "Chevrolet", model: "Silverado", condition: "Used",   body: "Truck", price: 28700, mileage: 64300, transmission: "Automatic", drivetrain: "4WD", image: "" },
  { id: 12, year: 2022, make: "Chevrolet", model: "Malibu", condition: "Used",      body: "Sedan", price: 17900, mileage: 41000, transmission: "Automatic", drivetrain: "FWD", image: "" }
];

// Estimated monthly payment: 72 months, 6.9% APR, 10% down.
function estimatePayment(price) {
  const loan = price * 0.9;
  const r = 0.069 / 12;
  const n = 72;
  return Math.round(loan * r / (1 - Math.pow(1 + r, -n)));
}

// Build { Toyota: ["RAV4","Camry",...], ... } for the Make -> Model dropdowns
const modelsByMake = {};
vehicles.forEach(v => {
  if (!modelsByMake[v.make]) modelsByMake[v.make] = [];
  if (!modelsByMake[v.make].includes(v.model)) modelsByMake[v.make].push(v.model);
});