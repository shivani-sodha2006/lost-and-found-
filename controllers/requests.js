const Item = require("../model/base");

async function handlePostRequests(req, res) {
  try {
    const body = req.body;
    await Item.create({
      itemName: body.itemName,
      description: body.description,
      location: body.location,
      status: body.status.trim(),
      contactInfo: body.contactInfo,
      postedBy: req.user._id,
      createdAt: body.createdAt,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
  
   return res.redirect("/");

}


module.exports = { handlePostRequests, }