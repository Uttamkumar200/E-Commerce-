import React, { useState } from "react";
import {
  ShoppingCart, Search, Heart, Menu, X,
  Plus, Minus, Trash2, Star
} from "lucide-react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Premium Sneakers",
    category: "Fashion",
    price: 1999,
    oldPrice: 2999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 3,
    name: "Classic Watch",
    category: "Accessories",
    price: 1599,
    oldPrice: 2499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 4,
    name: "Stylish Backpack",
    category: "Fashion",
    price: 1299,
    oldPrice: 1999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 5,
    name: "Smart Camera",
    category: "Electronics",
    price: 4999,
    oldPrice: 5999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Accessories",
    price: 899,
    oldPrice: 1499,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id);

      if (found) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, amount) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: item.qty + amount }
          : item
      ).filter(item => item.qty > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredProducts = products.filter(product =>
    (category === "All" || product.category === category) &&
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h1 className="logo">SHOP<span>ORA.</span></h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#footer">Contact</a>
        </div>

        <div className="nav-actions">
          <button onClick={() => setShowCart(!showCart)}>
            <ShoppingCart size={23}/>
            <span className="cart-count">{cart.reduce((s,i)=>s+i.qty,0)}</span>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">NEW COLLECTION 2026</p>

          <h2>Upgrade Your <br/>
            <span>Everyday Style.</span>
          </h2>

          <p>
            Discover amazing products at amazing prices.
            Your next favourite item is waiting.
          </p>

          <a href="#products" className="shop-btn">
            Shop Now →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Shopping collection"
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories" id="categories">
        <h2>Shop By Category</h2>
        <p>Find something perfect for you.</p>

        <div className="category-list">
          {["All", "Fashion", "Electronics", "Accessories"].map(cat => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <h2>Featured Products</h2>
            <p>Our best-selling collection</p>
          </div>

          <div className="search-box">
            <Search size={19}/>
            <input
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                <img src={product.image} alt={product.name}/>

                <button
                  className="wishlist"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart
                    size={20}
                    fill={wishlist.includes(product.id) ? "red" : "none"}
                    color={wishlist.includes(product.id) ? "red" : "black"}
                  />
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="rating">
                  <Star size={15} fill="#ffb800" color="#ffb800"/>
                  {product.rating}
                </div>

                <div className="price">
                  ₹{product.price.toLocaleString("en-IN")}
                  <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                </div>

                <button
                  className="add-btn"
                  onClick={() => addToCart(product)}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty">No products found!</p>
        )}
      </section>

      {/* CART */}
      {showCart && (
        <div className="cart-overlay">
          <div className="cart-panel">
            <div className="cart-header">
              <h2>Shopping Cart</h2>
              <button onClick={() => setShowCart(false)}>
                <X/>
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty">Your cart is empty!</p>
            ) : (
              cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name}/>

                  <div className="cart-details">
                    <h4>{item.name}</h4>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>

                    <div className="quantity">
                      <button onClick={() => updateQty(item.id, -1)}>
                        <Minus size={15}/>
                      </button>

                      {item.qty}

                      <button onClick={() => updateQty(item.id, 1)}>
                        <Plus size={15}/>
                      </button>

                      <button
                        className="delete"
                        onClick={() => setCart(prev =>
                          prev.filter(i => i.id !== item.id)
                        )}
                      >
                        <Trash2 size={16}/>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}

            <div className="cart-total">
              <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
              <button
                disabled={cart.length === 0}
                onClick={() => alert("Connect a payment gateway to accept payments!")}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer id="footer">
        <h2>SHOPORA.</h2>
        <p>Your one-stop destination for online shopping.</p>
        <p>© 2026 SHOPORA. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;