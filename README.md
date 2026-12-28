# Complaint Tracker
## Code0 usage

### 1. Reviewing the Complaint model
- **Asked:** What invalid data could still get through?
- **Code0 said:** Status was required, and direct or raw updates could skip validation.
- **I verified:** I tested a complaint with a null status. It passed, so Code0 was wrong that status was required.
- **Outcome:** I added a required rule and ran the test again. The null status was rejected.
### 2. Reviewing the API routes
- **Asked:** Which bad requests are not handled properly?
- **Code0 said:** Titles with only spaces would be saved, and a missing status would be accepted.
- **I verified:** I sent both requests. Both were rejected, so both claims were wrong. I also tested a request with no body, which Code0 had not mentioned, and it returned a 500 error.
- **Outcome:** I changed the routes to handle an empty body. The same request now returns a clear validation message.
