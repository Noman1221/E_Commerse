import Cart from "../model/cart.model.js"; // ✅ include .js extension

export const cartCreate = async (req, res) => {
    const userId = req.user._id;
    const { productId, quantity, price } = req.body;

    if (!productId || !quantity || !price) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        // ✅ Use the correct model name
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            // Create new cart if not exists
            cart = new Cart({
                userId,
                items: [{ productId, quantity, price }],
                totalPrice: quantity * price,
            });
        } else {
            // If cart exists, check if product already in items
            const existingItem = cart.items.find(
                (item) => item.productId.toString() === productId
            );

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.items.push({ productId, quantity, price });
            }

            // Recalculate total price
            cart.totalPrice = cart.items.reduce(
                (sum, item) => sum + item.quantity * item.price,
                0
            );
        }

        await cart.save(); // ✅ save changes to DB

        return res.status(201).json({
            message: "Cart updated successfully",
            cart,
        });
    } catch (error) {
        console.error("Error creating/updating cart:", error);
        return res.status(500).json({
            message: "Server Error",
            error: error.message,
        });
    }
};
