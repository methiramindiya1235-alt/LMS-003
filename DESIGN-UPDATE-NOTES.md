# Smart Tuition LMS – Responsive UI Theme Update

This update adds three separate responsive theme stylesheets:

- `src/styles/customer-ui.css` – public website, landing page, login and signup.
- `src/styles/student-ui.css` – student navigation, dashboard, growth, classes, timetable, payments, materials, results and profile pages.
- `src/styles/teacher-ui.css` – teacher navigation, dashboard, classes, students, timetable, payments, reports, marks and profile pages.

All three stylesheets are imported from `src/main.jsx` after the base stylesheet. Existing page-level CSS files and React components are retained; the new styles provide a consistent visual layer and responsive overrides.

The update also carries forward the requested LMS changes:

- Removed student and teacher attendance routes and navigation links.
- Replaced the Student Dashboard Attendance Overview panel with a Student Growth preview.
- Added the `/student/growth` route and Student Growth navigation item.
- Added the missing `TeacherLayout` import and removed the duplicate teacher marks route.

## Run locally

1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Run `npm install` (do not copy the old `node_modules` folder).
4. Run `npm run dev`.

For a production check, run `npm run build`.

The supplied archive contained platform-specific/incomplete Rolldown native dependencies, so a successful production build could not be verified in the Linux inspection environment. Reinstalling dependencies on the target Windows machine is recommended.
