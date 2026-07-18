# TODO - Contact & Communication System (Production Backend + Admin CMS)

## Backend
- [ ] Inspect message-related backend mapping/validators (MessageDTOs mapping, AutoMapperProfile).
- [ ] Update `backend/Models/Message.cs` to add SenderPhone (and validation attributes).
- [ ] Update `backend/DTOs/MessageDTOs.cs` to add SenderPhone.
- [ ] Add `backend/Models/ReplyHistory.cs`.
- [ ] Update `backend/Data/ApplicationDbContext.cs` with `DbSet<ReplyHistory>` and relationships.
- [ ] Create EF Core migration(s) for Message phone + ReplyHistory.
- [ ] Implement email infrastructure (Gmail SMTP) + interfaces/config.
- [ ] Implement auto-reply email + admin notification email.
- [ ] Add spam protection (honeypot + dedup window) and server validation trimming.
- [ ] Add rate limiting for message submission endpoints.
- [ ] Refactor `backend/Controllers/MessagesController.cs` to use services for CRUD, mark read/unread, bulk delete, search/filter/sort/pagination.
- [ ] Implement reply endpoints (create reply history, send emails).
- [ ] Add admin counters endpoint for dashboard unread count.
- [ ] Ensure all endpoints are protected/authorized appropriately.
- [ ] Ensure tests via Swagger and local run.

## Frontend (Admin)
- [ ] Add real admin API client(s) replacing `mockAdminApi` for messages.
- [ ] Wire Admin Messages CMS UI to live endpoints (view/reply/delete/bulk delete/mark read/unread/search/filter/sort/pagination/refresh/export/dashboard counters).
- [ ] Ensure UI refreshes automatically after actions.
- [ ] Remove any mock/static admin message data.
- [ ] Build and typecheck; ensure zero TS errors.

## E2E Verification
- [ ] Public form submission creates SQL rows + sends emails.
- [ ] Admin can view and reply; replies show in UI; mark read/unread updates SQL.
- [ ] Bulk delete/export work end-to-end.
- [ ] No broken routes; production build passes.
