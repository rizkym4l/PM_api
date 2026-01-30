import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const protectRoute = async(req,res,next) => {
    try {
        let token = req.cookies.token;
       console.log('object :>> ', token);


    if(token){
        const decodedToken = jwt.verify(token,process.env.JWT_SECRET)
         console.log('object :>> ', decodedToken);
        
        const resp = await User.findById(decodedToken.id).select("isAdmin email");


        req.user = {
            email : resp.email,
            isAdmin : resp.isAdmin,
            userId : decodedToken.id
        }
        next();
    }else {
    return res
      .status(401)
      .json({ status: false, message: "Not authorized. Try login again. LOve" });
  }


    } catch (error) {
         console.error(error);
      return res
        .status(401)
        .json({ status: false, message: "Not authorized. Try login again.LOve" });
    }
}

const isAdminRoute = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    return res.status(401).json({
      status: false,
      message: "Not authorized as admin. Try login as admin.",
    });
  }
};

export { isAdminRoute, protectRoute };