A lightweight, interactive inventory dashboard built to manage and track robotic parts and weaponry. This project focuses on the "Data-to-View" pipeline, ensuring the UI stays synchronized with the underlying data source.

Key Features:

Dynamic Card Rendering: Automatically generates HTML elements from a JavaScript object array.

Real-time Stock Filtering: A custom filter engine that isolates "Low Stock" items (quantity < 5) without reloading the page.

Reactive Statistics: The "Total Parts" counter updates dynamically as the user toggles between views.

Visual Warning System: Context-aware styling that applies specific CSS classes to items requiring immediate attention.

Responsive Grid: Utilizes CSS Grid with auto-fill to ensure the depot looks great on all screen sizes.


Technical Breakdown:

HTML5: Semantic structure for the depot interface.

CSS3: Custom layout using Flexbox and Grid, featuring interactive hover states and inset shadows for a tactile UI feel.

JavaScript (ES6+):

forEach for iterative DOM construction.

.filter() for non-destructive state management.

DOM Event Listeners for handling user interactions.

appendChild and innerHTML for fluid UI updates.