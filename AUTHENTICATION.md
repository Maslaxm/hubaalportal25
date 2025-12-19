# Authentication Information

## Admin Login Credentials

- **Username**: `hubaal0102`
- **Password**: `3hubaal@`

## How to Access Admin Panel

1. Go to the main portal page (index.html)
2. Click on "Admin Panel" link in the header
3. Enter username: `hubaal0102`
4. Enter password: `hubaal0102`
5. Click "Login"

## Changing the Password

To change the password, edit `index.html` and find this line (around line 300):

```javascript
const ADMIN_PASSWORD = '3hubaal@'; // Change this to your desired password
```

Change the password value to whatever you want.

**Important**: Make sure to update the password in both:
- `index.html` (login function)
- `admin.html` (if you add password verification there)

## Security Notes

- The current authentication uses localStorage (client-side)
- For production, consider implementing server-side authentication
- The password is stored in plain text in the code
- Consider using Firebase Authentication for better security

## Logout

To logout from admin panel:
- Click the "Logout" button in the admin panel header
- Or clear browser localStorage

