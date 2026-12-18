# Database Design

The backend uses MongoDB through Mongoose. Models are in `backend/models/`; MongoDB collection names follow Mongoose model naming conventions. There is no SQL schema or committed local database.

## Models and fields

| Model | Main fields | Relationships and notes |
| --- | --- | --- |
| `User` | username, email, password hash, role, last login/count, student details, company details, favorites | Student/company account data is embedded. Favorites contain post ID and type. |
| `Job` | company name/email, title, location, skills, compensation, description, status, createdAt | Company association is by email text, not a Mongoose reference. |
| `Internship` | company, title, location, skills, duration, compensation, status, createdAt | Company association is by email text. Status enum is Pending/Open/Closed. |
| `Application` | studentEmail, companyEmail, postId, postType, resume, dateApplied | Stores string IDs/emails, not declared `ref` relations. |
| `Profile` | userId, name, location, education, skills, photo, resume | `userId` references `User`. Photo/resume can be base64 or URL values. |
| `Company` | name, email, password, logo | Legacy collection; password field is not guaranteed hashed. |
| `Chat` | sessionId, userMessage, botReply, source | Session ID is indexed; not linked to a user account. |
| `Post` | companyEmail, postType, title, location, skills, deadline, compensation, description, logo | Defined schema, not used by the current main flow. |

## Relationship diagram

```mermaid
erDiagram
  USER ||--o| PROFILE : has
  USER ||--o{ APPLICATION : applies_by_email
  USER ||--o{ JOB : company_email_match
  USER ||--o{ INTERNSHIP : company_email_match
  JOB ||--o{ APPLICATION : referenced_by_postId
  INTERNSHIP ||--o{ APPLICATION : referenced_by_postId
  USER ||--o{ CHAT : no_direct_relation
  USER {
    ObjectId _id
    string username
    string email
    string password_hash
    string role
    object studentDetails
    object companyDetails
    array favorites
  }
  PROFILE {
    ObjectId userId
    string name
    string location
    string education
    string skills
    string photo
    string resume
  }
  APPLICATION {
    string studentEmail
    string companyEmail
    string postId
    string postType
    date dateApplied
  }
```

The diagram conveys application-level associations. Apart from `Profile.userId`, the schema does not declare database references or enforce foreign keys. Application/post cleanup and user ownership must be handled by application code.

## Data handling observations

- The active user signup handler hashes passwords with `bcryptjs`; the legacy `Company` model/password path may store plaintext.
- Profile images and resumes may be stored as base64/URL strings. There is no dedicated file-storage service in the repository.
- Admin API responses can include user records; projection/sanitization is not consistently applied.
- MongoDB connection details are supplied through `MONGO_URI` and must remain local.
