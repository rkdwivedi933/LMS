const multer = require("multer");



const storage = multer.diskStorage({

});



const fileFilter = (
  req,
  file,
  cb
) => {

  if (
    file.mimetype.startsWith(
      "video"
    )
  ) {

    cb(null, true);

  } else {

    cb(
      new Error(
        "Only video files allowed"
      ),
      false
    );

  }

};



const upload = multer({
  storage,
  fileFilter,
});



module.exports = upload;