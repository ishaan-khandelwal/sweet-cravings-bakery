import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem('cartItems')) || []);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity, specialInstructions) => {
        const existItem = cartItems.find((x) => x.id === product.id);
        if (existItem) {
            setCartItems(cartItems.map((x) =>
                x.id === existItem.id ? { ...existItem, quantity: existItem.quantity + quantity, specialInstructions } : x
            ));
        } else {
            setCartItems([...cartItems, { ...product, quantity, specialInstructions }]);
        }
    };

    const removeFromCart = (id) => {
        setCartItems(cartItems.filter((x) => x.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        setCartItems(cartItems.map((x) => x.id === id ? { ...x, quantity } : x));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
