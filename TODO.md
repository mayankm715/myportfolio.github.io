# Paytm Card Payment Implementation TODO

## Status: In Progress (0/7 complete)

### Plan Summary
- Backend: DB model & endpoints for simulated payments.
- Frontend: Modal popup with card form on UPI/Paytm button click.
- Simulated flow: Form → POST → DB save → Success message.
- Branded with Paytm ID: 8445569071

### Steps
- [x] 1. Update db.js (Payment model, savePayment func)
- [x] 2. Update server.js (new /api/process-card-payment endpoint)
- [x] 3. Update index.html (add modal HTML, button changes)
- [x] 4. Update index.js (modal show/hide, form submit logic)
- [x] 5. Update style.css (modal styles)
- [ ] 6. Test full flow (enter amount → modal → submit → feedback)
- [ ] 7. Optional: Add /api/payments GET to view saved payments
- [ ] Verify: Payments saved in MongoDB

**Next:** Update db.js first, then server.js.
