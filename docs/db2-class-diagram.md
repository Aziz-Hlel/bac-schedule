# db2 class diagram

Derived from `packages/db2/prisma/schema/*.prisma`.

- `PK` primary key, `FK` foreign key, `UK` unique, `?` nullable
- Filled diamond: the child belongs to that parent. Plain line: association.
- Every foreign key is `onDelete: Cascade`, including the plain lines.

## Models

```mermaid
classDiagram
  direction TB

  class User {
    UUID id PK
    String email UK
    String? password
    UserRole role = USER
    String? authId UK
    String? suggestedUsername
    Boolean isEmailVerified = false
    UserStatus status = ACTIVE
    DateTime? lastActiveAt
    DateTime createdAt
    DateTime updatedAt
  }

  class Profile {
    UUID id PK, FK
    String username
    String? phone
    String? occupation
    DateTime createdAt
    DateTime updatedAt
  }

  class School {
    UUID id PK
    String name
    String publicId
    CityEnum city
    UUID ownerId FK, UK
    DateTime createdAt
    DateTime updatedAt
  }

  class Classroom {
    UUID id PK
    String name
    UUID schoolId FK
    DateTime createdAt
    DateTime updatedAt
  }

  class Teacher {
    UUID id PK
    String publicId
    String lastName
    String firstName
    Gender? gender
    Boolean isTeacher
    SubjectEnum? subject
    UUID schoolId FK
    DateTime createdAt
    DateTime updatedAt
  }

  class Exam {
    UUID id PK
    MajorEnum major
    SubjectEnum subject
    TermEnum term
    Date date
    Time startTime
    Time endTime
    TimeOfDayEnum timeOfDay
    DateTime createdAt
    DateTime updatedAt
  }

  class ExamSession {
    UUID id PK
    UUID classroomId FK
    UUID examId FK
    DateTime createdAt
    DateTime updatedAt
  }

  class ExamSupervision {
    UUID id PK
    UUID supervisorId FK
    UUID examSessionId FK
    SupervisorRole role
    DateTime createdAt
    DateTime updatedAt
  }

  class SystemSetting {
    <<singleton>>
    Int id PK = 1
    Boolean isOnly UK = true
    Date principalStartDate
    Date principalEndDate
    Date retakeStartDate
    Date retakeEndDate
    DateTime updatedAt
  }

  User "1" *-- "0..1" Profile : has
  User "1 owner" -- "0..1" School : owns
  School "1" *-- "0..*" Classroom : classes
  School "1" *-- "0..*" Teacher : teachers
  Classroom "1" *-- "0..*" ExamSession : hosts
  Exam "1" -- "0..*" ExamSession : scheduled as
  ExamSession "1" *-- "0..3" ExamSupervision : supervisions
  Teacher "1 supervisor" -- "0..*" ExamSupervision : supervises
```

`0..3` comes from `@@unique([examSessionId, role])` combined with the three `SupervisorRole` values.

### Composite unique constraints

| Model | Unique together |
| --- | --- |
| `Classroom` | `schoolId`, `name` |
| `Exam` | `major`, `term`, `subject` |
| `ExamSession` | `classroomId`, `examId` |
| `ExamSupervision` | `examSessionId`, `role` |
| `ExamSupervision` | `examSessionId`, `supervisorId` |

## Enums

| Enum | Used by | Values |
| --- | --- | --- |
| `UserRole` | `User.role` | `SUPER_ADMIN`, `ADMIN`, `USER` |
| `UserStatus` | `User.status` | `ACTIVE`, `INACTIVE` |
| `Gender` | `Teacher.gender` | `MALE`, `FEMALE` |
| `SupervisorRole` | `ExamSupervision.role` | `PRIMARY_MALE`, `PRIMARY_FEMALE`, `SECONDARY` |
| `TermEnum` | `Exam.term` | `PRINCIPAL`, `RETAKE` |
| `TimeOfDayEnum` | `Exam.timeOfDay` | `MORNING`, `EVENING` |
| `MajorEnum` | `Exam.major` | `COMPUTER_SCIENCE`, `MATH`, `SCIENCE`, `LETTRE`, `TECHNIQUE`, `ECO`, `SPORT`, `ELECTIVE` |
| `SubjectEnum` | `Exam.subject`, `Teacher.subject` | `ARABIC`, `FRENCH`, `ENGLISH`, `MATH`, `PHYSICS`, `BIOLOGY`, `TECHNOLOGY`, `ALGORITHMS`, `COMPUTER_SCIENCE`, `HISTORY_GEOGRAPHY`, `HISTORY`, `GEOGRAPHY`, `ISLAMIC_THOUGHT`, `ECONOMICS`, `FINANCE`, `PHILOSOPHY`, `SPORT`, `SPANISH`, `ITALIAN`, `MANDARIN`, `GERMAN`, `RUSSIAN`, `TURKISH`, `PORTUGUESE`, `MUSIC`, `VISUAL_ARTS`, `THEATER` |
| `CityEnum` | `School.city` | `SOUSSE`, `TUNIS`, `SFAX`, `BIZERTE`, `KAIROUAN`, `GABES`, `MONASTIR`, `NABEUL`, `BEJA`, `JENDOUBA`, `KEF`, `SILIANA`, `KASSERINE`, `TOZEUR`, `GAFSA`, `MEDENINE`, `TATAOUINE`, `ZAGHOUAN`, `MANOUBA`, `ARIANA`, `BEN_AROUS`, `MAHDIA`, `SIDI_BOUZID`, `KEBILI` |
| `ElectiveSubjetEnum` | nothing | `SPANISH`, `MUSIC`, `ITALIAN`, `MANDARIN`, `MATH`, `GERMAN` |
