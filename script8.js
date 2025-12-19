// --- 1. Base Class (Parent) ---
class Product {
    constructor(id, name, price, image, description = '') {
        this.id = id;
        this.name = name;
        this.price = price;
        this.image = image;
        this.description = description;
    }

    // Method to generate HTML structure
    render() {
        return `
            <div class="product-card" id="product-${this.id}">
                <img src="${this.image}" alt="${this.name}" loading="lazy">
                <h3>${this.name}</h3>
                <p class="price">${formatINR(this.price)}</p>
                <p class="description">${this.description}</p>
                <button onclick="addToCart('${this.name}', ${this.price})">Add to Cart</button>
            </div>
        `;
    }
}

// --- 2. Inheritance (Child Class) ---
class ElectronicProduct extends Product {
    constructor(id, name, price, image, brand, warranty, description = '') {
        super(id, name, price, image, description); // Call parent constructor
        this.brand = brand;
        this.warranty = warranty;
    }

    // Overriding the render method to include specific details
    render() {
        return `
            <div class="product-card" id="product-${this.id}">
                <img src="${this.image}" alt="${this.name}" loading="lazy">
                <h3>${this.name}</h3>
                <p class="price">${formatINR(this.price)}</p>
                <p class="description">${this.description}</p>
                <p>Brand: ${this.brand} | Warranty: ${this.warranty}</p>
                <button onclick="addToCart('${this.name}', ${this.price})">Add to Cart</button>
            </div>
        `;
    }
}

// --- 3. Instantiating Objects ---
const products = [
    new ElectronicProduct(1, "Smartphone X", 30000, "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80", "TechBrand", "2 Years", "Edge-to-edge display, fast A-series chip, and pro-grade camera."),
    new ElectronicProduct(2, "Laptop Pro", 120000, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80", "CompuWorld", "3 Years", "Lightweight professional laptop with long battery life and powerful CPU."),
        new Product(3, "Basic Headphones", 5999, "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?cs=srgb&dl=pexels-parag-deshmukh-577769.jpg&fm=jpg", "Comfortable over-ear headphones with clear sound and inline mic."),
        new ElectronicProduct(4, "Smartwatch ", 1999, "https://tse1.mm.bing.net/th/id/OIP.riCTChIJxQJn2CgpW3EFcAHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3", "WristTech", "1 Year", "Fitness-focused smartwatch with heart-rate monitoring and GPS."),
        new ElectronicProduct(5, "Bluetooth Speaker", 1299, "https://m.media-amazon.com/images/I/81wdmgabXFL._AC_.jpg", "SoundCo", "1 Year", "Portable waterproof speaker with long battery and deep bass."),
        new Product(6, "Wireless Mouse", 399, "https://i5.walmartimages.com/seo/Wireless-Gaming-Mouse-Laptop-TSV-Rechargeable-USB-2-4G-PC-5-Adjustable-DPI-7-Colors-LED-Lights-6-Silent-Buttons-Ergonomic-Optical-Computer-Desktop-Ma_8c2707d9-286f-440f-8a7f-8639ccb6e247_1.6e24c983626322e82e3fb15f4ed7e13a.jpeg", "Ergonomic wireless mouse with adjustable DPI and long battery life.") // Using base class
];

// --- 4. Render to DOM ---
const container = document.getElementById('product-container');
products.forEach(product => {
    container.innerHTML += product.render();
});

// --- 5. Theme Toggle Logic ---
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode');
});

// --- simple cart handling for the demo ---
const cart = [];
function addToCart(name, price) {
    cart.push({ name, price });
    const count = cart.length;
    alert(`${name} added to cart at ${formatINR(price)}. Items in cart: ${count}`);
    console.log('Cart:', cart.map(i => ({ name: i.name, price: formatINR(i.price) })));
}

// Helper: format number as Indian Rupee
function formatINR(amount){
    try{
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    }catch(e){
        return '₹' + amount;
    }
}