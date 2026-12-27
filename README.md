# Complaint Tracker
## Code0 usage

### 1. Reviewing the Complaint model
- **Asked:** What invalid data could still get through?
- **Code0 said:** Status was required, and direct or raw updates could skip validation.
- **I verified:** I tested a complaint with a null status. It passed, so Code0 was wrong that status was required.
- **Outcome:** I added a required rule and ran the test again. The null status was rejected.