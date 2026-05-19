const mongoose = require('mongoose');

// define schema
const propertySchema = new mongoose.Schema({

    uploadImg: {
        type: Array,
        required: true
    },

    propertyTitle: {
        type: String,
        required: true
    },

    bedroom: {
        type: Number,
        required: true
    },

    bathroom: {
        type: Number,
        required: true
    },

    sqft: {
        type: Number,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    discription: {
        type: String,
        required: true
    },

    phonenumber: {
        type: String,
        required: true
    },

    mail: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "pending"
    },

    listingType: {
        type: String,
        required: true,
        enum: ["sale", "rent"]
    }

},
{
    timestamps: true
});

// create model
const properties = mongoose.model("properties", propertySchema);

// export model
module.exports = properties;