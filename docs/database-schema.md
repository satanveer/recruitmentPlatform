# Database Schema

## Database: MongoDB Atlas

### Users Collection

```json
{
  "_id": "ObjectId",
  "firstName": "String (required)",
  "lastName": "String (required)", 
  "email": "String (required, unique)",
  "password": "String (hashed with BCrypt)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Indexes
- `email`: Unique index for login lookups
- `_id`: Default MongoDB index

### Validation Rules
- Email must be valid format
- Password minimum 6 characters
- All fields required except dates (auto-generated)