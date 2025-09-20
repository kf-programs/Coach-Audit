package com.coachingCompany.audit;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/*
 * API backend using Spring Boot originally made for AWS EC2. Switched to AWS Lambda in
 * backendLambda module for improved scalability and cost-effectiveness.
 */
@SpringBootApplication
public class AuditApplication {

	public static void main(String[] args) {
		SpringApplication.run(AuditApplication.class, args);
	}

}
