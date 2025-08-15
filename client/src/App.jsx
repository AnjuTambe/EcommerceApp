import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginReg from "./components/auth/LoginReg.jsx";
import ResetPassword from "./components/auth/ResetPassword.jsx";
import SendPasswordResetEmail from "./components/auth/SendPasswordResetEmail.jsx";
import Navbar from "./components/Navbar.jsx";
import OrderHistory from "./components/auth/OrderHistory.jsx";
import UserProfile from "./components/auth/UserProfile.jsx";
import ChangePassword from "./components/auth/ChangePassword.jsx";
import { Dashboard } from "./components/auth/Dashboard.jsx";
import Cart from "./components/auth/Cart.jsx";
import ProductDetails from "./components/auth/ProductDetails.jsx";
import Checkout from "./components/auth/Checkout.jsx";


// AccountPage: shows login/registration if not logged in, else user info + order history
const AccountPage = ({ isLoggedIn, userEmail, userName, onLogin }) => {
    if (!isLoggedIn) {
        return <LoginReg onLogin={onLogin} />;
    }
    return (
        <div>
            <UserProfile userEmail={userEmail} />
            <OrderHistory userEmail={userEmail} />
        </div>
    );
};

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userEmail, setUserEmail] = useState("");
    const [userName, setUserName] = useState("");
    const [userAddress, setUserAddress] = useState("");

    useEffect(() => {
        const loggedIn = localStorage.getItem("IsLoggedIn") === "true";
        setIsLoggedIn(loggedIn);
        setUserEmail(localStorage.getItem("userEmail") || "");
        setUserName(localStorage.getItem("userName") || "");
    }, []);

    useEffect(() => {
        // Fetch user address if logged in
        if (userEmail) {
            fetch(`http://localhost:8080/api/user?email=${userEmail}`)
                .then(res => res.json())
                .then(data => {
                    setUserAddress(data.user?.address || "Mountain View, 94040");
                })
                .catch(() => setUserAddress("Mountain View, 94040"));
        } else {
            setUserAddress("Mountain View, 94040");
        }
    }, [userEmail]);

    const handleLogout = () => {
        localStorage.removeItem("IsLoggedIn");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userName");
        setIsLoggedIn(false);
        setUserEmail("");
        setUserName("");
        window.location.href = "/account";
    };

    const onLogin = (email, name) => {
        localStorage.setItem("IsLoggedIn", true);
        if (email) localStorage.setItem("userEmail", email);
        if (name) localStorage.setItem("userName", name);
        setUserEmail(email);
        setUserName(name);
        setIsLoggedIn(true);
    };

    const [cartItems , setCartItems] = useState([]);

    const addToCart = (item) => {
        setCartItems((prevItems) => {
            const existing = prevItems.find((i) => i.title === item.title);
            if (existing) {
                return prevItems.map((i) =>
                    i.title === item.title ? { ...i, quantity: i.quantity + 1 } : i
                );
            } else {
                return [...prevItems, { ...item, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (itemTitle) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.title !== itemTitle));
    };

    const updateQuantity = (itemTitle, newQty) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.title === itemTitle ? { ...item, quantity: newQty } : item
            )
        );
    };

    const clearCart = () => setCartItems([]);

    return (
        <BrowserRouter>
            <Navbar userName={userName} userAddress={userAddress} cartCount={cartItems.length} onLogout={handleLogout} />
            <Routes>
                <Route path="/" element={<LoginReg onLogin={onLogin} />} />
                <Route path="/loginreg" element={<LoginReg onLogin={onLogin} />} />
                <Route path="/send-password-reset-email" element={<SendPasswordResetEmail />} />
                <Route path="/reset-password/:resetToken" element={<ResetPassword />} />
                <Route path="/change-password" element={<ChangePassword />} />
                <Route path="/dashboard" element={<Dashboard isLoggedIn={isLoggedIn} userName={userName} userEmail={userEmail} addTocart={addToCart} />} />
                <Route path="/product/:title" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart cartItems={cartItems} userEmail={userEmail} userName={userName} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />} />
                <Route path="/checkout" element={<Checkout cartItems={cartItems} clearCart={clearCart} userEmail={userEmail} />} />
                <Route path="/orders" element={<OrderHistory userEmail={userEmail} userName={userName} />} />
                <Route path="/profile" element={<UserProfile userEmail={userEmail} />} />
                <Route path="/account" element={<LoginReg onLogin={onLogin} />} />
                {/* Catch-all route for 404 page */}
                <Route path="*" element={<h1>Error 404: Page not found!</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
