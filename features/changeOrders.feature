Feature: Manage Change Orders

  Background:
    Given user logs in with valid credentials
    And user navigates to manage change orders page

  Scenario: Verify manage change orders page is opened
    When user clicks the add button

  Scenario: Create a new change order
    When user clicks the add button
    And user clicks the Change Order option
