# FIVEBIM-TABLE.
This file is used to explain in detail changes made to the Table.

## V 2.0.0
Date: December 29, 2026
* [UPDATE]
  * Removed storybook and all related dependencies
  * Removed gitlab references

## V 1.18.37
Date: December 22, 2026
* [FIX]
  * Keep expanding the tree indent on depths 6, 7 and 8

## V 1.18.36
Date: December 17, 2026
* [NEW]
  * Render an optional legend under the table from a list of labels and row color classes

## V 1.18.35
Date: December 15, 2026
* [FIX]
  * Prevent the table header from overlapping external dropdowns
* [NEW]
  * Allow to publish beta versions of the package
* [UPDATE]
  * fixHeaderToTopOfTable is now true by default

## V 1.18.34
Date: December 2, 2026
* [FIX]
  * Let the date column filter popup flip when it would overflow the viewport
  * Show the filter option list scrollbar only when the list overflows

## V 1.18.33
Date: October 14, 2026
* [FIX]
  * Bump GitHub Actions to Node 24-compatible versions to clear Node 20 deprecation warnings

## V 1.18.32
Date: Oct 9, 2026
* [UPDATE]
  * Skip rows, structure and expanded rows serialization when references match
  * Memoize visible columns and key the tab index cache by row and column counts
  * Batch frozen cells style reads and writes to avoid forced layouts

## V 1.18.31
Date: Sep 24, 2026
* [UPDATE]
  * Allow header to stick to the top of the table when scrolling
* [FIX]
  * Added InputField class to percentage editable cells, this fixes style issues

## V 1.18.30
Date: Sep 17, 2026
* [NEW]
  * `useTableInfiniteScroll` accepts `focusId` on `applySearch` and exposes `ensureFocusedItem` so a deep link can load every page through that row's batch

## V 1.18.29
Date: Aug 30, 2026
* [NEW]
  * Add optional `onReachBottom`, `hasMore`, `isLoadingMore`, and `reachBottomThresholdPx` so the same Table can opt into infinite scroll
  * Export `useTableInfiniteScroll` for cursor-based page state (`fetchPage`, `loadMore`, `applySort`, `applySearch`)
  * Document how to opt a module into infinite scroll in `docs/infinite-scroll-table.md`, including when to keep special sorts in the module instead of `cursorPagination`
* [UPDATE]
  * Request the next page only when the user scrolls near the bottom; the Table no longer auto-fetches extra pages to fill empty viewport space
  * Default `useTableInfiniteScroll` `pageSize` is 50
  * Document `fetchCursorPage` and the other `cursorPagination` helpers in `docs/infinite-scroll-table.md`

## V 1.18.28
Date: Aug 12, 2026
* [FIX]
  * Keep Decimal (and null) values when exporting CSV via `filterRowValues`, so currency/quantity columns are no longer dropped

## V 1.18.27
Date: Aug 4, 2026
* [NEW]
  * Add optional `onSortChange` prop so column header clicks can request server-side sorting; while active, row order is preserved via each row's `order_position`

## V 1.18.26
Date: Jul 29, 2026
* [FIX]
  * Remove duplicated `width` key in the `TableDatePicker` inline style and duplicated `item` key in the row `useDrag` spec, keeping the effective values in both cases
  * Coerce frozen column widths with `Number(...) || 0` in `getFrozenStickyStyles` so a non-numeric or missing `width` no longer produces a `NaN` sticky offset

## V 1.18.25
Date: Jul 22, 2026
* [FIX]
  * Remove unused `createActionQueue` utility and its tests
  * Remove `queueKey` support and restore prior Toolbar `custom_button` / `onClick` behavior

## V 1.18.24
Date: Jul 17, 2026
* [NEW]
  * Add `createActionQueue` utility and optional `queueKey` on toolbar actions to serialize rapid clicks
* [UPDATE]
  * Toolbar routes actions through the queue when `queueKey` is set; `custom_button` receives `onClick`, `loading`, and `disabled`
  * Remove logic to add code between gap in generateCode function
  * Allow paste into focused input fields in Table Component

## V 1.18.23
Date: May 22, 2026
* [FIX]
  * Fix minWidth for Input cells when hovering filled Inputss.

## V 1.18.22
Date: May 15, 2026
* [UPDATE]
  * Fix freeze column style so the dont shake when scrolling through the table

## V 1.18.21
Date: Mar 31, 2026
* [NEW]
  * Add `data-testid` on data cells (`data-cell-{rowIndex}-{colIndex}`) for automated testing
  * Add `data-testid` on toolbar actions: `table-expand-all-rows-button`, `table-expand-row-button`, `table-collapse-all-rows-button`, `table-collapse-row-button`, `table-download-button`, `table-settings-button`
  * Pass `rowIndex` into `InputField` from row rendering

## V 1.18.20
Date: Mar 30, 2026
* [TEST]
  * npm publish test with new token

## V 1.18.19
Date: Feb 12, 2026
  * [UPDATE]
    * Enhance boolean field in InputField
    * Add prop to add placeholder in textarea field in InputField

## V 1.18.18
Date: Feb 04, 2026
* [FIX]
  * Fix table styles background color for hover in certain elements

## V 1.18.17
Date: Jan 19, 2026
* [FIX]
  * Add Table-Row-Error-Dark class

## V 1.18.16
Date: Jan 14, 2026
* [FIX]
  * Fix right align for expanded value columns

## V 1.18.15
Date: Jan 13, 2026
* [UPDATE]
  * Delete addReadOnlyStyle as a prop and leave it as a default behaviour

## V 1.18.14
Date: Jan 09, 2026
* [FIX]
  * Fix text-align-center class

## V 1.18.13
Date: Dec 29, 2025
* [NEW]
  * Add text-align-right class to number columns by default

## V 1.18.12
Date: Dec 15, 2025
* [UPDATE]
  * Update the assign_reviewer_to_pull_request action to ignore users in vacations

## V 1.18.11
Date: Dec 04, 2025
* [FIX]
  * Enhance Table styles for read-only rows

## V 1.18.10
Date: Dec 02, 2025
* [FIX]
  * Add missing style class

## V 1.18.9
Date: Dec 02, 2025
* [NEW]
  * The read only style is now added to the table by default
  * For row color styles, the read only style won't be added

## V 1.18.8
Date: Nov 28, 2025
* [FIX]
  * Revert addReadOnlyStyle to default false.

## V 1.18.7
Date: Nov 25, 2025
* [FIX]
  * Fix parent row collapsing when adding a new item

## V 1.18.6
Date: Nov 24, 2025
* [UPDATE]
  * Set addReadOnlyStyle to true as default.

## V 1.18.5
Date: Nov 14, 2025
* [FIX]
  * Fix non-clickable cells showing the pointer cursor

## V 1.18.4
Date: Nov 12, 2025
* [FIX]
  * Increase the width of unfocused text and textArea InputFields when hovering over an empty cell to improve the user experience.

## V 1.18.3
Date: Nov 12, 2025
* [FIX]
  * Delete conflicting getCombinedRowClass function, revert to past assignation of customRowClass

## V 1.18.2
Date: Nov 11, 2025
* [FIX]
  * Fix an issue where adding children to a parent row caused it to expand upon refresh

## V 1.18.1
Date: Nov 07, 2025
* [FIX]
  * Change color for depth 1 item rows when non editable

## V 1.18.0
Date: Nov 06, 2025
* [UPDATE]
  * Update utils-pkg
  * Delete enhanced search logic and reference it from the utils-pkg

## V 1.17.21
Date: Oct 28, 2025
* [NEW]
  * Add read-only style support in Table component
* [UPDATE]
  * Enhance InputFieldSearch with improved search functionality 

## V 1.17.20
Date: Oct 28, 2025
* [FIX]
  * Refactor table row styles 

## V 1.17.19
Date: Oct 24, 2025
* [FIX]
  * Add clear icon in the InputFieldSearch

## V 1.17.18
Date: Oct 14, 2025
* [FIX]
  * Fix the number input not using the right background color when used in a parent row

## V 1.17.17
Date: Oct 8, 2025
* [FIX]
  * Fix the code column on the estimate table (InputField of type text) overflowing into the next cell

## V 1.17.16
Date: Oct 8, 2025
* [FIX]
  * Fix header 4 colors and add unique color variable for striped table style

## V 1.17.15
Date: Oct 3, 2025
* [FIX]
  * Fix the number-format InputField having a white background when unfocused and allowNewRowSelectionProcess == true
  * Now the font color of the header rows changes to black when they're selecte

## V 1.17.14
Date: Oct 3, 2025
* [FIX]
  * Update header 4 colors for more readable cell data

## V 1.17.13
Date: Oct 1, 2025
* [FIX]
  * Fix several issues related to the new row selection process, including styles and behaviour of the cells

## V 1.17.12
Date: Sept 10, 2025
* [FIX]
  * Fix select InputFields not using their defaultValues (if existing) on first load

## V 1.17.11
Date: Sept 08, 2025
* [FIX]
  * Fix text InputFields using an automatic width even when allowNewRowSelectionProcess is false

## V 1.17.10
Date: Sept 5, 2025
* [FIX]
  * Fix clickable area on boolean columns

## V 1.17.9
Date: Sept 5, 2025
* [FIX]
  * Revert from using an ellipsis as overflow, to wrapping the text for non-editable text cells

## V 1.17.8
Date: Sep 4, 2025
* [FIX]
  * Update padding in cell with expand column
  * Update hover color in Search component

## V 1.17.7
Date: Sep 3, 2025
* [UPDATE]
  * Prepare case 'select' in applyFilter to filter cell with array
* [FIX]
  * Fix Search component style

## V 1.17.6
Date: Aug 14, 2025
* [FIX]
  * Fix several issues caused by the new allowNewRowSelectionProcess prop when set as true
    * Bool columns are working again. Also, added a border to show the user the clickable area
    * Unfocused selects are now rendered as div elements to avoid performance issues
    * When the expand/collapse button is used, the rows are expanded or collapsed without selecting the parent row
    * When the expand/collapse button is present in the same cell as a InputField, the InputField no longer overflows into the next column
    * Non-editable cells now trigger the onRowSelect handler
    * Fix style issues
  * Fix fixRowsFromClipboard function to properly remove empty cells from pasted rows

## V 1.17.5
Date: Aug 21, 2025
* [NEW]
  * Filter ranges for numeric and percentages column types
  
## V 1.17.4
Date: Aug 21, 2025
* [FIX]
  * Fix pasted rows not being separated when a cell didn't end with a new line

## V 1.17.3
Date: Aug 20, 2025
* [FIX]
  * Remove develop action from workflows
  * Optimize workflows

## V 1.17.2
Date: Aug 19, 2025
* [FIX]
  * ScrollTo feature was missing one prop in the useeffect.
  * expandByDefault feature only work when rows were passed in the first render
  * Color warnings, remove white

## V 1.17.1
Date: Aug 12, 2025
* [UPDATE]
  * Update the styles for the InputField when allowNewRowSelectionProcess is true. Now the field aligns to the left instead of the right

## V 1.17.0
Date: Aug 11, 2025
* [UPDATE]
  * Update the row selection experience, toggling the allowNewRowSelectionProcess prop will cause the following:
    * For editable rows:
      * Clicking inside an editable cell, will allow the edition of said cell
      * Cliking outside the editable cell, will select the current row
    * For non-editable rows:
      * Clicking any cell will select the current row
* [FIX]
  * Fix frozen columns ignoring the Table-Row-Selected class background color

## V 1.16.1
Date: Aug 07, 2025
* [UPDATE]
  * Improve the copying and pasting of rows
    * Check if the copied values have the right structure and type of data
    * Allow the user to fix said values if they do not have the right type of data by using the PasteErrorModal component
* [FIX]
  * Fix the copying and pasting of rows by formatting the cells coming from excel and google sheets with the same structure

## V 1.16.0
Date: Jul 28, 2025
* [NEW]
  * Cell option in table now returns default cell value if the Cell function returns undefined or null

## V 1.15.1
Date: Jul 07, 2025
* [FIX]
  * Add extra logic to balance "cargas de trabajo" on assign reviewer to pull request workflow

## V 1.15.0
Date: Jun 25, 2025
* [NEW]
  * Allow navigation through columns using the tab key

## V 1.14.5
Date: Jul 04, 2025
* [FIX]
  * Fix the formatting of the rows before calling props.onPasteRows, allowing to paste several rows at the same time

## V 1.14.4
Date: Jul 02, 2025
* [FIX]
  * Enhance date filtering in InputForm and remove unused prop from TableDatePicker

## V 1.14.3
Date: Jul 02, 2025
* [FIX]
  * Change date disableling to column level instead of table

## V 1.14.2
Date: Jun 27, 2025
* [FIX]
  * Fix locale in date picker

## V 1.14.1
Date: Jun 19, 2025
* [FIX]
  * Adjust Table.scss styles
* [UPDATE]
  * Update react-datepicker version to the same one from the APP

## V 1.14.0
Date: Jun 19, 2025
* [NEW]
  * Add new date picker in columns with date type to filter non-Working days
* [UPDATE]
  * Change english text to spanish

## V 1.13.0
Date: Jun 10, 2025
* [NEW]
  * Add new type of filter column where you can search within the select options

## V 1.12.1
Date: Jun 5, 2025
* [FIX]
  * Fix an error when using invisible, frozen columns with custom sizes causing the following problems:
    - The frozen columns may change their stated width to take all the available space left by the invisible columns, and cover the whole horizontal space. 
    - Setting a width to these columns would not affect the rendered table as they would still take the available space left by the invisible columns

## V 1.12.0
Date: Apr 10, 2025
* [UPDATE]
  * Migrate from the local dateFormatter implementation to the one from utils-pkg

## V 1.11.4
Date: Mar 10, 2025
* [NEW]
  * Add a new light yellow color for the rows, so it can be used to highlight rows in precalificacion.

## V 1.11.3
Date: Jan 30, 2025
* [UPDATE]
  * Update the Table-Row-Warning class to include a color for disabled columns

## V 1.11.2
Date: Jan 27, 2025
* [FIX]
  * Make border visible when using non-editable style

## V 1.11.1
Date: Jan 27, 2025
* [FIX]
  * Fix non-editable style for null values

## V 1.11.0
Date: Jan 23, 2025
* [NEW]
  * Add style in scss for non editable columns
* [FIX]
  * Fix the color for custom rows when freezing

## V 1.10.2
Date: Jan 10, 2025
* [FIX]
  * Change comparison for previous props.actions on componentShouldUpdate, from JSON.stringify to isEqual

## V 1.10.1
Date: Dec 04, 2024
* [FIX]
  * Add validation when a value is empty in the case 'percentage' in formatColumn

## V 1.10.0
Date: Nov 27, 2024
* [NEW]
  * Add merge-main-to-pages.yml script for github actions

## V 1.9.4
Date: Nov 27, 2024
* [FIX]
  * Allow to delete the values for inputs of type percentage

## V 1.9.3
Date: Nov 25, 2024
* [FIX]
  * Fix sass warnings for 5BIMP due to deprecated code

## V 1.9.2
Date: Nov 05, 2024
* [FIX]
  * Fix editable option for columns when format is percentage.

## V 1.9.1
Date: Nov 05, 2024
* [FIX]
  * Fix sort in Table when columns format is currency/number

## V 1.9.0
Date: Sep 27, 2024
* [UPDATE]
  * Move applyFilter from Table.js to utils/index.js
* [NEW]
  * Add test for applyFilter

## V 1.8.0
Date: Sep 5, 2024
* [FIX]
  * Fix width issue

## V 1.7.0
Date: Aug 27, 2024
* [NEW]
  * Columns now can display buttons using the 'actions' param

## V 1.6.0
Date: Aug 13, 2024
* [NEW]
  * Add new pull request template
  * Add date filter
* [FIX]
  * Warnings with scss base file 
  * Fix checkbox alignment
  * Fix label alignment

## V 1.5.2
Date: Jul 18, 2024
* [UPDATE]
  * Add hover on certain row styles 

## V 1.5.1
Date: Jun 21, 2024
* [UPDATE]
  * Change font color on table headers

## V 1.5.0
Date: Jun 21, 2024
* [NEW]
  * Add new colors for row levels (6, 7, 8) and their hover colors 

## V 1.4.0
Date: Jun 19, 2024
* [FIX]
  * Fix freeze horizontal in table row items 
  * Fix hover in table row items with depth 1 to 5

## V 1.3.1
Date: Jun 13, 2024
* [FIX]
  * Remove duplicate options in FilterColum when type is Search 
  * Removing all options was not showing all rows

## V 1.3.0
Date: Jun 12, 2024
* [NEW]
  * InputFieldSearch, component to search in a catalog of items. 
  * Add hover style for colored rows

## V 1.2.0
Date: Apr 29, 2024
* [FIX]
  * Fix bug with style when hover a selected row. 
  * Fix bug with style when a row is deselected.

## V 1.1.6
Date: Feb 29, 2024
* [FIX]
  * Show subrows in CSV files

## V 1.1.5
Date: Feb 23, 2024
* [UPDATE]
  * Filter object values when generating CSV file

## V 1.1.4
Date: Feb 16, 2024
* [FIX]
  * Fix total row in shouldRenderCell function

## V 1.1.3
Date: Feb 16, 2024
* [UPDATE]
  * Change color on boolean cells when row is item
* [FIX]
  * Render false boolean cells

## V 1.1.2
Date: Feb 16, 2024
* [UPDATE]
  * Added format boolean icon props

## V 1.1.1
Date: Jan 29, 2024
* [UPDATE]
  * Remove Husky from repository

## V 1.1.0
Date: Jan 26, 2024
* [NEW]
  * Add property to Column to add popups in their cells

## V 1.0.2
Date: Nov 28, 2023
* [UPDATE]
  * Empty state card to manage a button action

## V 1.0.1
Date: Nov 7, 2023
* [FIX]
  * Drag n Drop in noRowsCard
  * Missing style when hovering no rows card

## V 1.0.0
Date: Oct 30, 2023
* [NEW]
  * Update package versions in package json 
  * Add filter for select type column

## V 0.2.29
Date: Sep 22, 2023
* [UPDATE]
  * Removal of svg libraries that are not used

## V 0.2.28
Date: Sep 22, 2023
* [UPDATE]
  * Update fortawesome dependencies in package json

## V 0.2.27
Date: Sep 08, 2023
* [NEW]
  * Add readme file

## V 0.2.26
Date: Sep 06, 2023
* [UPDATE]
  * Deprecated node-sass dependency replace for sass

## V 0.2.25
Date: Aug 11, 2023
* [FIX]
  * Fix paste event in table.

## V 0.2.24
Date: Jun 27, 2023
* [FIX]
  * Omit dev dependencies on pipeline.
  * Ignore scripts when installing.

## V 0.2.23
Date: Jun 26, 2023
* [FIX]
  * Testing husky pre push
  * Table now can be used with yarn link

## V 0.2.22
Date: May 24, 2023
* [UPDATE]
  * Revert onChangeDate behaviour
* [FIX]
  * Bug in freezed columns, row background color changes to transparent

## V 0.2.21
Date: May 9, 2023
* [FIX]
  * Bug in input for date. Date now changes only when the user clicks a date, not with arrows

## V 0.2.20
Date: Apr 19, 2023
* [FIX]
  * Bug when trying to sort columns, kept sorting by the table default sort method

## V 0.2.19
Date: Apr 10, 2023
* [UPDATE]
  * Removed Todo-List column
  
## V 0.2.18
Date: Mar 27, 2023
* [NEW]
  * Sort of alphanumeric code and prop
  * Select icon for table rows

## V 0.2.17
Date: Sep 21, 2022
* [UPDATE]
  * Removed moment library

## V 0.2.16
Date: Aug 25, 2022
* [UPDATE]
  * Added save of data when hitting enter for input field types

## V 0.2.15
Date: Aug 19, 2022
* [FIX]
  * Fix import declaration

## V 0.2.14
Date: Aug 19, 2022
* [NEW]
  * Drag and drop independent context
* [UPDATE]
  * Removed context library

## V 0.2.13
Date: Aug 18, 2022
* [FIX]
  * Chain validation for null objects

## V 0.2.12
Date: Jul 26, 2022
* [UPDATE]
  * Input form regex test

## V 0.2.11
Date: Jun 15, 2022
* [UPDATE]
  * Removed husky prepare script

## V 0.2.10
Date: Jun 15, 2022
* [FIX]
  * Compress text class
  * Support for compress text editable
* [UPDATE]
  * Husky hooks for pre-push and post-commit

## V 0.2.9
Date: Jun 10, 2022
* [UPDATE]
  * Table reference for sync on multiple
  * Row custom classname for column
  * EmptyStateCard validation for icon when null

## V 0.2.8
Date: Jun 10, 2022
* [NEW]
  * Compress text funcionality for table rows
  * Native datepicker
* [UPDATE]
  * React datepicker removed
* [FIX]
  * Dropzone sticky row

## V 0.2.6
Date: Jun 3, 2022
* [UPDATE]
  * Restructure of dependencies

## V 0.2.5
Date: Jun 3, 2022
* [UPDATE]
  * Removed unused dependencies

## V 0.2.4
Date: Jun 3, 2022
* [UPDATE]
  * Proptypes for table column
  * Storybook to add a freeze story

## V 0.2.3
Date: Jun 3, 2022
* [FIX]
  * Util that convert tree structure to flat array

## V 0.2.2
Date: Jun 2, 2022
* [UPDATE]
  * Restructure of dependencies
* [FIX]
  * Crashed image on compiled page

## V 0.2.1
Date: Jun 1, 2022
* [FIX]
  * Crashed image on compiled page

## V 0.2.0
Date: Jun 1, 2022
* [NEW]
  * Custom theming for storybook
* [UPDATE]
  * Removed storybook introduction

## V 0.1.8
Date: Jun 1, 2022
* [UPDATE]
  * Gitlab script update for storybook

## V 0.1.7
Date: Jun 1, 2022
* [UPDATE]
  * Gitlab script update for storybook

## V 0.1.6
Date: Jun 1, 2022
* [UPDATE]
  * Gitlab deploy for storybook

## V 0.1.5
Date: May 31, 2022
* [NEW]
  * Added gitlab pages support
* [UPDATE]
  * Removed storybook non-used pages

## V 0.1.4
Date: May 30, 2022
* [FIX]
  * Utils empty import

## V 0.1.3
Date: May 30, 2022
* [FIX]
  * Index imports and exports

## V 0.1.2
Date: May 30, 2022
* [NEW]
  * Husky implementation

## V 0.1.1
Date: May 23, 2022
* [FIX]
  * Decimal bug when adding a decimal

## V 0.1.0
Date: May 23, 2022
* [NEW]
  * Prototype stable table version
