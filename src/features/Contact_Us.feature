Feature: WeddriverUniversity.com - Contact Us page

    Scenario: Contact Us Page with random Data - Submit Button
        Given User is in the WeddriverUniversity.com homepage
        When User navigate to the Contact Us page
        Then User enter the random First Name
        Then User enter the random Last Name
        Then User enter the random Email Address
        Then User enter the random Comments
        Then User click on Submit Button
        Then User verify the text message: "Thank You for your Message55!"
        Then User click on Back to Homepage

@only
    Scenario: Contact Us Page - Submit Button
        Given User is in the WeddriverUniversity.com homepage
        When User navigate to the Contact Us page
        Then  User enter the First Name
        Then User enter the Last Name
        Then User enter the Email Address
        Then User enter the Comments
        Then User click on Submit Button
        Then User verify the text message: "Thank You for your Message!"
        Then User click on Back to Homepage


    Scenario: Contact Us Page - Reset Button
        Given User is in the WeddriverUniversity.com homepage
        When User navigate to the Contact Us page
        Then  User enter the First Name
        Then User enter the Last Name
        Then User enter the Email Address
        Then User enter the Comments
        Then User click on Reset Button
        Then User to verify if all the fields are cleared