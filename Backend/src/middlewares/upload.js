import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from '../configurations/clodinaryConfig.js';
import multer from 'multer';

const storage= new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        allowed_formats:['png','jpg','jpeg'],
        folder:'products'
    }
})

const upload= multer({storage:storage});

export default upload;