import bcrypt from 'bcryptjs';
import userModal from '../models/userModel.js';
import  jwt from 'jsonwebtoken';
import transporter from '../config/nodemailer.js'

export const register = async (req, res) => {
    const {name,email,password} = req.body;

    if(!name || !email || !password){
        return res.json({success:false, message:'Missing Details'})
    }

    try {
        const existingUser = await userModal.findOne({email});

        if(existingUser){
            return res.json({success:false, message:"User already exists"})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = new userModal({name,email,password: hashedPassword});
        await user.save();

        const token  = jwt.sign({id: user._id},process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:  process.env.NODE_ENV === "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // sending welcome mail
        // const mailOptions = {
        //     from: process.env.SMTP_EMAIL,
        //     to: email,
        //     subject: 'Welcome to Hyangol',
        //     text: `Welcome to Hyangol Website. Your account has been created with email id: ${email} `
        // }
        const mailOptions = {
            from: process.env.SMTP_EMAIL,
            to: email,
            subject: 'Welcome to Hyangol!',
            html: `
                <div style="font-family:-apple-system,sans-serif;background:#f4f4f5;padding:24px">
                <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden">
                    <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:32px;text-align:center">
                    <h1 style="margin:0;color:#fff;font-size:22px">Welcome to Hyangol!</h1>
                    <p style="margin:6px 0 0;color:rgba(255,255,255,0.75);font-size:13px">Your account is ready to use</p>
                    </div>
                    <div style="padding:28px 32px">
                    <p style="color:#374151;font-size:14px">Hi <strong>${name}</strong>,</p>
                    <p style="color:#374151;font-size:14px">Your account has been created with <strong style="color:#4f46e5">${email}</strong>. Start exploring Hyangol today.</p>
                    <p style="color:#6b7280;font-size:12px;margin-top:20px">If you didn't create this account, please ignore this email.</p>
                    </div>
                    <div style="padding:16px 32px;text-align:center;border-top:1px solid #e5e7eb">
                    <p style="color:#9ca3af;font-size:12px;margin:0">© 2025 Hyangol. All rights reserved.</p>
                    </div>
                </div>
                </div>`
            }

        await transporter.sendMail(mailOptions);

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully"
        })


    } catch (error) {
        res.json({success: false, message: error.message})
    }
}

export const login = async (req,res) =>{
    const {email, password} = req.body;

    if(!email || !password){
        return res.json({success: false, message: 'Email and password are required'})

    }

    try {
        const user = await userModal.findOne({email});

        if(!user){
            return res.json({success: false, message: 'Invalid email'})
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.json({success: false, message: 'Invalid password'})
        }

        const token  = jwt.sign({id: user._id},process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:  process.env.NODE_ENV === "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({success: true});



    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}

export const logout = async (req,res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',

        })

        return res.json({success: true, message:"Logged Out"}) 
    } catch (error) {
        return res.json({success: false, message:error.message})
    }
}

// Send verification OTP to user
export const sendVerifyOtp = async (req,res) => {
    try {
        const {userId} = req.body;
        
        const user = await userModal.findById(userId);

        if(user.isAccountVerified){
            return res.json({success: false, message: "Account already verified"})
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;

        await user.save();

        // const mailOptions = {
        //     from: process.env.SMTP_EMAIL,
        //     to: user.email,
        //     subject: 'Account Verification OTP',
        //     text: `Your otp is ${otp}. Verify your account using this otp. `
        // };
        const mailOptions = {
            from: process.env.SMTP_EMAIL,
            to: user.email,
            subject: 'Your Hyangol verification code',
            html: `
                <div style="font-family:-apple-system,sans-serif;background:#f4f4f5;padding:24px">
                <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden">
                    <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:32px;text-align:center">
                    <h1 style="margin:0;color:#fff;font-size:22px">Verify your email</h1>
                    <p style="margin:6px 0 0;color:rgba(255,255,255,0.75);font-size:13px">One-time password inside</p>
                    </div>
                    <div style="padding:28px 32px">
                    <p style="color:#374151;font-size:14px">Use the OTP below to verify your account. Valid for <strong>24 hours</strong>.</p>
                    <div style="background:#f5f3ff;border:1.5px dashed #a78bfa;border-radius:10px;padding:20px;text-align:center;margin:20px 0">
                        <p style="font-size:36px;font-weight:700;color:#4f46e5;letter-spacing:10px;font-family:monospace;margin:0 0 10px">${otp}</p>
                        <p style="font-size:12px;color:#9ca3af;margin:0">Expires in 24 hours &nbsp;·&nbsp; Do not share this code</p>
                    </div>
                    <p style="color:#6b7280;font-size:12px">If you didn't request this, you can safely ignore this email.</p>
                    </div>
                    <div style="padding:16px 32px;text-align:center;border-top:1px solid #e5e7eb">
                    <p style="color:#9ca3af;font-size:12px;margin:0">© 2025 Hyangol. All rights reserved.</p>
                    </div>
                </div>
                </div>`
            }

        await transporter.sendMail(mailOptions);

        return res.json({success:true, message: 'Verification OTP sent on Email'})

    } catch (error) {
        res.json({success: false, message: error.message})
    }
}

export const verifyEmail = async(req,res) => {
    const {userId, otp} = req.body;
    
    if(!userId || !otp){
        return res.json({success: false, message: 'Missing details'});

    }

    try {
        const user = await userModal.findById(userId);
        
        if(!user){
            return res.json({success: false, message: 'User not found'});
        }

        if(user.verifyOtp === '' || user.verifyOtp !== otp){
            return res.json({success:false, message: 'Invalid OTP'})
        }

        if(user.verifyOtpExpireAt < Date.now()){
            return res.json({success: false, message:'OTP expired.'})
        }

        user.isAccountVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;

        await user.save();
        // return res.json({success:true, message:"Email verified successfully"})
        return res.status(200).json({ success: true, message: 'OTP verified!' })
            
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}

// check if user is Authenticated
export const isAuthenticated = async (req,res) => {
    try {
        return res.json({success: true});
    } catch (error) {
        res.json({success:false, message: error.message})
    }
}

// Send Password Reset OTP
export const sendResetOtp = async (req,res) => {
    const {email} = req.body;

    if(!email){
        return res.json({success: false, message:"Email is required"})
    }

    try {
        const user = await userModal.findOne({email});

        if(!user){
            return res.json({success: false, message:'user not found'})
        }
        
        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;

        await user.save();

        // const mailOptions = {
        //     from: process.env.SMTP_EMAIL,
        //     to: user.email,
        //     subject: 'Password Reset OTP',
        //     text: `Your otp is ${otp}. Reset your password using this otp. `
        // };
        const mailOptions = {
            from: process.env.SMTP_EMAIL,
            to: user.email,
            subject: 'Your Hyangol verification code',
            html: `
                <div style="font-family:-apple-system,sans-serif;background:#f4f4f5;padding:24px">
                <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden">
                    <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:32px;text-align:center">
                    <h1 style="margin:0;color:#fff;font-size:22px">Verify your email</h1>
                    <p style="margin:6px 0 0;color:rgba(255,255,255,0.75);font-size:13px">One-time password inside</p>
                    </div>
                    <div style="padding:28px 32px">
                    <p style="color:#374151;font-size:14px">Use the OTP below to verify your account. Valid for <strong>15 minutes</strong>.</p>
                    <div style="background:#f5f3ff;border:1.5px dashed #a78bfa;border-radius:10px;padding:20px;text-align:center;margin:20px 0">
                        <p style="font-size:36px;font-weight:700;color:#4f46e5;letter-spacing:10px;font-family:monospace;margin:0 0 10px">${otp}</p>
                        <p style="font-size:12px;color:#9ca3af;margin:0">Expires in 24 hours &nbsp;·&nbsp; Do not share this code</p>
                    </div>
                    <p style="color:#6b7280;font-size:12px">If you didn't request this, you can safely ignore this email.</p>
                    </div>
                    <div style="padding:16px 32px;text-align:center;border-top:1px solid #e5e7eb">
                    <p style="color:#9ca3af;font-size:12px;margin:0">© 2025 Hyangol. All rights reserved.</p>
                    </div>
                </div>
                </div>`
            }

        await transporter.sendMail(mailOptions);

        return res.json({success:true, message: 'Verification OTP sent on Email'})
        
    } catch (error) {
        return res.json({success:false, message: error.message})
    }


}

// Reset password
export const resetPassword = async(req, res) => {
    const {email, otp, newPassword} = req.body;

    if(!email || !otp || !newPassword){
        return res.json({success:false, message: 'Email, OTP, and newPassword are required'});

    }

    try {
        const user = await userModal.findOne({email});
        if(!user){
            return res.json({success: false, message: 'user not found'})
        }

        if(user.resetOtp === "" || user.resetOtp !== otp){
            return res.json({success:false, message:'Invalid OTP'});

        }

        if(user.resetOtpExpireAt < Date.now()){
            return res.json({success:false, message: 'OTP Expired'});
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpireAt = 0;

        await user.save();

        return res.json({success:true, message: 'Password has been reset successfully'})

    } catch (error) {
        return res.json({success:false, message:error.message})
    }
}