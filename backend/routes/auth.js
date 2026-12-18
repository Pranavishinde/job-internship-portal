// Login route
router.post("/login", async(req, res) => {
    try {
        const { username, password, role } = req.body;

        // Check missing fields
        if (!username || !password || !role)
            return res.status(400).json({ message: "All fields are required" });

        if (process.env.ADMIN_USERNAME && username.trim().toLowerCase() === process.env.ADMIN_USERNAME.trim().toLowerCase() && process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD && role === "admin") {
            const token = jwt.sign({ id: "admin", role: "admin" },
                process.env.JWT_SECRET, { expiresIn: "1h" }
            );

            return res.json({
                message: "Admin login successful!",
                user: {
                    username: "admin",
                    role: "admin",
                    email: "admin@interconnect.local",
                    token
                }
            });
        }

        // Find user by username and role
        const user = await User.findOne({ username, role });

        if (!user) {
            console.log("❌ User not found:", username, role);
            return res.status(404).json({ message: "User not found. Please check username or role." });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("❌ Password mismatch for:", username);
            return res.status(400).json({ message: "Invalid password" });
        }

        // If all good → issue token
        const token = jwt.sign({ id: user._id, role: user.role },
            process.env.JWT_SECRET, { expiresIn: "1h" }
        );

        console.log("✅ Login successful for:", username);
        res.json({
            message: "Login successful!",
            user: {
                username: user.username,
                role: user.role,
                email: user.email,
                token
            }
        });
    } catch (err) {
        console.error("🔥 Login error:", err);
        res.status(500).json({ message: "Server error. Try again later." });
    }
});
