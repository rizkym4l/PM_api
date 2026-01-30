import express from 'express';
import { isAdminRoute,protectRoute } from '../middlewares/authMiddleware.js';
import { registerUser } from '../controllers/userController.js';
import { loginUser,activateUserProfile,deleteUserProfile,logoutUser,markNotificationRead,changeUserPassword,getTeamList,getNotificationsList,updateUserProfile } from '../controllers/userController.js';

const router = express.Router();

router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/logout',logoutUser);


router.get('/get-team',protectRoute,isAdminRoute,getTeamList);
router.get('/notifications',protectRoute,getNotificationsList);
// router.get("/get-status", protectRoute, isAdminRoute, getUserTaskStatus);

router.put("/profile", protectRoute, updateUserProfile);
router.put("/read-noti", protectRoute, markNotificationRead);
router.put("/change-password", protectRoute, changeUserPassword);
//   FOR ADMIN ONLY - ADMIN ROUTES
router
  .route("/:id")
  .put(protectRoute, isAdminRoute, activateUserProfile)
  .delete(protectRoute, isAdminRoute, deleteUserProfile);
export default router;