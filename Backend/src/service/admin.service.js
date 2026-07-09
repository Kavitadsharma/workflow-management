const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Admin = require('../model/admin');
const AppError = require('../utils/app-error');
const { gEnv } = require('../utils/env');

class AdminService {
  constructor() {
    this.model = Admin;
  }
 
  async  login(email, password) {
    const admin= await this.model.findOne({email});
    
    
    if (!admin) {
      throw new AppError('Invalid user. Please try again.', 401);
    }
   
    const isMatch =  await bcrypt.compare(password, admin.password)
 // console.log(admin.password)
    
    if (!isMatch) {
      throw new AppError('Invalid user. Please try again.', 401);
    }
  
    const payload = { adminId: admin._id };
    const secretKey = gEnv('ADMIN_JWT_SECRET');
    const options = { expiresIn: '7d' };
    const token = jwt.sign(payload, secretKey, options);
  
    return { data:token, admin };
  }
}

module.exports = new AdminService()