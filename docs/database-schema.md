# Database Schema Documentation

## Overview
The recruitment platform uses MongoDB as the primary database. The application follows a simple, normalized schema design with proper validations and indexing.

## Collections

### Users Collection

**Collection Name:** `users`

**Document Structure:**
```json
{
  "_id": "ObjectId",
  "firstName": "String",
  "lastName": "String", 
  "email": "String",
  "password": "String",
  "phoneNumber": "String",
  "position": "String",
  "company": "String",
  "experience": "Number",
  "skills": "String",
  "bio": "String",
  "enabled": "Boolean",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

**Field Descriptions:**

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `_id` | ObjectId | Yes | Auto-generated | MongoDB document identifier |
| `firstName` | String | Yes | 2-50 characters | User's first name |
| `lastName` | String | Yes | 2-50 characters | User's last name |
| `email` | String | Yes | Valid email format, unique | User's email address (used as username) |
| `password` | String | Yes | Min 6 characters, bcrypt encoded | User's hashed password |
| `phoneNumber` | String | No | - | User's phone number |
| `position` | String | No | - | Current job position/title |
| `company` | String | No | - | Current company name |
| `experience` | Number | No | 0-50 | Years of professional experience |
| `skills` | String | No | - | Comma-separated list of skills |
| `bio` | String | No | - | Professional biography/summary |
| `enabled` | Boolean | Yes | Default: true | Account status flag |
| `createdAt` | DateTime | Yes | Auto-generated | Account creation timestamp |
| `updatedAt` | DateTime | Yes | Auto-updated | Last modification timestamp |

**Indexes:**
```javascript
// Unique index on email for fast lookups and uniqueness constraint
db.users.createIndex({ "email": 1 }, { unique: true })

// Compound index for search by name
db.users.createIndex({ "firstName": 1, "lastName": 1 })

// Index on createdAt for sorting
db.users.createIndex({ "createdAt": -1 })
```

**Sample Document:**
```json
{
  "_id": "60d0fe4f5311236168a109ca",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
  "phoneNumber": "+1-555-123-4567",
  "position": "Senior Software Developer",
  "company": "Tech Innovation Corp",
  "experience": 8,
  "skills": "Java, Spring Boot, React, Node.js, MongoDB, AWS",
  "bio": "Passionate full-stack developer with 8 years of experience in building scalable web applications. Expertise in microservices architecture and cloud technologies.",
  "enabled": true,
  "createdAt": "2021-06-21T14:30:15.123Z",
  "updatedAt": "2021-06-21T16:45:22.456Z"
}
```

## Data Integrity and Validations

### Application-Level Validations
- **Email Uniqueness:** Enforced at application level before saving
- **Required Fields:** firstName, lastName, email, password
- **Email Format:** Validated using email regex pattern
- **Password Strength:** Minimum 6 characters (can be enhanced)
- **Experience Range:** 0-50 years (if provided)

### Database-Level Constraints
- **Unique Index on Email:** Prevents duplicate email addresses
- **Document Size Limit:** MongoDB's 16MB document limit (not a concern for user profiles)

## Security Considerations

### Password Security
- Passwords are hashed using BCrypt with salt rounds
- Original passwords are never stored in plain text
- Password field is excluded from API responses

### Data Privacy
- Sensitive information (password) is filtered from API responses
- Email addresses are treated as PII and protected accordingly
- User data access is restricted by authentication

## Scaling Considerations

### Horizontal Scaling
- MongoDB supports sharding for horizontal scaling
- Consider sharding by user ID or email hash for large datasets

### Performance Optimization
- Proper indexing on frequently queried fields
- Consider implementing connection pooling
- Use MongoDB aggregation pipeline for complex queries

### Future Enhancements
- Add audit trail collection for tracking profile changes
- Implement soft delete pattern for user accounts
- Add role-based access control with roles collection
- Consider adding user sessions collection for enhanced security

## MongoDB Configuration

### Connection String Format
```
mongodb://localhost:27017/recruitment_platform
# OR for MongoDB Atlas:
# mongodb+srv://username:password@cluster.mongodb.net/recruitment_platform
```

### Required Settings
```properties
spring.data.mongodb.database=recruitment_platform
spring.data.mongodb.auto-index-creation=true
```

### Recommended Production Settings
- Enable authentication
- Use replica sets for high availability
- Configure appropriate read/write concerns
- Set up monitoring and alerting
- Implement backup strategies