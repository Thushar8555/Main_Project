const properties = require('../Model/propertyModel')




// ADD PROPERTY
exports.addPropertyController = async (req, res) => {

    const {
        listingType,
        propertyTitle,
        bedroom,
        bathroom,
        sqft,
        price,
        location,
        discription,
        phonenumber
    } = req.body;

    try {

        const formattedPrice = Number(price.toString().replace(/,/g, ""));

        // logged user email from JWT
        const userMail = req.payload;

        const existingProperty = await properties.findOne({
            propertyTitle,
            mail: userMail
        });

        if (existingProperty) {
            return res.status(409).json("You already uploaded property with same title");
        }

        const newProperty = await properties.create({

            listingType,
            propertyTitle,
            bedroom,
            bathroom,
            sqft,
            price: formattedPrice,
            location,
            discription,
            phonenumber,

            // IMPORTANT
            mail: userMail,

            // IMPORTANT
            status: "pending",

            uploadImg: req.files
                ? req.files.map(item => item.filename)
                : []

        });

        res.status(200).json(newProperty);

    } catch (error) {

        console.log(error);
        res.status(500).json(error);

    }
};




// HOME PROPERTY
exports.getHomePropertyController = async (req, res) => {

    try {

        // disable cache
        res.set('Cache-Control', 'no-store');

        const homeProperty = await properties.find({
            status: "approved"
        })
        .sort({ updatedAt: -1, createdAt: -1, _id: -1 })
        .limit(4);

        res.status(200).json(homeProperty);

    } catch (error) {

        console.log(error);

        res.status(500).json(error);

    }

}




// GET ALL APPROVED PROPERTY
exports.getAllUserPropertyController = async (req, res) => {

    try {

        // logged user email
        const loginUserMail = req.payload;

        // get approved properties except own property
        const allProperty = await properties.find({

            status: "approved",

            mail: { $ne: loginUserMail }

        }).sort({ _id: -1 });

        res.status(200).json(allProperty);

    } catch (error) {

        res.status(500).json(error);

    }
};




// GET SINGLE PROPERTY
exports.getAProperty = async (req, res) => {

    const { id } = req.params;

    try {

        const property = await properties.findById(id);

        if (property) {
            res.status(200).json(property);
        } else {
            res.status(404).json("Property not found");
        }

    } catch (err) {

        res.status(500).json(err);

    }
};




// MY PROPERTIES
exports.getMyPropertiesController = async (req, res) => {

    try {

        const loginUserMail = req.payload;

        const myProperties = await properties.find({
            mail: loginUserMail
        }).sort({ _id: -1 });

        res.status(200).json(myProperties);

    } catch (error) {

        res.status(500).json(error);

    }
};




// DELETE PROPERTY
exports.deletePropertyController = async (req, res) => {

    const { id } = req.params;

    const userMail = req.payload;

    try {

        const deletedProperty = await properties.findOneAndDelete({
            _id: id,
            mail: userMail
        });

        if (deletedProperty) {

            res.status(200).json({
                message: "Property deleted successfully"
            });

        } else {

            res.status(404).json("Property not found");

        }

    } catch (error) {

        res.status(500).json(error);

    }
};




// EDIT PROPERTY
exports.editPropertyController = async (req, res) => {

    const { id } = req.params;

    const userMail = req.payload;

    try {

        const updateData = { ...req.body };

        if (req.files && req.files.length > 0) {

            updateData.uploadImg = req.files.map(
                file => file.filename
            );

        }

        const updatedProperty = await properties.findOneAndUpdate(

            { _id: id, mail: userMail },

            { $set: updateData },

            { new: true }

        );

        if (updatedProperty) {

            res.status(200).json(updatedProperty);

        } else {

            res.status(404).json("Property not found");

        }

    } catch (error) {

        res.status(500).json(error);

    }
};




// ADMIN UPDATE STATUS
exports.updatePropertyStatusController = async (req, res) => {

    const { id } = req.params;
    const { status } = req.body;

    try {

        const updatedProperty = await properties.findByIdAndUpdate(

            id,

            {
                status,
                updatedAt: new Date()
            },

            {
                new: true
            }

        );

        res.status(200).json(updatedProperty);

    } catch (error) {

        console.log(error);

        res.status(500).json(error);

    }

};




// GET PENDING
exports.getPendingPropertiesController = async (req, res) => {

    try {

        const pending = await properties.find({
            status: "pending"
        }).sort({ _id: -1 });

        res.status(200).json(pending);

    } catch (error) {

        res.status(500).json(error);

    }
};




// GET APPROVED
exports.getApprovedPropertiesController = async (req, res) => {

    try {

        const approvedProperties = await properties.find({
            status: "approved"
        }).sort({ _id: -1 });

        res.status(200).json(approvedProperties);

    } catch (error) {

        res.status(500).json(error);

    }
};




// ADMIN DELETE
exports.adminDeletePropertyController = async (req, res) => {

    const { id } = req.params;

    try {

        const deletedProperty = await properties.findByIdAndDelete(id);

        res.status(200).json(deletedProperty);

    } catch (error) {

        res.status(500).json(error);

    }
};