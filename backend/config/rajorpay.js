const Rajorpay = require('razorpay');
require('dotenv').config();

// Validate Razorpay credentials
const razorpayKey = process.env.RAZORPAY_KEY;
const razorpaySecret = process.env.RAZORPAY_SECRET;

if (!razorpayKey || !razorpaySecret) {
    console.error("❌ Razorpay credentials missing!");
    console.error("   Required environment variables:");
    if (!razorpayKey) console.error("   - RAZORPAY_KEY is missing");
    if (!razorpaySecret) console.error("   - RAZORPAY_SECRET is missing");
    console.error("   Payment functionality will not work until credentials are configured.");
} else {
    console.log("✅ Razorpay configured");
    console.log("   Key ID:", razorpayKey ? `${razorpayKey.substring(0, 8)}...${razorpayKey.substring(razorpayKey.length - 4)}` : "Missing");
}

exports.instance = new Rajorpay({
    key_id: razorpayKey,
    key_secret: razorpaySecret
})