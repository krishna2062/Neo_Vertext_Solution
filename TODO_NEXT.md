# TODO_NEXT.md - Contact & Communication System

## Step 1: Backend schema & models
- [ ] Add missing Phone field to Message model/DTO (and SQL Server schema via EF migration)
- [ ] Add ReplyHistory persistence (new table + model) OR extend Message model if feasible

## Step 2: Backend validation + spam protection
- [ ] Implement validators for required fields, email format, and phone format
- [ ] Implement basic rate limiting (IP+email/IP window) for public contact submit

## Step 3: Gmail SMTP email system
- [ ] Add SMTP settings to backend/appsettings.json (no hardcoded credentials)
- [ ] Create EmailService using IConfiguration
- [ ] On message creation: send notification to neovertexsolutions@gmail.com
- [ ] After message creation: send auto-reply email to visitor

## Step 4: Reply system
- [ ] Create admin reply endpoint
- [ ] Save reply history into SQL Server
- [ ] Send reply email via SMTP
- [ ] Update message status to Replied

## Step 5: Admin messaging management endpoints
- [ ] Implement endpoints for: view, delete, bulk delete, mark read, mark unread, search, filter, sorting, pagination
- [ ] Implement dashboard counters and latest messages for Admin Dashboard
- [ ] Add export endpoints (CSV/Excel)

## Step 6: Wire Admin CMS frontend (no UI redesign)
- [ ] Replace mockAdminApi usage for Messages section with real API calls
- [ ] Implement table features: search/filter/sort/pagination/refresh/loading/empty/error
- [ ] Implement modals/drawers for View and rich reply editor
- [ ] Implement actions: Reply/Delete/Bulk Delete/Mark read/unread/Search/Export

## Step 7: Wire Public Contact form
- [ ] Replace placeholder submit logic with POST to backend
- [ ] Loading spinner, disable submit, toasts, and field-level validation messages

## Step 8: Verification
- [ ] Confirm: contact saves to SQL Server
- [ ] Confirm: notification email sent to neovertexsolutions@gmail.com
- [ ] Confirm: auto-reply email sent to visitor
- [ ] Confirm: admin messages table shows new message
- [ ] Confirm: reply works end-to-end + status update
- [ ] Confirm: delete/bulk delete works
- [ ] Confirm: search/filter/pagination/sorting work
- [ ] Confirm: exports work
- [ ] Confirm: dashboard unread counter updates
- [ ] Confirm: backend build + frontend build succeeds with zero TS/runtime errors

