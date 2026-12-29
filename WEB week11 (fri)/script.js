
// Week 11_2 - React Components & Props

const products = [
  {
    name: "Wireless Earbuds",
    price: "₩89,000",
    rating: "⭐ 4.5 / 5",
    inStock: true
  },
  {
    name: "Travel Speaker",
    price: "₩65,000",
    rating: "⭐ 4.2 / 5",
    inStock: false
  }
];

const courses = [
  { name: "Web Programming", type: "Required", credits: 3 },
  { name: "Database Systems", type: "Required", credits: 3 },
  { name: "Mobile App Development", type: "Elective", credits: 2 }
];

// Reusable product card
function createProductCard(product) {
  return `
    <div class="card">
      <h3>${product.name}</h3>
      <p class="price">${product.price}</p>
      <p>${product.rating}</p>
      <span class="badge ${product.inStock ? "in" : "out"}">
        ${product.inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  `;
}

// Reusable course card
function createCourseCard(course) {
  return `
    <div class="card">
      <h3>${course.name}</h3>
      <span class="badge">${course.type}</span>
      <span class="badge">${course.credits} Credits</span>
    </div>
  `;
}

// Render content when the page loads
document.addEventListener("DOMContentLoaded", () => {
  const productContainer = document.getElementById("products");
  const courseContainer = document.getElementById("courses");

  if (productContainer) {
    productContainer.innerHTML = products.map(createProductCard).join("");
  }

  if (courseContainer) {
    courseContainer.innerHTML = courses.map(createCourseCard).join("");
  }

  console.log("Week 11_2 coursework loaded successfully!");
});
