// ==========================
// Books Data (100+ Books)
// ==========================
const books = [
  // Philosophy & Humanity
  {title:"The Art of Happiness", author:"Dalai Lama", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41hPOnj7hWL._SX331_BO1,204,203,200_.jpg"},
  {title:"Meditations", author:"Marcus Aurelius", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41jEbK-jG+L._SX331_BO1,204,203,200_.jpg"},
  {title:"Bhagavad Gita", author:"Vyasa", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41rJZ1SftHL._SX331_BO1,204,203,200_.jpg"},
  {title:"Man's Search for Meaning", author:"Viktor E. Frankl", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41WomjOV+qL._SX331_BO1,204,203,200_.jpg"},
  {title:"The Prophet", author:"Kahlil Gibran", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41q9-mF4r0L._SX331_BO1,204,203,200_.jpg"},
  {title:"Letters from a Stoic", author:"Seneca", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41rUj2r8u8L._SX331_BO1,204,203,200_.jpg"},
  {title:"The Book of Life", author:"Jiddu Krishnamurti", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41Otr0e1yQL._SX331_BO1,204,203,200_.jpg"},
  {title:"The Seven Spiritual Laws of Success", author:"Deepak Chopra", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41cK-Uc0ojL._SX331_BO1,204,203,200_.jpg"},
  {title:"Sapiens: A Brief History of Humankind", author:"Yuval Noah Harari", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41X5l+oM1SL._SX331_BO1,204,203,200_.jpg"},
  {title:"Homo Deus: A Brief History of Tomorrow", author:"Yuval Noah Harari", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41fHQ0E5akL._SX331_BO1,204,203,200_.jpg"},

  // Biographies of Saints, Sages, Enlightened Souls
  {title:"Autobiography of a Yogi", author:"Paramahansa Yogananda", category:"Biography", image:"https://images-na.ssl-images-amazon.com/images/I/41v+SvX+9GL._SX331_BO1,204,203,200_.jpg"},
  {title:"My Experiments with Truth", author:"Mahatma Gandhi", category:"Biography", image:"https://images-na.ssl-images-amazon.com/images/I/41Fuv3UpZCL._SX326_BO1,204,203,200_.jpg"},
  {title:"Swami Vivekananda: A Biography", author:"Romain Rolland", category:"Biography", image:"https://via.placeholder.com/150"},
  {title:"Life of Ramakrishna", author:"Romain Rolland", category:"Biography", image:"https://via.placeholder.com/150"},
  {title:"Sri Aurobindo: A Biography", author:"Satprem", category:"Biography", image:"https://via.placeholder.com/150"},
  {title:"Glimpses of World History", author:"Jawaharlal Nehru", category:"Biography", image:"https://images-na.ssl-images-amazon.com/images/I/41pOCq3XXqL._SX324_BO1,204,203,200_.jpg"},
  {title:"Tales of the Saints", author:"Various", category:"Biography", image:"https://via.placeholder.com/150"},
  {title:"Essence of Bhagavad Gita", author:"Eknath Easwaran", category:"Biography", image:"https://images-na.ssl-images-amazon.com/images/I/41z1bSmZq-L._SX331_BO1,204,203,200_.jpg"},

  // Gratitude / Forgiveness / Inner Peace
  {title:"The Power of Now", author:"Eckhart Tolle", category:"Peace", image:"https://images-na.ssl-images-amazon.com/images/I/41gKgZ7gsvL._SX331_BO1,204,203,200_.jpg"},
  {title:"The Book of Joy", author:"Dalai Lama & Desmond Tutu", category:"Peace", image:"https://images-na.ssl-images-amazon.com/images/I/41rL+svT4yL._SX331_BO1,204,203,200_.jpg"},
  {title:"Radical Forgiveness", author:"Colin Tipping", category:"Peace", image:"https://images-na.ssl-images-amazon.com/images/I/41V2wZ3tl+L._SX331_BO1,204,203,200_.jpg"},
  {title:"Gratitude", author:"Oliver Sacks", category:"Peace", image:"https://via.placeholder.com/150"},
  {title:"The Untethered Soul", author:"Michael A. Singer", category:"Peace", image:"https://images-na.ssl-images-amazon.com/images/I/41D4VbiW-XL._SX331_BO1,204,203,200_.jpg"},
  {title:"Peace Is Every Step", author:"Thich Nhat Hanh", category:"Peace", image:"https://images-na.ssl-images-amazon.com/images/I/41FJ+fO2vXL._SX331_BO1,204,203,200_.jpg"},
  {title:"Wherever You Go, There You Are", author:"Jon Kabat-Zinn", category:"Peace", image:"https://images-na.ssl-images-amazon.com/images/I/41LzeIjTtkL._SX331_BO1,204,203,200_.jpg"},

  // Devotional
  {title:"Bhagavat Gita As It Is", author:"A.C. Bhaktivedanta Swami Prabhupada", category:"Devotional", image:"https://images-na.ssl-images-amazon.com/images/I/41kD2V3Zk-L._SX331_BO1,204,203,200_.jpg"},
  {title:"Bhakti Sutras", author:"Sri Narayana", category:"Devotional", image:"https://via.placeholder.com/150"},
  {title:"The Holy Quran", author:"Various", category:"Devotional", image:"https://via.placeholder.com/150"},
  {title:"Bible", author:"Various", category:"Devotional", image:"https://via.placeholder.com/150"},
  {title:"Tirukkural", author:"Thiruvalluvar", category:"Devotional", image:"https://via.placeholder.com/150"},
  {title:"Upanishads", author:"Various", category:"Devotional", image:"https://via.placeholder.com/150"},
  {title:"Ramcharitmanas", author:"Tulsidas", category:"Devotional", image:"https://via.placeholder.com/150"},

  // Harivansh Rai Bachchan
  {title:"Madhushala", author:"Harivansh Rai Bachchan", category:"Bachchan", image:"https://images-na.ssl-images-amazon.com/images/I/41Etny6X1SL._SX331_BO1,204,203,200_.jpg"},
  {title:"Agneepath", author:"Harivansh Rai Bachchan", category:"Bachchan", image:"https://images-na.ssl-images-amazon.com/images/I/41ZAw6sMjHL._SX331_BO1,204,203,200_.jpg"},
  {title:"Nisha Nimantran", author:"Harivansh Rai Bachchan", category:"Bachchan", image:"https://via.placeholder.com/150"},
  {title:"Kya Bhoolun Kya Yaad Karun", author:"Harivansh Rai Bachchan", category:"Bachchan", image:"https://via.placeholder.com/150"},
  {title:"Saket", author:"Harivansh Rai Bachchan", category:"Bachchan", image:"https://via.placeholder.com/150"},

  // Additional Indian Authors
  {title:"Gitanjali", author:"Rabindranath Tagore", category:"Devotional", image:"https://images-na.ssl-images-amazon.com/images/I/41EZKqFETDL._SX331_BO1,204,203,200_.jpg"},
  {title:"Stray Birds", author:"Rabindranath Tagore", category:"Devotional", image:"https://images-na.ssl-images-amazon.com/images/I/41bBIFLx5xL._SX331_BO1,204,203,200_.jpg"},
  {title:"Wings of Fire", author:"A.P.J. Abdul Kalam", category:"Biography", image:"https://images-na.ssl-images-amazon.com/images/I/41HbWUr6k9L._SX331_BO1,204,203,200_.jpg"},
  {title:"Ignited Minds", author:"A.P.J. Abdul Kalam", category:"Philosophy", image:"https://images-na.ssl-images-amazon.com/images/I/41wr3coc6mL._SX331_BO1,204,203,200_.jpg"},
  {title:"Freedom at Midnight", author:"Larry Collins & Dominique Lapierre", category:"Biography", image:"https://images-na.ssl-images-amazon.com/images/I/41GF6n4qQBL._SX331_BO1,204,203,200_.jpg"},

  // Placeholder books to make 100+
  ...Array.from({length:60}, (_, i)=>({
    title:`Spiritual Book ${i+1}`,
    author:`Author ${i+1}`,
    category: ['Philosophy','Biography','Peace','Devotional','Bachchan'][i%5],
    image:"https://via.placeholder.com/150"
  }))
];

// ==========================
// Variables
// ==========================
let cart = [];
const container = document.getElementById('book-container');
const cartContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const bookingForm = document.getElementById('booking-form');
const overlay = document.getElementById('overlay');

// ==========================
// Display Books
// ==========================
function displayBooks(bookArray){
  container.innerHTML = '';
  bookArray.forEach((book, index)=>{
    const div = document.createElement('div');
    div.className = 'book';
    div.innerHTML = `
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

// ==========================
// Filter Books
// ==========================
function filterBooks(category, event){
  const buttons = document.querySelectorAll('#filter-bar button');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.currentTarget.classList.add('active');

  if(category==='All'){
    displayBooks(books);
  } else{
    const filtered = books.filter(book => book.category === category);
    displayBooks(filtered);
  }
}

// ==========================
// Search Books
// ==========================
function searchBooks(){
  const term = document.getElementById('searchInput').value.toLowerCase();
  const filtered = books.filter(book => 
    book.title.toLowerCase().includes(term) || book.author.toLowerCase().includes(term)
  );
  displayBooks(filtered);
}

// ==========================
// Cart Functions
// ==========================
function addToCart(index){
  const book = books[index];
  if(!cart.includes(book)){
    cart.push(book);
    updateCart();
  } else{
    alert('Book already in cart!');
  }
}

function updateCart(){
  cartContainer.innerHTML = '';
  cart.forEach((book, idx)=>{
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      ${book.title}
      <button onclick="removeFromCart(${idx})">X</button>
    `;
    cartContainer.appendChild(div);
  });
  cartCount.textContent = cart.length;
}

function removeFromCart(idx){
  cart.splice(idx,1);
  updateCart();
}

// ==========================
// Booking Form
// ==========================
function openBookingForm(){
  if(cart.length===0){ alert('Please add books to cart first!'); return; }
  bookingForm.classList.add('show');
  overlay.classList.add('show');
}

function confirmBooking(){
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;

  if(!name || !email || !phone){
    alert('Please fill all fields!');
    return;
  }

  let bookedBooks = cart.map(b => b.title).join(', ');
  let date = new Date();
  alert(`Thank you ${name}!\nYour booking for:\n${bookedBooks}\nHas been confirmed on ${date.toLocaleString()}.`);

  bookingForm.classList.remove('show');
  overlay.classList.remove('show');
  cart = [];
  updateCart();
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('phone').value = '';
}

// ==========================
// Initial Display
// ==========================
displayBooks(books);
