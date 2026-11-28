package com.auth_system.demo.service;

import com.auth_system.demo.entity.PasswordResetToken;
import com.auth_system.demo.entity.User;
import com.auth_system.demo.dto.ForgotPasswordRequest;
import com.auth_system.demo.dto.ResetPasswordRequest;
import com.auth_system.demo.repository.PasswordResetTokenRepository;
import com.auth_system.demo.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.time.LocalDateTime;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

@Service
public class PasswordResetService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;

    private final SecureRandom secureRandom = new SecureRandom();

    public PasswordResetService(
            UserRepository userRepository,
            PasswordResetTokenRepository tokenRepository,
            PasswordEncoder passwordEncoder
        ) {

        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private String generateToken() {
        byte[] randomBytes = new byte[32];
        secureRandom.nextBytes(randomBytes);

        return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);
    }

    private String hashToken(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hashedBytes = digest.digest(token.getBytes());

            return Base64.getEncoder()
                    .encodeToString(hashedBytes);

        } catch (Exception exception) {
            throw new IllegalStateException("Could not hash reset token", exception);
        }
    }
     @Transactional 
    public void forgotPassword(ForgotPasswordRequest request){
   User user =userRepository.findByEmail(request.getEmail()).orElse(null);
//dont reveal whether an email exist
   if(user==null){return;}

   //remove any previous reset tokens
    tokenRepository.deleteByUser_Id(user.getId());
   //generate new reset token
   String rawToken = generateToken();
   //hash the token before storing it
   String hashToken = hashToken(rawToken);
   //set expiry to 15 minutes
   LocalDateTime expiryDate = LocalDateTime.now().plusMinutes(15);

   //create  and save the reset system
   PasswordResetToken resetToken = new PasswordResetToken(hashToken, user, expiryDate);
   tokenRepository.save(resetToken);

    // Development only: print reset link
    System.out.println(
            "PASSWORD RESET LINK: http://localhost:5173/reset-password?token="
                    + rawToken
    );}

    @Transactional
    public void resetPassword(ResetPasswordRequest request){

        //hash the token recieved by the user
        String hashedToken = hashToken(request.getToken());

        //find the token in the database
        PasswordResetToken resetToken = tokenRepository
        .findByTokenHash(hashedToken)
        .orElseThrow(()-> new IllegalArgumentException("invlaid reset token"));

        //check whether the token has been used
        if(resetToken.isUsed()){
            throw new IllegalArgumentException("reset token has alredy been used");
        }
        //check whether the token has expired
        if(resetToken.getExpiryDate().isBefore(LocalDateTime.now())){
            throw new IllegalArgumentException("reset token has expired");
        }

        //associate token with the user
        User user = resetToken.getUser();

        //hash the new password using Bcrypt
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));

        //save updated password
        userRepository.save(user);

        //mark the token as used
        resetToken.setUsed(true);
        tokenRepository.save(resetToken);

        //daleting any other reset token belongint o this user
        tokenRepository.deleteByUser_Id(user.getId());
    }



}