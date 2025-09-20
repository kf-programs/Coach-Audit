package com.coachingCompany.audit.model;

public record AuditSubmissionRequest(String email, boolean agreedToTerms, DayData[] auditData) {}
