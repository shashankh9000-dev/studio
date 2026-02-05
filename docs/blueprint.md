# **App Name**: FestManagerPro

## Core Features:

- Authentication and Authorization: Secure login page that accepts email input for authentication, with admin-level access granted to specified email addresses, awantisrujana@gmail.com and siddharthaawanti9@gmail.com. Restricts all 'Create', 'Update', and 'Delete' functions to admins.
- College Branding: Allows admins to upload the college logo (top left), edit the college name in the header section ('Welcome to [College Name]'), and upload a large fest logo in the center of the main page.
- Event Name Display: Displays the event name with an attractive, live-animating font that is editable by the admin.
- Background Customization: Allows the admin to select and upload a background image, with options to slightly blur the image for better text readability.
- Team Information Table: Presents team information in a colorful, editable table format, including team name, captain, vice-captain, and team logo (uploaded by admin).
- Points Table Management: Admin can manage a points table for each team, with team names in rows and games in columns. The game names and points are editable.
- Dynamic Ranking Table: Generates a dynamic ranking table based on the points table data, displaying the ranking of each team. It consists of all point information in a well-organized table format that automatically updates.
- Event Scheduling: Admin can add event information (date, time, description) to the schedule.  Option to delete events. Events on the same day are displayed separately. The system makes sure to automatically rearrange events when an event is edited, moved to another day, or removed; in deciding how to arrange the data, the system acts as a tool to give maximum readability.
- Footer Information: Editable footer section for 'About Us', Instagram handle, and 'Contact Us' information.
- Realtime Updates: All the changes made by the admin should be visible to other viewers directly using Firestore.

## Style Guidelines:

- Primary color: Vibrant purple (#9400D3) to convey festivity and energy.
- Background color: Light lavender (#E6E6FA), providing a soft, unobtrusive backdrop to ensure content stands out while remaining within the analogous purple family.
- Accent color: Deep violet (#4B0082), used for highlighting key interactive elements such as call-to-action buttons and important notifications, providing clear visual cues for users.
- Headline font: 'Poppins', sans-serif, to display fest headings and main content titles.
- Body font: 'PT Sans', sans-serif, complementing Poppins for a clear and engaging reading experience.
- Use vibrant and custom-designed icons for events, teams, and other categories.
- Responsive design with a clear grid system for easy navigation and content arrangement.
- Subtle animations and transitions to provide feedback on user interactions.