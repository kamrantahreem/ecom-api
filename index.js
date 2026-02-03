const express = require("express");
const app = express();
const Register = require("./Register");
const Product = require("./Product");
const Bakery = require("./Bakery");
const Cart = require("./Cart");
const Order = require("./Order");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

require("./config");

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));



const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


app.post("/product", upload.single("image"), async (req, res) => {
  const product = new Product({
    title: req.body.title,
    price: req.body.price,
    category: req.body.category,
      image: `http://localhost:4500/uploads/${req.file.filename}`,
  });

  await product.save();
  res.json({ message: "Product added", product });
});

app.post("/bakery", upload.single("image"), async (req, res) => {
  const product = new Bakery({
    title: req.body.title,
    price: req.body.price,
    category: req.body.category,
      image: `http://localhost:4500/uploads/${req.file.filename}`, 
  });

  await product.save();
  res.json({ message: "Product added", product });
});
app.get("/bakery", async (req, res) => {
  const products = await Bakery.find();
  res.json(products);
});

app.get("/product", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});
// GET PRODUCT BY ID
app.get("/product/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.delete("/delete/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});


app.put("/update/:id", upload.single("image"), async (req, res) => {
  const updateData = {
    title: req.body.title,
    price: req.body.price,
    category: req.body.category,
  };

  if (req.file) {
    updateData.image = `http://localhost:4500/uploads/${req.file.filename}`;
  }

  const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
  res.json({ message: "Product updated", product });
});

app.get("/cart", async (req, res) => {
  try {
    const cart = await Cart.find().populate("productId");
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/checkout", async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const cartItems = await Cart.find().populate("productId");

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const items = cartItems.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price
    }));

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = new Order({
      items,
      totalAmount,
      customer: { name, phone, address }
    });

    await order.save();

    // clear cart after order
    await Cart.deleteMany();

    res.json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/fetch",async(req,resp)=>{ 
    let data = await Register.find() 
    resp.send(data) 
})
app.post("/add-to-cart", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // check product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // check cart
    let cartItem = await Cart.findOne({ productId });

    if (cartItem) {
      cartItem.quantity += quantity || 1;
      await cartItem.save();
      return res.json({
        message: "Cart updated",
        cartItem
      });
    }

    // new cart item
    const newItem = new Cart({
      productId,
      quantity: quantity || 1
    });

    await newItem.save();
    res.json({
      message: "Added to cart",
      newItem
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.post("/register", async (req, res) => {
  const user = new Register(req.body);
  const data = await user.save();
  res.json(data);
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Register.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });
  if (user.password !== password)
    return res.status(401).json({ message: "Wrong password" });

  res.json({
    message: "Login successful",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});


app.get("/users", async (req, res) => {
  const users = await Register.find();
  res.json(users);
});

app.listen(4500);
