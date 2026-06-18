Feature: Login

  Scenario: User logs in with valid credentials
    Given user logs in with valid credentials
    Then user navigates to manage change orders page
