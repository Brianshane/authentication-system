package com.auth_system.demo.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.auth_system.demo.dto.ForgotPasswordRequest;
import com.auth_system.demo.dto.ResetPasswordRequest;
import com.auth_system.demo.service.PasswordResetService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;


@RestController 
@RequestMapping ("/api/auth")
public class PasswordResetController {
    private final PasswordResetService passwordResetService;

    public PasswordResetController(PasswordResetService passwordResetService){
        this.passwordResetService = passwordResetService;
    }

    //requesting password reset
    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String ,String>> forgotPaasword(
        @Valid @RequestBody ForgotPasswordRequest request){
            passwordResetService.forgotPassword(request);

            return ResponseEntity.ok(Map.of("message","reset link has been genrated"));
        }

        //resetPassword
        @PostMapping("/reset-password")
        public ResponseEntity<Map<String,String>> resetPassword( @Valid @RequestBody ResetPasswordRequest request) {
           passwordResetService.resetPassword(request);
            return ResponseEntity.ok(Map.of("message","your password has been reset successfully"));

}
}