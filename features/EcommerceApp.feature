Feature: Ecommerce Application

Scenario: Placing order in Ecommerce Application

Given  User login to app with "harshi123@gmail.com" and "Harshi@123"
When Add product "ADIDAS ORIGINAL" to the cart
Then  verify "ADIDAS ORIGINAL" is added and displayed in the cart
When Enter valid details and place the order for "harshi123@gmail.com"
Then Verify order placed in the order history page