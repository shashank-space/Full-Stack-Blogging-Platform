import multer from "multer";
import path from "path";
import fs from "fs";


const uploadPath = "uploads";


// Create uploads folder
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, {
    recursive: true,
  });
}



// Storage
const storage = multer.diskStorage({

  destination(req, file, cb) {

    cb(null, uploadPath);

  },


  filename(req, file, cb) {

    const fileName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1000000000) +
      path.extname(file.originalname);


    cb(null, fileName);

  },

});




// Image filter
const fileFilter = (req, file, cb) => {


  const allowed = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "image/webp",
  ];


  if (allowed.includes(file.mimetype)) {

    cb(null, true);

  } else {

    cb(
      new Error("Only image files allowed"),
      false
    );

  }


};




// multer upload
const upload = multer({

  storage,

  fileFilter,

  limits: {

    fileSize: 5 * 1024 * 1024,

  },

});


export default upload;