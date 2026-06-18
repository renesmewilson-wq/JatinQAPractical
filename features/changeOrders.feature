Feature: Manage Change Orders

  Background:
    Given user logs in with valid credentials
    And user navigates to manage change orders page

  Scenario: Verify manage change orders page is opened
    When user clicks the add button
    And user clicks the Change Order option
    And user selects a project
    And user enters subject
    And user clicks the Create Change Order button

  Scenario: Click on first record in the grid
    When user waits for grid to load and clicks the first record
    And user clicks on Notes tab
    And user clicks the add Note button
    And user enters note title and description
    And user clicks the Save button
