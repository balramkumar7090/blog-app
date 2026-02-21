import multer from "multer";


//image uploaded logic
const storage = multer.diskStorage({
    destination:"uploads",

    filename:(req,file,cb)=>{
        return cb(null, `${Date.now()}${file.originalname}`);
    },
});

export const upload = multer({storage:storage});