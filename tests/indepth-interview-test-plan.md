# In-Depth Interview Page Test Plan

## Application Overview

Comprehensive and atomic test scenarios for the In-Depth Interview study creation page in the ARCS Web UI.

## Test Scenarios

### 1. In-Depth Interview Page

**Seed:** `tests/indepth-interview.seed.spec.ts`

#### 1.1. Full In-Depth Interview Page Scenarios

**File:** `tests/indepth-interview-test-plan.md`

**Steps:**
  1. -
    - expect: Verify the header shows navigation links for Create New Participant, Search Participant, Create Study, Search Study, My Studies, My Reports, Visitor Check-in, Visitor Management, Recruiter Screening, P2P Messaging, Download ARCS Studio, and How to Connect ARCS Studio.
  2. -
    - expect: Verify the header search input is visible, enabled, and has placeholder 'Search ARCS...'.
  3. -
    - expect: Verify the All Locations button is visible and clickable.
  4. -
    - expect: Verify clicking each navigation link directs to the expected page or external destination.
  5. -
    - expect: Verify the wizard step list displays Study Details, Recruitment Dates, Screening Criteria, Audience, Study Incentives, and Publish.
  6. -
    - expect: Verify the current step includes Study Details.
  7. -
    - expect: Verify step links respond and allow navigation to the corresponding step.
  8. -
    - expect: Verify the Continue to Recruitment Dates button is visible and initially disabled.
  9. -
    - expect: Verify the Internal Study Name field is visible with a required indicator.
  10. -
    - expect: Verify help text explains the internal study name is for internal use and used to search and find studies within ARCS.
  11. -
    - expect: Verify entering a valid internal name such as Customer Interview Study is accepted.
  12. -
    - expect: Verify leaving Internal Study Name empty prevents progression and triggers required validation.
  13. -
    - expect: Verify entering only whitespace in Internal Study Name is handled appropriately.
  14. -
    - expect: Verify the Internal Study Name field accepts special characters and alphanumeric text.
  15. -
    - expect: Verify very long Internal Study Name values are accepted or produce a validation message if a maximum exists.
  16. -
    - expect: Verify the Pubic Title field is visible with a required indicator.
  17. -
    - expect: Verify help text explains the Public Title is the name that will be visible to the participant.
  18. -
    - expect: Verify entering a valid public title such as Customer Experience Interview is accepted.
  19. -
    - expect: Verify leaving Public Title empty prevents progression and triggers required validation.
  20. -
    - expect: Verify entering only whitespace in Public Title is handled appropriately.
  21. -
    - expect: Verify Public Title accepts special characters and alphanumeric text.
  22. -
    - expect: Verify very long Public Title values are accepted or produce a validation message if a maximum exists.
  23. -
    - expect: Verify the Study Description textarea is visible.
  24. -
    - expect: Verify help text explains the Study Description is additional information displayed to the participant.
  25. -
    - expect: Verify entering valid multi-line description content is accepted.
  26. -
    - expect: Verify long Study Description text is accepted and not truncated unexpectedly.
  27. -
    - expect: Verify the Study Description textarea accepts HTML-like text as plain content.
  28. -
    - expect: Verify leaving Study Description empty is allowed when it is optional.
  29. -
    - expect: Verify Study Description persists after refresh if the page supports draft saving.
  30. -
    - expect: Verify the Recruitment Start Date section is visible with label and required indicator.
  31. -
    - expect: Verify the recruitment date help text is visible and accurate.
  32. -
    - expect: Verify the recruitment date input is visible, enabled, and has a default value present.
  33. -
    - expect: Verify the date/time picker can be opened using the toggle control.
  34. -
    - expect: Verify selecting a valid future recruitment start date is accepted.
  35. -
    - expect: Verify manual entry of a valid date/time value is accepted if supported.
  36. -
    - expect: Verify selecting a past recruitment date is rejected or handled correctly if restricted.
  37. -
    - expect: Verify invalid recruitment date input is handled with validation.
  38. -
    - expect: Verify the selected recruitment start date persists after refresh if expected.
  39. -
    - expect: Verify the Show In Portal toggle is visible and labeled correctly.
  40. -
    - expect: Verify Show In Portal help text is visible and accurate.
  41. -
    - expect: Verify toggling Show In Portal on changes its state.
  42. -
    - expect: Verify toggling Show In Portal off changes its state.
  43. -
    - expect: Verify the Show In Portal default state is clearly indicated.
  44. -
    - expect: Verify the Show In Portal state persists after refresh if applicable.
  45. -
    - expect: Verify the Available To Recruiters toggle is visible and labeled correctly.
  46. -
    - expect: Verify Available To Recruiters help text is visible and accurate.
  47. -
    - expect: Verify toggling Available To Recruiters on changes its state.
  48. -
    - expect: Verify toggling Available To Recruiters off changes its state.
  49. -
    - expect: Verify the Available To Recruiters state persists after refresh if applicable.
  50. -
    - expect: Verify the Time Zone field is visible with required indicator.
  51. -
    - expect: Verify default Time Zone value is Eastern Standard Time.
  52. -
    - expect: Verify the Time Zone help text is visible and accurate.
  53. -
    - expect: Verify the Time Zone control can be opened.
  54. -
    - expect: Verify selecting a different time zone updates the displayed value.
  55. -
    - expect: Verify the selected Time Zone persists after refresh if expected.
  56. -
    - expect: Verify leaving the Time Zone unchanged still allows progression if default is valid.
  57. -
    - expect: Verify the Continue to Recruitment Dates button is visible on the page.
  58. -
    - expect: Verify the Continue button remains disabled until required fields are completed.
  59. -
    - expect: Verify completing required fields enables the Continue button.
  60. -
    - expect: Verify clicking Continue advances to the next wizard step.
  61. -
    - expect: Verify multiple clicks on Continue do not create duplicate progressions or submissions.
  62. -
    - expect: Verify the Continue button remains disabled when required fields are invalid.
  63. -
    - expect: Verify XSS-like payloads entered into Internal Study Name do not execute and are displayed as text.
  64. -
    - expect: Verify HTML tag input in Public Title is treated as text, not markup.
  65. -
    - expect: Verify SQL-like input in Study Description does not cause errors or unintended behavior.
  66. -
    - expect: Verify required field validation messages appear when Internal Study Name is missing.
  67. -
    - expect: Verify required field validation messages appear when Public Title is missing.
  68. -
    - expect: Verify required field validation messages appear when Recruitment Start Date is missing.
  69. -
    - expect: Verify invalid date values do not enable progression.
  70. -
    - expect: Verify Internal Study Name handles leading whitespace consistently.
  71. -
    - expect: Verify Internal Study Name handles trailing whitespace consistently.
  72. -
    - expect: Verify Internal Study Name handles multiple adjacent whitespace characters consistently.
  73. -
    - expect: Verify Public Title handles leading whitespace consistently.
  74. -
    - expect: Verify Public Title handles trailing whitespace consistently.
  75. -
    - expect: Verify Public Title handles multiple adjacent whitespace characters consistently.
  76. -
    - expect: Verify the header search input accepts typed queries.
  77. -
    - expect: Verify submitting the header search input triggers search behavior.
  78. -
    - expect: Verify the header search input can be cleared and reused.
  79. -
    - expect: Verify the search input handles special characters if the field supports search.
  80. -
    - expect: Verify the page does not advance when any required field is invalid.
  81. -
    - expect: Verify invalid recruitment date input does not enable Continue.
  82. -
    - expect: Verify toggling availability settings does not bypass required validation.
  83. -
    - expect: Verify a very large Study Title or description is handled correctly if size limits exist.
  84. -
    - expect: Verify an empty Study Description does not block progression if optional.
  85. -
    - expect: Verify the page remains stable when All Locations is clicked repeatedly.
  86. -
    - expect: Verify header navigation links remain visible and usable after partial form entry.
  87. -
    - expect: Verify field entries persist after page refresh if draft state is supported.
  88. -
    - expect: Verify partial form data is retained when navigating between wizard steps if progress is preserved.
  89. -
    - expect: Verify Continue button state reflects current form completion after refresh.
  90. -
    - expect: Verify the page handles missing mandatory data without crashing.
  91. -
    - expect: Verify invalid selections on any wizard step do not allow progression.
  92. -
    - expect: Verify the displayed required indicators remain visible after interactions.
  93. -
    - expect: Verify the current wizard step remains highlighted after refreshing the page if persisted.
  94. -
    - expect: Verify the Time Zone control does not allow invalid timezone values.
  95. -
    - expect: Verify toggles remain accessible and focusable using keyboard navigation.
  96. -
    - expect: Verify the date/time picker toggle remains visible and functional after form edits.
  97. -
    - expect: Verify the Study Details section title and help texts are visible when the page loads.
  98. -
    - expect: Verify the Continue button text remains stable and readable when disabled.
  99. -
    - expect: Verify the page has no unexpected empty state messages in the Study Details section.
  100. -
    - expect: Verify no additional form fields appear unexpectedly in the Study Details section.
  101. -
    - expect: Verify the Study Wizard step count shows 6 steps consistently.
  102. -
    - expect: Verify the Study Description textarea is not marked as required if there is no asterisk.
  103. -
    - expect: Verify the page does not expose raw validation errors from the server in the UI.
  104. -
    - expect: Verify the Recruiter toggle help text remains visible after toggling.
