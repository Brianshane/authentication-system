package com.auth_system.demo.service;

import com.auth_system.demo.entity.PasswordResetToken;
import com.auth_system.demo.entity.User;
import com.auth_system.demo.dto.ForgotPasswordRequest;
import com.auth_system.demo.repository.PasswordResetTokenRepository;
import com.auth_system.demo.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

@Service
public class PasswordResetService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;

    private final SecureRandom secureRandom = new SecureRandom();

    public PasswordResetService(
            UserRepository userRepository,
            PasswordResetTokenRepository tokenRepository) {

        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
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
    );
    }



}