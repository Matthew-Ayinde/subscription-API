import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Subscription Name is required"],
        trim: true,
        minlength: [3, "Subscription Name must be at least 3 characters long"],
        maxlength: [50, "Subscription Name must be at most 50 characters long"]
    },
    price: {
        type: Number,
        required: [true, "Subscription Price is required"],
        min: [0, "Price cannot be negative"]
    },
    currency: {
        type: String,
        required: [true, "Currency is required"],
        enum: ["USD", "EUR", "GBP"],
        default: "USD"
    },
    frequency: {
        type: String,
        enum: ["daily", "weekly", "monthly", "yearly"]
    },
    category: {
        type: String,
        required: [true, "Subscription Category is required"],
        enum: ["sports", "entertainment", "news", "education", "health"]
    },
    paymentMethod: {
        type: String,
        required: [true, "Payment Method is required"],
        trim: true
    },
    status: {
        type: String,
        enum: ["active", "expired", "cancelled"],
        default: "active"
    },
    startDate: {
        type: Date,
        required: [true, "Start Date is required"],
        validate: {
            validator: function(value) { return value <= new Date(); },
            message: "Start Date must be in the past"
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function(value) { return value > this.startDate; },
            message: "Renewal Date must be after Start Date"
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User ID is required"],
        index: true
    }
}, {
    timestamps: true,
});


//auto calculate renewal date based on frequency
subscriptionSchema.pre('save', function(next) {
    if(!this.renewalDate) {
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        };
        
        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
    }

    if(this.renewalDate < this.startDate) {
        this.status = "expired";
    }

    next();
});


const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;