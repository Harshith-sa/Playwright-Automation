# Feature: Error Validations

# Scenario: Login flow testing

# When User login to app2 with "your-email" and "your-password"

# Then verify the error message is visible

Feature: Error Validations

@Validation
Scenario Outline: Login flow testing

When User login to app2 with "<username>" and "<password>"

Then verify the error message is visible

Examples:
    | username          | password |
    | Harshi@gmail.com  | King@123 |
    | abhi@gmail.com    | Abhi@133 |